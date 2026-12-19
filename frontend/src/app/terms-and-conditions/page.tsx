import type { Metadata } from "next";
import React from "react";
import { readDbAsync } from "@/lib/server/store";

export const metadata: Metadata = {
  title: "Terms and Conditions",
};

export const dynamic = "force-dynamic";

export default async function TermsPage() {
  const { brandConfig } = await readDbAsync();
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-4xl space-y-6 rounded-3xl border border-[#244D3D]/10 bg-white p-8 shadow-sm sm:p-12">
        <h1 className="font-editorial text-4xl font-semibold text-[#244D3D]">Terms and Conditions</h1>
        <p className="text-xs text-[#202A25]/65">{brandConfig.brandName}</p>
        <section className="space-y-3 text-sm leading-relaxed text-[#202A25]/85">
          <h2 className="font-editorial text-xl font-semibold text-[#244D3D]">1. Coaching Scope</h2>
          <p>
            All wellness, fitness, and nutrition coaching services offered through this platform are educational lifestyle
            guidance services tailored to individual goals and routines.
          </p>
          <h2 className="font-editorial text-xl font-semibold text-[#244D3D]">2. Consultations & Rescheduling</h2>
          <p>
            Consultation slots are reserved exclusively for you. Please use your booking management link at least 4 hours
            prior to your scheduled time if you need to reschedule or cancel.
          </p>
          <h2 className="font-editorial text-xl font-semibold text-[#244D3D]">3. Payments & Future Programs</h2>
          <p>
            Where paid consultations or programs are enabled, applicable fees and refund policies are clearly displayed
            prior to checkout.
          </p>
        </section>
      </div>
    </div>
  );
}
