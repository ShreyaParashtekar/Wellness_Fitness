using System.ComponentModel.DataAnnotations;
using Joivora.Wellness.Domain.Enums;

namespace Joivora.Wellness.Application.DTOs;

public class AvailableSlotDto
{
    public DateTime StartUtc { get; set; }
    public DateTime EndUtc { get; set; }
    public string DisplayTimeLocal { get; set; } = string.Empty;
    public decimal FeeInr { get; set; }
    public bool IsAvailable { get; set; }
}

public class CreateConsultationRequest
{
    [Required, StringLength(120)]
    public string FullName { get; set; } = string.Empty;

    [Required, StringLength(20)]
    public string MobileNumber { get; set; } = string.Empty;

    [EmailAddress]
    public string? Email { get; set; }

    [Required, StringLength(100)]
    public string City { get; set; } = string.Empty;

    public string PreferredLanguage { get; set; } = "en";
    public WellnessGoal WellnessGoal { get; set; } = WellnessGoal.GeneralWellness;
    public Guid? ProgramId { get; set; }

    [Required, StringLength(100)]
    public string ConsultationType { get; set; } = "Discovery Consultation";

    [Required]
    public DateTime ScheduledStartUtc { get; set; }

    public string? ClientNotes { get; set; }

    [Required]
    public bool ConsentToContact { get; set; }
    public bool WhatsAppOptIn { get; set; }

    public string? UtmSource { get; set; }
    public string? UtmMedium { get; set; }
    public string? UtmCampaign { get; set; }
    public string? LandingPage { get; set; }
}

public class ConsultationDto
{
    public Guid Id { get; set; }
    public Guid LeadId { get; set; }
    public string ClientName { get; set; } = string.Empty;
    public string MobileNumber { get; set; } = string.Empty;
    public string ConsultationType { get; set; } = string.Empty;
    public DateTime ScheduledStartUtc { get; set; }
    public DateTime ScheduledEndUtc { get; set; }
    public ConsultationStatus Status { get; set; }
    public decimal FeeInr { get; set; }
    public bool IsPaid { get; set; }
    public string? ManageToken { get; set; }
    public string? ClientNotes { get; set; }
    public string? CoachOutcomeNotes { get; set; }
}

public class RescheduleConsultationRequest
{
    [Required]
    public string Token { get; set; } = string.Empty;
    [Required]
    public DateTime NewStartUtc { get; set; }
}

public class CancelConsultationRequest
{
    [Required]
    public string Token { get; set; } = string.Empty;
    public string? Reason { get; set; }
}

public class UpsertAvailabilityRequest
{
    public DayOfWeek? DayOfWeek { get; set; }
    public DateOnly? SpecificDate { get; set; }
    public TimeOnly StartTime { get; set; }
    public TimeOnly EndTime { get; set; }
    public int SlotDurationMinutes { get; set; } = 30;
    public bool IsHoliday { get; set; }
    public string? HolidayReason { get; set; }
    public decimal ConsultationFeeInr { get; set; }
    public bool IsActive { get; set; } = true;
}
