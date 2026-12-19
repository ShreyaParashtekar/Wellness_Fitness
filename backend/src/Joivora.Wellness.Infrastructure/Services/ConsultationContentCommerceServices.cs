using System.Text.Json;
using Joivora.Wellness.Application.DTOs;
using Joivora.Wellness.Application.Interfaces;
using Joivora.Wellness.Domain.Entities;
using Joivora.Wellness.Domain.Enums;
using Joivora.Wellness.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Joivora.Wellness.Infrastructure.Services;

public class ContentService : IContentService
{
    private readonly WellnessDbContext _db;
    private readonly IAuditService _audit;

    public ContentService(WellnessDbContext db, IAuditService audit)
    {
        _db = db;
        _audit = audit;
    }

    public async Task<CoachProfileDto> GetCoachProfileAsync(CancellationToken ct)
    {
        var profile = await _db.CoachProfiles.AsNoTracking().FirstOrDefaultAsync(ct) ?? new CoachProfile();
        return new CoachProfileDto
        {
            Id = profile.Id,
            DisplayName = profile.DisplayName,
            Title = profile.Title,
            Introduction = profile.Introduction,
            Philosophy = profile.Philosophy,
            CoachingApproach = profile.CoachingApproach,
            PersonalMission = profile.PersonalMission,
            Certifications = JsonSerializer.Deserialize<List<string>>(profile.CertificationsJson) ?? new(),
            PhotoUrl = profile.PhotoUrl,
            IsPlaceholder = profile.IsPlaceholder
        };
    }

    public async Task<CoachProfileDto> UpdateCoachProfileAsync(CoachProfileDto dto, Guid? actorId, string actorEmail, CancellationToken ct)
    {
        var profile = await _db.CoachProfiles.FirstOrDefaultAsync(ct);
        if (profile is null)
        {
            profile = new CoachProfile();
            _db.CoachProfiles.Add(profile);
        }

        profile.DisplayName = dto.DisplayName;
        profile.Title = dto.Title;
        profile.Introduction = dto.Introduction;
        profile.Philosophy = dto.Philosophy;
        profile.CoachingApproach = dto.CoachingApproach;
        profile.PersonalMission = dto.PersonalMission;
        profile.CertificationsJson = JsonSerializer.Serialize(dto.Certifications);
        profile.PhotoUrl = dto.PhotoUrl;
        profile.IsPlaceholder = dto.IsPlaceholder;
        profile.UpdatedAtUtc = DateTime.UtcNow;

        await _db.SaveChangesAsync(ct);
        await _audit.LogAsync(actorId, actorEmail, "CoachProfileUpdated", nameof(CoachProfile), profile.Id.ToString(), null, null, ct);
        return await GetCoachProfileAsync(ct);
    }

    public async Task<IReadOnlyList<WellnessProgramDto>> GetProgramsAsync(bool includeUnpublished, CancellationToken ct)
    {
        var query = _db.WellnessPrograms.AsNoTracking();
        if (!includeUnpublished) query = query.Where(p => p.IsPublished);
        var rows = await query.OrderBy(p => p.DisplayOrder).ToListAsync(ct);
        return rows.Select(MapProgram).ToList();
    }

    public async Task<WellnessProgramDto?> GetProgramBySlugAsync(string slug, CancellationToken ct)
    {
        var p = await _db.WellnessPrograms.AsNoTracking().FirstOrDefaultAsync(x => x.Slug == slug, ct);
        return p is null ? null : MapProgram(p);
    }

    public async Task<WellnessProgramDto> UpsertProgramAsync(WellnessProgramDto dto, Guid? actorId, string actorEmail, CancellationToken ct)
    {
        var entity = await _db.WellnessPrograms.FirstOrDefaultAsync(x => x.Id == dto.Id || x.Slug == dto.Slug, ct);
        if (entity is null)
        {
            entity = new WellnessProgram { Slug = dto.Slug };
            _db.WellnessPrograms.Add(entity);
        }
        entity.Title = dto.Title;
        entity.Category = dto.Category;
        entity.ShortDescription = dto.ShortDescription;
        entity.FullDescription = dto.FullDescription;
        entity.BenefitsJson = JsonSerializer.Serialize(dto.Benefits);
        entity.IdealForJson = JsonSerializer.Serialize(dto.IdealFor);
        entity.DurationText = dto.DurationText;
        entity.ImageUrl = dto.ImageUrl;
        entity.IsPaidEnabled = dto.IsPaidEnabled;
        entity.PriceInr = dto.PriceInr;
        entity.DisplayOrder = dto.DisplayOrder;
        entity.IsPublished = dto.IsPublished;
        entity.UpdatedAtUtc = DateTime.UtcNow;

        await _db.SaveChangesAsync(ct);
        await _audit.LogAsync(actorId, actorEmail, "ProgramUpserted", nameof(WellnessProgram), entity.Id.ToString(), new { entity.Slug }, null, ct);
        return MapProgram(entity);
    }

