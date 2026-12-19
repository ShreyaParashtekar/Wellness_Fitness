import type { Metadata } from "next";
import React from "react";
import { BookingPageClientView } from "@/components/pages/SecondaryPagesClientView";

export const metadata: Metadata = {
  title: "Book a Consultation",
  description: "Schedule a 1-on-1 wellness, nutrition, or fitness consultation at a convenient time slot.",
};

export default async function BookConsultationPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;
  return <BookingPageClientView manageToken={token} />;
}
