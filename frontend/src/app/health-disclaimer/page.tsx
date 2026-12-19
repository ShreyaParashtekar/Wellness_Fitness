import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Health Disclaimer",
};

export default function HealthDisclaimerPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-4xl space-y-6 rounded-3xl border border-[#D8B58A] bg-white p-8 shadow-sm sm:p-12">
        <h1 className="font-editorial text-4xl font-semibold text-[#244D3D]">Health Disclaimer</h1>
        <section className="space-y-4 text-sm leading-relaxed text-[#202A25]/85">
          <p>
            The wellness, nutrition, weight management, and fitness coaching content, BMI calculator, and assessment
            summaries provided on this website are strictly for general educational and lifestyle-support purposes.
          </p>
          <p>
            <strong>Not Medical Advice:</strong> Wellness coaching is not a substitute for professional medical diagnosis,
            clinical nutrition therapy, psychiatric care, or medical treatment. Always consult a qualified physician or
            licensed healthcare professional before beginning a new nutrition or exercise routine, especially if you are
            pregnant, nursing, recovering from surgery, or managing any medical condition.
          </p>
          <p>
            <strong>Screening Tools & Individual Outcomes:</strong> Body Mass Index (BMI) is a general adult screening
            metric and does not measure body composition or diagnose health conditions. Individual wellness outcomes vary
            widely and no specific weight loss or health guarantees are made.
          </p>
        </section>
      </div>
    </div>
  );
}
