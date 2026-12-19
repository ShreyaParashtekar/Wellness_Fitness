import type { Metadata } from "next";
import React from "react";
import { ProgramDetailView } from "@/components/programs/ProgramDetailView";

export const metadata: Metadata = {
  title: "Nutrition and Lifestyle Coaching",
  description: "Holistic nutrition guidance, sleep hygiene, hydration, and everyday lifestyle habit coaching.",
};

export default function NutritionLifestylePage() {
  return (
    <ProgramDetailView
      eyebrow="Nutrition & Lifestyle"
      title="Nutrition & Lifestyle Coaching"
      subtitle="Bring calm structure to your meals, hydration, sleep, and daily energy with compassionate habit coaching designed for busy lives."
      imageUrl="/images/program-lifestyle.jpg"
      duration="8 Weeks (Configurable)"
      benefits={[
        "Practical balanced-plate education for everyday family cooking",
        "Evening wind-down and restorative sleep hygiene habits",
        "Afternoon energy and hydration rhythm tools",
        "Stress-resilient habit tracking with weekly coach support",
      ]}
      whoIsItFor={[
        "High-Stress Work Schedules",
        "Nutrition Clarity Seekers",
        "Irregular Sleep & Meal Timings",
      ]}
      weeklyStructure={[
        "Week 1: Routine audit across meals, sleep, hydration, and energy dips",
        "Weeks 2–4: Morning & mealtime anchors plus protein-fiber balance",
        "Weeks 5–8: Sleep optimization, mindful stress habits, and long-term maintenance",
      ]}
      leadSourceCode="program-nutrition-lifestyle"
      defaultGoal="NutritionGuidance"
      programSlug="personalized-nutrition-guidance"
    />
  );
}
