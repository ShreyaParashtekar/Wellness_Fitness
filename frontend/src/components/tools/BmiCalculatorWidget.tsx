"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Activity, Info, Scale } from "lucide-react";
import { calculateBmi, type BmiResult } from "@/lib/wellness-math";
import { useApp } from "@/components/providers/AppProviders";
import { LeadEnquiryForm } from "@/components/forms/LeadEnquiryForm";

export function BmiCalculatorWidget() {
  const { pt } = useApp();
  const [heightCm, setHeightCm] = useState("162");
  const [weightKg, setWeightKg] = useState("64");
  const [result, setResult] = useState<BmiResult>(() => calculateBmi(162, 64));
  const [error, setError] = useState<string | null>(null);
  const [showEnquiry, setShowEnquiry] = useState(false);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const h = parseFloat(heightCm);
      const w = parseFloat(weightKg);
      // Note: BMI values are NEVER transmitted to analytics/ad platforms
      setResult(calculateBmi(h, w));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Invalid inputs");
    }
  };

  return (
    <div className="space-y-8">
      <div className="grid gap-8 lg:grid-cols-12">
        <form
          onSubmit={handleCalculate}
          className="rounded-3xl border border-[#244D3D]/10 bg-white p-6 shadow-sm sm:p-8 lg:col-span-5"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#A8BFA3]/25 text-[#244D3D]">
              <Scale className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-editorial text-2xl font-semibold text-[#244D3D]">{pt.bmiPage.inputsTitle}</h2>
              <p className="text-xs text-[#202A25]/70">{pt.bmiPage.inputsSubtitle}</p>
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <label htmlFor="bmi-height" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#244D3D]">
                {pt.bmiPage.heightLabel}
              </label>
              <input
                id="bmi-height"
                type="number"
                inputMode="decimal"
                min={80}
                max={250}
                step="0.5"
                value={heightCm}
                onChange={(e) => setHeightCm(e.target.value)}
                className="w-full rounded-xl border border-[#244D3D]/20 bg-[#F8F5ED]/60 px-4 py-3 text-base font-semibold text-[#202A25] focus:border-[#244D3D] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="bmi-weight" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#244D3D]">
                {pt.bmiPage.weightLabel}
              </label>
              <input
                id="bmi-weight"
                type="number"
                inputMode="decimal"
                min={20}
                max={300}
                step="0.5"
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                className="w-full rounded-xl border border-[#244D3D]/20 bg-[#F8F5ED]/60 px-4 py-3 text-base font-semibold text-[#202A25] focus:border-[#244D3D] focus:bg-white focus:outline-none"
              />
            </div>

            {error && <p className="rounded-xl bg-red-50 px-3.5 py-2 text-xs text-red-700">{error}</p>}

            <button
              type="submit"
              className="w-full rounded-full bg-[#244D3D] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1a3a2e]"
            >
              {pt.bmiPage.calculateBtn}
            </button>
          </div>
        </form>

        <motion.div
          key={result.bmi}
          initial={{ opacity: 0.6, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col justify-between rounded-3xl border border-[#244D3D]/10 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#244D3D]/70">
                  {pt.bmiPage.resultLabel}
                </p>
                <div className="mt-1 flex items-baseline gap-3">
                  <span className="font-editorial text-5xl font-bold text-[#244D3D]">{result.bmi}</span>
                  <span className="rounded-full bg-[#A8BFA3]/30 px-3.5 py-1 text-xs font-semibold text-[#244D3D]">
                    {pt.bmiPage.categories[result.category]?.label ?? result.category}
                  </span>
                </div>
              </div>
              <Activity className="h-9 w-9 text-[#D8B58A]" />
            </div>

            {/* Visual Range Indicator */}
            <div className="mt-7">
              <div className="relative h-4 w-full overflow-hidden rounded-full bg-gradient-to-r from-[#A8BFA3] via-[#244D3D] via-55% to-[#D8B58A]">
                <div
                  className="absolute top-0 h-full w-1.5 -translate-x-1/2 rounded-full bg-white ring-2 ring-[#202A25]"
                  style={{ left: `${result.indicatorPercent}%` }}
                />
              </div>
              <div className="mt-2 grid grid-cols-2 gap-1.5 text-[11px] font-medium text-[#202A25]/65 sm:flex sm:justify-between">
                <span>{pt.bmiPage.underweight}</span>
                <span>{pt.bmiPage.healthy}</span>
                <span>{pt.bmiPage.overweight}</span>
                <span>{pt.bmiPage.obesity}</span>
              </div>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-[#202A25]/85">
              {pt.bmiPage.categories[result.category]?.note ?? result.educationalNote}
            </p>

            <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#D8B58A]/40 bg-[#F8F5ED] p-4 text-xs leading-relaxed text-[#202A25]/80">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#244D3D]" />
              <span>{pt.bmiPage.disclaimer}</span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#244D3D]/10 pt-5">
            <p className="text-xs text-[#202A25]/70">{pt.bmiPage.wantCoaching}</p>
            <button
              type="button"
              onClick={() => setShowEnquiry((v) => !v)}
              className="rounded-full bg-[#D8B58A] px-5 py-2.5 text-xs font-semibold text-[#202A25] transition hover:bg-[#cca372]"
            >
              {showEnquiry ? pt.bmiPage.hideEnquiry : pt.bmiPage.showEnquiry}
            </button>
          </div>
        </motion.div>
      </div>

      {showEnquiry && (
        <LeadEnquiryForm
          leadSourceCode="bmi-calculator"
          title="Optional Consultation Request"
          subtitle="Share your contact details if you would like a personalized 1-on-1 discussion about sustainable habits."
        />
      )}
    </div>
  );
}
