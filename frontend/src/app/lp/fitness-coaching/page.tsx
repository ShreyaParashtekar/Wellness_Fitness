import type { Metadata } from "next";
import React from "react";
import { CampaignLandingView } from "@/components/programs/CampaignLandingView";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Fitness Coaching",
  description: "Personalized home or gym fitness and strength coaching for busy schedules.",
};

export default function FitnessLandingPage() {
  return (
    <CampaignLandingView
      campaignTag="Fitness Coaching"
      headline="Feel Stronger, More Mobile & Energetic in Just 25 Minutes a Day."
      subheadline="Beginner-friendly and progressive strength coaching you can follow from home or the gym, paired with practical daily hydration and recovery habits."
      imageUrl="/images/program-fitness.jpg"
      benefits={[
        "Custom movement schedules built around your workday",
        "Posture, core strength, and joint-friendly progressions",
        "Consistent weekly check-ins to help habits stick",
        "Balanced recovery and protein guidance",
      ]}
      leadSourceCode="lp-fitness-coaching"
      defaultGoal="FitnessImprovement"
      programSlug="fitness-and-strength"
    />
  );
}
