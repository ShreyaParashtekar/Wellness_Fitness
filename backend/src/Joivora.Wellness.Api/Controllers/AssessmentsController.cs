using Joivora.Wellness.Application.Common;
using Joivora.Wellness.Application.DTOs;
using Joivora.Wellness.Application.Interfaces;
using Joivora.Wellness.Application.Services;
using Joivora.Wellness.Domain.Entities;
using Joivora.Wellness.Infrastructure.Persistence;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;

namespace Joivora.Wellness.Api.Controllers;

[ApiController]
[Route("api/v1/tools")]
public class AssessmentsController : ControllerBase
{
    private readonly WellnessDbContext _db;
    private readonly ILeadService _leads;

    public AssessmentsController(WellnessDbContext db, ILeadService leads)
    {
        _db = db;
        _leads = leads;
    }

    [HttpPost("bmi")]
    public ActionResult<ApiResponse<BmiCalculationResult>> CalculateBmi([FromBody] BmiCalculationRequest req) =>
        Ok(ApiResponse<BmiCalculationResult>.Ok(BmiCalculatorService.Calculate(req)));

    [HttpPost("assessment")]
    [EnableRateLimiting("PublicLeadLimit")]
    public async Task<ActionResult<ApiResponse<AssessmentResultDto>>> SubmitAssessment([FromBody] SubmitAssessmentRequest req, CancellationToken ct)
    {
        var (summary, slug, title) = AssessmentEvaluatorService.Evaluate(req);
        Guid? leadId = null;

        if (!string.IsNullOrWhiteSpace(req.FullName) && !string.IsNullOrWhiteSpace(req.MobileNumber) && req.ConsentToContact)
        {
            var lead = await _leads.CreateLeadAsync(new CreateLeadRequest
            {
                FullName = req.FullName,
                MobileNumber = req.MobileNumber,
                Email = req.Email,
                City = req.City ?? "Not specified",
                PreferredLanguage = req.PreferredLanguage,
                WellnessGoal = req.PrimaryGoal,
                PreferredConsultationTime = req.PreferredSchedule,
                ConsentToContact = req.ConsentToContact,
                WhatsAppOptIn = req.WhatsAppOptIn,
                LeadSourceCode = "wellness-assessment",
                UtmSource = req.UtmSource,
                UtmCampaign = req.UtmCampaign,
                ProgramSlug = slug
            }, null, Request.Headers.UserAgent.ToString(), ct);
            leadId = lead.Id;
        }

        var entity = new WellnessAssessment
        {
            LeadId = leadId,
            PrimaryGoal = req.PrimaryGoal,
            ActivityLevel = req.ActivityLevel,
            LifestyleRoutine = req.LifestyleRoutine,
            PreferredFormat = req.PreferredFormat,
            PreferredSchedule = req.PreferredSchedule,
            PreferredLanguage = req.PreferredLanguage,
            SummaryRecommendation = summary,
            RecommendedProgramSlug = slug
        };
        _db.WellnessAssessments.Add(entity);
        await _db.SaveChangesAsync(ct);

        return Ok(ApiResponse<AssessmentResultDto>.Ok(new AssessmentResultDto
        {
            AssessmentId = entity.Id,
            LeadId = leadId,
            PrimaryGoal = req.PrimaryGoal,
            SummaryRecommendation = summary,
            RecommendedProgramSlug = slug,
            RecommendedProgramTitle = title
        }));
    }
}
