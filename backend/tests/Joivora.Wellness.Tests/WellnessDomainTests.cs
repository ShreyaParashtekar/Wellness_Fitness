using Joivora.Wellness.Application.DTOs;
using Joivora.Wellness.Application.Services;
using Joivora.Wellness.Domain.Enums;
using Xunit;

namespace Joivora.Wellness.Tests;

public class WellnessDomainTests
{
    [Theory]
    [InlineData(170, 50, 17.3, "Underweight Range")]
    [InlineData(165, 60, 22.0, "Healthy Weight Range")]
    [InlineData(175, 82, 26.8, "Overweight Range")]
    [InlineData(160, 82, 32.0, "Obesity Screening Range")]
    public void BmiCalculator_ComputesAccurateValueAndCategory(double heightCm, double weightKg, double expectedBmi, string expectedCategory)
    {
        var result = BmiCalculatorService.Calculate(new BmiCalculationRequest
        {
            HeightCm = heightCm,
            WeightKg = weightKg
        });

        Assert.Equal(expectedBmi, result.Bmi);
        Assert.Equal(expectedCategory, result.Category);
        Assert.Contains("screening measure", result.ScreeningDisclaimer, StringComparison.OrdinalIgnoreCase);
    }

    [Fact]
    public void AssessmentEvaluator_RecommendsExpectedProgramSlug()
    {
        var (_, slug, title) = AssessmentEvaluatorService.Evaluate(new SubmitAssessmentRequest
        {
            PrimaryGoal = WellnessGoal.WeightGain,
            ActivityLevel = "Light",
            LifestyleRoutine = "Busy work schedule",
            PreferredFormat = "1-on-1 Online",
            PreferredSchedule = "Evening"
        });

        Assert.Equal("healthy-weight-gain", slug);
        Assert.Equal("Healthy Weight Gain", title);
    }
}
