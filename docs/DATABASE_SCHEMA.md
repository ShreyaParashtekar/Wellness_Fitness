# PostgreSQL Database Schema & Entity Relationships

**ORM:** Entity Framework Core (Npgsql PostgreSQL provider)  
**Primary Key Strategy:** `uuid` (`Guid`) for domain entities, `timestamptz` for all timestamps (UTC).

---

## 1. Entity Relationship Overview

```
AspNetUsers (Identity) ───< AspNetUserRoles >─── AspNetRoles
       │
       ├── 1:1 ── CoachProfiles
       ├── 1:N ── AuditLogs
       └── 1:N ── LeadActivities / LeadFollowUps (AssignedTo)

LeadSources ───< Leads ───< LeadActivities
                   │   ├──< LeadFollowUps
                   │   ├──< WellnessAssessments
                   │   ├──< Consultations ───< Orders ───< Payments
                   │   └──< ConsentRecords                  ▲
                   │                                        │
WellnessPrograms ──┴──< Consultations                       Coupons
                   └──< Orders

AvailabilitySlots (Recurring / Date overrides / Holidays)
BlogCategories ───< Blogs
MediaFiles (Gallery & CMS uploads)
Testimonials (Consent-gated client stories)
Notifications (SMTP / WhatsApp Cloud API delivery log)
WebsiteSettings (Centralized Brand Config, SEO, Integrations, Toggles)
```

## 2. Core Tables & Indexes

| Table | Key Columns | Purpose & Constraints |
|---|---|---|
| `AspNetUsers` / `AspNetRoles` | `Id`, `Email`, `FullName`, `Role` | ASP.NET Core Identity (`SuperAdmin`, `Coach`, `Coordinator`) |
| `CoachProfiles` | `Id`, `DisplayName`, `Tagline`, `Bio`, `Philosophy`, `CertificationsJson`, `IsPlaceholder` | Admin-editable coach profile; avoids invented claims |
| `WellnessPrograms` | `Id`, `Slug` (unique), `Title`, `Category`, `ShortDescription`, `BenefitsJson`, `DurationText`, `IsPaidEnabled`, `PriceInr`, `DisplayOrder`, `IsPublished` | Public & paid wellness programs |
| `LeadSources` | `Id`, `Code` (unique), `Label` | Normalized attribution source catalog |
| `Leads` | `Id`, `FullName`, `MobileNumber`, `Email`, `PreferredLanguage`, `City`, `WellnessGoal`, `PreferredConsultationTime`, `Message`, `Status`, `LeadSourceCode`, `LandingPage`, `Referrer`, `UtmSource`, `UtmMedium`, `UtmCampaign`, `UtmContent`, `UtmTerm`, `ProgramSlug`, `CreatedAtUtc` | Core CRM pipeline; indexed on `(Status, CreatedAtUtc)`, `MobileNumber`, `UtmCampaign` |
| `LeadActivities` | `Id`, `LeadId`, `ActivityType`, `Summary`, `InternalNote`, `PerformedByUserId`, `CreatedAtUtc` | Timeline of notes, status changes, and WhatsApp outreach |
| `LeadFollowUps` | `Id`, `LeadId`, `ScheduledAtUtc`, `Outcome`, `IsCompleted`, `CompletedAtUtc` | Scheduled follow-ups and consultation outcomes |
| `Consultations` | `Id`, `LeadId`, `ProgramId`, `ConsultationType`, `ScheduledStartUtc`, `ScheduledEndUtc`, `Status`, `ManageTokenHash`, `FeeInr`, `IsPaid`, `Notes` | Unique partial index on `(ScheduledStartUtc)` WHERE `Status IN ('Confirmed','Rescheduled')` prevents double booking |
| `AvailabilitySlots` | `Id`, `DayOfWeek`, `SpecificDate`, `StartTime`, `EndTime`, `SlotDurationMinutes`, `IsHoliday`, `ConsultationFeeInr`, `IsActive` | Coach-configured working hours, holidays, and slot durations |
| `WellnessAssessments` | `Id`, `LeadId` (nullable), `PrimaryGoal`, `ActivityLevel`, `LifestyleRoutine`, `PreferredFormat`, `PreferredSchedule`, `PreferredLanguage`, `SummaryRecommendation`, `CreatedAtUtc` | Multi-step quiz submissions and summaries |
| `Testimonials` | `Id`, `ClientName`, `ProgramTag`, `Quote`, `JourneySummary`, `VideoUrl`, `BeforeImageUrl`, `AfterImageUrl`, `HasExplicitConsent`, `IsPublished` | Strictly consent-gated client stories |
| `Blogs` & `BlogCategories` | `Id`, `Slug` (unique), `CategoryId`, `Title`, `Excerpt`, `ContentMarkdown`, `CoverImageUrl`, `ReadTimeMinutes`, `IsPublished`, `PublishedAtUtc` | SEO wellness articles |
| `MediaFiles` | `Id`, `FileName`, `StoragePath`, `Category`, `AltText`, `MimeType`, `SizeBytes`, `IsPlaceholder` | Gallery and validated CMS uploads |
| `Orders`, `Payments`, `Coupons` | `Id`, `OrderNumber`, `RazorpayOrderId`, `RazorpayPaymentId`, `AmountInr`, `DiscountInr`, `Status`, `SignatureVerified` | Extensible monetization (disabled by default via `WebsiteSettings`) |
| `Notifications` | `Id`, `Channel` (`Email`/`WhatsApp`), `Recipient`, `TemplateName`, `Status`, `ProviderMessageId`, `ErrorMessage`, `CreatedAtUtc` | Delivery tracking for SMTP & WhatsApp Cloud API |
| `WebsiteSettings` | `Id`, `Key` (unique), `ValueJson`, `UpdatedAtUtc` | Centralized Brand Config, Contact, WhatsApp, SEO, Analytics, Feature Flags |
| `ConsentRecords` | `Id`, `LeadId`, `ConsentType`, `Granted`, `PolicyVersion`, `IpHash`, `UserAgent`, `RecordedAtUtc` | Verifiable consent audit trail |
| `AuditLogs` | `Id`, `ActorUserId`, `ActorEmail`, `Action`, `EntityType`, `EntityId`, `DetailsJson`, `IpAddress`, `CreatedAtUtc` | Immutable admin & security audit log |
