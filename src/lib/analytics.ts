"use client";

declare global {
  interface Window {
    gtag?: (
      command: "event" | "config" | "js",
      targetOrEvent: string | Date,
      params?: Record<string, string | number | boolean>
    ) => void;
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export type WhatsAppLocation =
  | "navbar"
  | "hero"
  | "problem"
  | "how_it_works"
  | "ownership"
  | "services"
  | "aso_showcase"
  | "timeline"
  | "comparison"
  | "who_its_for"
  | "security"
  | "package_starter"
  | "package_launch"
  | "package_premium"
  | "lead_form"
  | "faq"
  | "final_cta"
  | "floating_button"
  | "mobile_sticky_bar"
  | "subpage"
  | "compare_hero"
  | "contact_redirect";

/**
 * Placeholder GA4 event dispatcher.
 * Replace GA_MEASUREMENT_ID in src/config/site.ts when activating Google Analytics 4.
 */
export function trackWhatsAppClick(
  location: WhatsAppLocation,
  label?: string
): void {
  if (typeof window === "undefined") return;

  const payload = {
    event_category: "conversion",
    event_label: label ?? location,
    cta_location: location,
    destination: "whatsapp",
  };

  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", "whatsapp_click", payload);
    }
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: "whatsapp_click",
        ...payload,
      });
    }
  } catch {
    // Non-blocking analytics hook
  }
}
