import type { Metadata } from "next";
import React from "react";
import { CampaignLandingView } from "@/components/programs/CampaignLandingView";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Wellness Consultation",
  description: "Book a personalized 1-on-1 wellness consultation for weight management, fitness, and lifestyle habits.",
};

export default function ConsultationLandingPage() {
  return (
    <CampaignLandingView
      campaignTag="1-on-1 Wellness Consultation"
      headline="Start Your Personalized Wellness Plan with a 1-on-1 Consultation."
      subheadline="Unsure whether to begin with weight management, nutrition structure, or fitness coaching? Speak directly with your wellness coach to map out clear next steps."
      imageUrl="/images/hero-wellness.jpg"
      benefits={[
        "30-minute personal review of your lifestyle, routine, and goals",
        "Honest, practical roadmap tailored to your preferences",
        "Zero pressure, zero extreme diet prescriptions",
        "Available online in English, Hindi, or Kannada",
      ]}
      leadSourceCode="lp-wellness-consultation"
      defaultGoal="GeneralWellness"
    />
  );
}
