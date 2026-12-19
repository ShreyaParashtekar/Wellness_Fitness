import type { Metadata } from "next";
import React from "react";
import { readDbAsync } from "@/lib/server/store";
import { SuccessStoriesClientView } from "@/components/pages/SuccessStoriesClientView";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Client Success Stories",
  description: "Consent-verified client wellness journeys, feedback, and reflections.",
};

export default async function SuccessStoriesPage() {
  const { testimonials } = await readDbAsync();
  const verified = testimonials.filter((t) => t.isPublished && t.hasExplicitConsent);
  return <SuccessStoriesClientView stories={verified} />;
}
