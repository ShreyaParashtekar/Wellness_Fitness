import type { Metadata } from "next";
import React from "react";
import { ProgramDetailView } from "@/components/programs/ProgramDetailView";

export const metadata: Metadata = {
  title: "Weight Gain Program",
  description: "Wholesome, nutrient-dense weight gain and strength coaching for steady vitality and lean mass.",
};

export default function WeightGainProgramPage() {
  return (
    <ProgramDetailView
      eyebrow="Weight Management"
      title="Healthy Weight Gain Program"
      subtitle="Nourish your body toward healthy weight, stamina, and lean strength using wholesome, digestion-friendly foods and progressive movement."
      imageUrl="/images/program-weight-gain.jpg"
      duration="12 Weeks (Configurable)"
      benefits={[
        "Nutrient-dense smoothies, snacks, and calorie-smart meal additions",
        "Digestive comfort and consistent appetite timing strategies",
        "Progressive strength & resistance guidance for lean vitality",
        "Weekly 1-on-1 coach reviews without ultra-processed fillers",
      ]}
      whoIsItFor={[
        "Naturally Lean Individuals",
        "Low Appetite & Busy Schedules",
        "Strength & Stamina Builders",
      ]}
      weeklyStructure={[
        "Week 1: Daily intake, digestion, and energy baseline review",
        "Weeks 2–5: Nutrient-dense meal layering and protein-rich snacks",
        "Weeks 6–10: Paired strength training progression and sleep recovery",
        "Weeks 11–12: Sustainable maintenance routine",
      ]}
      leadSourceCode="program-weight-gain"
      defaultGoal="WeightGain"
      programSlug="healthy-weight-gain"
    />
  );
}