    public async Task<IReadOnlyList<TestimonialDto>> GetTestimonialsAsync(bool includeUnpublished, CancellationToken ct)
    {
        var query = _db.Testimonials.AsNoTracking();
        if (!includeUnpublished) query = query.Where(x => x.IsPublished && x.HasExplicitConsent);
        var list = await query.OrderBy(x => x.DisplayOrder).ToListAsync(ct);
        return list.Select(x => new TestimonialDto
        {
            Id = x.Id,
            ClientName = x.ClientName,
            ProgramTag = x.ProgramTag,
            Quote = x.Quote,
            JourneySummary = x.JourneySummary,
            PhotoUrl = x.PhotoUrl,
            VideoUrl = x.VideoUrl,
            BeforeImageUrl = x.BeforeImageUrl,
            AfterImageUrl = x.AfterImageUrl,
            HasExplicitConsent = x.HasExplicitConsent,
            IsPublished = x.IsPublished
        }).ToList();
    }

    public async Task<TestimonialDto> UpsertTestimonialAsync(TestimonialDto dto, Guid? actorId, string actorEmail, CancellationToken ct)
    {
        var entity = await _db.Testimonials.FirstOrDefaultAsync(x => x.Id == dto.Id, ct);
        if (entity is null)
        {
            entity = new Testimonial();
            _db.Testimonials.Add(entity);
        }
        entity.ClientName = dto.ClientName;
        entity.ProgramTag = dto.ProgramTag;
        entity.Quote = dto.Quote;
        entity.JourneySummary = dto.JourneySummary;
        entity.PhotoUrl = dto.PhotoUrl;
        entity.VideoUrl = dto.VideoUrl;
        entity.BeforeImageUrl = dto.BeforeImageUrl;
        entity.AfterImageUrl = dto.AfterImageUrl;
        entity.HasExplicitConsent = dto.HasExplicitConsent;
        entity.IsPublished = dto.HasExplicitConsent && dto.IsPublished;
        entity.UpdatedAtUtc = DateTime.UtcNow;

        await _db.SaveChangesAsync(ct);
        await _audit.LogAsync(actorId, actorEmail, "TestimonialUpserted", nameof(Testimonial), entity.Id.ToString(), null, null, ct);
        dto.Id = entity.Id;
        dto.IsPublished = entity.IsPublished;
        return dto;
    }

    public async Task<IReadOnlyList<BlogDto>> GetBlogsAsync(bool includeUnpublished, string? categorySlug, CancellationToken ct)
    {
        var query = _db.Blogs.AsNoTracking().Include(x => x.Category).AsQueryable();
        if (!includeUnpublished) query = query.Where(x => x.IsPublished);
        if (!string.IsNullOrWhiteSpace(categorySlug)) query = query.Where(x => x.Category.Slug == categorySlug);
        var list = await query.OrderByDescending(x => x.PublishedAtUtc ?? x.CreatedAtUtc).ToListAsync(ct);
        return list.Select(MapBlog).ToList();
    }

    public async Task<BlogDto?> GetBlogBySlugAsync(string slug, CancellationToken ct)
    {
        var b = await _db.Blogs.AsNoTracking().Include(x => x.Category).FirstOrDefaultAsync(x => x.Slug == slug, ct);
        return b is null ? null : MapBlog(b);
    }

