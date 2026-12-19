using System.ComponentModel.DataAnnotations;
using Joivora.Wellness.Domain.Enums;

namespace Joivora.Wellness.Application.DTOs;

public class CreateOrderRequest
{
    [Required]
    public Guid LeadId { get; set; }
    public Guid? ProgramId { get; set; }
    public Guid? ConsultationId { get; set; }
    public string? CouponCode { get; set; }
}

public class OrderDto
{
    public Guid Id { get; set; }
    public string OrderNumber { get; set; } = string.Empty;
    public decimal SubtotalInr { get; set; }
    public decimal DiscountInr { get; set; }
    public decimal TotalInr { get; set; }
    public OrderStatus Status { get; set; }
    public string? RazorpayOrderId { get; set; }
    public string? RazorpayKeyId { get; set; }
}

public class VerifyRazorpayPaymentRequest
{
    [Required]
    public string RazorpayOrderId { get; set; } = string.Empty;
    [Required]
    public string RazorpayPaymentId { get; set; } = string.Empty;
    [Required]
    public string RazorpaySignature { get; set; } = string.Empty;
}

public class PaymentSummaryDto
{
    public Guid Id { get; set; }
    public string OrderNumber { get; set; } = string.Empty;
    public decimal AmountInr { get; set; }
    public PaymentStatus Status { get; set; }
    public bool SignatureVerified { get; set; }
    public string? ReceiptNumber { get; set; }
    public DateTime CreatedAtUtc { get; set; }
}
