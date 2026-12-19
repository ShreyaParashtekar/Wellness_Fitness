using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using Joivora.Wellness.Application.Common;
using Joivora.Wellness.Application.DTOs;
using Joivora.Wellness.Application.Interfaces;
using Joivora.Wellness.Domain.Entities;
using Joivora.Wellness.Domain.Enums;
using Joivora.Wellness.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Joivora.Wellness.Infrastructure.Services;

public class AuditService : IAuditService
{
    private readonly WellnessDbContext _db;

    public AuditService(WellnessDbContext db) => _db = db;

    public async Task LogAsync(Guid? actorUserId, string actorEmail, string action, string entityType, string? entityId, object? details, string? ipAddress, CancellationToken ct)
    {
        _db.AuditLogs.Add(new AuditLog
        {
            ActorUserId = actorUserId,
            ActorEmail = actorEmail,
            Action = action,
            EntityType = entityType,
            EntityId = entityId,
            DetailsJson = details is null ? null : JsonSerializer.Serialize(details),
            IpAddress = ipAddress
        });
        await _db.SaveChangesAsync(ct);
    }

    public async Task<PagedResult<AuditLogDto>> GetLogsAsync(int page, int pageSize, CancellationToken ct)
    {
        var query = _db.AuditLogs.AsNoTracking().OrderByDescending(x => x.CreatedAtUtc);
        var total = await query.CountAsync(ct);
        var items = await query.Skip((page - 1) * pageSize).Take(pageSize)
            .Select(x => new AuditLogDto
            {
                Id = x.Id,
                ActorEmail = x.ActorEmail,
                Action = x.Action,
                EntityType = x.EntityType,
                EntityId = x.EntityId,
                DetailsJson = x.DetailsJson,
                IpAddress = x.IpAddress,
                CreatedAtUtc = x.CreatedAtUtc
            })
            .ToListAsync(ct);

        return new PagedResult<AuditLogDto>
        {
            Items = items,
            Page = page,
            PageSize = pageSize,
            TotalCount = total
        };
    }
}

public class LeadService : ILeadService
{
    private readonly WellnessDbContext _db;
    private readonly IEmailService _email;
    private readonly IWhatsAppService _whatsApp;
    private readonly IAuditService _audit;

    public LeadService(WellnessDbContext db, IEmailService email, IWhatsAppService whatsApp, IAuditService audit)
    {
        _db = db;
        _email = email;
        _whatsApp = whatsApp;
        _audit = audit;
    }

    public async Task<LeadDto> CreateLeadAsync(CreateLeadRequest req, string? ipHash, string? userAgent, CancellationToken ct)
    {
        if (!string.IsNullOrWhiteSpace(req.WebsiteHoneyPot))
            throw new InvalidOperationException("Spam check triggered.");
        if (!req.ConsentToContact)
            throw new ArgumentException("Consent to be contacted is required.");

        var lead = new Lead
        {
            FullName = req.FullName.Trim(),
            MobileNumber = req.MobileNumber.Trim(),
            Email = string.IsNullOrWhiteSpace(req.Email) ? null : req.Email.Trim(),
            PreferredLanguage = req.PreferredLanguage,
            City = req.City.Trim(),
            WellnessGoal = req.WellnessGoal,
            PreferredConsultationTime = req.PreferredConsultationTime,
            Message = req.Message?.Trim(),
            LeadSourceCode = req.LeadSourceCode,
            LandingPage = req.LandingPage,
            Referrer = req.Referrer,
            UtmSource = req.UtmSource,
            UtmMedium = req.UtmMedium,
            UtmCampaign = req.UtmCampaign,
            UtmContent = req.UtmContent,
            UtmTerm = req.UtmTerm,
            ProgramSlug = req.ProgramSlug,
            ConsentToContact = req.ConsentToContact,
            WhatsAppOptIn = req.WhatsAppOptIn,
            Status = LeadStatus.New
        };

        lead.Activities.Add(new LeadActivity
        {
            ActivityType = LeadActivityType.LeadCreated,
            Summary = $"Lead captured via {req.LeadSourceCode}",
            PerformedByName = "Website"
        });

        lead.ConsentRecords.Add(new ConsentRecord
        {
            ConsentType = ConsentType.ContactAndPrivacy,
            Granted = true,
            IpHash = ipHash,
            UserAgent = userAgent
        });

        if (req.WhatsAppOptIn)
        {
            lead.ConsentRecords.Add(new ConsentRecord
            {
                ConsentType = ConsentType.WhatsAppCommunication,
                Granted = true,
                IpHash = ipHash,
                UserAgent = userAgent
            });
        }

        _db.Leads.Add(lead);
        await _db.SaveChangesAsync(ct);

        var dto = MapLead(lead);
        await _email.SendLeadNotificationToCoachAsync(dto, ct);
        await _email.SendLeadConfirmationToClientAsync(dto, ct);
        if (lead.WhatsAppOptIn)
            await _whatsApp.SendTemplateOptInNotificationAsync(lead.MobileNumber, "lead_welcome", new[] { lead.FullName }, ct);

        return dto;
    }

