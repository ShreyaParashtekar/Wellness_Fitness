"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { trackConversionEvent } from "@/lib/analytics";
import { useApp } from "@/components/providers/AppProviders";
import type { WellnessGoal } from "@/types/wellness";

const GOAL_OPTIONS: { value: WellnessGoal; label: string; desc: string }[] = [
  { value: "WeightLoss", label: "Healthy Weight Loss", desc: "Steady, sustainable fat loss without crash diets" },
  { value: "WeightGain", label: "Healthy Weight Gain", desc: "Nutrient-dense meals and lean vitality" },
  { value: "FitnessImprovement", label: "Fitness & Strength", desc: "Energy, stamina, and consistent movement" },
  { value: "NutritionGuidance", label: "Nutrition Guidance", desc: "Practical balanced meals for daily life" },
  { value: "HealthyLifestyle", label: "Healthy Lifestyle", desc: "Sleep, hydration, stress balance, and habits" },
  { value: "GeneralWellness", label: "Sustainable Maintenance", desc: "Long-term stability and mindful wellness" },
];

const ACTIVITY_OPTIONS = [
  "Mostly sedentary (desk work, minimal daily exercise)",
  "Lightly active (occasional walks or household movement)",
  "Moderately active (2–3 structured workouts per week)",
  "Active (4+ workouts weekly, looking to optimize nutrition)",
];

const ROUTINE_OPTIONS = [
  "Busy 9–6 workday / corporate schedule",
  "Homemaker or caregiving routine",
  "Shift work or irregular meal timings",
  "Frequent travel or dining out",
];

const FORMAT_OPTIONS = [
  "1-on-1 Online Video Coaching",
  "Guided WhatsApp Check-ins + Custom Plan",
  "Combined Nutrition + Home Workout Coaching",
];

const SCHEDULE_OPTIONS = [
  "Morning (9 AM - 12 PM IST)",
  "Afternoon (12 PM - 4 PM IST)",
  "Evening (4 PM - 7 PM IST)",
  "Weekend Consultation",
];

