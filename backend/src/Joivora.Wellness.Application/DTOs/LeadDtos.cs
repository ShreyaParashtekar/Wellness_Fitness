using System.ComponentModel.DataAnnotations;
using Joivora.Wellness.Domain.Enums;

namespace Joivora.Wellness.Application.DTOs;

public class CreateLeadRequest
{
    [Required, StringLength(120, MinimumLength = 2)]
    public string FullName { get; set; } = string.Empty;

    [Required, StringLength(20, MinimumLength = 8)]
    public string MobileNumber { get; set; } = string.Empty;

    [EmailAddress, StringLength(180)]
    public string? Email { get; set; }

    [StringLength(10)]
    public string PreferredLanguage { get; set; } = "en";

    [Required, StringLength(100)]
    public string City { get; set; } = string.Empty;

    public WellnessGoal WellnessGoal { get; set; } = WellnessGoal.GeneralWellness;

    [StringLength(80)]
    public string PreferredConsultationTime { get; set; } = "Morning (9 AM - 12 PM)";

    [StringLength(1500)]
    public string? Message { get; set; }

    [Required]
    public bool ConsentToContact { get; set; }

    public bool WhatsAppOptIn { get; set; }

    // Marketing attribution
    [StringLength(80)]
    public string LeadSourceCode { get; set; } = "website";
    public string? LandingPage { get; set; }
    public string? Referrer { get; set; }
    public string? UtmSource { get; set; }
    public string? UtmMedium { get; set; }
    public string? UtmCampaign { get; set; }
    public string? UtmContent { get; set; }
    public string? UtmTerm { get; set; }
    public string? ProgramSlug { get; set; }

    // Anti-spam honeypot & verification
    public string? WebsiteHoneyPot { get; set; }
    public string? CaptchaToken { get; set; }
}

public class LeadDto
{
    public Guid Id { get; set; }
    public string FullName { get; set; } = string.Empty;
    public string MobileNumber { get; set; } = string.Empty;
    public string? Email { get; set; }
    public string PreferredLanguage { get; set; } = "en";
    public string City { get; set; } = string.Empty;
    public WellnessGoal WellnessGoal { get; set; }
    public string PreferredConsultationTime { get; set; } = string.Empty;
    public string? Message { get; set; }
    public LeadStatus Status { get; set; }
    public string LeadSourceCode { get; set; } = string.Empty;
    public string? LandingPage { get; set; }
    public string? UtmSource { get; set; }
    public string? UtmMedium { get; set; }
    public string? UtmCampaign { get; set; }
    public string? ProgramSlug { get; set; }
    public bool WhatsAppOptIn { get; set; }
    public DateTime CreatedAtUtc { get; set; }
    public DateTime UpdatedAtUtc { get; set; }
    public IReadOnlyList<LeadActivityDto> Activities { get; set; } = Array.Empty<LeadActivityDto>();
    public IReadOnlyList<LeadFollowUpDto> FollowUps { get; set; } = Array.Empty<LeadFollowUpDto>();
}

public class LeadActivityDto
{
    public Guid Id { get; set; }
    public LeadActivityType ActivityType { get; set; }
    public string Summary { get; set; } = string.Empty;
    public string? InternalNote { get; set; }
    public string? PerformedByName { get; set; }
    public DateTime CreatedAtUtc { get; set; }
}

public class LeadFollowUpDto
{
    public Guid Id { get; set; }
    public DateTime ScheduledAtUtc { get; set; }
    public string? Topic { get; set; }
    public string? Outcome { get; set; }
    public bool IsCompleted { get; set; }
    public DateTime? CompletedAtUtc { get; set; }
}

public class UpdateLeadStatusRequest
{
    public LeadStatus Status { get; set; }
    public string? Note { get; set; }
}

public class AddLeadNoteRequest
{
    [Required, StringLength(2000)]
    public string Note { get; set; } = string.Empty;
}

public class ScheduleFollowUpRequest
{
    public DateTime ScheduledAtUtc { get; set; }
    [StringLength(300)]
    public string? Topic { get; set; }
}

public class RecordFollowUpOutcomeRequest
{
    [Required, StringLength(1000)]
    public string Outcome { get; set; } = string.Empty;
}

public class LeadFilterQuery
{
    public string? Search { get; set; }
    public LeadStatus? Status { get; set; }
    public WellnessGoal? Goal { get; set; }
    public string? Source { get; set; }
    public int Page { get; set; } = 1;
    public int PageSize { get; set; } = 25;
}
