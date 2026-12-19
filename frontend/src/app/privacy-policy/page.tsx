import type { Metadata } from "next";
import React from "react";
import { readDbAsync } from "@/lib/server/store";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export const dynamic = "force-dynamic";

export default async function PrivacyPolicyPage() {
  const { brandConfig } = await readDbAsync();
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-4xl space-y-6 rounded-3xl border border-[#244D3D]/10 bg-white p-8 shadow-sm sm:p-12">
        <h1 className="font-editorial text-4xl font-semibold text-[#244D3D]">Privacy Policy</h1>
        <p className="text-xs text-[#202A25]/65">
          Effective Version 2026.1 · {brandConfig.brandName} · Built by Joivora Technologies
        </p>
        <section className="space-y-3 text-sm leading-relaxed text-[#202A25]/85">
          <h2 className="font-editorial text-xl font-semibold text-[#244D3D]">1. Information We Collect</h2>
          <p>
            When you submit an enquiry, wellness assessment, or consultation booking, we collect only the details you
            voluntarily provide (such as your name, mobile number, optional email, city, preferred language, and coaching
            goal), along with explicit consent timestamps and campaign attribution metadata.
          </p>
          <h2 className="font-editorial text-xl font-semibold text-[#244D3D]">2. Strict Separation from Ad Platforms</h2>
          <p>
            We never transmit BMI calculations, body weight, height, wellness assessment answers, phone numbers, or
            personal health context to Google Analytics, Meta Pixel, or third-party advertising networks.
          </p>
          <h2 className="font-editorial text-xl font-semibold text-[#244D3D]">3. Your Rights & Data Protection (India DPDP)</h2>
          <p>
            You may withdraw marketing or WhatsApp communication consent, request access to your stored records, or
            request permanent deletion of your lead profile anytime by emailing {brandConfig.supportEmail}.
          </p>
        </section>
      </div>
    </div>
  );
}
