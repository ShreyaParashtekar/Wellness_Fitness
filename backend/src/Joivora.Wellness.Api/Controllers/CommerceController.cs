using Joivora.Wellness.Application.Common;
using Joivora.Wellness.Application.DTOs;
using Joivora.Wellness.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Joivora.Wellness.Api.Controllers;

[ApiController]
[Route("api/v1/commerce")]
public class CommerceController : ControllerBase
{
    private readonly ICommerceService _commerce;

    public CommerceController(ICommerceService commerce) => _commerce = commerce;

    [HttpPost("orders")]
    public async Task<ActionResult<ApiResponse<OrderDto>>> CreateOrder([FromBody] CreateOrderRequest req, CancellationToken ct) =>
        Ok(ApiResponse<OrderDto>.Ok(await _commerce.CreateOrderAsync(req, ct)));

    [HttpPost("payments/verify")]
    public async Task<ActionResult<ApiResponse<PaymentSummaryDto>>> Verify([FromBody] VerifyRazorpayPaymentRequest req, CancellationToken ct) =>
        Ok(ApiResponse<PaymentSummaryDto>.Ok(await _commerce.VerifyPaymentAsync(req, ct)));

    [HttpPost("webhooks/razorpay")]
    public async Task<IActionResult> RazorpayWebhook(CancellationToken ct)
    {
        using var reader = new StreamReader(Request.Body);
        var payload = await reader.ReadToEndAsync(ct);
        var sig = Request.Headers["X-Razorpay-Signature"].ToString();
        var ok = await _commerce.ProcessWebhookAsync(payload, sig, ct);
        return ok ? Ok() : Unauthorized();
    }

    [Authorize(Policy = "AdminOrCoach")]
    [HttpGet("payments")]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<PaymentSummaryDto>>>> GetPayments(CancellationToken ct) =>
        Ok(ApiResponse<IReadOnlyList<PaymentSummaryDto>>.Ok(await _commerce.GetPaymentsAsync(ct)));
}
