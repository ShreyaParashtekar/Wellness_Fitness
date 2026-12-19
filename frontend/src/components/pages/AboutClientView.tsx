"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Award, Compass, HeartHandshake, Sparkles } from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import type { CoachProfile } from "@/types/wellness";

export function AboutClientView({ coachProfile }: { coachProfile: CoachProfile }) {
  const { lang, t, pt } = useApp();
  const isIndic = lang === "kn" || lang === "hi";

  const coach =
    lang === "en"
      ? coachProfile
      : {
          ...coachProfile,
          displayName: coachProfile.isPlaceholder ? t.coachFallback.displayName : coachProfile.displayName,
          title: t.coachFallback.title,
          introduction: t.coachFallback.introduction,
          philosophy: t.coachFallback.philosophy,
          coachingApproach: t.coachFallback.coachingApproach,
          personalMission: t.coachFallback.personalMission,
          certifications: t.coachFallback.certifications,
        };

  return (
    <div className="py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-5">
            <div className="overflow-hidden rounded-[2rem] border border-[#244D3D]/10 bg-white p-3 shadow-sm">
              <div className="relative aspect-[4/4.4] overflow-hidden rounded-[1.5rem]">
                <Image src={coach.photoUrl} alt={coach.displayName} fill className="object-cover" />
              </div>
              {coach.isPlaceholder && (
                <p className="mt-2.5 text-center text-xs text-[#202A25]/65">
                  {t.coachFallback.placeholderNote}
                </p>
              )}
            </div>
          </div>

          <div className="min-w-0 space-y-5 lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#244D3D]/70">
              {pt.aboutPage.eyebrow}
            </span>
            <h1
              className={`font-editorial font-semibold text-[#244D3D] ${
                isIndic ? "text-2xl leading-snug sm:text-4xl" : "text-4xl sm:text-5xl"
              }`}
            >
              {coach.displayName}
            </h1>
            <p className="text-base font-semibold text-[#244D3D]/80">{coach.title}</p>
            <p className="text-sm leading-relaxed text-[#202A25]/85 sm:text-base">{coach.introduction}</p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/book-consultation"
                className="inline-flex items-center gap-2 rounded-full bg-[#244D3D] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#1a3a2e]"
              >
                <Sparkles className="h-4 w-4 text-[#D8B58A]" />
                {pt.aboutPage.bookCall}
              </Link>
              <Link
                href="/wellness-assessment"
                className="rounded-full border border-[#244D3D]/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#244D3D] hover:bg-[#F8F5ED]"
              >
                {pt.aboutPage.takeAssessment}
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-[#244D3D]/10 bg-white p-7 shadow-sm">
            <Compass className="h-7 w-7 text-[#D8B58A]" />
            <h2 className="font-editorial mt-4 text-2xl font-semibold text-[#244D3D]">
              {t.sections.philosophyTitle}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#202A25]/80">{coach.philosophy}</p>
          </div>
          <div className="rounded-3xl border border-[#244D3D]/10 bg-white p-7 shadow-sm">
            <HeartHandshake className="h-7 w-7 text-[#D8B58A]" />
            <h2 className="font-editorial mt-4 text-2xl font-semibold text-[#244D3D]">
              {t.sections.approachTitle}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#202A25]/80">{coach.coachingApproach}</p>
          </div>
          <div className="rounded-3xl border border-[#244D3D]/10 bg-white p-7 shadow-sm">
            <Award className="h-7 w-7 text-[#D8B58A]" />
            <h2 className="font-editorial mt-4 text-2xl font-semibold text-[#244D3D]">
              {t.sections.missionLabel}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#202A25]/80">{coach.personalMission}</p>
          </div>
        </div>

        <div className="mt-10 rounded-3xl border border-[#A8BFA3]/40 bg-white p-8 shadow-sm">
          <h2 className="font-editorial text-2xl font-semibold text-[#244D3D]">
            {t.sections.credentialsTitle}
          </h2>
          <p className="mt-1 text-xs text-[#202A25]/65">{pt.aboutPage.credentialsNote}</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {coach.certifications.map((cert) => (
              <li
                key={cert}
                className="flex items-center gap-3 rounded-2xl bg-[#F8F5ED] px-4 py-3 text-sm font-medium text-[#244D3D]"
              >
                <Award className="h-4 w-4 shrink-0 text-[#D8B58A]" />
                {cert}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