    public async Task<BlogDto> UpsertBlogAsync(BlogDto dto, Guid? actorId, string actorEmail, CancellationToken ct)
    {
        var category = await _db.BlogCategories.FirstOrDefaultAsync(c => c.Slug == dto.CategorySlug, ct)
            ?? new BlogCategory { Slug = dto.CategorySlug, Name = string.IsNullOrWhiteSpace(dto.CategoryName) ? dto.CategorySlug : dto.CategoryName };
        if (category.CreatedAtUtc == default) _db.BlogCategories.Add(category);

        var entity = await _db.Blogs.FirstOrDefaultAsync(x => x.Id == dto.Id || x.Slug == dto.Slug, ct);
        if (entity is null)
        {
            entity = new Blog { Slug = dto.Slug, Category = category };
            _db.Blogs.Add(entity);
        }
        entity.Title = dto.Title;
        entity.Excerpt = dto.Excerpt;
        entity.ContentMarkdown = dto.ContentMarkdown;
        entity.CoverImageUrl = dto.CoverImageUrl;
        entity.ReadTimeMinutes = dto.ReadTimeMinutes;
        entity.MetaTitle = dto.MetaTitle;
        entity.MetaDescription = dto.MetaDescription;
        entity.IsPublished = dto.IsPublished;
        entity.PublishedAtUtc = dto.IsPublished ? (dto.PublishedAtUtc ?? DateTime.UtcNow) : null;
        entity.UpdatedAtUtc = DateTime.UtcNow;

        await _db.SaveChangesAsync(ct);
        await _audit.LogAsync(actorId, actorEmail, "BlogUpserted", nameof(Blog), entity.Id.ToString(), new { entity.Slug }, null, ct);
        return (await GetBlogBySlugAsync(entity.Slug, ct))!;
    }

    public async Task<BrandConfigDto> GetBrandConfigAsync(CancellationToken ct)
    {
        var setting = await _db.WebsiteSettings.AsNoTracking().FirstOrDefaultAsync(x => x.Key == "brand_config", ct);
        if (setting is null) return new BrandConfigDto();
        return JsonSerializer.Deserialize<BrandConfigDto>(setting.ValueJson) ?? new BrandConfigDto();
    }

    public async Task<BrandConfigDto> UpdateBrandConfigAsync(BrandConfigDto dto, Guid? actorId, string actorEmail, CancellationToken ct)
    {
        var setting = await _db.WebsiteSettings.FirstOrDefaultAsync(x => x.Key == "brand_config", ct);
        if (setting is null)
        {
            setting = new WebsiteSetting { Key = "brand_config", Category = "brand" };
            _db.WebsiteSettings.Add(setting);
        }
        setting.ValueJson = JsonSerializer.Serialize(dto);
        setting.UpdatedAtUtc = DateTime.UtcNow;
        await _db.SaveChangesAsync(ct);
        await _audit.LogAsync(actorId, actorEmail, "BrandConfigUpdated", nameof(WebsiteSetting), setting.Id.ToString(), null, null, ct);
        return dto;
    }

    private static WellnessProgramDto MapProgram(WellnessProgram p) => new()
    {
        Id = p.Id,
        Slug = p.Slug,
        Title = p.Title,
        Category = p.Category,
        ShortDescription = p.ShortDescription,
        FullDescription = p.FullDescription,
        Benefits = JsonSerializer.Deserialize<List<string>>(p.BenefitsJson) ?? new(),
        IdealFor = JsonSerializer.Deserialize<List<string>>(p.IdealForJson) ?? new(),
        DurationText = p.DurationText,
        ImageUrl = p.ImageUrl,
        IsPaidEnabled = p.IsPaidEnabled,
        PriceInr = p.PriceInr,
        DisplayOrder = p.DisplayOrder,
        IsPublished = p.IsPublished
    };

    private static BlogDto MapBlog(Blog b) => new()
    {
        Id = b.Id,
        Slug = b.Slug,
        CategorySlug = b.Category.Slug,
        CategoryName = b.Category.Name,
        Title = b.Title,
        Excerpt = b.Excerpt,
        ContentMarkdown = b.ContentMarkdown,
        CoverImageUrl = b.CoverImageUrl,
        ReadTimeMinutes = b.ReadTimeMinutes,
        MetaTitle = b.MetaTitle,
        MetaDescription = b.MetaDescription,
        IsPublished = b.IsPublished,
        PublishedAtUtc = b.PublishedAtUtc
    };
}

public class CommerceService : ICommerceService
{
    private readonly WellnessDbContext _db;
    private readonly IPaymentGatewayService _gateway;

    public CommerceService(WellnessDbContext db, IPaymentGatewayService gateway)
    {
        _db = db;
        _gateway = gateway;
    }

