"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import { captureAndGetAttribution, trackConversionEvent } from "@/lib/analytics";
import { buildWhatsAppUrl } from "@/lib/wellness-math";
import type { WellnessGoal } from "@/types/wellness";

const schema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name"),
  mobileNumber: z.string().trim().min(8, "Please enter a valid mobile number"),
  email: z.string().trim().email("Please enter a valid email").optional().or(z.literal("")),
  preferredLanguage: z.string().min(1),
  city: z.string().trim().min(2, "Please enter your city"),
  wellnessGoal: z.enum([
    "WeightLoss",
    "WeightGain",
    "FitnessImprovement",
    "HealthyLifestyle",
    "NutritionGuidance",
    "GeneralWellness",
  ]),
  preferredConsultationTime: z.string().min(1),
  message: z.string().max(1500).optional(),
  consentToContact: z.literal(true, {
    errorMap: () => ({ message: "Please provide consent so our coach can contact you." }),
  }),
  whatsAppOptIn: z.boolean().optional(),
  websiteHoneyPot: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

interface LeadEnquiryFormProps {
  leadSourceCode: string;
  defaultGoal?: WellnessGoal;
  programSlug?: string;
  programTitle?: string;
  title?: string;
  subtitle?: string;
}

export function LeadEnquiryForm({
  leadSourceCode,
  defaultGoal = "GeneralWellness",
  programSlug,
  programTitle,
  title,
  subtitle,
}: LeadEnquiryFormProps) {
  const { t, pt, lang, brand } = useApp();
  const [submittedRef, setSubmittedRef] = useState<{ referenceId: string; firstName: string } | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      preferredLanguage: lang,
      wellnessGoal: defaultGoal,
      preferredConsultationTime: "Morning (9 AM - 12 PM)",
      whatsAppOptIn: true,
    },
  });

  const watchedGoal = watch("wellnessGoal");

  const onSubmit = async (values: FormValues) => {
    setServerError(null);
    const attribution = captureAndGetAttribution();

    const res = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...values,
        leadSourceCode,
        programSlug,
        ...attribution,
      }),
    });

    const json = await res.json();
    if (!res.ok || !json.success) {
      setServerError(json.message || "Could not submit your enquiry. Please try again.");
      return;
    }

    setSubmittedRef(json.data);
    trackConversionEvent(programSlug ? "program_enquiry_submitted" : "lead_submitted", {
      programSlug,
      source: leadSourceCode,
    });
  };

  if (submittedRef) {
    const waText = programTitle
      ? `Hello, I just submitted an enquiry (Ref: ${submittedRef.referenceId.slice(0, 8)}) for the ${programTitle} program. Looking forward to connecting!`
      : `Hello, I just submitted a wellness consultation enquiry (Ref: ${submittedRef.referenceId.slice(0, 8)}) regarding ${watchedGoal}.`;

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-3xl border border-[#A8BFA3]/40 bg-white p-8 text-center shadow-sm"
      >
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#A8BFA3]/25 text-[#244D3D]">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="font-editorial text-2xl font-semibold text-[#244D3D]">
          {pt.formExtra.thankYouPrefix} {submittedRef.firstName}!
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#202A25]/80">
          {pt.formExtra.confirmLine} ({pt.formExtra.refLabel}:{" "}
          <span className="font-mono font-semibold text-[#244D3D]">
            {submittedRef.referenceId.slice(0, 8).toUpperCase()}
          </span>
          )
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={buildWhatsAppUrl(brand.whatsAppNumber, waText)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackConversionEvent("whatsapp_clicked", { source: "post_lead_confirmation" })}
            className="inline-flex items-center gap-2 rounded-full bg-[#244D3D] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1a3a2e]"
          >
            <MessageCircle className="h-4 w-4 text-[#D8B58A]" />
            {pt.formExtra.continueWhatsapp}
          </a>
          <button
            type="button"
            onClick={() => setSubmittedRef(null)}
            className="rounded-full border border-[#244D3D]/20 px-5 py-3 text-sm font-medium text-[#244D3D] hover:bg-[#F8F5ED]"
          >
            {pt.formExtra.sendAnother}
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-3xl border border-[#244D3D]/10 bg-white p-5 shadow-sm sm:p-8"
      noValidate
    >
      {(title || subtitle) && (
        <div className="mb-6">
          {title && <h3 className="font-editorial text-2xl font-semibold text-[#244D3D]">{title}</h3>}
          {subtitle && <p className="mt-1.5 text-sm text-[#202A25]/75">{subtitle}</p>}
        </div>
      )}

      {/* Anti-spam honeypot field */}
      <input type="text" tabIndex={-1} autoComplete="off" className="hidden" {...register("websiteHoneyPot")} />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#244D3D]">
            {t.form.fullName} *
          </label>
          <input
            type="text"
            placeholder={pt.formExtra.namePlaceholder}
            {...register("fullName")}
            className="w-full rounded-xl border border-[#244D3D]/20 bg-[#F8F5ED]/60 px-3.5 py-2.5 text-sm text-[#202A25] focus:border-[#244D3D] focus:bg-white focus:outline-none"
          />
          {errors.fullName && <p className="mt-1 text-xs text-red-700">{pt.formExtra.errName}</p>}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#244D3D]">
            {t.form.mobileNumber} *
          </label>
          <input
            type="tel"
            placeholder="+91 98XXX XXXXX"
            {...register("mobileNumber")}
            className="w-full rounded-xl border border-[#244D3D]/20 bg-[#F8F5ED]/60 px-3.5 py-2.5 text-sm text-[#202A25] focus:border-[#244D3D] focus:bg-white focus:outline-none"
          />
          {errors.mobileNumber && <p className="mt-1 text-xs text-red-700">{pt.formExtra.errMobile}</p>}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#244D3D]">
            {t.form.emailOptional}
          </label>
          <input
            type="email"
            placeholder={pt.formExtra.emailPlaceholder}
            {...register("email")}
            className="w-full rounded-xl border border-[#244D3D]/20 bg-[#F8F5ED]/60 px-3.5 py-2.5 text-sm text-[#202A25] focus:border-[#244D3D] focus:bg-white focus:outline-none"
          />
          {errors.email && <p className="mt-1 text-xs text-red-700">{pt.formExtra.errEmail}</p>}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#244D3D]">
            {t.form.city} *
          </label>
          <input
            type="text"
            placeholder={pt.formExtra.cityPlaceholder}
            {...register("city")}
            className="w-full rounded-xl border border-[#244D3D]/20 bg-[#F8F5ED]/60 px-3.5 py-2.5 text-sm text-[#202A25] focus:border-[#244D3D] focus:bg-white focus:outline-none"
          />
          {errors.city && <p className="mt-1 text-xs text-red-700">{pt.formExtra.errCity}</p>}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#244D3D]">
            {t.form.wellnessGoal}
          </label>
          <select
            {...register("wellnessGoal")}
            className="w-full rounded-xl border border-[#244D3D]/20 bg-[#F8F5ED]/60 px-3.5 py-2.5 text-sm text-[#202A25] focus:border-[#244D3D] focus:bg-white focus:outline-none"
          >
            <option value="WeightLoss">{pt.goals.WeightLoss}</option>
            <option value="WeightGain">{pt.goals.WeightGain}</option>
            <option value="FitnessImprovement">{pt.goals.FitnessImprovement}</option>
            <option value="HealthyLifestyle">{pt.goals.HealthyLifestyle}</option>
            <option value="NutritionGuidance">{pt.goals.NutritionGuidance}</option>
            <option value="GeneralWellness">{pt.goals.GeneralWellness}</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#244D3D]">
            {t.form.preferredLanguage}
          </label>
          <select
            {...register("preferredLanguage")}
            className="w-full rounded-xl border border-[#244D3D]/20 bg-[#F8F5ED]/60 px-3.5 py-2.5 text-sm text-[#202A25] focus:border-[#244D3D] focus:bg-white focus:outline-none"
          >
            <option value="en">English</option>
            <option value="hi">Hindi (हिन्दी)</option>
            <option value="kn">Kannada (ಕನ್ನಡ)</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#244D3D]">
            {t.form.preferredTime}
          </label>
          <select
            {...register("preferredConsultationTime")}
            className="w-full rounded-xl border border-[#244D3D]/20 bg-[#F8F5ED]/60 px-3.5 py-2.5 text-sm text-[#202A25] focus:border-[#244D3D] focus:bg-white focus:outline-none"
          >
            {pt.timeSlots.map((slot) => (
              <option key={slot.value} value={slot.value}>
                {slot.label}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#244D3D]">
            {t.form.messageOptional}
          </label>
          <textarea
            rows={3}
            placeholder={pt.formExtra.messagePlaceholder}
            {...register("message")}
            className="w-full rounded-xl border border-[#244D3D]/20 bg-[#F8F5ED]/60 px-3.5 py-2.5 text-sm text-[#202A25] focus:border-[#244D3D] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-4 space-y-2.5">
        <label className="flex items-start gap-2.5 text-xs leading-relaxed text-[#202A25]/85">
          <input
            type="checkbox"
            {...register("consentToContact")}
            className="mt-0.5 h-4 w-4 rounded border-[#244D3D]/30 accent-[#244D3D]"
          />
          <span>{t.form.consentLabel}</span>
        </label>
        {errors.consentToContact && (
          <p className="text-xs text-red-700">{pt.formExtra.errConsent}</p>
        )}

        <label className="flex items-start gap-2.5 text-xs leading-relaxed text-[#202A25]/80">
          <input
            type="checkbox"
            {...register("whatsAppOptIn")}
            className="mt-0.5 h-4 w-4 rounded border-[#244D3D]/30 accent-[#244D3D]"
          />
          <span>{t.form.whatsappOptInLabel}</span>
        </label>
      </div>

      {serverError && (
        <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-800">
          {serverError}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#244D3D] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1a3a2e] disabled:opacity-60"
      >
        <Send className="h-4 w-4 text-[#D8B58A]" />
        {isSubmitting ? t.form.submitting : t.form.submitCta}
      </button>
    </form>
  );
}
