"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Mail,
  MessageCircle,
  PauseCircle,
  Smartphone,
  Globe,
} from "lucide-react";
import {
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
  siteConfig,
} from "@/config/site";
import { trackWhatsAppClick } from "@/lib/analytics";

type IntentType = "app" | "website";

const INTENT_MESSAGES: Record<IntentType, { label: string; message: string }> = {
  app: {
    label: "Live My App (Google Play)",
    message: "Hey, I want to live my app",
  },
  website: {
    label: "Live My Website",
    message: "Hey, I want to live my website",
  },
};

export function ContactRedirectClient() {
  const [intent, setIntent] = useState<IntentType>("app");
  const [paused, setPaused] = useState(false);
  const [remainingMs, setRemainingMs] = useState(2000);
  const [redirectTriggered, setRedirectTriggered] = useState(false);

  const selected = INTENT_MESSAGES[intent];
  const whatsappUrl = buildWhatsAppUrl(selected.message);

  useEffect(() => {
    if (paused) return;

    const startedAt = Date.now();
    const duration = 2000;

    const tick = window.setInterval(() => {
      const elapsed = Date.now() - startedAt;
      const left = Math.max(0, duration - elapsed);
      setRemainingMs(left);
    }, 50);

    const timer = window.setTimeout(() => {
      setRemainingMs(0);
      setRedirectTriggered(true);
      trackWhatsAppClick("contact_redirect", `auto_2s_${intent}`);
      window.location.href = buildWhatsAppUrl(INTENT_MESSAGES[intent].message);
    }, duration);

    return () => {
      window.clearInterval(tick);
      window.clearTimeout(timer);
    };
  }, [paused, intent]);

  const progressPct = paused
    ? 0
    : Math.min(100, Math.round(((2000 - remainingMs) / 2000) * 100));
  const secondsDisplay = Math.ceil(remainingMs / 1000);

  return (
    <section className="relative overflow-hidden bg-white py-14 sm:py-20">
      <div
        aria-hidden="true"
        className="bg-dotted-grid pointer-events-none absolute inset-0 opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-80 w-[36rem] -translate-x-1/2 rounded-full bg-gradient-to-tr from-[#00C07F]/12 via-[#2F6BFF]/10 to-[#7C5CFF]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <div className="card-surface overflow-hidden border border-[#E6EAF2] bg-white p-7 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-3.5 py-1 text-xs font-bold text-[#00754B]">
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Direct WhatsApp Connect · {WHATSAPP_DISPLAY}</span>
            </span>

            {!paused && !redirectTriggered ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6EAF2] bg-[#F8FAFC] px-3 py-1 text-xs font-semibold text-[#0B1220]">
                <Clock className="h-3.5 w-3.5 text-[#1D56E0]" />
                <span>Redirecting in {secondsDisplay}s…</span>
              </span>
            ) : redirectTriggered ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-3 py-1 text-xs font-semibold text-[#00754B]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Opening WhatsApp…</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6EAF2] bg-[#F8FAFC] px-3 py-1 text-xs font-semibold text-[#5B6577]">
                <PauseCircle className="h-3.5 w-3.5" />
                <span>Auto-redirect paused</span>
              </span>
            )}
          </div>

          <h1 className="mt-5 font-heading text-3xl font-extrabold tracking-tight text-[#0B1220] sm:text-4xl">
            Connecting You to PlayLaunch on WhatsApp
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#5B6577]">
            Taking you directly to WhatsApp (<strong>{WHATSAPP_DISPLAY}</strong>)
            with your prefilled message so we can audit your build and map out a
            fast launch on an under-30-minute onboarding call.
          </p>

          {/* 2-second visual progress bar */}
          <div className="mt-6">
            <div className="h-2 w-full overflow-hidden rounded-full bg-[#E6EAF2]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#00C07F] via-[#25D366] to-[#2F6BFF] transition-all duration-75"
                style={{ width: `${redirectTriggered ? 100 : progressPct}%` }}
              />
            </div>
          </div>

          {/* Quick intent selector */}
          <div className="mt-6">
            <p className="text-xs font-bold tracking-wider text-[#5B6577] uppercase">
              Prefilled WhatsApp Message
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setIntent("app");
                  setPaused(true);
                }}
                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                  intent === "app"
                    ? "bg-[#0B1220] text-white"
                    : "border border-[#E6EAF2] bg-[#F8FAFC] text-[#5B6577] hover:text-[#0B1220]"
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" />
                <span>Live My App</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setIntent("website");
                  setPaused(true);
                }}
                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                  intent === "website"
                    ? "bg-[#0B1220] text-white"
                    : "border border-[#E6EAF2] bg-[#F8FAFC] text-[#5B6577] hover:text-[#0B1220]"
                }`}
              >
                <Globe className="h-3.5 w-3.5" />
                <span>Live My Website</span>
              </button>
            </div>

            <div className="mt-3 rounded-2xl border border-[#E6EAF2] bg-[#F8FAFC] px-4 py-3 text-sm font-medium text-[#0B1220]">
              &ldquo;{selected.message}&rdquo;
            </div>
          </div>

          {/* Instant manual CTA + pause option */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackWhatsAppClick("contact_redirect", `manual_${intent}`)
              }
              className="btn-shine inline-flex items-center justify-center gap-2.5 rounded-2xl bg-[#25D366] px-6 py-4 text-base font-semibold text-[#0B1220] shadow-[0_6px_20px_-6px_rgba(37,211,102,0.55)] transition-colors hover:bg-[#1EC45B]"
            >
              <MessageCircle className="h-5 w-5" />
              <span>Open WhatsApp Now</span>
              <ArrowUpRight className="h-4 w-4 opacity-80" />
            </a>

            {!paused && !redirectTriggered && (
              <button
                type="button"
                onClick={() => setPaused(true)}
                className="inline-flex items-center gap-2 rounded-2xl border border-[#E6EAF2] bg-white px-4 py-3.5 text-sm font-semibold text-[#5B6577] transition-colors hover:bg-[#F8FAFC] hover:text-[#0B1220]"
              >
                <span>Cancel auto-redirect</span>
              </button>
            )}
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#E6EAF2] pt-5 text-xs text-[#5B6577]">
            <a
              href={`mailto:${siteConfig.brand.email}`}
              className="inline-flex items-center gap-1.5 hover:text-[#0B1220]"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>{siteConfig.brand.email}</span>
            </a>
            <div className="flex flex-wrap gap-4 font-semibold text-[#1D56E0]">
              <Link href="/play-store-publishing" className="hover:underline">
                Play Store Publishing
              </Link>
              <Link href="/services" className="hover:underline">
                Service Catalogue
              </Link>
              <Link href="/" className="hover:underline">
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
