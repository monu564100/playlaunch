"use client";

import { useCallback, useEffect, useState } from "react";
import { Check, MessageCircle, Rocket, ShieldCheck, X } from "lucide-react";
import { WHATSAPP_DISPLAY, buildWhatsAppUrl, siteConfig } from "@/config/site";
import { trackWhatsAppClick } from "@/lib/analytics";

const STORAGE_KEY = "pl_free_guide_popup_dismissed_v1";

export function FreePublishConversionPopup() {
  const [open, setOpen] = useState(false);

  const dismiss = useCallback(() => {
    setOpen(false);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(STORAGE_KEY) === "1") {
        return;
      }
    } catch {
      // Ignore storage access issues
    }

    const timer = window.setTimeout(() => {
      setOpen(true);
    }, 1500);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, dismiss]);

  if (!open) return null;

  const waHref = buildWhatsAppUrl(
    "Hi PlayLaunch! I saw your guide and want to make my app live on Google Play in 2–3 days. Can we DM?"
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1220]/45 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pl-popup-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) dismiss();
      }}
    >
      <div className="relative max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-[24px] border border-[#E6EAF2] bg-white p-6 shadow-[0_24px_64px_-16px_rgba(11,18,32,0.28)] sm:p-7">
        {/* Soft gradient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-gradient-to-br from-[#00C07F]/18 via-[#2F6BFF]/12 to-[#7C5CFF]/15 blur-2xl"
        />

        <button
          type="button"
          onClick={dismiss}
          aria-label="Close popup"
          className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E6EAF2] bg-white text-[#5B6577] transition-colors hover:bg-[#F8FAFC] hover:text-[#0B1220]"
        >
          <X className="h-4 w-4" strokeWidth={2} />
        </button>

        <span className="relative inline-flex items-center gap-1.5 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-3 py-1 text-xs font-bold text-[#00754B]">
          <Rocket className="h-3.5 w-3.5" />
          <span>Fast Org Console Launch</span>
        </span>

        <h2
          id="pl-popup-title"
          className="relative mt-4 pr-6 font-heading text-2xl font-extrabold tracking-tight text-[#0B1220]"
        >
          Live Your App in 2–3 Days* on Google Play
        </h2>

        <p className="relative mt-2.5 text-sm leading-relaxed text-[#5B6577]">
          Don&apos;t waste weeks stuck in 14-day closed testing or risky first
          uploads. DM our team on WhatsApp and get a full audit, ASO creatives,
          and live publishing handled end to end.
        </p>

        <ul className="relative mt-4 space-y-2 text-xs font-medium text-[#0B1220]">
          {[
            "Day 0 app policy, permissions & API 36 compliance audit",
            "ASO icon, feature banner & Play Store screenshots included",
            "Published via PlayLaunch Org Console (target 2–3 days* after audit)",
            "100% ownership transferred once your console verifies (<48h* review*)",
          ].map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#00C07F]/18 text-[#00754B]">
                <Check className="h-3 w-3" strokeWidth={2.5} />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="relative mt-6 space-y-2.5">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              trackWhatsAppClick("subpage", "popup_live_app_2_3_days");
              dismiss();
            }}
            className="btn-shine flex w-full items-center justify-center gap-2.5 rounded-2xl bg-[#25D366] px-5 py-3.5 text-sm font-bold text-[#0B1220] shadow-[0_8px_24px_-6px_rgba(37,211,102,0.55)] transition-colors hover:bg-[#1EC45B] sm:text-base"
          >
            <MessageCircle className="h-5 w-5 shrink-0" strokeWidth={2.2} />
            <span>DM on WhatsApp Now ({WHATSAPP_DISPLAY})</span>
          </a>

          <button
            type="button"
            onClick={dismiss}
            className="w-full py-1.5 text-center text-xs font-medium text-[#5B6577] hover:text-[#0B1220]"
          >
            No thanks, continue reading guide
          </button>
        </div>

        <p className="relative mt-3 flex items-center justify-center gap-1.5 border-t border-[#E6EAF2] pt-3 text-[11px] text-[#5B6577]">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#00C07F]" />
          <span>* {siteConfig.brand.timelineFootnote}</span>
        </p>
      </div>
    </div>
  );
}
