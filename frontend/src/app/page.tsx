import React from "react";
import { readDbAsync } from "@/lib/server/store";
import { HomeExperience } from "@/components/home/HomeExperience";
import { StructuredData } from "@/components/seo/StructuredData";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const db = await readDbAsync();

  return (
    <>
      <StructuredData brand={db.brandConfig} />
      <HomeExperience
        coach={db.coachProfile}
        programs={db.programs.filter((p) => p.isPublished).sort((a, b) => a.displayOrder - b.displayOrder)}
        testimonials={db.testimonials.filter((t) => t.isPublished && t.hasExplicitConsent)}
        blogs={db.blogs.filter((b) => b.isPublished)}
      />
    </>
  );
}
