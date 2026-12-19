using Joivora.Wellness.Application.Common;
using Joivora.Wellness.Application.DTOs;

namespace Joivora.Wellness.Application.Interfaces;

public interface ILeadService
{
    Task<LeadDto> CreateLeadAsync(CreateLeadRequest request, string? ipHash, string? userAgent, CancellationToken ct);
    Task<PagedResult<LeadDto>> GetLeadsAsync(LeadFilterQuery query, CancellationToken ct);
    Task<LeadDto?> GetLeadByIdAsync(Guid id, CancellationToken ct);
    Task<LeadDto> UpdateStatusAsync(Guid id, UpdateLeadStatusRequest request, Guid? actorId, string actorEmail, CancellationToken ct);
    Task<LeadActivityDto> AddNoteAsync(Guid id, AddLeadNoteRequest request, Guid? actorId, string actorEmail, CancellationToken ct);
    Task<LeadFollowUpDto> ScheduleFollowUpAsync(Guid id, ScheduleFollowUpRequest request, Guid? actorId, string actorEmail, CancellationToken ct);
    Task<LeadFollowUpDto> RecordFollowUpOutcomeAsync(Guid leadId, Guid followUpId, RecordFollowUpOutcomeRequest request, Guid? actorId, string actorEmail, CancellationToken ct);
    Task<string> ExportLeadsCsvAsync(LeadFilterQuery query, CancellationToken ct);
    Task<DashboardOverviewDto> GetDashboardOverviewAsync(CancellationToken ct);
}

public interface IConsultationService
{
    Task<IReadOnlyList<AvailableSlotDto>> GetAvailableSlotsAsync(DateOnly date, CancellationToken ct);
    Task<ConsultationDto> BookConsultationAsync(CreateConsultationRequest request, string? ipHash, string? userAgent, CancellationToken ct);
    Task<ConsultationDto?> GetByTokenAsync(string token, CancellationToken ct);
    Task<ConsultationDto> RescheduleAsync(RescheduleConsultationRequest request, CancellationToken ct);
    Task<ConsultationDto> CancelAsync(CancelConsultationRequest request, CancellationToken ct);
    Task<IReadOnlyList<ConsultationDto>> GetAllConsultationsAsync(CancellationToken ct);
}

public interface IContentService
{
    Task<CoachProfileDto> GetCoachProfileAsync(CancellationToken ct);
    Task<CoachProfileDto> UpdateCoachProfileAsync(CoachProfileDto dto, Guid? actorId, string actorEmail, CancellationToken ct);
    Task<IReadOnlyList<WellnessProgramDto>> GetProgramsAsync(bool includeUnpublished, CancellationToken ct);
    Task<WellnessProgramDto?> GetProgramBySlugAsync(string slug, CancellationToken ct);
    Task<WellnessProgramDto> UpsertProgramAsync(WellnessProgramDto dto, Guid? actorId, string actorEmail, CancellationToken ct);
    Task<IReadOnlyList<TestimonialDto>> GetTestimonialsAsync(bool includeUnpublished, CancellationToken ct);
    Task<TestimonialDto> UpsertTestimonialAsync(TestimonialDto dto, Guid? actorId, string actorEmail, CancellationToken ct);
    Task<IReadOnlyList<BlogDto>> GetBlogsAsync(bool includeUnpublished, string? categorySlug, CancellationToken ct);
    Task<BlogDto?> GetBlogBySlugAsync(string slug, CancellationToken ct);
    Task<BlogDto> UpsertBlogAsync(BlogDto dto, Guid? actorId, string actorEmail, CancellationToken ct);
    Task<BrandConfigDto> GetBrandConfigAsync(CancellationToken ct);
    Task<BrandConfigDto> UpdateBrandConfigAsync(BrandConfigDto dto, Guid? actorId, string actorEmail, CancellationToken ct);
}

public interface ICommerceService
{
    Task<OrderDto> CreateOrderAsync(CreateOrderRequest request, CancellationToken ct);
    Task<PaymentSummaryDto> VerifyPaymentAsync(VerifyRazorpayPaymentRequest request, CancellationToken ct);
    Task<bool> ProcessWebhookAsync(string payload, string signatureHeader, CancellationToken ct);
    Task<IReadOnlyList<PaymentSummaryDto>> GetPaymentsAsync(CancellationToken ct);
}

public interface IEmailService
{
    Task SendLeadNotificationToCoachAsync(LeadDto lead, CancellationToken ct);
    Task SendLeadConfirmationToClientAsync(LeadDto lead, CancellationToken ct);
    Task SendConsultationConfirmationAsync(ConsultationDto consultation, string? email, string manageUrl, CancellationToken ct);
}

public interface IWhatsAppService
{
    Task SendTemplateOptInNotificationAsync(string mobileNumber, string templateName, IReadOnlyList<string> parameters, CancellationToken ct);
}

public interface IPaymentGatewayService
{
    bool IsConfigured { get; }
    Task<(string OrderId, string KeyId)> CreateOrderAsync(decimal amountInr, string receipt, CancellationToken ct);
    bool VerifyPaymentSignature(string orderId, string paymentId, string signature);
    bool VerifyWebhookSignature(string payload, string signatureHeader);
}

public interface IAuditService
{
    Task LogAsync(Guid? actorUserId, string actorEmail, string action, string entityType, string? entityId, object? details, string? ipAddress, CancellationToken ct);
    Task<PagedResult<AuditLogDto>> GetLogsAsync(int page, int pageSize, CancellationToken ct);
}
