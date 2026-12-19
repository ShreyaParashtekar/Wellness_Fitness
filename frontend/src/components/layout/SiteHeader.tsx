"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Globe, Leaf, Menu, Sparkles, X } from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import type { LanguageCode } from "@/types/wellness";

const LANG_NAMES: Record<LanguageCode, string> = {
  en: "EN",
  hi: "हिन्दी",
  kn: "ಕನ್ನಡ",
};

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { lang, setLang, t, brand } = useApp();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/programs", label: t.nav.programs },
    { href: "/success-stories", label: t.nav.stories },
    { href: "/blogs", label: t.nav.blogs },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#244D3D]/10 bg-[#F8F5ED]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex min-w-0 flex-1 items-center gap-2.5 focus:outline-none lg:flex-initial lg:shrink-0">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#244D3D] text-[#F8F5ED] shadow-sm transition-transform duration-300 group-hover:scale-105 sm:h-10 sm:w-10">
            <Leaf className="h-4 w-4 text-[#D8B58A] sm:h-5 sm:w-5" />
          </span>
          <div className="min-w-0 leading-tight">
            <span className="font-editorial block truncate text-base font-semibold tracking-tight text-[#244D3D] sm:text-lg lg:whitespace-nowrap">
              {brand.brandName.replace(" (Demo Brand)", "")}
            </span>
            <span className="block truncate text-[9px] font-medium uppercase tracking-[0.1em] text-[#244D3D]/70 sm:text-[10px] lg:whitespace-nowrap">
              {t.brandSubtitle}
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-4 xl:gap-6 lg:flex" aria-label="Primary Navigation">
          {navLinks.map((link) => {
            const active = pathname === link.href || (link.href !== "/" && pathname?.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap text-[13px] font-medium transition-colors xl:text-sm ${
                  active
                    ? "text-[#244D3D] underline decoration-[#D8B58A] decoration-2 underline-offset-8"
                    : "text-[#202A25]/80 hover:text-[#244D3D]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
          <div className="flex items-center gap-1 rounded-full border border-[#244D3D]/15 bg-white/80 px-2 py-1">
            <Globe className="h-3.5 w-3.5 text-[#244D3D]/70" />
            {brand.supportedLanguages.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className={`whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-semibold transition ${
                  lang === code
                    ? "bg-[#244D3D] text-white"
                    : "text-[#202A25]/70 hover:text-[#244D3D]"
                }`}
              >
                {LANG_NAMES[code]}
              </button>
            ))}
          </div>

          <Link
            href="/book-consultation"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#244D3D] px-4 py-2 text-[13px] font-semibold text-white shadow-sm transition hover:bg-[#1b3a2e] focus:ring-2 focus:ring-[#D8B58A] xl:px-5 xl:py-2.5 xl:text-sm"
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#D8B58A] xl:h-4 xl:w-4" />
            {t.nav.bookConsultation}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#244D3D]/20 bg-white text-[#244D3D] lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-[#244D3D]/10 bg-[#F8F5ED] lg:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3.5 py-2.5 text-base font-medium text-[#202A25] hover:bg-[#A8BFA3]/25"
                >
                  {link.label}
                </Link>
              ))}
              <div className="grid grid-cols-2 gap-2 pt-2 text-sm">
                <Link
                  href="/bmi-calculator"
                  onClick={() => setOpen(false)}
                  className="rounded-xl border border-[#244D3D]/15 bg-white px-3 py-2 text-center font-medium text-[#244D3D]"
                >
                  {t.nav.bmiCalculator}
                </Link>
                <Link
                  href="/wellness-assessment"
                  onClick={() => setOpen(false)}
                  className="rounded-xl border border-[#244D3D]/15 bg-white px-3 py-2 text-center font-medium text-[#244D3D]"
                >
                  {t.nav.assessment}
                </Link>
              </div>
              <div className="flex flex-col gap-3 pt-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {brand.supportedLanguages.map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setLang(code)}
                      className={`min-h-[36px] rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                        lang === code ? "bg-[#244D3D] text-white" : "bg-white text-[#202A25]"
                      }`}
                    >
                      {LANG_NAMES[code]}
                    </button>
                  ))}
                </div>
                <Link
                  href="/book-consultation"
                  onClick={() => setOpen(false)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#244D3D] px-5 py-2.5 text-center text-sm font-semibold text-white"
                >
                  {t.nav.bookConsultation}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
