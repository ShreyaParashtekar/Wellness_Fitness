"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import { LeadEnquiryForm } from "@/components/forms/LeadEnquiryForm";
import type { WellnessProgram } from "@/types/wellness";

export function ProgramsClientView({ programs }: { programs: WellnessProgram[] }) {
  const { lang, t, pt } = useApp();
  const isIndic = lang === "kn" || lang === "hi";

  return (
    <div className="py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#244D3D]/70">
            {pt.programsPage.eyebrow}
          </span>
          <h1
            className={`font-editorial mt-2 font-semibold text-[#244D3D] ${
              isIndic ? "text-3xl sm:text-4xl" : "text-4xl sm:text-5xl"
            }`}
          >
            {pt.programsPage.title}
          </h1>
          <p className="mt-3 text-sm text-[#202A25]/80 sm:text-base">{pt.programsPage.subtitle}</p>
        </div>

        <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {programs.map((p) => {
            const loc = t.programsBySlug[p.slug];
            const fullLoc = pt.programFullDesc[p.slug];
            const title = loc?.title ?? p.title;
            const category = loc?.category ?? p.category;
            const duration = loc?.durationText ?? p.durationText;
            const desc = fullLoc?.fullDescription ?? loc?.shortDescription ?? p.fullDescription;
            const benefits = fullLoc?.benefits ?? loc?.benefits ?? p.benefits;

            return (
              <div
                key={p.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-[#244D3D]/10 bg-white shadow-sm"
              >
                <div className="relative aspect-[4/3]">
                  <Image src={p.imageUrl} alt={title} fill className="object-cover" />
                  <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#244D3D]">
                    {category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="font-editorial text-2xl font-semibold text-[#244D3D]">{title}</h2>
                  <p className="mt-1 text-xs font-medium text-[#244D3D]/70">{duration}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#202A25]/80">{desc}</p>
                  <ul className="mt-4 space-y-1.5 text-xs text-[#202A25]/80">
                    {benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#244D3D]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex gap-2.5 pt-2">
                    <Link
                      href={p.routeSlug}
                      className="flex-1 rounded-full bg-[#244D3D] px-4 py-2.5 text-center text-xs font-semibold text-white hover:bg-[#1a3a2e]"
                    >
                      {pt.programsPage.exploreCta}
                    </Link>
                    <Link
                      href="/book-consultation"
                      className="rounded-full border border-[#244D3D]/20 px-4 py-2.5 text-xs font-semibold text-[#244D3D]"
                    >
                      {pt.programsPage.bookCallCta}
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mx-auto mt-14 max-w-3xl">
          <LeadEnquiryForm
            leadSourceCode="programs-hub"
            title={pt.programsPage.helpTitle}
            subtitle={pt.programsPage.helpSubtitle}
          />
        </div>
      </div>
    </div>
  );
}
