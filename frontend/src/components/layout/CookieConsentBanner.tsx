"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import { getAnalyticsConsent, setAnalyticsConsent } from "@/lib/analytics";

export function CookieConsentBanner() {
  const { t } = useApp();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (getAnalyticsConsent() === "unset") {
      const timer = setTimeout(() => setVisible(true), 800);
      return () => clearTimeout(timer);
    }
  }, []);

  const choose = (mode: "accepted" | "essential") => {
    setAnalyticsConsent(mode);
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          className="fixed bottom-20 left-3 right-3 z-50 mx-auto max-w-xl rounded-2xl border border-[#244D3D]/15 bg-white p-4 shadow-xl sm:p-5 md:bottom-5 md:left-5 md:right-auto"
        >
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#244D3D]" />
            <div className="space-y-3">
              <div>
                <h4 className="font-editorial text-base font-semibold text-[#244D3D]">
                  {t.cookie.title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[#202A25]/75">
                  {t.cookie.desc}{" "}
                  <Link href="/privacy-policy" className="font-medium text-[#244D3D] underline">
                    Privacy Policy
                  </Link>
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => choose("accepted")}
                  className="rounded-full bg-[#244D3D] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#1a3a2e]"
                >
                  {t.cookie.acceptAll}
                </button>
                <button
                  type="button"
                  onClick={() => choose("essential")}
                  className="rounded-full border border-[#244D3D]/20 bg-[#F8F5ED] px-4 py-1.5 text-xs font-semibold text-[#244D3D] hover:bg-[#A8BFA3]/25"
                >
                  {t.cookie.essentialOnly}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
