using System.ComponentModel.DataAnnotations;
using Joivora.Wellness.Domain.Enums;

namespace Joivora.Wellness.Application.DTOs;

public class BmiCalculationRequest
{
    [Range(80, 250)]
    public double HeightCm { get; set; }

    [Range(20, 300)]
    public double WeightKg { get; set; }
}

public class BmiCalculationResult
{
    public double Bmi { get; set; }
    public string Category { get; set; } = string.Empty;
    public string EducationalNote { get; set; } = string.Empty;
    public string ScreeningDisclaimer { get; set; } =
        "BMI is a general screening measure for adults and does not independently determine body composition, health status, or diagnose medical conditions.";
}

public class SubmitAssessmentRequest
{
    public WellnessGoal PrimaryGoal { get; set; }
    [Required]
    public string ActivityLevel { get; set; } = string.Empty;
    [Required]
    public string LifestyleRoutine { get; set; } = string.Empty;
    [Required]
    public string PreferredFormat { get; set; } = string.Empty;
    [Required]
    public string PreferredSchedule { get; set; } = string.Empty;
    public string PreferredLanguage { get; set; } = "en";

    // Optional contact capture to request personalized guidance
    public string? FullName { get; set; }
    public string? MobileNumber { get; set; }
    public string? Email { get; set; }
    public string? City { get; set; }
    public bool ConsentToContact { get; set; }
    public bool WhatsAppOptIn { get; set; }
    public string? UtmSource { get; set; }
    public string? UtmCampaign { get; set; }
}

public class AssessmentResultDto
{
    public Guid AssessmentId { get; set; }
    public Guid? LeadId { get; set; }
    public WellnessGoal PrimaryGoal { get; set; }
    public string SummaryRecommendation { get; set; } = string.Empty;
    public string RecommendedProgramSlug { get; set; } = string.Empty;
    public string RecommendedProgramTitle { get; set; } = string.Empty;
}
