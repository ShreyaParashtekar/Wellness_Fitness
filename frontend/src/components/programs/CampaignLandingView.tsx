import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { LeadEnquiryForm } from "@/components/forms/LeadEnquiryForm";
import { readDbAsync } from "@/lib/server/store";
import { buildWhatsAppUrl } from "@/lib/wellness-math";
import type { WellnessGoal } from "@/types/wellness";

interface CampaignLandingProps {
  campaignTag: string;
  headline: string;
  subheadline: string;
  imageUrl: string;
  benefits: string[];
  leadSourceCode: string;
  defaultGoal: WellnessGoal;
  programSlug?: string;
}

export async function CampaignLandingView({
  campaignTag,
  headline,
  subheadline,
  imageUrl,
  benefits,
  leadSourceCode,
  defaultGoal,
  programSlug,
}: CampaignLandingProps) {
  const { brandConfig, testimonials } = await readDbAsync();
  const verified = testimonials.filter((t) => t.isPublished && t.hasExplicitConsent).slice(0, 2);

  return (
    <div className="py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#A8BFA3]/30 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#244D3D]">
              <Sparkles className="h-3.5 w-3.5" />
              {campaignTag}
            </span>
            <h1 className="font-editorial text-4xl font-semibold leading-tight text-[#244D3D] sm:text-5xl">
              {headline}
            </h1>
            <p className="text-base leading-relaxed text-[#202A25]/85">{subheadline}</p>

            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-white shadow-md">
              <Image src={imageUrl} alt={headline} fill className="object-cover" />
            </div>

            <div className="rounded-3xl border border-[#244D3D]/10 bg-white p-6">
              <h2 className="font-editorial text-xl font-semibold text-[#244D3D]">
                Why This Coaching Approach Works
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[#202A25]/85">
                {benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#244D3D]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-3 pt-2">
                <Link
                  href="/book-consultation"
                  className="rounded-full bg-[#D8B58A] px-5 py-2.5 text-xs font-semibold text-[#202A25]"
                >
                  Pick a Consultation Slot Directly
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    brandConfig.whatsAppNumber,
                    `Hello, I came from the ${campaignTag} page and would like to enquire about coaching.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#244D3D]/20 px-5 py-2.5 text-xs font-semibold text-[#244D3D]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            {verified.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2">
                {verified.map((v) => (
                  <div key={v.id} className="rounded-2xl border border-[#244D3D]/10 bg-white p-4">
                    <p className="text-xs italic text-[#202A25]/80">&ldquo;{v.quote}&rdquo;</p>
                    <p className="mt-2 text-xs font-semibold text-[#244D3D]">— {v.clientName}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex items-start gap-2.5 rounded-2xl border border-[#A8BFA3]/40 bg-white p-4 text-xs text-[#202A25]/75">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#244D3D]" />
                <span>
                  100% personalized 1-on-1 wellness guidance—zero fabricated claims or crash-diet guarantees.
                </span>
              </div>
            )}
          </div>

          <div className="lg:sticky lg:top-24 lg:col-span-6">
            <LeadEnquiryForm
              leadSourceCode={leadSourceCode}
              defaultGoal={defaultGoal}
              programSlug={programSlug}
              title="Claim Your 1-on-1 Wellness Discovery Call"
              subtitle="Fill in your details below and we will reach out during your preferred time window."
            />
          </div>
        </div>
      </div>
    </div>
  );
}
