import type { Metadata } from "next";
import React from "react";
import { FaqPageClientView } from "@/components/pages/SecondaryPagesClientView";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Common questions about personalized wellness coaching, nutrition plans, consultations, and languages.",
};

export default function FaqPage() {
  return <FaqPageClientView />;
}