    public async Task<PagedResult<LeadDto>> GetLeadsAsync(LeadFilterQuery q, CancellationToken ct)
    {
        var query = _db.Leads.AsNoTracking()
            .Include(x => x.Activities.OrderByDescending(a => a.CreatedAtUtc))
            .Include(x => x.FollowUps.OrderBy(f => f.ScheduledAtUtc))
            .AsQueryable();

        if (!string.IsNullOrWhiteSpace(q.Search))
        {
            var term = q.Search.Trim().ToLower();
            query = query.Where(x =>
                x.FullName.ToLower().Contains(term) ||
                x.MobileNumber.Contains(term) ||
                x.City.ToLower().Contains(term) ||
                (x.Email != null && x.Email.ToLower().Contains(term)));
        }
        if (q.Status.HasValue) query = query.Where(x => x.Status == q.Status.Value);
        if (q.Goal.HasValue) query = query.Where(x => x.WellnessGoal == q.Goal.Value);
        if (!string.IsNullOrWhiteSpace(q.Source)) query = query.Where(x => x.LeadSourceCode == q.Source);

        var total = await query.CountAsync(ct);
        var items = await query.OrderByDescending(x => x.CreatedAtUtc)
            .Skip((q.Page - 1) * q.PageSize)
            .Take(q.PageSize)
            .ToListAsync(ct);

        return new PagedResult<LeadDto>
        {
            Items = items.Select(MapLead).ToList(),
            Page = q.Page,
            PageSize = q.PageSize,
            TotalCount = total
        };
    }

    public async Task<LeadDto?> GetLeadByIdAsync(Guid id, CancellationToken ct)
    {
        var lead = await _db.Leads.AsNoTracking()
            .Include(x => x.Activities.OrderByDescending(a => a.CreatedAtUtc))
            .Include(x => x.FollowUps.OrderBy(f => f.ScheduledAtUtc))
            .FirstOrDefaultAsync(x => x.Id == id, ct);
        return lead is null ? null : MapLead(lead);
    }

    public async Task<LeadDto> UpdateStatusAsync(Guid id, UpdateLeadStatusRequest request, Guid? actorId, string actorEmail, CancellationToken ct)
    {
        var lead = await _db.Leads.Include(x => x.Activities).Include(x => x.FollowUps)
            .FirstOrDefaultAsync(x => x.Id == id, ct)
            ?? throw new KeyNotFoundException("Lead not found.");

        var previous = lead.Status;
        lead.Status = request.Status;
        lead.UpdatedAtUtc = DateTime.UtcNow;

        _db.LeadActivities.Add(new LeadActivity
        {
            LeadId = lead.Id,
            ActivityType = LeadActivityType.StatusChanged,
            Summary = $"Status updated from {previous} to {request.Status}",
            InternalNote = request.Note,
            PerformedByUserId = actorId,
            PerformedByName = actorEmail
        });

        await _db.SaveChangesAsync(ct);
        await _audit.LogAsync(actorId, actorEmail, "LeadStatusUpdated", nameof(Lead), lead.Id.ToString(), new { previous, next = request.Status }, null, ct);
        return MapLead(lead);
    }

