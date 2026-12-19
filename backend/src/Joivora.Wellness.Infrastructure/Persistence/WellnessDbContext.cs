using Joivora.Wellness.Domain.Entities;
using Joivora.Wellness.Domain.Enums;
using Joivora.Wellness.Infrastructure.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace Joivora.Wellness.Infrastructure.Persistence;

public class WellnessDbContext : IdentityDbContext<ApplicationUser, ApplicationRole, Guid>
{
    public WellnessDbContext(DbContextOptions<WellnessDbContext> options) : base(options) { }

    public DbSet<CoachProfile> CoachProfiles => Set<CoachProfile>();
    public DbSet<WellnessProgram> WellnessPrograms => Set<WellnessProgram>();
    public DbSet<LeadSource> LeadSources => Set<LeadSource>();
    public DbSet<Lead> Leads => Set<Lead>();
    public DbSet<LeadActivity> LeadActivities => Set<LeadActivity>();
    public DbSet<LeadFollowUp> LeadFollowUps => Set<LeadFollowUp>();
    public DbSet<ConsentRecord> ConsentRecords => Set<ConsentRecord>();
    public DbSet<AvailabilitySlot> AvailabilitySlots => Set<AvailabilitySlot>();
    public DbSet<Consultation> Consultations => Set<Consultation>();
    public DbSet<WellnessAssessment> WellnessAssessments => Set<WellnessAssessment>();
    public DbSet<Testimonial> Testimonials => Set<Testimonial>();
    public DbSet<BlogCategory> BlogCategories => Set<BlogCategory>();
    public DbSet<Blog> Blogs => Set<Blog>();
    public DbSet<MediaFile> MediaFiles => Set<MediaFile>();
    public DbSet<Notification> Notifications => Set<Notification>();
    public DbSet<WebsiteSetting> WebsiteSettings => Set<WebsiteSetting>();
    public DbSet<AuditLog> AuditLogs => Set<AuditLog>();
    public DbSet<Coupon> Coupons => Set<Coupon>();
    public DbSet<Order> Orders => Set<Order>();
    public DbSet<Payment> Payments => Set<Payment>();

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);

        builder.Entity<WellnessProgram>(e =>
        {
            e.HasIndex(x => x.Slug).IsUnique();
            e.Property(x => x.PriceInr).HasPrecision(10, 2);
        });

        builder.Entity<LeadSource>(e =>
        {
            e.HasIndex(x => x.Code).IsUnique();
        });

        builder.Entity<Lead>(e =>
        {
            e.HasIndex(x => new { x.Status, x.CreatedAtUtc });
            e.HasIndex(x => x.MobileNumber);
            e.HasIndex(x => x.UtmCampaign);
            e.HasQueryFilter(x => !x.IsDeleted);
        });

        builder.Entity<Consultation>(e =>
        {
            // Prevent duplicate confirmed/rescheduled bookings on the exact same start slot
            e.HasIndex(x => x.ScheduledStartUtc)
                .IsUnique()
                .HasFilter("\"Status\" IN (1, 2)");
            e.HasIndex(x => x.ManageTokenHash);
            e.Property(x => x.FeeInr).HasPrecision(10, 2);
        });

        builder.Entity<AvailabilitySlot>(e =>
        {
            e.Property(x => x.ConsultationFeeInr).HasPrecision(10, 2);
        });

        builder.Entity<BlogCategory>(e => e.HasIndex(x => x.Slug).IsUnique());
        builder.Entity<Blog>(e => e.HasIndex(x => x.Slug).IsUnique());
        builder.Entity<WebsiteSetting>(e => e.HasIndex(x => x.Key).IsUnique());
        builder.Entity<Coupon>(e =>
        {
            e.HasIndex(x => x.Code).IsUnique();
            e.Property(x => x.DiscountValue).HasPrecision(10, 2);
            e.Property(x => x.MinOrderAmountInr).HasPrecision(10, 2);
        });
        builder.Entity<Order>(e =>
        {
            e.HasIndex(x => x.OrderNumber).IsUnique();
            e.Property(x => x.SubtotalInr).HasPrecision(10, 2);
            e.Property(x => x.DiscountInr).HasPrecision(10, 2);
            e.Property(x => x.TotalInr).HasPrecision(10, 2);
        });
        builder.Entity<Payment>(e =>
        {
            e.Property(x => x.AmountInr).HasPrecision(10, 2);
            e.Property(x => x.RefundedAmountInr).HasPrecision(10, 2);
        });
    }
}
