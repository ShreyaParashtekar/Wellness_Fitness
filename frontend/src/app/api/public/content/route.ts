import { NextResponse } from "next/server";
import { readDbAsync } from "@/lib/server/store";

export async function GET() {
  const db = await readDbAsync();
  return NextResponse.json({
    success: true,
    data: {
      brandConfig: db.brandConfig,
      coachProfile: db.coachProfile,
      programs: db.programs.filter((p) => p.isPublished).sort((a, b) => a.displayOrder - b.displayOrder),
      testimonials: db.testimonials.filter((t) => t.isPublished && t.hasExplicitConsent),
      blogs: db.blogs.filter((b) => b.isPublished),
      gallery: db.gallery,
    },
  });
}
