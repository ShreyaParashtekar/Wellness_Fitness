"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Instagram, Leaf, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";

export function SiteFooter() {
  const pathname = usePathname();
  const { t, brand } = useApp();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="border-t border-[#244D3D]/15 bg-[#202A25] pb-20 text-[#F8F5ED] md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#244D3D]">
                <Leaf className="h-4 w-4 text-[#D8B58A]" />
              </span>
              <span className="font-editorial text-xl font-semibold text-white">
                {brand.brandName}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[#F8F5ED]/75">
              {t.footer.taglineDesc}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={brand.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-[#F8F5ED] transition hover:bg-[#D8B58A] hover:text-[#202A25]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={brand.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-[#F8F5ED] transition hover:bg-[#D8B58A] hover:text-[#202A25]"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-editorial mb-4 text-base font-semibold text-[#D8B58A]">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F8F5ED]/80">
              <li><Link href="/about" className="hover:text-white">{t.nav.about}</Link></li>
              <li><Link href="/bmi-calculator" className="hover:text-white">{t.nav.bmiCalculator}</Link></li>
              <li><Link href="/wellness-assessment" className="hover:text-white">{t.nav.assessment}</Link></li>
              <li><Link href="/success-stories" className="hover:text-white">{t.nav.stories}</Link></li>
              <li><Link href="/blogs" className="hover:text-white">{t.nav.blogs}</Link></li>
              <li><Link href="/gallery" className="hover:text-white">{t.nav.gallery}</Link></li>
              <li><Link href="/faq" className="hover:text-white">{t.nav.faq}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-editorial mb-4 text-base font-semibold text-[#D8B58A]">
              {t.footer.programs}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F8F5ED]/80">
              <li><Link href="/programs/weight-loss" className="hover:text-white">{t.footer.programLinks.weightLoss}</Link></li>
              <li><Link href="/programs/weight-gain" className="hover:text-white">{t.footer.programLinks.weightGain}</Link></li>
              <li><Link href="/programs/fitness-coaching" className="hover:text-white">{t.footer.programLinks.fitness}</Link></li>
              <li><Link href="/programs/nutrition-lifestyle" className="hover:text-white">{t.footer.programLinks.nutrition}</Link></li>
              <li><Link href="/programs" className="hover:text-white">{t.footer.programLinks.allPrograms}</Link></li>
              <li><Link href="/book-consultation" className="hover:text-white">{t.footer.programLinks.bookCall}</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-editorial text-base font-semibold text-[#D8B58A]">
              {t.nav.contact}
            </h3>
            <ul className="space-y-3 text-sm text-[#F8F5ED]/80">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#A8BFA3]" />
                <span>{brand.phoneDisplay}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#A8BFA3]" />
                <span>{brand.supportEmail}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A8BFA3]" />
                <span>{brand.cityAddress}</span>
              </li>
            </ul>
            <div className="pt-2">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#D8B58A]">
                {t.footer.legal}
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#F8F5ED]/75">
                <Link href="/privacy-policy" className="hover:text-white">{t.footer.privacy}</Link>
                <Link href="/terms-and-conditions" className="hover:text-white">{t.footer.terms}</Link>
                <Link href="/health-disclaimer" className="hover:text-white">{t.footer.disclaimer}</Link>
                <Link href="/admin/login" className="hover:text-white">{t.footer.coachPortal}</Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-xs leading-relaxed text-[#F8F5ED]/75">
          {t.footer.disclaimerBanner}
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#F8F5ED]/65 sm:flex-row">
          <p>© {new Date().getFullYear()} {brand.brandName}. All rights reserved.</p>
          <p className="font-medium text-[#D8B58A]">{t.footer.developedBy}</p>
        </div>
      </div>
    </footer>
  );
}
