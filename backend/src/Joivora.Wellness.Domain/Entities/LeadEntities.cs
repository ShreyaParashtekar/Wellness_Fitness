using Joivora.Wellness.Domain.Enums;

namespace Joivora.Wellness.Domain.Entities;

public class LeadSource : BaseEntity
{
    public string Code { get; set; } = string.Empty;
    public string Label { get; set; } = string.Empty;
    public string? Description { get; set; }
    public ICollection<Lead> Leads { get; set; } = new List<Lead>();
}

public class Lead : BaseEntity
{
    public string FullName { get; set; } = string.Empty;
    public string MobileNumber { get; set; } = string.Empty;
    public string? Email { get; set; }
    public string PreferredLanguage { get; set; } = "en";
    public string City { get; set; } = string.Empty;
    public WellnessGoal WellnessGoal { get; set; } = WellnessGoal.GeneralWellness;
    public string PreferredConsultationTime { get; set; } = string.Empty;
    public string? Message { get; set; }
    public LeadStatus Status { get; set; } = LeadStatus.New;

    // Marketing Attribution
    public Guid? LeadSourceId { get; set; }
    public LeadSource? LeadSource { get; set; }
    public string LeadSourceCode { get; set; } = "website";
    public string? LandingPage { get; set; }
    public string? Referrer { get; set; }
    public string? UtmSource { get; set; }
    public string? UtmMedium { get; set; }
    public string? UtmCampaign { get; set; }
    public string? UtmContent { get; set; }
    public string? UtmTerm { get; set; }
    public string? ProgramSlug { get; set; }

    public bool ConsentToContact { get; set; }
    public bool WhatsAppOptIn { get; set; }
    public bool IsDeleted { get; set; }

    public ICollection<LeadActivity> Activities { get; set; } = new List<LeadActivity>();
    public ICollection<LeadFollowUp> FollowUps { get; set; } = new List<LeadFollowUp>();
    public ICollection<Consultation> Consultations { get; set; } = new List<Consultation>();
    public ICollection<WellnessAssessment> Assessments { get; set; } = new List<WellnessAssessment>();
    public ICollection<ConsentRecord> ConsentRecords { get; set; } = new List<ConsentRecord>();
}

public class LeadActivity : BaseEntity
{
    public Guid LeadId { get; set; }
    public Lead Lead { get; set; } = null!;
    public LeadActivityType ActivityType { get; set; }
    public string Summary { get; set; } = string.Empty;
    public string? InternalNote { get; set; }
    public Guid? PerformedByUserId { get; set; }
    public string? PerformedByName { get; set; }
}

public class LeadFollowUp : BaseEntity
{
    public Guid LeadId { get; set; }
    public Lead Lead { get; set; } = null!;
    public DateTime ScheduledAtUtc { get; set; }
    public string? Topic { get; set; }
    public string? Outcome { get; set; }
    public bool IsCompleted { get; set; }
    public DateTime? CompletedAtUtc { get; set; }
    public Guid? AssignedToUserId { get; set; }
}

public class ConsentRecord : BaseEntity
{
    public Guid? LeadId { get; set; }
    public Lead? Lead { get; set; }
    public ConsentType ConsentType { get; set; }
    public bool Granted { get; set; }
    public string PolicyVersion { get; set; } = "2026.1";
    public string? IpHash { get; set; }
    public string? UserAgent { get; set; }
    public DateTime RecordedAtUtc { get; set; } = DateTime.UtcNow;
}
