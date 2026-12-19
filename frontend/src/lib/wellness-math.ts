import type { WellnessGoal } from "@/types/wellness";

export interface BmiResult {
  bmi: number;
  category: "Underweight Range" | "Healthy Weight Range" | "Overweight Range" | "Obesity Screening Range";
  educationalNote: string;
  screeningDisclaimer: string;
  indicatorPercent: number;
}

export function calculateBmi(heightCm: number, weightKg: number): BmiResult {
  if (!Number.isFinite(heightCm) || !Number.isFinite(weightKg) || heightCm < 80 || heightCm > 250 || weightKg < 20 || weightKg > 300) {
    throw new Error("Please enter a valid adult height (80–250 cm) and weight (20–300 kg).");
  }

  const heightMeters = heightCm / 100;
  const raw = weightKg / (heightMeters * heightMeters);
  const bmi = Math.round(raw * 10) / 10;

  let category: BmiResult["category"] = "Healthy Weight Range";
  let educationalNote =
    "Values between 18.5 and 24.9 fall in the standard adult healthy screening range. Focus on balanced nutrition, strength, restorative sleep, and sustainable daily routines.";

  if (bmi < 18.5) {
    category = "Underweight Range";
    educationalNote =
      "Values below 18.5 fall in the general adult underweight screening category. A balanced nutrient-dense nutrition and strength plan can support healthy weight and vitality.";
  } else if (bmi >= 25 && bmi < 30) {
    category = "Overweight Range";
    educationalNote =
      "Values between 25.0 and 29.9 fall in the general adult overweight screening category. Gradual, sustainable shifts in everyday meals, daily movement, and sleep recovery can help.";
  } else if (bmi >= 30) {
    category = "Obesity Screening Range";
    educationalNote =
      "Values of 30.0 and above fall in the general adult obesity screening category. Compassionate, structured habit coaching paired with qualified medical guidance where appropriate is recommended.";
  }

  // Clamp gauge between BMI 14 and 40
  const indicatorPercent = Math.max(4, Math.min(96, ((bmi - 14) / (40 - 14)) * 100));

  return {
    bmi,
    category,
    educationalNote,
    screeningDisclaimer:
      "BMI is a general screening measure for adults and does not independently determine body composition, overall health, or diagnose medical conditions. Consult a qualified healthcare provider for medical advice.",
    indicatorPercent,
  };
}

export interface AssessmentInput {
  primaryGoal: WellnessGoal;
  activityLevel: string;
  lifestyleRoutine: string;
  preferredFormat: string;
  preferredSchedule: string;
}

export function evaluateAssessment(input: AssessmentInput) {
  const map: Record<WellnessGoal, { slug: string; routeSlug: string; title: string; focus: string }> = {
    WeightLoss: {
      slug: "healthy-weight-loss",
      routeSlug: "/programs/weight-loss",
      title: "Healthy Weight Loss",
      focus: "sustainable calorie balance, satiating home-cooked meals, steady habit tracking, and gentle daily activity without crash dieting",
    },
    WeightGain: {
      slug: "healthy-weight-gain",
      routeSlug: "/programs/weight-gain",
      title: "Healthy Weight Gain",
      focus: "nutrient-dense wholesome meals, progressive resistance training, and digestive & recovery support for lean vitality",
    },
    FitnessImprovement: {
      slug: "fitness-and-strength",
      routeSlug: "/programs/fitness-coaching",
      title: "Fitness and Strength",
      focus: "structured strength and mobility sessions tailored to your current fitness level and daily schedule",
    },
    NutritionGuidance: {
      slug: "personalized-nutrition-guidance",
      routeSlug: "/programs/nutrition-lifestyle",
      title: "Personalized Nutrition Guidance",
      focus: "practical Indian & global meal planning, hydration cadence, and mindful eating routines",
    },
    HealthyLifestyle: {
      slug: "healthy-lifestyle-coaching",
      routeSlug: "/programs/nutrition-lifestyle",
      title: "Healthy Lifestyle Coaching",
      focus: "sleep hygiene, stress resilience, consistent movement, and sustainable daily wellness rituals",
    },
    GeneralWellness: {
      slug: "sustainable-weight-management",
      routeSlug: "/programs",
      title: "Sustainable Weight Management",
      focus: "long-term habit maintenance, balanced nourishment, and ongoing coach accountability",
    },
  };

  const match = map[input.primaryGoal] ?? map.GeneralWellness;
  const summaryRecommendation = `Based on your focus on ${match.title} with a "${input.activityLevel}" activity level and "${input.lifestyleRoutine}" routine, a ${input.preferredFormat} format emphasizing ${match.focus} fits best. We can personalize your initial 4-week roadmap during a ${input.preferredSchedule} consultation.`;

  return {
    recommendedProgramSlug: match.slug,
    recommendedProgramRoute: match.routeSlug,
    recommendedProgramTitle: match.title,
    summaryRecommendation,
  };
}

export function buildWhatsAppUrl(phoneNumber: string, message: string): string {
  const digits = phoneNumber.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