    public async Task<LeadActivityDto> AddNoteAsync(Guid id, AddLeadNoteRequest request, Guid? actorId, string actorEmail, CancellationToken ct)
    {
        var exists = await _db.Leads.AnyAsync(x => x.Id == id, ct);
        if (!exists) throw new KeyNotFoundException("Lead not found.");

        var act = new LeadActivity
        {
            LeadId = id,
            ActivityType = LeadActivityType.NoteAdded,
            Summary = "Internal note added",
            InternalNote = request.Note,
            PerformedByUserId = actorId,
            PerformedByName = actorEmail
        };
        _db.LeadActivities.Add(act);
        await _db.SaveChangesAsync(ct);

        return new LeadActivityDto
        {
            Id = act.Id,
            ActivityType = act.ActivityType,
            Summary = act.Summary,
            InternalNote = act.InternalNote,
            PerformedByName = act.PerformedByName,
            CreatedAtUtc = act.CreatedAtUtc
        };
    }

    public async Task<LeadFollowUpDto> ScheduleFollowUpAsync(Guid id, ScheduleFollowUpRequest request, Guid? actorId, string actorEmail, CancellationToken ct)
    {
        var exists = await _db.Leads.AnyAsync(x => x.Id == id, ct);
        if (!exists) throw new KeyNotFoundException("Lead not found.");

        var fu = new LeadFollowUp
        {
            LeadId = id,
            ScheduledAtUtc = request.ScheduledAtUtc,
            Topic = request.Topic,
            AssignedToUserId = actorId
        };
        _db.LeadFollowUps.Add(fu);
        _db.LeadActivities.Add(new LeadActivity
        {
            LeadId = id,
            ActivityType = LeadActivityType.FollowUpScheduled,
            Summary = $"Follow-up scheduled for {request.ScheduledAtUtc:yyyy-MM-dd HH:mm} UTC",
            InternalNote = request.Topic,
            PerformedByUserId = actorId,
            PerformedByName = actorEmail
        });
        await _db.SaveChangesAsync(ct);

        return new LeadFollowUpDto
        {
            Id = fu.Id,
            ScheduledAtUtc = fu.ScheduledAtUtc,
            Topic = fu.Topic,
            IsCompleted = fu.IsCompleted
        };
    }

    public async Task<LeadFollowUpDto> RecordFollowUpOutcomeAsync(Guid leadId, Guid followUpId, RecordFollowUpOutcomeRequest request, Guid? actorId, string actorEmail, CancellationToken ct)
    {
        var fu = await _db.LeadFollowUps.FirstOrDefaultAsync(x => x.Id == followUpId && x.LeadId == leadId, ct)
            ?? throw new KeyNotFoundException("Follow-up not found.");

        fu.Outcome = request.Outcome;
        fu.IsCompleted = true;
        fu.CompletedAtUtc = DateTime.UtcNow;

        _db.LeadActivities.Add(new LeadActivity
        {
            LeadId = leadId,
            ActivityType = LeadActivityType.FollowUpCompleted,
            Summary = "Follow-up outcome recorded",
            InternalNote = request.Outcome,
            PerformedByUserId = actorId,
            PerformedByName = actorEmail
        });
        await _db.SaveChangesAsync(ct);

        return new LeadFollowUpDto
        {
            Id = fu.Id,
            ScheduledAtUtc = fu.ScheduledAtUtc,
            Topic = fu.Topic,
            Outcome = fu.Outcome,
            IsCompleted = fu.IsCompleted,
            CompletedAtUtc = fu.CompletedAtUtc
        };
    }

