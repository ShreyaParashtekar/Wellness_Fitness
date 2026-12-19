using Joivora.Wellness.Domain.Enums;

namespace Joivora.Wellness.Domain.Entities;

public class Coupon : BaseEntity
{
    public string Code { get; set; } = string.Empty;
    public string DiscountType { get; set; } = "percentage"; // percentage | flat
    public decimal DiscountValue { get; set; }
    public decimal MinOrderAmountInr { get; set; }
    public int? MaxRedemptions { get; set; }
    public int CurrentRedemptions { get; set; }
    public DateTime? ExpiresAtUtc { get; set; }
    public bool IsActive { get; set; } = true;
}

public class Order : BaseEntity
{
    public string OrderNumber { get; set; } = string.Empty;
    public Guid LeadId { get; set; }
    public Lead Lead { get; set; } = null!;
    public Guid? ProgramId { get; set; }
    public WellnessProgram? Program { get; set; }
    public Guid? ConsultationId { get; set; }
    public Consultation? Consultation { get; set; }
    public Guid? CouponId { get; set; }
    public Coupon? Coupon { get; set; }
    public decimal SubtotalInr { get; set; }
    public decimal DiscountInr { get; set; }
    public decimal TotalInr { get; set; }
    public OrderStatus Status { get; set; } = OrderStatus.PendingPayment;
    public string? RazorpayOrderId { get; set; }
    public ICollection<Payment> Payments { get; set; } = new List<Payment>();
}

public class Payment : BaseEntity
{
    public Guid OrderId { get; set; }
    public Order Order { get; set; } = null!;
    public string Provider { get; set; } = "Razorpay";
    public string? ProviderOrderId { get; set; }
    public string? ProviderPaymentId { get; set; }
    public decimal AmountInr { get; set; }
    public string Currency { get; set; } = "INR";
    public PaymentStatus Status { get; set; } = PaymentStatus.Created;
    public bool SignatureVerified { get; set; }
    public string? ReceiptNumber { get; set; }
    public string? RefundId { get; set; }
    public decimal? RefundedAmountInr { get; set; }
}
