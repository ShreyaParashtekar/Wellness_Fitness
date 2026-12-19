"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { MotionConfig } from "framer-motion";
import { DICTIONARIES, type Dictionary } from "@/i18n/dictionaries";
import { PAGES_DICT, type PagesDictionary } from "@/i18n/pages-dictionaries";
import type { BrandConfig, LanguageCode } from "@/types/wellness";
import { captureAndGetAttribution } from "@/lib/analytics";

interface AppContextValue {
  lang: LanguageCode;
  setLang: (lang: LanguageCode) => void;
  t: Dictionary;
  pt: PagesDictionary;
  brand: BrandConfig;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProviders({
  children,
  initialBrand,
}: {
  children: React.ReactNode;
  initialBrand: BrandConfig;
}) {
  const [lang, setLangState] = useState<LanguageCode>("en");

  useEffect(() => {
    captureAndGetAttribution();
    const saved = localStorage.getItem("joivora_lang") as LanguageCode | null;
    if (saved && initialBrand.supportedLanguages.includes(saved)) {
      setLangState(saved);
      document.documentElement.lang = saved;
    }
  }, [initialBrand.supportedLanguages]);

  const setLang = (next: LanguageCode) => {
    setLangState(next);
    if (typeof window !== "undefined") {
      localStorage.setItem("joivora_lang", next);
      document.documentElement.lang = next;
    }
  };

  const value = useMemo<AppContextValue>(
    () => ({
      lang,
      setLang,
      t: DICTIONARIES[lang] || DICTIONARIES.en,
      pt: PAGES_DICT[lang] || PAGES_DICT.en,
      brand: initialBrand,
    }),
    [lang, initialBrand]
  );

  return (
    <MotionConfig reducedMotion="user">
      <AppContext.Provider value={value}>{children}</AppContext.Provider>
    </MotionConfig>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProviders");
  return ctx;
}
