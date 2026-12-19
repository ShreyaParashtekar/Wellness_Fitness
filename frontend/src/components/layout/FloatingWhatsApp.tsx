"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import { buildWhatsAppUrl } from "@/lib/wellness-math";
import { trackConversionEvent } from "@/lib/analytics";

export function FloatingWhatsApp() {
  const pathname = usePathname();
  const { brand, t } = useApp();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const defaultMessage =
    "Hello, I am interested in your wellness coaching programs. I would like to know more about personalized guidance and consultation availability.";

  const href = buildWhatsAppUrl(brand.whatsAppNumber, defaultMessage);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackConversionEvent("whatsapp_clicked", { source: "floating_button" })}
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 hidden items-center gap-2.5 rounded-full bg-[#244D3D] px-4 py-3 text-sm font-semibold text-white shadow-lg ring-2 ring-[#D8B58A]/60 transition hover:scale-105 hover:bg-[#1a3a2e] md:flex"
    >
      <MessageCircle className="h-5 w-5 text-[#A8BFA3]" />
      <span>{t.sections.whatsappCoach}</span>
    </a>
  );
}
