"use client";

import React from "react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import { buildWhatsAppUrl } from "@/lib/wellness-math";
import { LeadEnquiryForm } from "@/components/forms/LeadEnquiryForm";
import type { BrandConfig } from "@/types/wellness";

export function ContactClientView({ brandConfig }: { brandConfig: BrandConfig }) {
  const { lang, pt } = useApp();
  const isIndic = lang === "kn" || lang === "hi";

  return (
    <div className="py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#244D3D]/70">
            {pt.contactPage.eyebrow}
          </span>
          <h1
            className={`font-editorial mt-2 font-semibold text-[#244D3D] ${
              isIndic ? "text-3xl sm:text-4xl" : "text-4xl sm:text-5xl"
            }`}
          >
            {pt.contactPage.title}
          </h1>
          <p className="mt-3 text-sm text-[#202A25]/80 sm:text-base">{pt.contactPage.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <div className="rounded-3xl border border-[#244D3D]/10 bg-white p-7 shadow-sm">
              <h2 className="font-editorial text-2xl font-semibold text-[#244D3D]">
                {pt.contactPage.studioTitle}
              </h2>
              <p className="mt-1 text-xs text-[#202A25]/65">{pt.contactPage.studioSubtitle}</p>

              <ul className="mt-6 space-y-4 text-sm text-[#202A25]/85">
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 text-[#244D3D]" />
                  <span>{brandConfig.phoneDisplay}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 text-[#244D3D]" />
                  <span>{brandConfig.supportEmail}</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 text-[#244D3D]" />
                  <span>{brandConfig.cityAddress}</span>
                </li>
              </ul>

              <a
                href={buildWhatsAppUrl(
                  brandConfig.whatsAppNumber,
                  "Hello, I have a question about your wellness coaching programs."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#244D3D] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1a3a2e]"
              >
                <MessageCircle className="h-4 w-4 text-[#D8B58A]" />
                {pt.contactPage.messageWhatsapp}
              </a>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <LeadEnquiryForm
              leadSourceCode="contact-page"
              title={pt.contactPage.formTitle}
              subtitle={pt.contactPage.formSubtitle}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
