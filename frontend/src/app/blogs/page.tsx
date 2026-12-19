import type { Metadata } from "next";
import React from "react";
import { readDbAsync } from "@/lib/server/store";
import { BlogsClientView } from "@/components/pages/BlogsClientView";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blogs and Wellness Resources",
  description: "Practical articles on healthy eating habits, sustainable weight management, fitness routines, hydration, and sleep.",
};

export default async function BlogsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const db = await readDbAsync();
  const published = db.blogs.filter((b) => b.isPublished);
  return <BlogsClientView posts={published} activeCategory={category} />;
}
