import type { MetadataRoute } from "next";
import { readDbAsync } from "@/lib/server/store";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://example-wellness-demo.in";
  const staticRoutes = [
    "",
    "/about",
    "/programs",
    "/programs/weight-loss",
    "/programs/weight-gain",
    "/programs/fitness-coaching",
    "/programs/nutrition-lifestyle",
    "/success-stories",
    "/bmi-calculator",
    "/wellness-assessment",
    "/book-consultation",
    "/blogs",
    "/gallery",
    "/faq",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
    "/health-disclaimer",
    "/lp/weight-loss-coaching",
    "/lp/weight-gain-coaching",
    "/lp/fitness-coaching",
    "/lp/wellness-consultation",
  ];

  const blogs = (await readDbAsync()).blogs.filter((b) => b.isPublished);

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
    })),
    ...blogs.map((b) => ({
      url: `${baseUrl}/blogs/${b.slug}`,
      lastModified: new Date(b.publishedAtUtc),
    })),
  ];
}
