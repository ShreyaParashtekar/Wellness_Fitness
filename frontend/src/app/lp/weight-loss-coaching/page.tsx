import type { Metadata } from "next";
import React from "react";
import { CampaignLandingView } from "@/components/programs/CampaignLandingView";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Weight Loss Coaching",
  description: "Personalized sustainable weight loss coaching designed for real home meals and busy schedules.",
};

export default function WeightLossLandingPage() {
  return (
    <CampaignLandingView
      campaignTag="Weight Loss Coaching"
      headline="Sustainable Weight Loss Built Around Real Home-Cooked Meals."
      subheadline="Work 1-on-1 with a dedicated female wellness coach to lose excess weight steadily without crash diets, food guilt, or exhausting routines."
      imageUrl="/images/program-weight-loss.jpg"
      benefits={[
        "Customized meal framework using your own family kitchen staples",
        "Weekly 1-on-1 check-ins and practical habit adjustments",
        "Guidance for dining out, festive gatherings, and busy workdays",
        "Support in English, Hindi, or Kannada",
      ]}
      leadSourceCode="lp-weight-loss-coaching"
      defaultGoal="WeightLoss"
      programSlug="healthy-weight-loss"
    />
  );
}
