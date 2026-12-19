import type { Metadata } from "next";
import React from "react";
import { readDbAsync } from "@/lib/server/store";
import { AboutClientView } from "@/components/pages/AboutClientView";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About the Coach",
  description: "Learn about our holistic wellness philosophy, coaching approach, and personalized mission.",
};

export default async function AboutPage() {
  const { coachProfile } = await readDbAsync();
  return <AboutClientView coachProfile={coachProfile} />;
}
