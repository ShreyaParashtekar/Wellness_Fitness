import type { Metadata } from "next";
import React from "react";
import { readDbAsync } from "@/lib/server/store";
import { ContactClientView } from "@/components/pages/ContactClientView";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Connect with our wellness coaching team via enquiry form, email, or WhatsApp.",
};

export default async function ContactPage() {
  const { brandConfig } = await readDbAsync();
  return <ContactClientView brandConfig={brandConfig} />;
}
