using System.Security.Cryptography;
using System.Text;
using Joivora.Wellness.Application.Common;
using Joivora.Wellness.Application.DTOs;
using Joivora.Wellness.Application.Interfaces;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;

namespace Joivora.Wellness.Api.Controllers;

[ApiController]
[Route("api/v1/consultations")]
public class ConsultationsController : ControllerBase
{
    private readonly IConsultationService _service;

    public ConsultationsController(IConsultationService service) => _service = service;

    [HttpGet("slots")]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<AvailableSlotDto>>>> GetSlots([FromQuery] DateOnly date, CancellationToken ct) =>
        Ok(ApiResponse<IReadOnlyList<AvailableSlotDto>>.Ok(await _service.GetAvailableSlotsAsync(date, ct)));

    [HttpPost]
    [EnableRateLimiting("PublicLeadLimit")]
    public async Task<ActionResult<ApiResponse<ConsultationDto>>> Book([FromBody] CreateConsultationRequest req, CancellationToken ct)
    {
        var ip = HttpContext.Connection.RemoteIpAddress?.ToString() ?? "";
        var ipHash = Convert.ToHexStringLower(SHA256.HashData(Encoding.UTF8.GetBytes(ip)));
        var result = await _service.BookConsultationAsync(req, ipHash, Request.Headers.UserAgent.ToString(), ct);
        return Ok(ApiResponse<ConsultationDto>.Ok(result, "Consultation confirmed!"));
    }

    [HttpGet("manage")]
    public async Task<ActionResult<ApiResponse<ConsultationDto>>> ManageLookup([FromQuery] string token, CancellationToken ct)
    {
        var item = await _service.GetByTokenAsync(token, ct);
        return item is null ? NotFound(ApiResponse<ConsultationDto>.Fail("Booking not found.")) : Ok(ApiResponse<ConsultationDto>.Ok(item));
    }

    [HttpPost("reschedule")]
    public async Task<ActionResult<ApiResponse<ConsultationDto>>> Reschedule([FromBody] RescheduleConsultationRequest req, CancellationToken ct) =>
        Ok(ApiResponse<ConsultationDto>.Ok(await _service.RescheduleAsync(req, ct), "Consultation rescheduled."));

    [HttpPost("cancel")]
    public async Task<ActionResult<ApiResponse<ConsultationDto>>> Cancel([FromBody] CancelConsultationRequest req, CancellationToken ct) =>
        Ok(ApiResponse<ConsultationDto>.Ok(await _service.CancelAsync(req, ct), "Consultation cancelled."));
}
