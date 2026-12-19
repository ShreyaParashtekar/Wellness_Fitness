namespace Joivora.Wellness.Application.DTOs;

public class CoachProfileDto
{
    public Guid Id { get; set; }
    public string DisplayName { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string Introduction { get; set; } = string.Empty;
    public string Philosophy { get; set; } = string.Empty;
    public string CoachingApproach { get; set; } = string.Empty;
    public string PersonalMission { get; set; } = string.Empty;
    public IReadOnlyList<string> Certifications { get; set; } = Array.Empty<string>();
    public string PhotoUrl { get; set; } = string.Empty;
    public bool IsPlaceholder { get; set; }
}

public class WellnessProgramDto
{
    public Guid Id { get; set; }
    public string Slug { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string Category { get; set; } = string.Empty;
    public string ShortDescription { get; set; } = string.Empty;
    public string FullDescription { get; set; } = string.Empty;
    public IReadOnlyList<string> Benefits { get; set; } = Array.Empty<string>();
    public IReadOnlyList<string> IdealFor { get; set; } = Array.Empty<string>();
    public string DurationText { get; set; } = string.Empty;
    public string ImageUrl { get; set; } = string.Empty;
    public bool IsPaidEnabled { get; set; }
    public decimal? PriceInr { get; set; }
    public int DisplayOrder { get; set; }
    public bool IsPublished { get; set; }
}

public class TestimonialDto
{
    public Guid Id { get; set; }
    public string ClientName { get; set; } = string.Empty;
    public string ProgramTag { get; set; } = string.Empty;
    public string Quote { get; set; } = string.Empty;
    public string? JourneySummary { get; set; }
    public string? PhotoUrl { get; set; }
    public string? VideoUrl { get; set; }
    public string? BeforeImageUrl { get; set; }
    public string? AfterImageUrl { get; set; }
    public bool HasExplicitConsent { get; set; }
    public bool IsPublished { get; set; }
}

public class BlogDto
{
    public Guid Id { get; set; }
    public string Slug { get; set; } = string.Empty;
    public string CategorySlug { get; set; } = string.Empty;
    public string CategoryName { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string Excerpt { get; set; } = string.Empty;
    public string ContentMarkdown { get; set; } = string.Empty;
    public string CoverImageUrl { get; set; } = string.Empty;
    public int ReadTimeMinutes { get; set; }
    public string? MetaTitle { get; set; }
    public string? MetaDescription { get; set; }
    public bool IsPublished { get; set; }
    public DateTime? PublishedAtUtc { get; set; }
}

public class BrandConfigDto
{
    public string BrandName { get; set; } = "Aaravya Wellness Studio (Demo Brand)";
    public string Tagline { get; set; } = "Holistic Weight Management, Fitness & Lifestyle Coaching";
    public string PrimaryColor { get; set; } = "#244D3D";
    public string SecondaryColor { get; set; } = "#A8BFA3";
    public string BackgroundColor { get; set; } = "#F8F5ED";
    public string AccentColor { get; set; } = "#D8B58A";
    public string WhatsAppNumber { get; set; } = "919800000000";
    public string SupportEmail { get; set; } = "hello@example-wellness-demo.in";
    public string PhoneDisplay { get; set; } = "+91 98000 00000 (Demo)";
    public string CityAddress { get; set; } = "Bengaluru, India · Online Worldwide";
    public bool EcommerceEnabled { get; set; }
    public bool RazorpayConfigured { get; set; }
    public bool WhatsAppCloudApiConfigured { get; set; }
    public IReadOnlyList<string> SupportedLanguages { get; set; } = new[] { "en", "hi", "kn" };
    public string? Ga4MeasurementId { get; set; }
    public string? GtmContainerId { get; set; }
    public string? MetaPixelId { get; set; }
    public string? GoogleSiteVerification { get; set; }
}
