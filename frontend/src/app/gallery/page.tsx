import type { Metadata } from "next";
import React from "react";
import { readDbAsync } from "@/lib/server/store";
import { GalleryPageClientView } from "@/components/pages/SecondaryPagesClientView";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Visual highlights of healthy nourishment, mindful movement, and wellness coaching studio moments.",
};

export default async function GalleryPage() {
  const { gallery } = await readDbAsync();
  return <GalleryPageClientView gallery={gallery} />;
}
