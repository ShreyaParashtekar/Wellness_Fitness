import type { Metadata } from "next";
import React from "react";
import { notFound } from "next/navigation";
import { readDbAsync } from "@/lib/server/store";
import { BlogDetailClientView } from "@/components/pages/BlogsClientView";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = (await readDbAsync()).blogs.find((b) => b.slug === slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.metaTitle || post.title,
    description: post.metaDescription || post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.coverImageUrl],
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = (await readDbAsync()).blogs.find((b) => b.slug === slug && b.isPublished);
  if (!post) notFound();
  return <BlogDetailClientView post={post} />;
}
