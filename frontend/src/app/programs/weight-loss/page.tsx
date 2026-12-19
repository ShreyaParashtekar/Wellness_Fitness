import type { Metadata } from "next";
import React from "react";
import { ProgramDetailView } from "@/components/programs/ProgramDetailView";

export const metadata: Metadata = {
  title: "Weight Loss Program",
  description: "Sustainable, non-restrictive healthy weight loss coaching tailored to Indian and global home meals.",
};

export default function WeightLossProgramPage() {
  return (
    <ProgramDetailView
      eyebrow="Weight Management"
      title="Healthy Weight Loss Program"
      subtitle="Build steady, sustainable fat loss without starvation, extreme rules, or abandoning your family's favourite home-cooked meals."
      imageUrl="/images/program-weight-loss.jpg"
      duration="12 Weeks (Configurable)"
      benefits={[
        "Personalized nutrition framework centered around local, everyday ingredients",
        "Weekly 1-on-1 check-ins and habit refinements with your coach",
        "Practical portion guidance, hydration tracking, and mindful eating habits",
        "Flexible strategies for festivals, travel, and dining out",
      ]}
      whoIsItFor={[
        "Busy Professionals",
        "Post-Pregnancy Wellness Rebuild",
        "Sustainable Habit Seekers",
        "Vegetarian & Non-Vegetarian Households",
      ]}
      weeklyStructure={[
        "Week 1: Lifestyle & food routine assessment plus realistic habit anchors",
        "Weeks 2–4: Balanced plate mastery, hydration cadence, and gentle daily movement",
        "Weeks 5–10: Energy optimization, strength habits, and restaurant/travel confidence",
        "Weeks 11–12: Long-term maintenance roadmap so progress lasts",
      ]}
      leadSourceCode="program-weight-loss"
      defaultGoal="WeightLoss"
      programSlug="healthy-weight-loss"
    />
  );
}
