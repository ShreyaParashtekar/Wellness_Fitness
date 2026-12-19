"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, Sparkles, Video } from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import type { Testimonial } from "@/types/wellness";

export function SuccessStoriesClientView({ stories }: { stories: Testimonial[] }) {
  const { lang, pt } = useApp();
  const isIndic = lang === "kn" || lang === "hi";

  return (
    <div className="py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#A8BFA3]/25 px-3.5 py-1 text-xs font-semibold text-[#244D3D]">
            <ShieldCheck className="h-3.5 w-3.5" />
            {pt.storiesPage.badge}
          </span>
          <h1
            className={`font-editorial mt-3 font-semibold text-[#244D3D] ${
              isIndic ? "text-3xl sm:text-4xl" : "text-4xl sm:text-5xl"
            }`}
          >
            {pt.storiesPage.title}
          </h1>
          <p className="mt-3 text-sm text-[#202A25]/80 sm:text-base">{pt.storiesPage.subtitle}</p>
        </div>

        {stories.length > 0 ? (
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {stories.map((story) => (
              <article key={story.id} className="rounded-3xl border border-[#244D3D]/10 bg-white p-7 shadow-sm">
                {story.beforeImageUrl && story.afterImageUrl && (
                  <div className="mb-5">
                    <BeforeAfterSlider
                      beforeImageUrl={story.beforeImageUrl}
                      afterImageUrl={story.afterImageUrl}
                      clientName={story.clientName}
                    />
                  </div>
                )}
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#A8BFA3]/25 px-3 py-1 text-xs font-semibold text-[#244D3D]">
                    {story.programTag}
                  </span>
                  {story.videoUrl && (
                    <a
                      href={story.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#244D3D] underline"
                    >
                      <Video className="h-3.5 w-3.5" />
                      {pt.storiesPage.watchVideo}
                    </a>
                  )}
                </div>
                <blockquote className="mt-4 text-base leading-relaxed text-[#202A25]/85">
                  &ldquo;{story.quote}&rdquo;
                </blockquote>
                {story.journeySummary && <p className="mt-3 text-sm text-[#202A25]/70">{story.journeySummary}</p>}
                <p className="font-editorial mt-4 text-lg font-semibold text-[#244D3D]">— {story.clientName}</p>
              </article>
            ))}
          </div>
        ) : (
          <div className="mx-auto mt-10 max-w-3xl rounded-3xl border border-[#244D3D]/10 bg-white p-8 text-center shadow-sm sm:p-12">
            <h2 className="font-editorial text-2xl font-semibold text-[#244D3D]">
              {pt.storiesPage.awaitingTitle}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#202A25]/80">
              {pt.storiesPage.awaitingBody}
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                href="/book-consultation"
                className="inline-flex items-center gap-2 rounded-full bg-[#244D3D] px-6 py-3 text-sm font-semibold text-white"
              >
                <Sparkles className="h-4 w-4 text-[#D8B58A]" />
                {pt.storiesPage.bookCta}
              </Link>
              <Link
                href="/wellness-assessment"
                className="rounded-full border border-[#244D3D]/20 px-6 py-3 text-sm font-semibold text-[#244D3D]"
              >
                {pt.storiesPage.assessmentCta}
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
