using Joivora.Wellness.Domain.Enums;

namespace Joivora.Wellness.Domain.Entities;

public class CoachProfile : BaseEntity
{
    public string DisplayName { get; set; } = "Coach Name (Placeholder)";
    public string Title { get; set; } = "Certified Wellness & Lifestyle Coach";
    public string Introduction { get; set; } = string.Empty;
    public string Philosophy { get; set; } = string.Empty;
    public string CoachingApproach { get; set; } = string.Empty;
    public string PersonalMission { get; set; } = string.Empty;
    public string CertificationsJson { get; set; } = "[]";
    public string PhotoUrl { get; set; } = "/images/coach-placeholder.png";
    public bool IsPlaceholder { get; set; } = true;
}

public class WellnessProgram : BaseEntity
{
    public string Slug { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string Category { get; set; } = string.Empty;
    public string ShortDescription { get; set; } = string.Empty;
    public string FullDescription { get; set; } = string.Empty;
    public string BenefitsJson { get; set; } = "[]";
    public string IdealForJson { get; set; } = "[]";
    public string DurationText { get; set; } = "12 Weeks";
    public string ImageUrl { get; set; } = string.Empty;
    public bool IsPaidEnabled { get; set; }
    public decimal? PriceInr { get; set; }
    public int DisplayOrder { get; set; }
    public bool IsPublished { get; set; } = true;
}

public class AvailabilitySlot : BaseEntity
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

public class Consultation : BaseEntity
{
    public Guid LeadId { get; set; }
    public Lead Lead { get; set; } = null!;
    public Guid? ProgramId { get; set; }
    public WellnessProgram? Program { get; set; }
    public string ConsultationType { get; set; } = "Discovery Consultation";
    public DateTime ScheduledStartUtc { get; set; }
    public DateTime ScheduledEndUtc { get; set; }
    public ConsultationStatus Status { get; set; } = ConsultationStatus.Confirmed;
    public string ManageTokenHash { get; set; } = string.Empty;
    public decimal FeeInr { get; set; }
    public bool IsPaid { get; set; }
    public string? MeetingLink { get; set; }
    public string? ClientNotes { get; set; }
    public string? CoachOutcomeNotes { get; set; }
}

public class WellnessAssessment : BaseEntity
{
    public Guid? LeadId { get; set; }
    public Lead? Lead { get; set; }
    public WellnessGoal PrimaryGoal { get; set; }
    public string ActivityLevel { get; set; } = string.Empty;
    public string LifestyleRoutine { get; set; } = string.Empty;
    public string PreferredFormat { get; set; } = string.Empty;
    public string PreferredSchedule { get; set; } = string.Empty;
    public string PreferredLanguage { get; set; } = "en";
    public string SummaryRecommendation { get; set; } = string.Empty;
    public string RecommendedProgramSlug { get; set; } = string.Empty;
}
