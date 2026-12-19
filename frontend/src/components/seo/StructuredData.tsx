import React from "react";
import type { BrandConfig } from "@/types/wellness";

export function StructuredData({ brand }: { brand: BrandConfig }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    name: brand.brandName,
    description: brand.seoDefaultDescription,
    email: brand.supportEmail,
    telephone: brand.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bengaluru",
      addressCountry: "IN",
    },
    areaServed: "India & Worldwide Online",
    provider: {
      "@type": "Organization",
      name: "Joivora Technologies",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