    public async Task<OrderDto> CreateOrderAsync(CreateOrderRequest req, CancellationToken ct)
    {
        if (!_gateway.IsConfigured)
            throw new InvalidOperationException("Online payments are disabled until Razorpay merchant credentials are configured.");

        decimal subtotal = 0m;
        if (req.ProgramId.HasValue)
        {
            var program = await _db.WellnessPrograms.FindAsync(new object[] { req.ProgramId.Value }, ct)
                ?? throw new KeyNotFoundException("Program not found.");
            if (!program.IsPaidEnabled || !program.PriceInr.HasValue)
                throw new InvalidOperationException("Selected program is not enabled for online checkout.");
            subtotal = program.PriceInr.Value;
        }

        decimal discount = 0m;
        Guid? couponId = null;
        if (!string.IsNullOrWhiteSpace(req.CouponCode))
        {
            var coupon = await _db.Coupons.FirstOrDefaultAsync(c => c.Code == req.CouponCode && c.IsActive, ct);
            if (coupon is not null && (!coupon.ExpiresAtUtc.HasValue || coupon.ExpiresAtUtc > DateTime.UtcNow) && subtotal >= coupon.MinOrderAmountInr)
            {
                couponId = coupon.Id;
                discount = coupon.DiscountType == "percentage"
                    ? Math.Round(subtotal * (coupon.DiscountValue / 100m), 2)
                    : Math.Min(subtotal, coupon.DiscountValue);
            }
        }

        var total = Math.Max(0m, subtotal - discount);
        var orderNumber = $"JW-{DateTime.UtcNow:yyyyMMdd}-{Guid.NewGuid():N}"[..20].ToUpperInvariant();
        var (razorpayOrderId, keyId) = await _gateway.CreateOrderAsync(total, orderNumber, ct);

        var order = new Order
        {
            OrderNumber = orderNumber,
            LeadId = req.LeadId,
            ProgramId = req.ProgramId,
            ConsultationId = req.ConsultationId,
            CouponId = couponId,
            SubtotalInr = subtotal,
            DiscountInr = discount,
            TotalInr = total,
            Status = OrderStatus.PendingPayment,
            RazorpayOrderId = razorpayOrderId
        };
        _db.Orders.Add(order);
        await _db.SaveChangesAsync(ct);

        return new OrderDto
        {
            Id = order.Id,
            OrderNumber = order.OrderNumber,
            SubtotalInr = order.SubtotalInr,
            DiscountInr = order.DiscountInr,
            TotalInr = order.TotalInr,
            Status = order.Status,
            RazorpayOrderId = order.RazorpayOrderId,
            RazorpayKeyId = keyId
        };
    }

    public async Task<PaymentSummaryDto> VerifyPaymentAsync(VerifyRazorpayPaymentRequest req, CancellationToken ct)
    {
        var order = await _db.Orders.FirstOrDefaultAsync(x => x.RazorpayOrderId == req.RazorpayOrderId, ct)
            ?? throw new KeyNotFoundException("Order not found.");

        var valid = _gateway.VerifyPaymentSignature(req.RazorpayOrderId, req.RazorpayPaymentId, req.RazorpaySignature);
        if (!valid)
            throw new InvalidOperationException("Payment signature verification failed.");

        order.Status = OrderStatus.Paid;
        var payment = new Payment
        {
            OrderId = order.Id,
            ProviderOrderId = req.RazorpayOrderId,
            ProviderPaymentId = req.RazorpayPaymentId,
            AmountInr = order.TotalInr,
            Status = PaymentStatus.Captured,
            SignatureVerified = true,
            ReceiptNumber = $"RCPT-{order.OrderNumber}"
        };
        _db.Payments.Add(payment);
        await _db.SaveChangesAsync(ct);

        return new PaymentSummaryDto
        {
            Id = payment.Id,
            OrderNumber = order.OrderNumber,
            AmountInr = payment.AmountInr,
            Status = payment.Status,
            SignatureVerified = payment.SignatureVerified,
            ReceiptNumber = payment.ReceiptNumber,
            CreatedAtUtc = payment.CreatedAtUtc
        };
    }

    public Task<bool> ProcessWebhookAsync(string payload, string signatureHeader, CancellationToken ct)
    {
        var valid = _gateway.VerifyWebhookSignature(payload, signatureHeader);
        return Task.FromResult(valid);
    }

    public async Task<IReadOnlyList<PaymentSummaryDto>> GetPaymentsAsync(CancellationToken ct)
    {
        return await _db.Payments.AsNoTracking().Include(x => x.Order)
            .OrderByDescending(x => x.CreatedAtUtc)
            .Select(x => new PaymentSummaryDto
            {
                Id = x.Id,
                OrderNumber = x.Order.OrderNumber,
                AmountInr = x.AmountInr,
                Status = x.Status,
                SignatureVerified = x.SignatureVerified,
                ReceiptNumber = x.ReceiptNumber,
                CreatedAtUtc = x.CreatedAtUtc
            }).ToListAsync(ct);
    }
}
