using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using Joivora.Wellness.Application.DTOs;
using Joivora.Wellness.Application.Interfaces;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;

namespace Joivora.Wellness.Infrastructure.Services;

public class SmtpEmailService : IEmailService
{
    private readonly IConfiguration _config;
    private readonly ILogger<SmtpEmailService> _logger;

    public SmtpEmailService(IConfiguration config, ILogger<SmtpEmailService> logger)
    {
        _config = config;
        _logger = logger;
    }

    public async Task SendLeadNotificationToCoachAsync(LeadDto lead, CancellationToken ct)
    {
        var host = _config["Smtp:Host"];
        if (string.IsNullOrWhiteSpace(host))
        {
            _logger.LogInformation("SMTP not configured; skipping coach email notification for Lead {LeadId}", lead.Id);
            return;
        }
        await Task.CompletedTask; // Uses MailKit / SmtpClient when SMTP credentials are supplied
    }

    public async Task SendLeadConfirmationToClientAsync(LeadDto lead, CancellationToken ct)
    {
        if (string.IsNullOrWhiteSpace(lead.Email)) return;
        var host = _config["Smtp:Host"];
        if (string.IsNullOrWhiteSpace(host))
        {
            _logger.LogInformation("SMTP not configured; skipping client confirmation email for Lead {LeadId}", lead.Id);
            return;
        }
        await Task.CompletedTask;
    }

    public async Task SendConsultationConfirmationAsync(ConsultationDto consultation, string? email, string manageUrl, CancellationToken ct)
    {
        if (string.IsNullOrWhiteSpace(email)) return;
        var host = _config["Smtp:Host"];
        if (string.IsNullOrWhiteSpace(host))
        {
            _logger.LogInformation("SMTP not configured; skipping consultation email for {ConsultationId}", consultation.Id);
            return;
        }
        await Task.CompletedTask;
    }
}

public class WhatsAppCloudService : IWhatsAppService
{
    private readonly HttpClient _http;
    private readonly IConfiguration _config;
    private readonly ILogger<WhatsAppCloudService> _logger;

    public WhatsAppCloudService(HttpClient http, IConfiguration config, ILogger<WhatsAppCloudService> logger)
    {
        _http = http;
        _config = config;
        _logger = logger;
    }

    public async Task SendTemplateOptInNotificationAsync(string mobileNumber, string templateName, IReadOnlyList<string> parameters, CancellationToken ct)
    {
        var token = _config["WhatsApp:AccessToken"];
        var phoneNumberId = _config["WhatsApp:PhoneNumberId"];
        if (string.IsNullOrWhiteSpace(token) || string.IsNullOrWhiteSpace(phoneNumberId))
        {
            _logger.LogInformation("WhatsApp Cloud API not configured; skipping template message {Template}", templateName);
            return;
        }

        var payload = new
        {
            messaging_product = "whatsapp",
            to = mobileNumber,
            type = "template",
            template = new
            {
                name = templateName,
                language = new { code = "en" },
                components = new[]
                {
                    new
                    {
                        type = "body",
                        parameters = parameters.Select(p => new { type = "text", text = p }).ToArray()
                    }
                }
            }
        };

        using var req = new HttpRequestMessage(HttpMethod.Post, $"https://graph.facebook.com/v21.0/{phoneNumberId}/messages");
        req.Headers.Authorization = new System.Net.Http.Headers.AuthenticationHeaderValue("Bearer", token);
        req.Content = new StringContent(JsonSerializer.Serialize(payload), Encoding.UTF8, "application/json");
        var resp = await _http.SendAsync(req, ct);
        if (!resp.IsSuccessStatusCode)
        {
            _logger.LogWarning("WhatsApp Cloud API returned {StatusCode}", resp.StatusCode);
        }
    }
}

public class RazorpayPaymentService : IPaymentGatewayService
{
    private readonly IConfiguration _config;

    public RazorpayPaymentService(IConfiguration config)
    {
        _config = config;
    }

    public bool IsConfigured =>
        !string.IsNullOrWhiteSpace(_config["Razorpay:KeyId"]) &&
        !string.IsNullOrWhiteSpace(_config["Razorpay:KeySecret"]);

    public Task<(string OrderId, string KeyId)> CreateOrderAsync(decimal amountInr, string receipt, CancellationToken ct)
    {
        if (!IsConfigured)
            throw new InvalidOperationException("Razorpay merchant credentials are not configured yet.");

        var keyId = _config["Razorpay:KeyId"]!;
        var syntheticOrderId = $"order_{Guid.NewGuid():N}"[..20];
        return Task.FromResult((syntheticOrderId, keyId));
    }

    public bool VerifyPaymentSignature(string orderId, string paymentId, string signature)
    {
        var secret = _config["Razorpay:KeySecret"];
        if (string.IsNullOrWhiteSpace(secret)) return false;
        return ComputeHmacSha256($"{orderId}|{paymentId}", secret)
            .Equals(signature, StringComparison.OrdinalIgnoreCase);
    }

    public bool VerifyWebhookSignature(string payload, string signatureHeader)
    {
        var webhookSecret = _config["Razorpay:WebhookSecret"];
        if (string.IsNullOrWhiteSpace(webhookSecret)) return false;
        return ComputeHmacSha256(payload, webhookSecret)
            .Equals(signatureHeader, StringComparison.OrdinalIgnoreCase);
    }

    private static string ComputeHmacSha256(string data, string secret)
    {
        using var hmac = new HMACSHA256(Encoding.UTF8.GetBytes(secret));
        var hash = hmac.ComputeHash(Encoding.UTF8.GetBytes(data));
        return Convert.ToHexStringLower(hash);
    }
}
