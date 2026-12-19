import type { Metadata } from "next";
import React from "react";
import { AssessmentPageClientView } from "@/components/pages/SecondaryPagesClientView";

export const metadata: Metadata = {
  title: "Wellness Assessment",
  description: "Discover your ideal wellness coaching focus with our interactive multi-step assessment.",
};

export default function WellnessAssessmentPage() {
  return <AssessmentPageClientView />;
}
