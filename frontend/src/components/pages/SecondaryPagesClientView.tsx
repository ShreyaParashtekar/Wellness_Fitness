"use client";

import React from "react";
import { useApp } from "@/components/providers/AppProviders";
import { WellnessAssessmentWidget } from "@/components/tools/WellnessAssessmentWidget";
import { ConsultationBookingWidget } from "@/components/tools/ConsultationBookingWidget";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import Image from "next/image";
import Link from "next/link";
import type { MediaItem } from "@/types/wellness";

export function AssessmentPageClientView() {
  const { lang, pt } = useApp();
  const isIndic = lang === "kn" || lang === "hi";
  return (
    <div className="py-10 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#244D3D]/70">
            {pt.assessmentPage.eyebrow}
          </span>
          <h1
            className={`font-editorial mt-2 font-semibold text-[#244D3D] ${
              isIndic ? "text-2xl sm:text-4xl" : "text-4xl sm:text-5xl"
            }`}
          >
            {pt.assessmentPage.title}
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#202A25]/80 sm:text-base">
            {pt.assessmentPage.subtitle}
          </p>
        </div>
        <WellnessAssessmentWidget />
      </div>
    </div>
  );
}

export function BookingPageClientView({ manageToken }: { manageToken?: string }) {
  const { lang, pt } = useApp();
  const isIndic = lang === "kn" || lang === "hi";
  return (
    <div className="py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#244D3D]/70">
            {pt.bookingPage.eyebrow}
          </span>
          <h1
            className={`font-editorial mt-2 font-semibold text-[#244D3D] ${
              isIndic ? "text-3xl sm:text-4xl" : "text-4xl sm:text-5xl"
            }`}
          >
            {pt.bookingPage.title}
          </h1>
          <p className="mt-3 text-sm text-[#202A25]/80 sm:text-base">{pt.bookingPage.subtitle}</p>
        </div>
        <ConsultationBookingWidget manageToken={manageToken} />
      </div>
    </div>
  );
}

export function GalleryPageClientView({ gallery }: { gallery: MediaItem[] }) {
  const { lang, pt } = useApp();
  const isIndic = lang === "kn" || lang === "hi";
  return (
    <div className="py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#244D3D]/70">
            {pt.galleryPage.eyebrow}
          </span>
          <h1
            className={`font-editorial mt-2 font-semibold text-[#244D3D] ${
              isIndic ? "text-3xl sm:text-4xl" : "text-4xl sm:text-5xl"
            }`}
          >
            {pt.galleryPage.title}
          </h1>
          <p className="mt-3 text-sm text-[#202A25]/80">{pt.galleryPage.subtitle}</p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item) => (
            <figure
              key={item.id}
              className="overflow-hidden rounded-3xl border border-[#244D3D]/10 bg-white shadow-sm"
            >
              <div className="relative aspect-[4/3]">
                <Image src={item.imageUrl} alt={item.altText} fill className="object-cover" />
                <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#244D3D]">
                  {item.category}
                </span>
              </div>
              <figcaption className="p-4">
                <p className="font-editorial text-base font-semibold text-[#244D3D]">{item.title}</p>
                {item.isPlaceholder && (
                  <p className="mt-1 text-[11px] text-[#202A25]/60">{pt.galleryPage.placeholderNote}</p>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}

export function FaqPageClientView() {
  const { lang, pt } = useApp();
  const isIndic = lang === "kn" || lang === "hi";
  return (
    <div className="py-10 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#244D3D]/70">
            {pt.faqPage.eyebrow}
          </span>
          <h1
            className={`font-editorial mt-2 font-semibold text-[#244D3D] ${
              isIndic ? "text-3xl sm:text-4xl" : "text-4xl sm:text-5xl"
            }`}
          >
            {pt.faqPage.title}
          </h1>
          <p className="mt-3 text-sm text-[#202A25]/80 sm:text-base">{pt.faqPage.subtitle}</p>
        </div>

        <FaqAccordion items={pt.faqPage.items} />

        <div className="mt-10 rounded-3xl bg-[#244D3D] p-8 text-center text-white">
          <h2 className="font-editorial text-2xl font-semibold">{pt.faqPage.stillTitle}</h2>
          <p className="mt-2 text-sm text-[#F8F5ED]/80">{pt.faqPage.stillSubtitle}</p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              className="rounded-full bg-[#D8B58A] px-6 py-2.5 text-sm font-semibold text-[#202A25]"
            >
              {pt.faqPage.contactCta}
            </Link>
            <Link
              href="/book-consultation"
              className="rounded-full border border-white/30 px-6 py-2.5 text-sm font-semibold text-white"
            >
              {pt.faqPage.bookCta}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
