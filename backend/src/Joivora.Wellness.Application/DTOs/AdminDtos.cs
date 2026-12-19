using Joivora.Wellness.Domain.Enums;

namespace Joivora.Wellness.Application.DTOs;

public class DashboardOverviewDto
{
    public int TotalLeads { get; set; }
    public int TodaysLeads { get; set; }
    public int NewEnquiries { get; set; }
    public int PendingFollowUps { get; set; }
    public int ConsultationBookings { get; set; }
    public int ConvertedCustomers { get; set; }
    public double ConversionRatePercent { get; set; }
    public decimal TotalRevenueInr { get; set; }
    public bool PaymentsEnabled { get; set; }
    public IReadOnlyList<BreakdownMetricDto> LeadsBySource { get; set; } = Array.Empty<BreakdownMetricDto>();
    public IReadOnlyList<BreakdownMetricDto> LeadsByGoal { get; set; } = Array.Empty<BreakdownMetricDto>();
}

public class BreakdownMetricDto
{
    public string Label { get; set; } = string.Empty;
    public int Count { get; set; }
}

public class AuditLogDto
{
    public Guid Id { get; set; }
    public string ActorEmail { get; set; } = string.Empty;
    public string Action { get; set; } = string.Empty;
    public string EntityType { get; set; } = string.Empty;
    public string? EntityId { get; set; }
    public string? DetailsJson { get; set; }
    public string? IpAddress { get; set; }
    public DateTime CreatedAtUtc { get; set; }
}
