"use client";

export interface MarketingAttribution {
  landingPage?: string;
  referrer?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  utmTerm?: string;
}

const ATTRIBUTION_KEY = "joivora_utm_attribution_v1";
const CONSENT_KEY = "joivora_analytics_consent_v1";

export function captureAndGetAttribution(): MarketingAttribution {
  if (typeof window === "undefined") return {};
  try {
    const params = new URLSearchParams(window.location.search);
    const hasUtm = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].some((k) =>
      params.has(k)
    );
    const storedRaw = sessionStorage.getItem(ATTRIBUTION_KEY);
    const existing: MarketingAttribution = storedRaw ? JSON.parse(storedRaw) : {};

    const current: MarketingAttribution = {
      landingPage: existing.landingPage || window.location.pathname,
      referrer: existing.referrer || document.referrer || undefined,
      utmSource: params.get("utm_source") || existing.utmSource,
      utmMedium: params.get("utm_medium") || existing.utmMedium,
      utmCampaign: params.get("utm_campaign") || existing.utmCampaign,
      utmContent: params.get("utm_content") || existing.utmContent,
      utmTerm: params.get("utm_term") || existing.utmTerm,
    };

    if (hasUtm || !storedRaw) {
      sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(current));
    }
    return current;
  } catch {
    return {};
  }
}

export type AnalyticsConsentState = "accepted" | "essential" | "unset";

export function getAnalyticsConsent(): AnalyticsConsentState {
  if (typeof window === "undefined") return "unset";
  const val = localStorage.getItem(CONSENT_KEY);
  if (val === "accepted" || val === "essential") return val;
  return "unset";
}

export function setAnalyticsConsent(val: "accepted" | "essential") {
  if (typeof window === "undefined") return;
  localStorage.setItem(CONSENT_KEY, val);
}

export type ConversionEventName =
  | "lead_submitted"
  | "consultation_booked"
  | "whatsapp_clicked"
  | "program_enquiry_submitted"
  | "assessment_completed"
  | "payment_completed";

/**
 * Privacy-safe conversion tracking:
 * NEVER transmits BMI, weight, height, health conditions, phone numbers, emails, or PII to ad networks.
 */
export function trackConversionEvent(
  eventName: ConversionEventName,
  metadata?: { programSlug?: string; source?: string }
) {
  if (typeof window === "undefined") return;
  if (getAnalyticsConsent() !== "accepted") return;

  const safePayload = {
    event: eventName,
    program_slug: metadata?.programSlug || undefined,
    source: metadata?.source || undefined,
  };

  const w = window as unknown as {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
    fbq?: (...args: unknown[]) => void;
  };

  if (typeof w.gtag === "function") {
    w.gtag("event", eventName, safePayload);
  }
  if (Array.isArray(w.dataLayer)) {
    w.dataLayer.push(safePayload);
  }
  if (typeof w.fbq === "function") {
    w.fbq("trackCustom", eventName, safePayload);
  }
}
