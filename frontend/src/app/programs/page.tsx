import type { Metadata } from "next";
import React from "react";
import { readDbAsync } from "@/lib/server/store";
import { ProgramsClientView } from "@/components/pages/ProgramsClientView";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Wellness Programs",
  description: "Explore personalized weight loss, weight gain, fitness, nutrition, and lifestyle coaching programs.",
};

export default async function ProgramsPage() {
  const { programs } = await readDbAsync();
  const active = programs.filter((p) => p.isPublished).sort((a, b) => a.displayOrder - b.displayOrder);
  return <ProgramsClientView programs={active} />;
}
