"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  CalendarCheck,
  Check,
  ClipboardList,
  Compass,
  HeartHandshake,
  Leaf,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import { buildWhatsAppUrl } from "@/lib/wellness-math";
import { trackConversionEvent } from "@/lib/analytics";
import { LeadEnquiryForm } from "@/components/forms/LeadEnquiryForm";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { MobileCarousel } from "@/components/ui/MobileCarousel";
import type { BlogArticle, CoachProfile, Testimonial, WellnessProgram } from "@/types/wellness";

interface HomeExperienceProps {
  coach: CoachProfile;
  programs: WellnessProgram[];
  testimonials: Testimonial[];
  blogs: BlogArticle[];
}

export function HomeExperience({ coach, programs, testimonials, blogs }: HomeExperienceProps) {
  const { t, brand, lang } = useApp();
  const [enquiryProgram, setEnquiryProgram] = useState<WellnessProgram | null>(null);
  const [coachTab, setCoachTab] = useState<"philosophy" | "approach" | "certs">("philosophy");
  const [showMobileCallbackForm, setShowMobileCallbackForm] = useState(false);

  const stepIcons = [CalendarCheck, Compass, ClipboardList, TrendingUp];
  const visibleBlogs = blogs.slice(0, 3);
  const isIndic = lang === "kn" || lang === "hi";

  const coachView =
    lang === "en"
      ? coach
      : {
          ...coach,
          displayName: coach.isPlaceholder ? t.coachFallback.displayName : coach.displayName,
          title: t.coachFallback.title,
          introduction: t.coachFallback.introduction,
          philosophy: t.coachFallback.philosophy,
          coachingApproach: t.coachFallback.coachingApproach,
          personalMission: t.coachFallback.personalMission,
          certifications: t.coachFallback.certifications,
        };

  return (
    <div className="w-full overflow-x-clip">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pb-10 pt-5 sm:pb-16 sm:pt-12 lg:pb-24 lg:pt-16">
        <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#A8BFA3]/25 blur-3xl sm:h-96 sm:w-96" />
        <div className="pointer-events-none absolute bottom-0 -left-24 h-48 w-48 rounded-full bg-[#D8B58A]/20 blur-3xl sm:h-72 sm:w-72" />

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-7 px-4 sm:gap-12 sm:px-6 lg:grid-cols-12 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="min-w-0 lg:col-span-6"
          >
            <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-[#244D3D]/15 bg-white/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#244D3D] sm:px-4 sm:py-1.5 sm:text-xs sm:tracking-[0.12em]">
              <Leaf className="h-3.5 w-3.5 shrink-0 text-[#D8B58A]" />
              <span className="break-words">{t.hero.eyebrow}</span>
            </span>

            <h1
              className={`font-editorial mt-3.5 break-words font-semibold tracking-tight text-[#244D3D] sm:mt-5 ${
                isIndic
                  ? "text-[1.38rem] leading-[1.35] sm:text-4xl lg:text-[2.55rem] lg:leading-[1.24]"
                  : "text-[1.85rem] leading-[1.15] sm:text-5xl lg:text-[3.3rem]"
              }`}
            >
              {t.hero.headline}
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#202A25]/80 sm:mt-5 sm:text-base">
              {t.hero.subtext}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5">
              <Link
                href="/book-consultation"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#244D3D] px-4 py-2.5 text-center text-xs font-semibold text-white shadow-md transition hover:bg-[#1a3a2e] sm:px-7 sm:py-3.5 sm:text-sm"
              >
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#D8B58A] sm:h-4 sm:w-4" />
                <span>{t.hero.primaryCta}</span>
              </Link>

              <Link
                href="/programs"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#244D3D]/25 bg-white px-4 py-2.5 text-center text-xs font-semibold text-[#244D3D] transition hover:bg-[#A8BFA3]/15 sm:px-6 sm:py-3.5 sm:text-sm"
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
              </Link>

              <a
                href={buildWhatsAppUrl(
                  brand.whatsAppNumber,
                  "Hello, I am interested in your wellness coaching programs. I would like to know more about personalized guidance and consultation availability."
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversionEvent("whatsapp_clicked", { source: "hero" })}
                className="hidden items-center gap-2 rounded-full border border-[#D8B58A] bg-[#D8B58A]/20 px-5 py-3.5 text-sm font-semibold text-[#244D3D] transition hover:bg-[#D8B58A]/35 sm:inline-flex"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                {t.hero.whatsappCta}
              </a>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-[#244D3D]/10 pt-4 text-[11px] font-medium text-[#202A25]/70 sm:mt-8 sm:gap-6 sm:pt-6 sm:text-xs">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[#244D3D] sm:h-4 sm:w-4" />
                {t.hero.badgeGuidance}
              </span>
              <span className="flex items-center gap-1.5">
                <HeartHandshake className="h-3.5 w-3.5 text-[#244D3D] sm:h-4 sm:w-4" />
                {t.hero.badgeNoCrashDiets}
              </span>
              <span className="flex items-center gap-1.5">
                <BookOpen className="h-3.5 w-3.5 text-[#244D3D] sm:h-4 sm:w-4" />
                EN · हिन्दी · ಕನ್ನಡ
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="relative min-w-0 lg:col-span-6"
          >
            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute -inset-1.5 -z-10 hidden rounded-3xl border border-[#D8B58A]/50 bg-[#A8BFA3]/20 sm:block sm:-inset-4 sm:rounded-[2.5rem]" />
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/80 shadow-lg sm:aspect-[4/3] sm:rounded-[2rem] sm:shadow-xl">
                <Image
                  src="/images/hero-wellness.jpg"
                  alt="Holistic wellness studio table with wholesome greens, figs, and herbal infusion"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-3 flex items-center justify-between gap-2.5 rounded-2xl border border-[#244D3D]/10 bg-white/95 px-3.5 py-2.5 shadow-sm backdrop-blur sm:absolute sm:-bottom-6 sm:left-6 sm:right-6 sm:mt-0 sm:gap-3 sm:px-5 sm:py-3.5 sm:shadow-md">
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#244D3D]/70 sm:text-[11px]">
                    {t.hero.quickCheckLabel}
                  </p>
                  <p className="font-editorial text-xs font-semibold leading-snug text-[#244D3D] sm:text-base">
                    {t.hero.quickCheckTitle}
                  </p>
                </div>
                <Link
                  href="/bmi-calculator"
                  className="shrink-0 rounded-full bg-[#244D3D] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1a3a2e] sm:px-4 sm:py-2"
                >
                  {t.hero.tryTools}
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. WELLNESS PROGRAMS */}
      <section id="programs" className="bg-white/70 py-10 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-3 md:justify-center md:text-center">
            <div className="max-w-2xl">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#244D3D]/70 sm:text-xs">
                {t.sections.programsEyebrow}
              </span>
              <h2
                className={`font-editorial mt-1.5 font-semibold text-[#244D3D] sm:mt-2 ${
                  isIndic ? "text-xl leading-snug sm:text-3xl" : "text-2xl sm:text-4xl"
                }`}
              >
                {t.sections.programsTitle}
              </h2>
              <p className="mt-2 hidden text-sm leading-relaxed text-[#202A25]/75 sm:block sm:text-base">
                {t.sections.programsSubtitle}
              </p>
            </div>
            <Link
              href="/programs"
              className="text-xs font-semibold text-[#244D3D] underline decoration-[#D8B58A] underline-offset-4 md:hidden"
            >
              {t.sections.viewAll}
            </Link>
          </div>

          <div className="mt-6 sm:mt-10">
            <MobileCarousel
              itemCount={programs.length}
              desktopGridClassName="md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-7"
              ariaLabel="Wellness Programs"
            >
              {programs.map((prog) => {
                const localized = t.programsBySlug[prog.slug];
                const title = localized?.title ?? prog.title;
                const category = localized?.category ?? prog.category;
                const durationText = localized?.durationText ?? prog.durationText;
                const shortDescription = localized?.shortDescription ?? prog.shortDescription;
                const benefits = localized?.benefits ?? prog.benefits;

                return (
                  <article
                    key={prog.id}
                    className="group flex w-[80vw] max-w-[310px] shrink-0 snap-center flex-col overflow-hidden rounded-3xl border border-[#244D3D]/10 bg-white shadow-sm transition md:w-auto md:max-w-none md:hover:-translate-y-1 md:hover:shadow-md"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#F8F5ED] sm:aspect-[4/3]">
                      <Image
                        src={prog.imageUrl}
                        alt={title}
                        fill
                        sizes="(max-width: 768px) 80vw, 33vw"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-2.5 left-2.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-semibold text-[#244D3D] backdrop-blur sm:top-3 sm:left-3 sm:px-3 sm:py-1 sm:text-[11px]">
                        {category}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-4 sm:p-6">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-editorial text-lg font-semibold text-[#244D3D] sm:text-xl">
                          {title}
                        </h3>
                        <span className="shrink-0 text-[10px] font-medium text-[#244D3D]/65 sm:text-[11px]">
                          {durationText}
                        </span>
                      </div>

                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#202A25]/80 sm:line-clamp-none sm:text-sm">
                        {shortDescription}
                      </p>

                      <ul className="mt-3 hidden space-y-1.5 text-xs text-[#202A25]/80 sm:block">
                        {benefits.slice(0, 3).map((b) => (
                          <li key={b} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#244D3D]" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-4 flex items-center gap-2 pt-1 sm:mt-6 sm:gap-2.5 sm:pt-2">
                        <button
                          type="button"
                          onClick={() => setEnquiryProgram(prog)}
                          className="min-h-[38px] flex-1 rounded-full bg-[#244D3D] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#1a3a2e]"
                        >
                          {t.sections.enquireNow}
                        </button>
                        <Link
                          href={prog.routeSlug}
                          className="inline-flex min-h-[38px] items-center rounded-full border border-[#244D3D]/20 px-3.5 py-2 text-xs font-semibold text-[#244D3D] transition hover:bg-[#F8F5ED]"
                        >
                          {t.sections.details}
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </MobileCarousel>
          </div>

          {enquiryProgram && (
            <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#202A25]/60 p-0 backdrop-blur-sm sm:items-center sm:p-4">
              <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-[#F8F5ED] p-4 sm:rounded-3xl sm:p-6">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#244D3D]">
                    {t.programsBySlug[enquiryProgram.slug]?.title ?? enquiryProgram.title}
                  </span>
                  <button
                    type="button"
                    onClick={() => setEnquiryProgram(null)}
                    className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#244D3D]"
                  >
                    ✕
                  </button>
                </div>
                <LeadEnquiryForm
                  leadSourceCode={`program-card-${enquiryProgram.slug}`}
                  programSlug={enquiryProgram.slug}
                  programTitle={t.programsBySlug[enquiryProgram.slug]?.title ?? enquiryProgram.title}
                  title={t.programsBySlug[enquiryProgram.slug]?.title ?? enquiryProgram.title}
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. ABOUT THE COACH */}
      <section className="py-10 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-7 px-4 sm:gap-12 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="min-w-0 lg:col-span-5">
            <div className="relative mx-auto max-w-sm overflow-hidden rounded-3xl border border-[#244D3D]/10 bg-white p-2.5 shadow-sm sm:max-w-none sm:rounded-[2rem] sm:p-3">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl sm:aspect-[4/4.3] sm:rounded-[1.5rem]">
                <Image
                  src={coachView.photoUrl}
                  alt={coachView.displayName}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              {coachView.isPlaceholder && (
                <p className="mt-2 px-2 text-center text-[10px] font-medium text-[#202A25]/65 sm:text-[11px]">
                  {t.coachFallback.placeholderNote}
                </p>
              )}
            </div>
          </div>

          <div className="min-w-0 space-y-4 lg:col-span-7">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#244D3D]/70 sm:text-xs">
                {t.sections.aboutTitle}
              </span>
              <h2
                className={`font-editorial mt-1 font-semibold text-[#244D3D] ${
                  isIndic ? "text-xl sm:text-3xl" : "text-2xl sm:text-4xl"
                }`}
              >
                {coachView.displayName}
              </h2>
              <p className="text-xs font-semibold text-[#244D3D]/80 sm:text-sm">{coachView.title}</p>
            </div>

            <p className="text-xs leading-relaxed text-[#202A25]/85 sm:text-base">{coachView.introduction}</p>

            {/* Mobile tabbed details */}
            <div className="sm:hidden">
              <div className="flex gap-1.5 rounded-full border border-[#244D3D]/10 bg-white p-1">
                {(
                  [
                    { id: "philosophy", label: t.sections.philosophyTitle },
                    { id: "approach", label: t.sections.approachTitle },
                    { id: "certs", label: t.sections.credentialsTitle },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCoachTab(item.id)}
                    className={`flex-1 truncate rounded-full px-2 py-1.5 text-[10px] font-semibold transition ${
                      coachTab === item.id ? "bg-[#244D3D] text-white" : "text-[#244D3D]/75"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <div className="mt-3 rounded-2xl border border-[#244D3D]/10 bg-white p-4 text-xs leading-relaxed text-[#202A25]/85">
                {coachTab === "philosophy" && coachView.philosophy}
                {coachTab === "approach" && coachView.coachingApproach}
                {coachTab === "certs" && (
                  <ul className="space-y-1.5">
                    {coachView.certifications.map((cert) => (
                      <li key={cert} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D8B58A]" />
                        {cert}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* Desktop cards */}
            <div className="hidden space-y-4 sm:block">
              <div className="grid gap-4 pt-2 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#244D3D]/10 bg-white p-5">
                  <h3 className="font-editorial text-lg font-semibold text-[#244D3D]">
                    {t.sections.philosophyTitle}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#202A25]/80">{coachView.philosophy}</p>
                </div>
                <div className="rounded-2xl border border-[#244D3D]/10 bg-white p-5">
                  <h3 className="font-editorial text-lg font-semibold text-[#244D3D]">
                    {t.sections.approachTitle}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#202A25]/80">
                    {coachView.coachingApproach}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-[#A8BFA3]/40 bg-white p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#244D3D]">
                  <Award className="h-4 w-4 text-[#D8B58A]" />
                  {t.sections.credentialsTitle}
                </div>
                <ul className="mt-2.5 grid gap-1.5 text-xs text-[#202A25]/80 sm:grid-cols-2">
                  {coachView.certifications.map((cert) => (
                    <li key={cert} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D8B58A]" />
                      {cert}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 border-t border-[#244D3D]/10 pt-3 text-xs italic text-[#202A25]/75">
                  {t.sections.missionLabel}: &ldquo;{coachView.personalMission}&rdquo;
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <Link
                href="/book-consultation"
                className="rounded-full bg-[#244D3D] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1a3a2e] sm:px-6 sm:py-3 sm:text-sm"
              >
                {t.nav.bookConsultation}
              </Link>
              <Link
                href="/about"
                className="rounded-full border border-[#244D3D]/20 bg-white px-5 py-2.5 text-xs font-semibold text-[#244D3D] hover:bg-[#F8F5ED] sm:px-6 sm:py-3 sm:text-sm"
              >
                {t.sections.readFullStory}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section className="bg-[#244D3D] py-10 text-[#F8F5ED] sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-left md:text-center">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D8B58A] sm:text-xs">
              {t.sections.howItWorksEyebrow}
            </span>
            <h2
              className={`font-editorial mt-1.5 font-semibold text-white sm:mt-2 ${
                isIndic ? "text-xl sm:text-3xl" : "text-2xl sm:text-4xl"
              }`}
            >
              {t.sections.howItWorksTitle}
            </h2>
          </div>

          <div className="mt-6 sm:mt-12">
            <MobileCarousel
              itemCount={t.howItWorksSteps.length}
              desktopGridClassName="md:grid md:grid-cols-4 md:gap-6"
              darkControls
              ariaLabel="How coaching works steps"
            >
              {t.howItWorksSteps.map((step, i) => {
                const Icon = stepIcons[i] || Sparkles;
                return (
                  <div
                    key={step.title}
                    className="relative w-[72vw] max-w-[260px] shrink-0 snap-center rounded-3xl border border-white/15 bg-white/5 p-5 backdrop-blur md:w-auto md:max-w-none md:p-6"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#D8B58A] text-[#202A25] sm:h-11 sm:w-11">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-editorial text-2xl font-bold text-white/30">0{i + 1}</span>
                    </div>
                    <h3 className="font-editorial mt-4 text-lg font-semibold text-white sm:mt-5 sm:text-xl">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#F8F5ED]/75 sm:mt-2 sm:text-sm">
                      {step.desc}
                    </p>
                  </div>
                );
              })}
            </MobileCarousel>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE WELLNESS ASSESSMENT CTA */}
      <section className="py-10 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-6 rounded-3xl border border-[#244D3D]/10 bg-white p-5 shadow-sm sm:rounded-[2.25rem] sm:p-10 lg:grid-cols-12 lg:p-12">
            <div className="min-w-0 lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#A8BFA3]/25 px-3 py-1 text-[11px] font-semibold text-[#244D3D] sm:text-xs">
                <Sparkles className="h-3.5 w-3.5" />
                {t.sections.assessmentEyebrow}
              </span>
              <h2
                className={`font-editorial mt-3 font-semibold text-[#244D3D] sm:mt-4 ${
                  isIndic ? "text-xl leading-snug sm:text-3xl" : "text-2xl sm:text-4xl"
                }`}
              >
                {t.sections.assessmentHeadline}
              </h2>
              <p className="mt-2.5 text-xs leading-relaxed text-[#202A25]/80 sm:mt-3 sm:text-base">
                {t.sections.assessmentSubtext}
              </p>
              <div className="mt-5 flex flex-col gap-2.5 sm:mt-6 sm:flex-row sm:flex-wrap sm:gap-3">
                <Link
                  href="/wellness-assessment"
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-[#244D3D] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#1a3a2e] sm:px-7 sm:py-3.5 sm:text-sm"
                >
                  {t.sections.assessmentCta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/bmi-calculator"
                  className="inline-flex min-h-[42px] items-center justify-center rounded-full border border-[#244D3D]/20 bg-[#F8F5ED] px-6 py-2.5 text-xs font-semibold text-[#244D3D] hover:bg-[#A8BFA3]/25 sm:py-3.5 sm:text-sm"
                >
                  {t.sections.openBmiCta}
                </Link>
              </div>
            </div>
            <div className="relative hidden aspect-[4/3] overflow-hidden rounded-3xl lg:col-span-5 lg:block">
              <Image
                src="/images/program-lifestyle.jpg"
                alt="Wellness assessment and habit planning journal"
                fill
                sizes="40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. CLIENT SUCCESS STORIES */}
      <section className="bg-white/70 py-10 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#244D3D]/70 sm:text-xs">
                {t.sections.storiesEyebrow}
              </span>
              <h2
                className={`font-editorial mt-1.5 font-semibold text-[#244D3D] sm:mt-2 ${
                  isIndic ? "text-xl sm:text-3xl" : "text-2xl sm:text-4xl"
                }`}
              >
                {t.sections.storiesTitle}
              </h2>
            </div>
            <Link
              href="/success-stories"
              className="text-xs font-semibold text-[#244D3D] underline decoration-[#D8B58A] underline-offset-4 sm:text-sm"
            >
              {t.sections.viewStories}
            </Link>
          </div>

          {testimonials.length > 0 ? (
            <div className="mt-6 sm:mt-10">
              <MobileCarousel
                itemCount={Math.min(3, testimonials.length)}
                desktopGridClassName="md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6"
                ariaLabel="Client success stories"
              >
                {testimonials.slice(0, 3).map((story) => (
                  <div
                    key={story.id}
                    className="w-[80vw] max-w-[320px] shrink-0 snap-center rounded-3xl border border-[#244D3D]/10 bg-white p-5 shadow-sm md:w-auto md:max-w-none md:p-6"
                  >
                    {story.beforeImageUrl && story.afterImageUrl && (
                      <div className="mb-4">
                        <BeforeAfterSlider
                          beforeImageUrl={story.beforeImageUrl}
                          afterImageUrl={story.afterImageUrl}
                          clientName={story.clientName}
                        />
                      </div>
                    )}
                    <span className="rounded-full bg-[#A8BFA3]/25 px-3 py-1 text-[11px] font-semibold text-[#244D3D]">
                      {story.programTag}
                    </span>
                    <p className="mt-3 text-xs leading-relaxed text-[#202A25]/85 sm:mt-4 sm:text-sm">
                      &ldquo;{story.quote}&rdquo;
                    </p>
                    <p className="font-editorial mt-3 text-sm font-semibold text-[#244D3D] sm:mt-4 sm:text-base">
                      — {story.clientName}
                    </p>
                  </div>
                ))}
              </MobileCarousel>
            </div>
          ) : (
            <div className="mt-5 rounded-3xl border border-[#A8BFA3]/40 bg-white p-5 shadow-sm sm:mt-8 sm:p-8">
              <div className="grid items-center gap-4 md:grid-cols-12 md:gap-6">
                <div className="md:col-span-8">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F8F5ED] px-3 py-1 text-[11px] font-semibold text-[#244D3D] sm:text-xs">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#244D3D]" />
                    {t.sections.zeroFakeBadge}
                  </span>
                  <h3 className="font-editorial mt-2.5 text-lg font-semibold text-[#244D3D] sm:mt-3 sm:text-2xl">
                    {t.sections.zeroFakeHeading}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#202A25]/80 sm:mt-2 sm:text-sm">
                    {t.sections.zeroFakeBody}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5 md:col-span-4 md:flex-col md:items-end">
                  <Link
                    href="/book-consultation"
                    className="rounded-full bg-[#244D3D] px-5 py-2.5 text-center text-xs font-semibold text-white sm:px-6 sm:py-3 sm:text-sm"
                  >
                    {t.sections.startJourneyCta}
                  </Link>
                  <Link
                    href="/success-stories"
                    className="rounded-full border border-[#244D3D]/20 px-5 py-2 text-center text-xs font-semibold text-[#244D3D]"
                  >
                    {t.sections.trustStandardsCta}
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 7. WHY CHOOSE US */}
      <section className="py-10 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl md:text-center">
            <h2
              className={`font-editorial font-semibold text-[#244D3D] ${
                isIndic ? "text-xl sm:text-3xl" : "text-2xl sm:text-4xl"
              }`}
            >
              {t.sections.whyChooseTitle}
            </h2>
          </div>

          <div className="mt-6 sm:mt-10">
            <MobileCarousel
              itemCount={t.whyChooseItems.length}
              desktopGridClassName="md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6"
              ariaLabel="Why choose personalized coaching"
            >
              {t.whyChooseItems.map((item, idx) => (
                <div
                  key={item.title}
                  className="w-[74vw] max-w-[270px] shrink-0 snap-center rounded-3xl border border-[#244D3D]/10 bg-white p-5 shadow-sm md:w-auto md:max-w-none md:p-6"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-[#A8BFA3]/25 font-editorial text-base font-bold text-[#244D3D] sm:h-10 sm:w-10 sm:text-lg">
                    {idx + 1}
                  </span>
                  <h3 className="font-editorial mt-3 text-lg font-semibold text-[#244D3D] sm:mt-4 sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#202A25]/80 sm:mt-2 sm:text-sm">
                    {item.desc}
                  </p>
                </div>
              ))}
            </MobileCarousel>
          </div>
        </div>
      </section>

      {/* 8. BLOG PREVIEW */}
      <section className="bg-white/70 py-10 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#244D3D]/70 sm:text-xs">
                {t.sections.blogsEyebrow}
              </span>
              <h2
                className={`font-editorial mt-1.5 font-semibold text-[#244D3D] sm:mt-2 ${
                  isIndic ? "text-xl sm:text-3xl" : "text-2xl sm:text-4xl"
                }`}
              >
                {t.sections.blogsTitle}
              </h2>
            </div>
            <Link
              href="/blogs"
              className="text-xs font-semibold text-[#244D3D] underline decoration-[#D8B58A] underline-offset-4 sm:text-sm"
            >
              {t.sections.readAll}
            </Link>
          </div>

          <div className="mt-6 sm:mt-10">
            <MobileCarousel
              itemCount={visibleBlogs.length}
              desktopGridClassName="md:grid md:grid-cols-3 md:gap-7"
              ariaLabel="Featured wellness articles"
            >
              {visibleBlogs.map((post) => {
                const localized = t.blogsBySlug[post.slug];
                const title = localized?.title ?? post.title;
                const categoryName = localized?.categoryName ?? post.categoryName;
                const excerpt = localized?.excerpt ?? post.excerpt;

                return (
                  <Link
                    key={post.id}
                    href={`/blogs/${post.slug}`}
                    className="group w-[78vw] max-w-[300px] shrink-0 snap-center overflow-hidden rounded-3xl border border-[#244D3D]/10 bg-white shadow-sm transition md:w-auto md:max-w-none md:hover:-translate-y-1"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={post.coverImageUrl}
                        alt={title}
                        fill
                        sizes="(max-width: 768px) 78vw, 33vw"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4 sm:p-6">
                      <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-[#244D3D]/70 sm:text-[11px]">
                        <span className="truncate pr-2">{categoryName}</span>
                        <span className="shrink-0">
                          {post.readTimeMinutes} {t.sections.minRead}
                        </span>
                      </div>
                      <h3 className="font-editorial mt-2 line-clamp-2 text-lg font-semibold text-[#244D3D] group-hover:underline sm:text-xl">
                        {title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs text-[#202A25]/75 sm:mt-2 sm:line-clamp-3 sm:text-sm">
                        {excerpt}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </MobileCarousel>
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA */}
      <section className="py-10 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-[#244D3D] p-5 text-white shadow-lg sm:rounded-[2.5rem] sm:p-10 lg:p-14">
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#D8B58A]/20 blur-2xl" />
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
              <div className="min-w-0 lg:col-span-6">
                <h2
                  className={`font-editorial font-semibold leading-tight ${
                    isIndic ? "text-xl sm:text-3xl" : "text-2xl sm:text-4xl"
                  }`}
                >
                  {t.sections.finalCtaHeadline}
                </h2>
                <p className="mt-2.5 text-xs leading-relaxed text-[#F8F5ED]/85 sm:mt-4 sm:text-base">
                  {t.sections.finalCtaSubtext}
                </p>
                <div className="mt-5 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:gap-3">
                  <Link
                    href="/book-consultation"
                    className="inline-flex min-h-[42px] w-full items-center justify-center rounded-full bg-[#D8B58A] px-6 py-2.5 text-xs font-semibold text-[#202A25] hover:bg-[#e5c49b] sm:w-auto sm:px-7 sm:py-3.5 sm:text-sm"
                  >
                    {t.nav.bookConsultation}
                  </Link>
                  <button
                    type="button"
                    onClick={() => setShowMobileCallbackForm((v) => !v)}
                    className="inline-flex min-h-[42px] w-full items-center justify-center rounded-full border border-white/30 px-6 py-2.5 text-xs font-semibold text-white hover:bg-white/10 lg:hidden"
                  >
                    {showMobileCallbackForm
                      ? t.sections.hideCallbackBtn
                      : t.sections.requestCallbackBtn}
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      brand.whatsAppNumber,
                      "Hello, I would like to take the first step and learn more about your wellness consultation."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackConversionEvent("whatsapp_clicked", { source: "final_cta" })}
                    className="hidden items-center gap-2 rounded-full border border-white/30 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 sm:inline-flex"
                  >
                    <MessageCircle className="h-4 w-4 text-[#A8BFA3]" />
                    {t.hero.whatsappCta}
                  </a>
                </div>
              </div>
              <div
                className={`text-[#202A25] lg:col-span-6 ${
                  showMobileCallbackForm ? "block" : "hidden lg:block"
                }`}
              >
                <LeadEnquiryForm
                  leadSourceCode="homepage-final-cta"
                  title={t.sections.callbackFormTitle}
                  subtitle={t.sections.callbackFormSubtitle}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
