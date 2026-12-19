using System.Security.Cryptography;
using System.Text;
using Joivora.Wellness.Application.DTOs;
using Joivora.Wellness.Application.Interfaces;
using Joivora.Wellness.Domain.Entities;
using Joivora.Wellness.Domain.Enums;
using Joivora.Wellness.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Joivora.Wellness.Infrastructure.Services;

public class ConsultationService : IConsultationService
{
    private readonly WellnessDbContext _db;
    private readonly IEmailService _email;

    public ConsultationService(WellnessDbContext db, IEmailService email)
    {
        _db = db;
        _email = email;
    }

    public async Task<IReadOnlyList<AvailableSlotDto>> GetAvailableSlotsAsync(DateOnly date, CancellationToken ct)
    {
        var rules = await _db.AvailabilitySlots.AsNoTracking()
            .Where(x => x.IsActive && (x.SpecificDate == date || (x.SpecificDate == null && x.DayOfWeek == date.DayOfWeek)))
            .ToListAsync(ct);

        if (rules.Any(r => r.IsHoliday))
            return Array.Empty<AvailableSlotDto>();

        var activeRule = rules.FirstOrDefault(r => r.SpecificDate == date) ?? rules.FirstOrDefault();
        if (activeRule is null)
            return Array.Empty<AvailableSlotDto>();

        var dayStartUtc = DateTime.SpecifyKind(date.ToDateTime(TimeOnly.MinValue), DateTimeKind.Utc);
        var dayEndUtc = dayStartUtc.AddDays(1);

        var bookedStarts = await _db.Consultations.AsNoTracking()
            .Where(c => c.ScheduledStartUtc >= dayStartUtc && c.ScheduledStartUtc < dayEndUtc
                && (c.Status == ConsultationStatus.Confirmed || c.Status == ConsultationStatus.Rescheduled))
            .Select(c => c.ScheduledStartUtc)
            .ToListAsync(ct);

        var bookedSet = bookedStarts.Select(d => d.ToUniversalTime()).ToHashSet();
        var slots = new List<AvailableSlotDto>();

        var cursor = activeRule.StartTime;
        var duration = Math.Max(15, activeRule.SlotDurationMinutes);
        while (cursor.AddMinutes(duration) <= activeRule.EndTime)
        {
            // Store slots in UTC (IST - 5:30 offset applied when configuring IST hours)
            var localStart = DateTime.SpecifyKind(date.ToDateTime(cursor), DateTimeKind.Unspecified);
            var startUtc = localStart.AddMinutes(-330).ToUniversalTime();
            startUtc = DateTime.SpecifyKind(startUtc, DateTimeKind.Utc);
            var endUtc = startUtc.AddMinutes(duration);

            if (startUtc > DateTime.UtcNow.AddMinutes(30))
            {
                slots.Add(new AvailableSlotDto
                {
                    StartUtc = startUtc,
                    EndUtc = endUtc,
                    DisplayTimeLocal = $"{cursor:HH:mm} IST",
                    FeeInr = activeRule.ConsultationFeeInr,
                    IsAvailable = !bookedSet.Contains(startUtc)
                });
            }
            cursor = cursor.AddMinutes(duration);
        }

        return slots;
    }

    public async Task<ConsultationDto> BookConsultationAsync(CreateConsultationRequest req, string? ipHash, string? userAgent, CancellationToken ct)
    {
        if (!req.ConsentToContact)
            throw new ArgumentException("Consent is required to book a consultation.");

        var startUtc = DateTime.SpecifyKind(req.ScheduledStartUtc.ToUniversalTime(), DateTimeKind.Utc);
        var conflict = await _db.Consultations.AnyAsync(
            c => c.ScheduledStartUtc == startUtc && (c.Status == ConsultationStatus.Confirmed || c.Status == ConsultationStatus.Rescheduled), ct);

        if (conflict)
            throw new InvalidOperationException("Selected time slot is already booked. Please choose another available slot.");

        await using var tx = await _db.Database.BeginTransactionAsync(ct);

        var lead = new Lead
        {
            FullName = req.FullName.Trim(),
            MobileNumber = req.MobileNumber.Trim(),
            Email = req.Email?.Trim(),
            City = req.City.Trim(),
            PreferredLanguage = req.PreferredLanguage,
            WellnessGoal = req.WellnessGoal,
            PreferredConsultationTime = startUtc.ToString("yyyy-MM-dd HH:mm 'UTC'"),
            Message = req.ClientNotes,
            Status = LeadStatus.ConsultationBooked,
            LeadSourceCode = "consultation-booking",
            UtmSource = req.UtmSource,
            UtmMedium = req.UtmMedium,
            UtmCampaign = req.UtmCampaign,
            LandingPage = req.LandingPage,
            ConsentToContact = req.ConsentToContact,
            WhatsAppOptIn = req.WhatsAppOptIn
        };

        lead.ConsentRecords.Add(new ConsentRecord
        {
            ConsentType = ConsentType.ContactAndPrivacy,
            Granted = true,
            IpHash = ipHash,
            UserAgent = userAgent
        });

        var rawToken = Convert.ToHexStringLower(RandomNumberGenerator.GetBytes(24));
        var tokenHash = HashToken(rawToken);

        var consultation = new Consultation
        {
            Lead = lead,
            ProgramId = req.ProgramId,
            ConsultationType = req.ConsultationType,
            ScheduledStartUtc = startUtc,
            ScheduledEndUtc = startUtc.AddMinutes(30),
            Status = ConsultationStatus.Confirmed,
            ManageTokenHash = tokenHash,
            FeeInr = 0,
            IsPaid = true,
            ClientNotes = req.ClientNotes
        };

        lead.Activities.Add(new LeadActivity
        {
            ActivityType = LeadActivityType.ConsultationBooked,
            Summary = $"{req.ConsultationType} booked for {startUtc:yyyy-MM-dd HH:mm} UTC",
            PerformedByName = "Website"
        });

        _db.Leads.Add(lead);
        _db.Consultations.Add(consultation);
        await _db.SaveChangesAsync(ct);
        await tx.CommitAsync(ct);

        var dto = Map(consultation, lead.FullName, lead.MobileNumber, rawToken);
        await _email.SendConsultationConfirmationAsync(dto, lead.Email, $"/book-consultation?token={rawToken}", ct);
        return dto;
    }

