"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Share2 } from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import type { BlogArticle } from "@/types/wellness";

export function BlogsClientView({
  posts,
  activeCategory,
}: {
  posts: BlogArticle[];
  activeCategory?: string;
}) {
  const { lang, t, pt } = useApp();
  const isIndic = lang === "kn" || lang === "hi";

  const getLocalized = (post: BlogArticle) => {
    const loc = t.blogsBySlug[post.slug] ?? pt.extraBlogs[post.slug];
    return {
      title: loc?.title ?? post.title,
      categoryName: loc?.categoryName ?? post.categoryName,
      excerpt: loc?.excerpt ?? post.excerpt,
    };
  };

  const categorySlugs = Array.from(new Set(posts.map((p) => p.categorySlug)));
  const filtered = activeCategory ? posts.filter((b) => b.categorySlug === activeCategory) : posts;

  return (
    <div className="py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#244D3D]/70">
            {pt.blogsPage.eyebrow}
          </span>
          <h1
            className={`font-editorial mt-2 font-semibold text-[#244D3D] ${
              isIndic ? "text-3xl sm:text-4xl" : "text-4xl sm:text-5xl"
            }`}
          >
            {pt.blogsPage.title}
          </h1>
          <p className="mt-3 text-sm text-[#202A25]/80 sm:text-base">{pt.blogsPage.subtitle}</p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          <Link
            href="/blogs"
            className={`rounded-full px-4 py-2 text-xs font-semibold ${
              !activeCategory ? "bg-[#244D3D] text-white" : "border border-[#244D3D]/15 bg-white text-[#244D3D]"
            }`}
          >
            {pt.blogsPage.allTopics}
          </Link>
          {categorySlugs.map((catSlug) => {
            const sample = posts.find((b) => b.categorySlug === catSlug);
            const label = sample ? getLocalized(sample).categoryName : catSlug;
            return (
              <Link
                key={catSlug}
                href={`/blogs?category=${catSlug}`}
                className={`rounded-full px-4 py-2 text-xs font-semibold ${
                  activeCategory === catSlug
                    ? "bg-[#244D3D] text-white"
                    : "border border-[#244D3D]/15 bg-white text-[#244D3D]"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => {
            const loc = getLocalized(post);
            return (
              <Link
                key={post.id}
                href={`/blogs/${post.slug}`}
                className="group overflow-hidden rounded-3xl border border-[#244D3D]/10 bg-white shadow-sm transition hover:-translate-y-1"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={post.coverImageUrl}
                    alt={loc.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#244D3D]/70">
                    <span>{loc.categoryName}</span>
                    <span>
                      {post.readTimeMinutes} {t.sections.minRead}
                    </span>
                  </div>
                  <h2 className="font-editorial mt-2 text-xl font-semibold text-[#244D3D] group-hover:underline">
                    {loc.title}
                  </h2>
                  <p className="mt-2.5 text-sm text-[#202A25]/80">{loc.excerpt}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function BlogDetailClientView({ post }: { post: BlogArticle }) {
  const { t, pt } = useApp();
  const loc = t.blogsBySlug[post.slug] ?? pt.extraBlogs[post.slug];
  const title = loc?.title ?? post.title;
  const categoryName = loc?.categoryName ?? post.categoryName;
  const excerpt = loc?.excerpt ?? post.excerpt;
  const extraLoc = pt.extraBlogs[post.slug];
  const paragraphs =
    extraLoc?.paragraphs && extraLoc.paragraphs.length > 0
      ? extraLoc.paragraphs
      : post.contentMarkdown.split("\n\n").filter(Boolean);

  return (
    <article className="py-10 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/blogs"
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#244D3D] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {pt.blogsPage.backToJournal}
        </Link>

        <div className="mt-6">
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-[#244D3D]/70">
            <span>{categoryName}</span>
            <span>·</span>
            <span>
              {post.readTimeMinutes} {t.sections.minRead}
            </span>
          </div>
          <h1 className="font-editorial mt-3 text-3xl font-semibold leading-tight text-[#244D3D] sm:text-4xl">
            {title}
          </h1>
          <p className="mt-4 text-base text-[#202A25]/80 sm:text-lg">{excerpt}</p>
        </div>

        <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-3xl border border-white shadow-sm">
          <Image src={post.coverImageUrl} alt={title} fill className="object-cover" />
        </div>

        <div className="mt-10 space-y-5 text-base leading-relaxed text-[#202A25]/90">
          {paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#244D3D]/10 bg-white p-6">
          <div>
            <p className="font-editorial text-xl font-semibold text-[#244D3D]">{pt.blogsPage.readyTitle}</p>
            <p className="text-xs text-[#202A25]/75">{pt.blogsPage.readySubtitle}</p>
          </div>
          <div className="flex gap-2.5">
            <Link
              href="/book-consultation"
              className="rounded-full bg-[#244D3D] px-5 py-2.5 text-xs font-semibold text-white"
            >
              {pt.blogsPage.bookConsultation}
            </Link>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(title)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#244D3D]/20 px-4 py-2.5 text-xs font-semibold text-[#244D3D]"
            >
              <Share2 className="h-3.5 w-3.5" />
              {pt.blogsPage.share}
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
