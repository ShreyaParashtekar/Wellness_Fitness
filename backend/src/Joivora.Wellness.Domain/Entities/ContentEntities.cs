using Joivora.Wellness.Domain.Enums;

namespace Joivora.Wellness.Domain.Entities;

public class Testimonial : BaseEntity
{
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
    public int DisplayOrder { get; set; }
}

public class BlogCategory : BaseEntity
{
    public string Slug { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public ICollection<Blog> Blogs { get; set; } = new List<Blog>();
}

public class Blog : BaseEntity
{
    public string Slug { get; set; } = string.Empty;
    public Guid CategoryId { get; set; }
    public BlogCategory Category { get; set; } = null!;
    public string Title { get; set; } = string.Empty;
    public string Excerpt { get; set; } = string.Empty;
    public string ContentMarkdown { get; set; } = string.Empty;
    public string CoverImageUrl { get; set; } = string.Empty;
    public int ReadTimeMinutes { get; set; } = 5;
    public string? MetaTitle { get; set; }
    public string? MetaDescription { get; set; }
    public bool IsPublished { get; set; } = true;
    public DateTime? PublishedAtUtc { get; set; }
}

public class MediaFile : BaseEntity
{
    public string FileName { get; set; } = string.Empty;
    public string StoragePath { get; set; } = string.Empty;
    public string Category { get; set; } = "gallery";
    public string AltText { get; set; } = string.Empty;
    public string MimeType { get; set; } = "image/png";
    public long SizeBytes { get; set; }
    public bool IsPlaceholder { get; set; }
}

public class Notification : BaseEntity
{
    public NotificationChannel Channel { get; set; }
    public string Recipient { get; set; } = string.Empty;
    public string TemplateName { get; set; } = string.Empty;
    public string PayloadPreview { get; set; } = string.Empty;
    public string Status { get; set; } = "Queued";
    public string? ProviderMessageId { get; set; }
    public string? ErrorMessage { get; set; }
}

public class WebsiteSetting : BaseEntity
{
    public string Key { get; set; } = string.Empty;
    public string ValueJson { get; set; } = "{}";
    public string Category { get; set; } = "brand";
}

public class AuditLog : BaseEntity
{
    public Guid? ActorUserId { get; set; }
    public string ActorEmail { get; set; } = "system";
    public string Action { get; set; } = string.Empty;
    public string EntityType { get; set; } = string.Empty;
    public string? EntityId { get; set; }
    public string? DetailsJson { get; set; }
    public string? IpAddress { get; set; }
}
