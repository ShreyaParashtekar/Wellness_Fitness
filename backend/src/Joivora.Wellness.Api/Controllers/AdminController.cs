using System.Security.Claims;
using System.Text;
using Joivora.Wellness.Application.Common;
using Joivora.Wellness.Application.DTOs;
using Joivora.Wellness.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Joivora.Wellness.Api.Controllers;

[ApiController]
[Authorize(Policy = "AdminOrCoach")]
[Route("api/v1/admin")]
public class AdminController : ControllerBase
{
    private readonly ILeadService _leads;
    private readonly IConsultationService _consultations;
    private readonly IContentService _content;
    private readonly IAuditService _audit;

    public AdminController(ILeadService leads, IConsultationService consultations, IContentService content, IAuditService audit)
    {
        _leads = leads;
        _consultations = consultations;
        _content = content;
        _audit = audit;
    }

    private (Guid? UserId, string Email) Actor()
    {
        var idStr = User.FindFirstValue(ClaimTypes.NameIdentifier);
        Guid? uid = Guid.TryParse(idStr, out var g) ? g : null;
        return (uid, User.FindFirstValue(ClaimTypes.Email) ?? "admin");
    }

    [HttpGet("overview")]
    public async Task<ActionResult<ApiResponse<DashboardOverviewDto>>> Overview(CancellationToken ct) =>
        Ok(ApiResponse<DashboardOverviewDto>.Ok(await _leads.GetDashboardOverviewAsync(ct)));

    [HttpGet("leads")]
    public async Task<ActionResult<ApiResponse<PagedResult<LeadDto>>>> GetLeads([FromQuery] LeadFilterQuery query, CancellationToken ct) =>
        Ok(ApiResponse<PagedResult<LeadDto>>.Ok(await _leads.GetLeadsAsync(query, ct)));

    [HttpGet("leads/{id:guid}")]
    public async Task<ActionResult<ApiResponse<LeadDto>>> GetLead(Guid id, CancellationToken ct)
    {
        var lead = await _leads.GetLeadByIdAsync(id, ct);
        return lead is null ? NotFound(ApiResponse<LeadDto>.Fail("Lead not found")) : Ok(ApiResponse<LeadDto>.Ok(lead));
    }

    [HttpPatch("leads/{id:guid}/status")]
    public async Task<ActionResult<ApiResponse<LeadDto>>> UpdateStatus(Guid id, [FromBody] UpdateLeadStatusRequest req, CancellationToken ct)
    {
        var (uid, email) = Actor();
        return Ok(ApiResponse<LeadDto>.Ok(await _leads.UpdateStatusAsync(id, req, uid, email, ct)));
    }

    [HttpPost("leads/{id:guid}/notes")]
    public async Task<ActionResult<ApiResponse<LeadActivityDto>>> AddNote(Guid id, [FromBody] AddLeadNoteRequest req, CancellationToken ct)
    {
        var (uid, email) = Actor();
        return Ok(ApiResponse<LeadActivityDto>.Ok(await _leads.AddNoteAsync(id, req, uid, email, ct)));
    }

    [HttpPost("leads/{id:guid}/follow-ups")]
    public async Task<ActionResult<ApiResponse<LeadFollowUpDto>>> ScheduleFollowUp(Guid id, [FromBody] ScheduleFollowUpRequest req, CancellationToken ct)
    {
        var (uid, email) = Actor();
        return Ok(ApiResponse<LeadFollowUpDto>.Ok(await _leads.ScheduleFollowUpAsync(id, req, uid, email, ct)));
    }

    [HttpPost("leads/{id:guid}/follow-ups/{followUpId:guid}/outcome")]
    public async Task<ActionResult<ApiResponse<LeadFollowUpDto>>> RecordOutcome(Guid id, Guid followUpId, [FromBody] RecordFollowUpOutcomeRequest req, CancellationToken ct)
    {
        var (uid, email) = Actor();
        return Ok(ApiResponse<LeadFollowUpDto>.Ok(await _leads.RecordFollowUpOutcomeAsync(id, followUpId, req, uid, email, ct)));
    }

    [HttpGet("leads/export")]
    public async Task<IActionResult> ExportCsv([FromQuery] LeadFilterQuery query, CancellationToken ct)
    {
        var (uid, email) = Actor();
        var csv = await _leads.ExportLeadsCsvAsync(query, ct);
        await _audit.LogAsync(uid, email, "LeadsExportedCsv", "Lead", null, query, HttpContext.Connection.RemoteIpAddress?.ToString(), ct);
        return File(Encoding.UTF8.GetBytes(csv), "text/csv", $"wellness-leads-{DateTime.UtcNow:yyyyMMdd}.csv");
    }

    [HttpGet("consultations")]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<ConsultationDto>>>> GetConsultations(CancellationToken ct) =>
        Ok(ApiResponse<IReadOnlyList<ConsultationDto>>.Ok(await _consultations.GetAllConsultationsAsync(ct)));

    [HttpPut("coach-profile")]
    public async Task<ActionResult<ApiResponse<CoachProfileDto>>> UpdateCoachProfile([FromBody] CoachProfileDto dto, CancellationToken ct)
    {
        var (uid, email) = Actor();
        return Ok(ApiResponse<CoachProfileDto>.Ok(await _content.UpdateCoachProfileAsync(dto, uid, email, ct)));
    }

    [HttpPut("programs")]
    public async Task<ActionResult<ApiResponse<WellnessProgramDto>>> UpsertProgram([FromBody] WellnessProgramDto dto, CancellationToken ct)
    {
        var (uid, email) = Actor();
        return Ok(ApiResponse<WellnessProgramDto>.Ok(await _content.UpsertProgramAsync(dto, uid, email, ct)));
    }

    [HttpPut("testimonials")]
    public async Task<ActionResult<ApiResponse<TestimonialDto>>> UpsertTestimonial([FromBody] TestimonialDto dto, CancellationToken ct)
    {
        var (uid, email) = Actor();
        return Ok(ApiResponse<TestimonialDto>.Ok(await _content.UpsertTestimonialAsync(dto, uid, email, ct)));
    }

    [HttpPut("blogs")]
    public async Task<ActionResult<ApiResponse<BlogDto>>> UpsertBlog([FromBody] BlogDto dto, CancellationToken ct)
    {
        var (uid, email) = Actor();
        return Ok(ApiResponse<BlogDto>.Ok(await _content.UpsertBlogAsync(dto, uid, email, ct)));
    }

    [HttpPut("brand-config")]
    public async Task<ActionResult<ApiResponse<BrandConfigDto>>> UpdateBrandConfig([FromBody] BrandConfigDto dto, CancellationToken ct)
    {
        var (uid, email) = Actor();
        return Ok(ApiResponse<BrandConfigDto>.Ok(await _content.UpdateBrandConfigAsync(dto, uid, email, ct)));
    }

    [HttpGet("audit-logs")]
    public async Task<ActionResult<ApiResponse<PagedResult<AuditLogDto>>>> AuditLogs([FromQuery] int page = 1, [FromQuery] int pageSize = 25, CancellationToken ct = default) =>
        Ok(ApiResponse<PagedResult<AuditLogDto>>.Ok(await _audit.GetLogsAsync(page, pageSize, ct)));
}
