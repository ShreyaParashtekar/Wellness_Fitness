"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Sparkles } from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import { LeadEnquiryForm } from "@/components/forms/LeadEnquiryForm";
import type { WellnessGoal } from "@/types/wellness";

interface ProgramDetailProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  duration: string;
  benefits: string[];
  whoIsItFor: string[];
  weeklyStructure: string[];
  leadSourceCode: string;
  defaultGoal: WellnessGoal;
  programSlug: string;
}

export function ProgramDetailView({
  eyebrow,
  title,
  subtitle,
  imageUrl,
  duration,
  benefits,
  whoIsItFor,
  weeklyStructure,
  leadSourceCode,
  defaultGoal,
  programSlug,
}: ProgramDetailProps) {
  const { t, pt } = useApp();
  const loc = t.programsBySlug[programSlug];
  const fullLoc = pt.programFullDesc[programSlug];
  const displayTitle = loc?.title ?? title;
  const displayEyebrow = loc?.category ?? eyebrow;
  const displayDuration = loc?.durationText ?? duration;
  const displaySubtitle = fullLoc?.fullDescription ?? loc?.shortDescription ?? subtitle;
  const displayBenefits = fullLoc?.benefits ?? loc?.benefits ?? benefits;

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#A8BFA3]/25 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#244D3D]">
              <Sparkles className="h-3.5 w-3.5" />
              {displayEyebrow}
            </span>
            <h1 className="font-editorial mt-4 text-3xl font-semibold text-[#244D3D] sm:text-5xl">
              {displayTitle}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#202A25]/80">{displaySubtitle}</p>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-semibold text-[#244D3D]">
              <span className="rounded-full border border-[#244D3D]/20 bg-white px-4 py-2">
                {displayDuration}
              </span>
              <Link
                href="/book-consultation"
                className="rounded-full bg-[#244D3D] px-6 py-2.5 text-white hover:bg-[#1a3a2e]"
              >
                {t.nav.bookConsultation}
              </Link>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-white shadow-md lg:col-span-6">
            <Image src={imageUrl} alt={displayTitle} fill className="object-cover" />
          </div>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-6">
            <div className="rounded-3xl border border-[#244D3D]/10 bg-white p-7 shadow-sm">
              <h2 className="font-editorial text-2xl font-semibold text-[#244D3D]">{displayTitle}</h2>
              <ul className="mt-4 space-y-3 text-sm text-[#202A25]/85">
                {displayBenefits.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#244D3D]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-[#244D3D]/10 bg-white p-7 shadow-sm">
              <h2 className="font-editorial text-2xl font-semibold text-[#244D3D]">Ideal For</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {whoIsItFor.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[#F8F5ED] px-4 py-2 text-xs font-semibold text-[#244D3D]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h3 className="font-editorial mt-7 text-xl font-semibold text-[#244D3D]">
                Coaching Rhythm
              </h3>
              <ol className="mt-3 space-y-2 text-sm text-[#202A25]/80">
                {weeklyStructure.map((step, i) => (
                  <li key={step} className="flex gap-2.5">
                    <span className="font-semibold text-[#244D3D]">{i + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="lg:col-span-6">
            <LeadEnquiryForm
              leadSourceCode={leadSourceCode}
              defaultGoal={defaultGoal}
              programSlug={programSlug}
              programTitle={displayTitle}
              title={displayTitle}
              subtitle={pt.contactPage.formSubtitle}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
