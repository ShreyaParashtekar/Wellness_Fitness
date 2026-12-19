"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle, Sparkles } from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import { buildWhatsAppUrl } from "@/lib/wellness-math";
import { trackConversionEvent } from "@/lib/analytics";

export function MobileActionBar() {
  const pathname = usePathname();
  const { t, brand } = useApp();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const waHref = buildWhatsAppUrl(
    brand.whatsAppNumber,
    "Hello, I am interested in your wellness coaching programs. I would like to know more about personalized guidance and consultation availability."
  );

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#244D3D]/15 bg-[#F8F5ED]/95 px-3 py-2.5 shadow-[0_-4px_20px_rgba(32,42,37,0.08)] backdrop-blur-md md:hidden">
      <div className="mx-auto flex max-w-md items-center gap-2.5">
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackConversionEvent("whatsapp_clicked", { source: "mobile_sticky_bar" })}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-full border border-[#244D3D]/25 bg-white px-3 text-xs font-semibold text-[#244D3D] active:scale-[0.98]"
        >
          <MessageCircle className="h-4 w-4 shrink-0 text-[#244D3D]" />
          <span>{t.sections.whatsappShort}</span>
        </a>
        <Link
          href="/book-consultation"
          className="inline-flex min-h-[44px] flex-[1.4] items-center justify-center gap-1.5 rounded-full bg-[#244D3D] px-4 text-xs font-semibold text-white shadow-sm active:scale-[0.98]"
        >
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#D8B58A]" />
          <span className="truncate">{t.nav.bookConsultation}</span>
        </Link>
      </div>
    </div>
  );
}