    public async Task<string> ExportLeadsCsvAsync(LeadFilterQuery q, CancellationToken ct)
    {
        q.Page = 1;
        q.PageSize = 5000;
        var res = await GetLeadsAsync(q, ct);
        var sb = new StringBuilder();
        sb.AppendLine("Id,FullName,MobileNumber,Email,City,Goal,Language,Status,Source,UtmCampaign,CreatedAtUtc");
        foreach (var l in res.Items)
        {
            sb.AppendLine($"\"{l.Id}\",\"{Escape(l.FullName)}\",\"{Escape(l.MobileNumber)}\",\"{Escape(l.Email)}\",\"{Escape(l.City)}\",\"{l.WellnessGoal}\",\"{l.PreferredLanguage}\",\"{l.Status}\",\"{Escape(l.LeadSourceCode)}\",\"{Escape(l.UtmCampaign)}\",\"{l.CreatedAtUtc:O}\"");
        }
        return sb.ToString();
    }

    public async Task<DashboardOverviewDto> GetDashboardOverviewAsync(CancellationToken ct)
    {
        var todayUtc = DateTime.UtcNow.Date;
        var leads = await _db.Leads.AsNoTracking().ToListAsync(ct);
        var total = leads.Count;
        var converted = leads.Count(x => x.Status == LeadStatus.Converted);
        var pendingFollowUps = await _db.LeadFollowUps.CountAsync(x => !x.IsCompleted, ct);
        var consultations = await _db.Consultations.CountAsync(x => x.Status == ConsultationStatus.Confirmed || x.Status == ConsultationStatus.Rescheduled, ct);
        var revenue = await _db.Payments.Where(x => x.Status == PaymentStatus.Captured).SumAsync(x => (decimal?)x.AmountInr, ct) ?? 0m;

        return new DashboardOverviewDto
        {
            TotalLeads = total,
            TodaysLeads = leads.Count(x => x.CreatedAtUtc.Date == todayUtc),
            NewEnquiries = leads.Count(x => x.Status == LeadStatus.New),
            PendingFollowUps = pendingFollowUps,
            ConsultationBookings = consultations,
            ConvertedCustomers = converted,
            ConversionRatePercent = total == 0 ? 0 : Math.Round(converted * 100.0 / total, 1),
            TotalRevenueInr = revenue,
            PaymentsEnabled = false,
            LeadsBySource = leads.GroupBy(x => x.LeadSourceCode)
                .Select(g => new BreakdownMetricDto { Label = g.Key, Count = g.Count() })
                .OrderByDescending(x => x.Count).ToList(),
            LeadsByGoal = leads.GroupBy(x => x.WellnessGoal.ToString())
                .Select(g => new BreakdownMetricDto { Label = g.Key, Count = g.Count() })
                .OrderByDescending(x => x.Count).ToList()
        };
    }

    private static string Escape(string? val) => (val ?? string.Empty).Replace("\"", "\"\"");

    private static LeadDto MapLead(Lead l) => new()
    {
        Id = l.Id,
        FullName = l.FullName,
        MobileNumber = l.MobileNumber,
        Email = l.Email,
        PreferredLanguage = l.PreferredLanguage,
        City = l.City,
        WellnessGoal = l.WellnessGoal,
        PreferredConsultationTime = l.PreferredConsultationTime,
        Message = l.Message,
        Status = l.Status,
        LeadSourceCode = l.LeadSourceCode,
        LandingPage = l.LandingPage,
        UtmSource = l.UtmSource,
        UtmMedium = l.UtmMedium,
        UtmCampaign = l.UtmCampaign,
        ProgramSlug = l.ProgramSlug,
        WhatsAppOptIn = l.WhatsAppOptIn,
        CreatedAtUtc = l.CreatedAtUtc,
        UpdatedAtUtc = l.UpdatedAtUtc,
        Activities = l.Activities.Select(a => new LeadActivityDto
        {
            Id = a.Id,
            ActivityType = a.ActivityType,
            Summary = a.Summary,
            InternalNote = a.InternalNote,
            PerformedByName = a.PerformedByName,
            CreatedAtUtc = a.CreatedAtUtc
        }).ToList(),
        FollowUps = l.FollowUps.Select(f => new LeadFollowUpDto
        {
            Id = f.Id,
            ScheduledAtUtc = f.ScheduledAtUtc,
            Topic = f.Topic,
            Outcome = f.Outcome,
            IsCompleted = f.IsCompleted,
            CompletedAtUtc = f.CompletedAtUtc
        }).ToList()
    };
}
