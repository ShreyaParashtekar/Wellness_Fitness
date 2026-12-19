using Joivora.Wellness.Application.DTOs;
using Joivora.Wellness.Domain.Enums;

namespace Joivora.Wellness.Application.Services;

public static class BmiCalculatorService
{
    public static BmiCalculationResult Calculate(BmiCalculationRequest request)
    {
        var heightMeters = request.HeightCm / 100.0;
        var rawBmi = request.WeightKg / (heightMeters * heightMeters);
        var bmi = Math.Round(rawBmi, 1, MidpointRounding.AwayFromZero);

        var (category, note) = bmi switch
        {
            < 18.5 => (
                "Underweight Range",
                "Values below 18.5 fall in the general adult underweight screening category. A balanced nutrient-dense nutrition and strength plan can help support healthy weight gain."
            ),
            < 25.0 => (
                "Healthy Weight Range",
                "Values between 18.5 and 24.9 fall in the standard adult healthy range. Focus on sustainable energy, strength, sleep, and balanced nutrition habits."
            ),
            < 30.0 => (
                "Overweight Range",
                "Values between 25.0 and 29.9 fall in the general adult overweight screening category. Gradual lifestyle shifts in daily movement, protein balance, and recovery are recommended."
            ),
            _ => (
                "Obesity Screening Range",
                "Values of 30.0 and above fall in the general obesity screening category. Personalized, sustainable habit coaching paired with qualified medical guidance where appropriate can help."
            )
        };

        return new BmiCalculationResult
        {
            Bmi = bmi,
            Category = category,
            EducationalNote = note
        };
    }
}

public static class AssessmentEvaluatorService
{
    public static (string Summary, string ProgramSlug, string ProgramTitle) Evaluate(SubmitAssessmentRequest request)
    {
        var (slug, title, focus) = request.PrimaryGoal switch
        {
            WellnessGoal.WeightLoss => (
                "healthy-weight-loss",
                "Healthy Weight Loss",
                "sustainable calorie balance, satiating home-cooked meals, steady habit tracking, and gentle daily activity without crash dieting"
            ),
            WellnessGoal.WeightGain => (
                "healthy-weight-gain",
                "Healthy Weight Gain",
                "nutrient-dense wholesome meals, progressive resistance training, and digestive & recovery support for lean vitality"
            ),
            WellnessGoal.FitnessImprovement => (
                "fitness-and-strength",
                "Fitness and Strength",
                "structured strength and mobility sessions tailored to your current fitness level and daily schedule"
            ),
            WellnessGoal.NutritionGuidance => (
                "personalized-nutrition-guidance",
                "Personalized Nutrition Guidance",
                "practical Indian & global meal planning, hydration cadence, and mindful eating routines"
            ),
            WellnessGoal.HealthyLifestyle => (
                "healthy-lifestyle-coaching",
                "Healthy Lifestyle Coaching",
                "sleep hygiene, stress resilience, consistent movement, and sustainable daily wellness rituals"
            ),
            _ => (
                "sustainable-weight-management",
                "Sustainable Weight Management",
                "long-term habit maintenance, balanced nourishment, and ongoing coach accountability"
            )
        };

        var summary =
            $"Based on your focus on {title} with a '{request.ActivityLevel}' activity profile and '{request.LifestyleRoutine}' routine, " +
            $"we recommend a {request.PreferredFormat} coaching structure centered on {focus}. " +
            $"A 1-on-1 discovery consultation during your preferred {request.PreferredSchedule} window can help customize your first 4-week roadmap.";

        return (summary, slug, title);
    }
}
