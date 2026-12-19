namespace Joivora.Wellness.Domain.Enums;

public enum LeadStatus
{
    New = 0,
    Contacted = 1,
    FollowUpRequired = 2,
    ConsultationBooked = 3,
    Converted = 4,
    NotInterested = 5,
    Closed = 6
}

public enum WellnessGoal
{
    WeightLoss = 0,
    WeightGain = 1,
    FitnessImprovement = 2,
    HealthyLifestyle = 3,
    NutritionGuidance = 4,
    GeneralWellness = 5
}

public enum ConsultationStatus
{
    PendingPayment = 0,
    Confirmed = 1,
    Rescheduled = 2,
    Completed = 3,
    Cancelled = 4,
    NoShow = 5
}

public enum PaymentStatus
{
    Created = 0,
    Authorized = 1,
    Captured = 2,
    Failed = 3,
    Refunded = 4
}

public enum OrderStatus
{
    Draft = 0,
    PendingPayment = 1,
    Paid = 2,
    Cancelled = 3,
    Refunded = 4
}

public enum ConsentType
{
    ContactAndPrivacy = 0,
    WhatsAppCommunication = 1,
    MarketingAnalytics = 2,
    HealthAssessmentProcessing = 3,
    TestimonialPublication = 4
}

public enum NotificationChannel
{
    Email = 0,
    WhatsApp = 1
}

public enum LeadActivityType
{
    LeadCreated = 0,
    StatusChanged = 1,
    NoteAdded = 2,
    FollowUpScheduled = 3,
    FollowUpCompleted = 4,
    WhatsAppInitiated = 5,
    ConsultationBooked = 6,
    ConsultationOutcome = 7
}