    public async Task<ConsultationDto?> GetByTokenAsync(string token, CancellationToken ct)
    {
        var hash = HashToken(token);
        var c = await _db.Consultations.AsNoTracking().Include(x => x.Lead)
            .FirstOrDefaultAsync(x => x.ManageTokenHash == hash, ct);
        return c is null ? null : Map(c, c.Lead.FullName, c.Lead.MobileNumber, null);
    }

    public async Task<ConsultationDto> RescheduleAsync(RescheduleConsultationRequest request, CancellationToken ct)
    {
        var hash = HashToken(request.Token);
        var c = await _db.Consultations.Include(x => x.Lead)
            .FirstOrDefaultAsync(x => x.ManageTokenHash == hash, ct)
            ?? throw new KeyNotFoundException("Invalid consultation management link.");

        var newStart = DateTime.SpecifyKind(request.NewStartUtc.ToUniversalTime(), DateTimeKind.Utc);
        var conflict = await _db.Consultations.AnyAsync(
            x => x.Id != c.Id && x.ScheduledStartUtc == newStart && (x.Status == ConsultationStatus.Confirmed || x.Status == ConsultationStatus.Rescheduled), ct);
        if (conflict)
            throw new InvalidOperationException("Selected new time slot is already booked.");

        c.ScheduledStartUtc = newStart;
        c.ScheduledEndUtc = newStart.AddMinutes(30);
        c.Status = ConsultationStatus.Rescheduled;
        c.UpdatedAtUtc = DateTime.UtcNow;
        await _db.SaveChangesAsync(ct);
        return Map(c, c.Lead.FullName, c.Lead.MobileNumber, null);
    }

    public async Task<ConsultationDto> CancelAsync(CancelConsultationRequest request, CancellationToken ct)
    {
        var hash = HashToken(request.Token);
        var c = await _db.Consultations.Include(x => x.Lead)
            .FirstOrDefaultAsync(x => x.ManageTokenHash == hash, ct)
            ?? throw new KeyNotFoundException("Invalid consultation management link.");

        c.Status = ConsultationStatus.Cancelled;
        c.CoachOutcomeNotes = string.IsNullOrWhiteSpace(request.Reason) ? "Cancelled by client" : request.Reason;
        c.UpdatedAtUtc = DateTime.UtcNow;
        await _db.SaveChangesAsync(ct);
        return Map(c, c.Lead.FullName, c.Lead.MobileNumber, null);
    }

    public async Task<IReadOnlyList<ConsultationDto>> GetAllConsultationsAsync(CancellationToken ct)
    {
        var list = await _db.Consultations.AsNoTracking().Include(x => x.Lead)
            .OrderByDescending(x => x.ScheduledStartUtc)
            .ToListAsync(ct);
        return list.Select(x => Map(x, x.Lead.FullName, x.Lead.MobileNumber, null)).ToList();
    }

    private static string HashToken(string raw) =>
        Convert.ToHexStringLower(SHA256.HashData(Encoding.UTF8.GetBytes(raw)));

    private static ConsultationDto Map(Consultation c, string name, string mobile, string? rawToken) => new()
    {
        Id = c.Id,
        LeadId = c.LeadId,
        ClientName = name,
        MobileNumber = mobile,
        ConsultationType = c.ConsultationType,
        ScheduledStartUtc = c.ScheduledStartUtc,
        ScheduledEndUtc = c.ScheduledEndUtc,
        Status = c.Status,
        FeeInr = c.FeeInr,
        IsPaid = c.IsPaid,
        ManageToken = rawToken,
        ClientNotes = c.ClientNotes,
        CoachOutcomeNotes = c.CoachOutcomeNotes
    };
}
