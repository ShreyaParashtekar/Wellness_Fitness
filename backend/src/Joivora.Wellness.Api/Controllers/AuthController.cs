using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Joivora.Wellness.Application.Common;
using Joivora.Wellness.Application.Interfaces;
using Joivora.Wellness.Infrastructure.Identity;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;

namespace Joivora.Wellness.Api.Controllers;

[ApiController]
[Route("api/v1/auth")]
public class AuthController : ControllerBase
{
    private readonly UserManager<ApplicationUser> _userManager;
    private readonly SignInManager<ApplicationUser> _signInManager;
    private readonly IConfiguration _config;
    private readonly IAuditService _audit;

    public AuthController(
        UserManager<ApplicationUser> userManager,
        SignInManager<ApplicationUser> signInManager,
        IConfiguration config,
        IAuditService audit)
    {
        _userManager = userManager;
        _signInManager = signInManager;
        _config = config;
        _audit = audit;
    }

    public record LoginRequest(string Email, string Password);
    public record AuthResult(string Token, string Email, string FullName, IReadOnlyList<string> Roles);

    [HttpPost("login")]
    public async Task<ActionResult<ApiResponse<AuthResult>>> Login([FromBody] LoginRequest req, CancellationToken ct)
    {
        var user = await _userManager.FindByEmailAsync(req.Email.Trim());
        if (user is null || !user.IsActive)
            return Unauthorized(ApiResponse<AuthResult>.Fail("Invalid credentials."));

        var check = await _signInManager.CheckPasswordSignInAsync(user, req.Password, lockoutOnFailure: true);
        if (!check.Succeeded)
            return Unauthorized(ApiResponse<AuthResult>.Fail("Invalid credentials or account locked."));

        var roles = await _userManager.GetRolesAsync(user);
        var claims = new List<Claim>
        {
            new(JwtRegisteredClaimNames.Sub, user.Id.ToString()),
            new(JwtRegisteredClaimNames.Email, user.Email ?? ""),
            new(ClaimTypes.NameIdentifier, user.Id.ToString()),
            new(ClaimTypes.Email, user.Email ?? ""),
            new("fullName", user.FullName)
        };
        claims.AddRange(roles.Select(r => new Claim(ClaimTypes.Role, r)));

        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_config["Jwt:SigningKey"] ?? "CHANGE_THIS_DEV_ONLY_SIGNING_KEY_32CHARS_MIN!"));
        var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);
        var expiry = DateTime.UtcNow.AddMinutes(int.TryParse(_config["Jwt:ExpiryMinutes"], out var m) ? m : 480);

        var token = new JwtSecurityToken(
            issuer: _config["Jwt:Issuer"] ?? "Joivora.Wellness.Api",
            audience: _config["Jwt:Audience"] ?? "Joivora.Wellness.Frontend",
            claims: claims,
            expires: expiry,
            signingCredentials: creds);

        var jwt = new JwtSecurityTokenHandler().WriteToken(token);
        await _audit.LogAsync(user.Id, user.Email ?? "", "AdminLogin", "User", user.Id.ToString(), null, HttpContext.Connection.RemoteIpAddress?.ToString(), ct);

        return Ok(ApiResponse<AuthResult>.Ok(new AuthResult(jwt, user.Email ?? "", user.FullName, roles.ToList())));
    }

    [Authorize(Policy = "AdminOrCoach")]
    [HttpGet("me")]
    public ActionResult<ApiResponse<object>> Me()
    {
        return Ok(ApiResponse<object>.Ok(new
        {
            UserId = User.FindFirstValue(ClaimTypes.NameIdentifier),
            Email = User.FindFirstValue(ClaimTypes.Email),
            FullName = User.FindFirstValue("fullName"),
            Roles = User.FindAll(ClaimTypes.Role).Select(c => c.Value).ToList()
        }));
    }
}