export function WellnessAssessmentWidget() {
  const { pt, t } = useApp();
  const [step, setStep] = useState(0);
  const [primaryGoal, setPrimaryGoal] = useState<WellnessGoal>("WeightLoss");
  const [activityLevel, setActivityLevel] = useState(ACTIVITY_OPTIONS[1]);
  const [lifestyleRoutine, setLifestyleRoutine] = useState(ROUTINE_OPTIONS[0]);
  const [preferredFormat, setPreferredFormat] = useState(FORMAT_OPTIONS[0]);
  const [preferredSchedule, setPreferredSchedule] = useState(SCHEDULE_OPTIONS[0]);
  const [preferredLanguage, setPreferredLanguage] = useState("en");

  // Optional contact step
  const [fullName, setFullName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [city, setCity] = useState("");
  const [consentToContact, setConsentToContact] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    summaryRecommendation: string;
    recommendedProgramRoute: string;
    recommendedProgramTitle: string;
    leadId?: string;
  } | null>(null);

  const totalSteps = 6;

  const submitAssessment = async (withContact: boolean) => {
    setSubmitting(true);
    try {
      const res = await fetch("/api/assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          primaryGoal,
          activityLevel,
          lifestyleRoutine,
          preferredFormat,
          preferredSchedule,
          preferredLanguage,
          ...(withContact && consentToContact
            ? { fullName, mobileNumber, city, consentToContact, whatsAppOptIn: true }
            : {}),
        }),
      });
      const json = await res.json();
      if (json.success) {
        setResult(json.data);
        trackConversionEvent("assessment_completed", { source: "wellness_assessment" });
        if (json.data.leadId) {
          trackConversionEvent("lead_submitted", { source: "wellness_assessment" });
        }
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl border border-[#A8BFA3]/40 bg-white p-8 shadow-sm"
      >
        <div className="flex items-center gap-3 text-[#244D3D]">
          <CheckCircle2 className="h-7 w-7 text-[#244D3D]" />
          <span className="text-xs font-semibold uppercase tracking-[0.18em]">
            {pt.assessmentPage.summaryEyebrow}
          </span>
        </div>

        <h3 className="font-editorial mt-3 text-3xl font-semibold text-[#244D3D]">
          {pt.assessmentPage.recommendedPrefix} {result.recommendedProgramTitle}
        </h3>
        <p className="mt-4 text-base leading-relaxed text-[#202A25]/85">
          {result.summaryRecommendation}
        </p>

        {result.leadId && (
          <div className="mt-5 rounded-2xl bg-[#A8BFA3]/20 px-4 py-3 text-sm font-medium text-[#244D3D]">
            {pt.assessmentPage.savedBanner}
          </div>
        )}

        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/book-consultation"
            className="inline-flex items-center gap-2 rounded-full bg-[#244D3D] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1a3a2e]"
          >
            <Sparkles className="h-4 w-4 text-[#D8B58A]" />
            {pt.assessmentPage.book1on1}
          </Link>
          <Link
            href={result.recommendedProgramRoute}
            className="rounded-full border border-[#244D3D]/20 px-6 py-3 text-sm font-semibold text-[#244D3D] hover:bg-[#F8F5ED]"
          >
            {pt.assessmentPage.explorePrefix} {result.recommendedProgramTitle}
          </Link>
          <button
            type="button"
            onClick={() => {
              setResult(null);
              setStep(0);
            }}
            className="rounded-full px-4 py-3 text-sm font-medium text-[#202A25]/70 hover:text-[#244D3D]"
          >
            {pt.assessmentPage.retake}
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="rounded-3xl border border-[#244D3D]/10 bg-white p-5 shadow-sm sm:p-10">
      <div className="mb-8">
        <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#244D3D]/70">
          <span>{pt.assessmentPage.stepOf} {step + 1} / {totalSteps}</span>
          <span>{Math.round(((step + 1) / totalSteps) * 100)}% {pt.assessmentPage.complete}</span>
        </div>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#F8F5ED]">
          <motion.div
            className="h-full rounded-full bg-[#244D3D]"
            animate={{ width: `${((step + 1) / totalSteps) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -16 }}
          transition={{ duration: 0.22 }}
          className="sm:min-h-[250px]"
        >
          {step === 0 && (
            <div>
              <h3 className="font-editorial text-2xl font-semibold text-[#244D3D]">
                {pt.assessmentPage.q1}
              </h3>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {GOAL_OPTIONS.map((g) => (
                  <button
                    key={g.value}
                    type="button"
                    onClick={() => setPrimaryGoal(g.value)}
                    className={`rounded-2xl border p-4 text-left transition ${
                      primaryGoal === g.value
                        ? "border-[#244D3D] bg-[#244D3D] text-white"
                        : "border-[#244D3D]/15 bg-[#F8F5ED]/60 text-[#202A25] hover:border-[#244D3D]/40"
                    }`}
                  >
                    <p className="font-semibold">{pt.goals[g.value] ?? g.label}</p>
                    <p className={`mt-1 text-xs ${primaryGoal === g.value ? "text-white/80" : "text-[#202A25]/70"}`}>
                      {g.desc}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 1 && (
            <div>
              <h3 className="font-editorial text-2xl font-semibold text-[#244D3D]">
                {pt.assessmentPage.q2}
              </h3>
              <div className="mt-5 space-y-3">
                {ACTIVITY_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setActivityLevel(opt)}
                    className={`block w-full rounded-2xl border p-4 text-left text-sm font-medium transition ${
                      activityLevel === opt
                        ? "border-[#244D3D] bg-[#244D3D] text-white"
                        : "border-[#244D3D]/15 bg-[#F8F5ED]/60 hover:border-[#244D3D]/40"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h3 className="font-editorial text-2xl font-semibold text-[#244D3D]">
                {pt.assessmentPage.q3}
              </h3>
              <div className="mt-5 space-y-3">
                {ROUTINE_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setLifestyleRoutine(opt)}
                    className={`block w-full rounded-2xl border p-4 text-left text-sm font-medium transition ${
                      lifestyleRoutine === opt
                        ? "border-[#244D3D] bg-[#244D3D] text-white"
                        : "border-[#244D3D]/15 bg-[#F8F5ED]/60 hover:border-[#244D3D]/40"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h3 className="font-editorial text-2xl font-semibold text-[#244D3D]">
                {pt.assessmentPage.q4}
              </h3>
              <div className="mt-5 space-y-3">
                {FORMAT_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setPreferredFormat(opt)}
                    className={`block w-full rounded-2xl border p-4 text-left text-sm font-medium transition ${
                      preferredFormat === opt
                        ? "border-[#244D3D] bg-[#244D3D] text-white"
                        : "border-[#244D3D]/15 bg-[#F8F5ED]/60 hover:border-[#244D3D]/40"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <h3 className="font-editorial text-2xl font-semibold text-[#244D3D]">
                  {pt.assessmentPage.q5}
                </h3>
                <p className="mt-1 text-xs text-[#202A25]/70">{pt.assessmentPage.q5Sub}</p>
                <div className="mt-4 space-y-2.5">
                  {SCHEDULE_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setPreferredSchedule(opt)}
                      className={`block w-full rounded-xl border px-4 py-3 text-left text-sm font-medium ${
                        preferredSchedule === opt
                          ? "border-[#244D3D] bg-[#244D3D] text-white"
                          : "border-[#244D3D]/15 bg-[#F8F5ED]/60"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#244D3D]">
                  {pt.assessmentPage.q5Lang}
                </label>
                <select
                  value={preferredLanguage}
                  onChange={(e) => setPreferredLanguage(e.target.value)}
                  className="w-full rounded-xl border border-[#244D3D]/20 bg-[#F8F5ED]/60 px-4 py-3 text-sm"
                >
                  <option value="en">English</option>
                  <option value="hi">Hindi (हिन्दी)</option>
                  <option value="kn">Kannada (ಕನ್ನಡ)</option>
                </select>
              </div>
            </div>
          )}

          {step === 5 && (
            <div>
              <h3 className="font-editorial text-2xl font-semibold text-[#244D3D]">
                {pt.assessmentPage.q6}
              </h3>
              <p className="mt-1 text-sm text-[#202A25]/75">{pt.assessmentPage.q6Sub}</p>

              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                <input
                  type="text"
                  placeholder={t.form.fullName}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="rounded-xl border border-[#244D3D]/20 bg-[#F8F5ED]/60 px-3.5 py-2.5 text-sm"
                />
                <input
                  type="tel"
                  placeholder={t.form.mobileNumber}
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value)}
                  className="rounded-xl border border-[#244D3D]/20 bg-[#F8F5ED]/60 px-3.5 py-2.5 text-sm"
                />
                <input
                  type="text"
                  placeholder={t.form.city}
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="rounded-xl border border-[#244D3D]/20 bg-[#F8F5ED]/60 px-3.5 py-2.5 text-sm"
                />
              </div>

              <label className="mt-4 flex items-start gap-2.5 text-xs text-[#202A25]/80">
                <input
                  type="checkbox"
                  checked={consentToContact}
                  onChange={(e) => setConsentToContact(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#244D3D]"
                />
                <span>{pt.assessmentPage.q6Consent}</span>
              </label>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="mt-8 flex flex-col-reverse gap-3 border-t border-[#244D3D]/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          disabled={step === 0}
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full border border-[#244D3D]/20 px-5 py-2.5 text-sm font-medium text-[#244D3D] disabled:opacity-40 sm:w-auto"
        >
          <ArrowLeft className="h-4 w-4" />
          {pt.assessmentPage.back}
        </button>

        {step < totalSteps - 1 ? (
          <button
            type="button"
            onClick={() => setStep((s) => s + 1)}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#244D3D] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1a3a2e] sm:w-auto"
          >
            {pt.assessmentPage.continueBtn}
            <ArrowRight className="h-4 w-4" />
          </button>
        ) : (
          <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:flex-wrap">
            <button
              type="button"
              disabled={submitting}
              onClick={() => submitAssessment(false)}
              className="min-h-[44px] w-full rounded-full border border-[#244D3D]/25 px-5 py-2.5 text-sm font-semibold text-[#244D3D] hover:bg-[#F8F5ED] sm:w-auto"
            >
              {pt.assessmentPage.viewSummaryOnly}
            </button>
            <button
              type="button"
              disabled={submitting || !fullName.trim() || !mobileNumber.trim() || !consentToContact}
              onClick={() => submitAssessment(true)}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#244D3D] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1a3a2e] disabled:opacity-50 sm:w-auto"
            >
              <Sparkles className="h-4 w-4 text-[#D8B58A]" />
              {submitting ? pt.assessmentPage.generating : pt.assessmentPage.getSummaryGuidance}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
