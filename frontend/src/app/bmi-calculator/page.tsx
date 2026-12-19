import type { Metadata } from "next";
import React from "react";
import { BmiPageClientView } from "@/components/pages/BmiPageClientView";

export const metadata: Metadata = {
  title: "BMI Calculator",
  description: "Interactive adult BMI screening calculator with educational wellness context.",
};

export default function BmiCalculatorPage() {
  return <BmiPageClientView />;
}
