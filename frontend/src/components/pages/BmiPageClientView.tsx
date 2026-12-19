"use client";

import React from "react";
import { useApp } from "@/components/providers/AppProviders";
import { BmiCalculatorWidget } from "@/components/tools/BmiCalculatorWidget";

export function BmiPageClientView() {
  const { lang, pt } = useApp();
  const isIndic = lang === "kn" || lang === "hi";

  return (
    <div className="py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#244D3D]/70">
            {pt.bmiPage.eyebrow}
          </span>
          <h1
            className={`font-editorial mt-2 font-semibold text-[#244D3D] ${
              isIndic ? "text-3xl sm:text-4xl" : "text-4xl sm:text-5xl"
            }`}
          >
            {pt.bmiPage.title}
          </h1>
          <p className="mt-3 text-sm text-[#202A25]/80 sm:text-base">{pt.bmiPage.subtitle}</p>
        </div>
        <BmiCalculatorWidget />
      </div>
    </div>
  );
}
