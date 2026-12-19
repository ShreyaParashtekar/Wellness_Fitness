import type { Metadata } from "next";
import React from "react";
import { CampaignLandingView } from "@/components/programs/CampaignLandingView";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Weight Gain Coaching",
  description: "Nourishing, wholesome weight gain coaching to build healthy weight, stamina, and confidence.",
};

export default function WeightGainLandingPage() {
  return (
    <CampaignLandingView
      campaignTag="Weight Gain Coaching"
      headline="Build Healthy Weight, Strength & Steady Daily Energy Naturally."
      subheadline="A digestive-friendly, nutrient-dense nutrition and strength coaching plan designed for individuals looking to gain healthy weight sustainably."
      imageUrl="/images/program-weight-gain.jpg"
      benefits={[
        "Wholesome, calorie-smart smoothies, meals, and snacks",
        "Strength & resistance habits matched to your energy level",
        "Gentle focus on appetite rhythm and digestive comfort",
        "1-on-1 accountability from your dedicated wellness coach",
      ]}
      leadSourceCode="lp-weight-gain-coaching"
      defaultGoal="WeightGain"
      programSlug="healthy-weight-gain"
    />
  );
}
