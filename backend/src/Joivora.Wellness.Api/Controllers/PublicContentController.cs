using Joivora.Wellness.Application.Common;
using Joivora.Wellness.Application.DTOs;
using Joivora.Wellness.Application.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace Joivora.Wellness.Api.Controllers;

[ApiController]
[Route("api/v1/public")]
public class PublicContentController : ControllerBase
{
    private readonly IContentService _content;

    public PublicContentController(IContentService content) => _content = content;

    [HttpGet("brand-config")]
    public async Task<ActionResult<ApiResponse<BrandConfigDto>>> GetBrandConfig(CancellationToken ct) =>
        Ok(ApiResponse<BrandConfigDto>.Ok(await _content.GetBrandConfigAsync(ct)));

    [HttpGet("coach-profile")]
    public async Task<ActionResult<ApiResponse<CoachProfileDto>>> GetCoachProfile(CancellationToken ct) =>
        Ok(ApiResponse<CoachProfileDto>.Ok(await _content.GetCoachProfileAsync(ct)));

    [HttpGet("programs")]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<WellnessProgramDto>>>> GetPrograms(CancellationToken ct) =>
        Ok(ApiResponse<IReadOnlyList<WellnessProgramDto>>.Ok(await _content.GetProgramsAsync(false, ct)));

    [HttpGet("programs/{slug}")]
    public async Task<ActionResult<ApiResponse<WellnessProgramDto>>> GetProgram(string slug, CancellationToken ct)
    {
        var item = await _content.GetProgramBySlugAsync(slug, ct);
        return item is null ? NotFound(ApiResponse<WellnessProgramDto>.Fail("Program not found")) : Ok(ApiResponse<WellnessProgramDto>.Ok(item));
    }

    [HttpGet("testimonials")]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<TestimonialDto>>>> GetTestimonials(CancellationToken ct) =>
        Ok(ApiResponse<IReadOnlyList<TestimonialDto>>.Ok(await _content.GetTestimonialsAsync(false, ct)));

    [HttpGet("blogs")]
    public async Task<ActionResult<ApiResponse<IReadOnlyList<BlogDto>>>> GetBlogs([FromQuery] string? category, CancellationToken ct) =>
        Ok(ApiResponse<IReadOnlyList<BlogDto>>.Ok(await _content.GetBlogsAsync(false, category, ct)));

    [HttpGet("blogs/{slug}")]
    public async Task<ActionResult<ApiResponse<BlogDto>>> GetBlog(string slug, CancellationToken ct)
    {
        var blog = await _content.GetBlogBySlugAsync(slug, ct);
        return blog is null ? NotFound(ApiResponse<BlogDto>.Fail("Article not found")) : Ok(ApiResponse<BlogDto>.Ok(blog));
    }
}
