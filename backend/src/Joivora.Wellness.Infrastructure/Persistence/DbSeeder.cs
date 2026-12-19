using System.Text.Json;
using Joivora.Wellness.Domain.Entities;
using Joivora.Wellness.Infrastructure.Identity;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;

namespace Joivora.Wellness.Infrastructure.Persistence;

public static class DbSeeder
{
    public static async Task SeedAsync(WellnessDbContext db, UserManager<ApplicationUser> userManager, RoleManager<ApplicationRole> roleManager, IConfiguration config)
    {
        await db.Database.MigrateAsync();

        string[] roles = { "SuperAdmin", "Coach", "Coordinator" };
        foreach (var role in roles)
        {
            if (!await roleManager.RoleExistsAsync(role))
                await roleManager.CreateAsync(new ApplicationRole { Name = role, Description = $"{role} access" });
        }

        var adminEmail = config["AdminSeed:Email"] ?? "coach@example-wellness-demo.in";
        var adminPassword = config["AdminSeed:Password"] ?? "ChangeMe!Wellness2026";
        if (await userManager.FindByEmailAsync(adminEmail) is null)
        {
            var admin = new ApplicationUser
            {
                UserName = adminEmail,
                Email = adminEmail,
                FullName = "Lead Wellness Coach (Demo Admin)",
                EmailConfirmed = true
            };
            var res = await userManager.CreateAsync(admin, adminPassword);
            if (res.Succeeded)
                await userManager.AddToRolesAsync(admin, new[] { "SuperAdmin", "Coach" });
        }

        if (!await db.CoachProfiles.AnyAsync())
        {
            db.CoachProfiles.Add(new CoachProfile
            {
                DisplayName = "Coach Profile Name (Demo Placeholder)",
                Title = "Holistic Wellness, Nutrition & Lifestyle Coach",
                Introduction = "Welcome! Update this coach biography, credentials, and personal story directly from Admin Dashboard > Coach Profile before going live.",
                Philosophy = "Sustainable health is built through everyday routines—balanced home-cooked meals, mindful movement, restorative sleep, and compassionate accountability.",
                CoachingApproach = "Personalized 1-on-1 guidance tailored to your cultural food preferences, work schedule, and realistic lifestyle goals without extreme restrictions.",
                PersonalMission = "Helping individuals build lasting confidence, steady energy, and healthy habits that feel natural for life.",
                CertificationsJson = JsonSerializer.Serialize(new[]
                {
                    "Add verified certification #1 in Admin > Coach Profile",
                    "Add verified certification #2 in Admin > Coach Profile"
                }),
                PhotoUrl = "/images/coach-placeholder.jpg",
                IsPlaceholder = true
            });
        }

        if (!await db.WellnessPrograms.AnyAsync())
        {
            db.WellnessPrograms.AddRange(
                new WellnessProgram
                {
                    Slug = "healthy-weight-loss",
                    Title = "Healthy Weight Loss",
                    Category = "Weight Management",
                    ShortDescription = "Sustainable, non-restrictive fat loss through balanced Indian & global meals, mindful portions, and daily habit coaching.",
                    FullDescription = "A structured coaching program designed to help you lose excess weight steadily while nourishing your body with enjoyable everyday meals.",
                    BenefitsJson = JsonSerializer.Serialize(new[] { "Personalized meal framework", "Weekly 1-on-1 check-ins", "Habit & hydration coaching", "No crash diets" }),
                    IdealForJson = JsonSerializer.Serialize(new[] { "Busy professionals", "Post-pregnancy wellness", "Beginners seeking sustainable fat loss" }),
                    DurationText = "12 Weeks (Configurable)",
                    ImageUrl = "/images/program-weight-loss.jpg",
                    DisplayOrder = 1
                },
                new WellnessProgram
                {
                    Slug = "healthy-weight-gain",
                    Title = "Healthy Weight Gain",
                    Category = "Weight Management",
                    ShortDescription = "Wholesome, nutrient-dense nutrition and progressive strength habits to build healthy weight and vitality.",
                    FullDescription = "Designed for individuals looking to gain healthy weight and lean strength without relying on ultra-processed foods.",
                    BenefitsJson = JsonSerializer.Serialize(new[] { "Calorie-dense whole foods", "Digestive comfort focus", "Strength routine pairing", "Progress tracking" }),
                    IdealForJson = JsonSerializer.Serialize(new[] { "Naturally lean individuals", "Low appetite recovery", "Strength-building beginners" }),
                    DurationText = "12 Weeks (Configurable)",
                    ImageUrl = "/images/program-weight-gain.jpg",
                    DisplayOrder = 2
                },
                new WellnessProgram
                {
                    Slug = "fitness-and-strength",
                    Title = "Fitness and Strength",
                    Category = "Fitness Coaching",
                    ShortDescription = "Accessible home or gym movement routines focused on functional strength, mobility, stamina, and posture.",
                    FullDescription = "Build consistent movement habits matched to your current fitness level and daily routine.",
                    BenefitsJson = JsonSerializer.Serialize(new[] { "Home or gym plans", "Mobility & core stability", "Progressive weekly plans", "Form & habit accountability" }),
                    IdealForJson = JsonSerializer.Serialize(new[] { "Beginners", "Desk-bound professionals", "Energy & stamina seekers" }),
                    DurationText = "8–12 Weeks (Configurable)",
                    ImageUrl = "/images/program-fitness.jpg",
                    DisplayOrder = 3
                },
                new WellnessProgram
                {
                    Slug = "personalized-nutrition-guidance",
                    Title = "Personalized Nutrition Guidance",
                    Category = "Nutrition",
                    ShortDescription = "Practical nutrition education around balanced plates, protein adequacy, hydration, and mindful eating.",
                    FullDescription = "Learn how to structure everyday family meals for steady energy and nourishment.",
                    BenefitsJson = JsonSerializer.Serialize(new[] { "Culturally familiar meals", "Smart grocery guidance", "Mindful portion tools", "Ongoing Q&A support" }),
                    IdealForJson = JsonSerializer.Serialize(new[] { "Families & professionals", "Vegetarians & omnivores", "Habit learners" }),
                    DurationText = "8 Weeks (Configurable)",
                    ImageUrl = "/images/program-lifestyle.jpg",
                    DisplayOrder = 4
                },
                new WellnessProgram
                {
                    Slug = "healthy-lifestyle-coaching",
                    Title = "Healthy Lifestyle Coaching",
                    Category = "Lifestyle",
                    ShortDescription = "Whole-person routine coaching covering sleep hygiene, hydration, stress balance, and daily movement.",
                    FullDescription = "Transform daily habits into effortless rituals that support calmer mornings and deeper recovery.",
                    BenefitsJson = JsonSerializer.Serialize(new[] { "Sleep & recovery habits", "Stress-friendly routines", "Work-life rhythm tools", "Weekly reflection" }),
                    IdealForJson = JsonSerializer.Serialize(new[] { "High-stress schedules", "Irregular routines", "Holistic wellness seekers" }),
                    DurationText = "8 Weeks (Configurable)",
                    ImageUrl = "/images/hero-wellness.jpg",
                    DisplayOrder = 5
                },
                new WellnessProgram
                {
                    Slug = "sustainable-weight-management",
                    Title = "Sustainable Weight Management",
                    Category = "Maintenance",
                    ShortDescription = "Long-term weight stability and lifestyle mastery so your results last beyond any short-term plan.",
                    FullDescription = "Consolidate your healthy habits with flexible dining-out strategies, travel routines, and periodic check-ins.",
                    BenefitsJson = JsonSerializer.Serialize(new[] { "Maintenance roadmap", "Travel & festival strategies", "Bi-weekly accountability", "Confidence building" }),
                    IdealForJson = JsonSerializer.Serialize(new[] { "Weight-loss graduates", "Yo-yo diet recovery", "Long-term wellness" }),
                    DurationText = "Ongoing Monthly",
                    ImageUrl = "/images/program-weight-loss.jpg",
                    DisplayOrder = 6
                }
            );
        }

        if (!await db.AvailabilitySlots.AnyAsync())
        {
            foreach (var day in new[] { DayOfWeek.Monday, DayOfWeek.Tuesday, DayOfWeek.Wednesday, DayOfWeek.Thursday, DayOfWeek.Friday, DayOfWeek.Saturday })
            {
                db.AvailabilitySlots.Add(new AvailabilitySlot
                {
                    DayOfWeek = day,
                    StartTime = new TimeOnly(10, 0),
                    EndTime = new TimeOnly(18, 0),
                    SlotDurationMinutes = 30,
                    ConsultationFeeInr = 0,
                    IsActive = true
                });
            }
        }

        await db.SaveChangesAsync();
    }
}
