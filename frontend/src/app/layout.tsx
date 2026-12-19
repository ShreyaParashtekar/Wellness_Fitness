import type { Metadata } from "next";
import React from "react";
import "./globals.css";
import { readDbAsync } from "@/lib/server/store";
import { AppProviders } from "@/components/providers/AppProviders";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { CookieConsentBanner } from "@/components/layout/CookieConsentBanner";

export async function generateMetadata(): Promise<Metadata> {
  const { brandConfig } = await readDbAsync();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: brandConfig.seoDefaultTitle,
      template: `%s | ${brandConfig.brandName}`,
    },
    description: brandConfig.seoDefaultDescription,
    openGraph: {
      type: "website",
      title: brandConfig.seoDefaultTitle,
      description: brandConfig.seoDefaultDescription,
      locale: "en_IN",
      siteName: brandConfig.brandName,
    },
    verification: brandConfig.googleSiteVerification
      ? { google: brandConfig.googleSiteVerification }
      : undefined,
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { brandConfig } = await readDbAsync();

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Noto+Sans+Kannada:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen overflow-x-clip bg-[#F8F5ED] text-[#202A25] antialiased">
        <AppProviders initialBrand={brandConfig}>
          <div className="flex min-h-screen flex-col">
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </div>
          <FloatingWhatsApp />
          <MobileActionBar />
          <CookieConsentBanner />
        </AppProviders>
      </body>
    </html>
  );
}
