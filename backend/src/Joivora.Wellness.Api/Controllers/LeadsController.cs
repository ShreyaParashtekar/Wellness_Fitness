using System.Security.Cryptography;
using System.Text;
using Joivora.Wellness.Application.Common;
using Joivora.Wellness.Application.DTOs;
using Joivora.Wellness.Application.Interfaces;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;

namespace Joivora.Wellness.Api.Controllers;

[ApiController]
[Route("api/v1/leads")]
public class LeadsController : ControllerBase
{
    private readonly ILeadService _leads;

    public LeadsController(ILeadService leads) => _leads = leads;

    [HttpPost]
    [EnableRateLimiting("PublicLeadLimit")]
    public async Task<ActionResult<ApiResponse<object>>> SubmitLead([FromBody] CreateLeadRequest request, CancellationToken ct)
    {
        var ip = HttpContext.Connection.RemoteIpAddress?.ToString() ?? "";
        var ipHash = Convert.ToHexStringLower(SHA256.HashData(Encoding.UTF8.GetBytes(ip)));
        var ua = Request.Headers.UserAgent.ToString();

        var created = await _leads.CreateLeadAsync(request, ipHash, ua, ct);
        // Never expose private lead records publicly; return only sanitized confirmation data
        return Ok(ApiResponse<object>.Ok(new
        {
            referenceId = created.Id,
            firstName = created.FullName.Split(' ')[0],
            wellnessGoal = created.WellnessGoal.ToString(),
            submittedAtUtc = created.CreatedAtUtc
        }, "Thank you! Your enquiry has been received."));
    }
}
