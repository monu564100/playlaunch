"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Globe,
  Package,
  Rocket,
  Smartphone,
  Zap,
} from "lucide-react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { EASE_STANDARD, MotionProvider } from "@/components/ui/MotionPrimitives";
import { buildWhatsAppUrl } from "@/config/site";

type ExpressMode = "app" | "website";

const MODE_COPY: Record<
  ExpressMode,
  {
    label: string;
    startingInr: string;
    trackLabel: string;
    timelineSteps: string[];
    whatsappMsg: string;
  }
> = {
  app: {
    label: "Mobile App",
    startingInr: "From ₹4,999",
    trackLabel: "PlayLaunch Express (Android / Flutter App)",
    timelineSteps: ["Day 0 Scope", "Day 1 UI", "Day 2 AAB", "2–4d Ready*"],
    whatsappMsg:
      "Hi PlayLaunch! I saw your Express App Catalogue (from ₹4,999) and want fast build delivery for my Mobile App.",
  },
  website: {
    label: "Website",
    startingInr: "From ₹999",
    trackLabel: "PlayLaunch Express (Website / Storefront)",
    timelineSteps: ["0h Template", "Day 1 Copy", "Day 2 SEO", "2–4d Live*"],
    whatsappMsg:
      "Hi PlayLaunch! I saw your Express Website Catalogue (from ₹999) and want fast build delivery for my Website.",
  },
};

export function ExpressDeliveryHook({
  compact = false,
}: {
  compact?: boolean;
}) {
  const prefersReduced = useReducedMotion();
  const [mode, setMode] = useState<ExpressMode>("app");
  const activeCopy = MODE_COPY[mode];

  return (
    <MotionProvider>
      <div
        className={`group relative overflow-hidden rounded-[24px] border border-[#DCE6F7] bg-white shadow-[0_18px_48px_-24px_rgba(11,18,32,0.14)] transition-colors duration-300 hover:border-[#BFDBFE] ${
          compact ? "p-4 sm:p-5" : "p-5 sm:p-6"
        }`}
      >
        {/* Subtle top gradient hairline */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#00C07F] via-[#2F6BFF] to-[#7C5CFF]"
        />

        {/* Header Row + Interactive App/Website Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-3 py-1 text-[11px] font-bold tracking-wide text-[#00754B] uppercase">
            <span className="relative flex h-2 w-2">
              {!prefersReduced && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00C07F] opacity-65" />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00C07F]" />
            </span>
            <span>Faster Than Flipkart &amp; Amazon Delivery</span>
          </div>

          <div
            role="group"
            aria-label="Preview express delivery for App or Website"
            className="inline-flex rounded-full border border-[#E6EAF2] bg-[#F8FAFC] p-0.5"
          >
            {(["app", "website"] as const).map((mKey) => {
              const selected = mode === mKey;
              return (
                <button
                  key={mKey}
                  type="button"
                  onClick={() => setMode(mKey)}
                  className={`relative inline-flex min-h-[38px] items-center gap-1 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
                    selected ? "text-[#0B1220]" : "text-[#5B6577] hover:text-[#0B1220]"
                  }`}
                >
                  {selected && (
                    <m.span
                      layoutId={
                        compact ? "express-mode-compact" : "express-mode-full"
                      }
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white shadow-2xs ring-1 ring-[#E6EAF2]"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1">
                    {mKey === "app" ? (
                      <Smartphone className="h-3 w-3 text-[#1D56E0]" />
                    ) : (
                      <Globe className="h-3 w-3 text-[#00754B]" />
                    )}
                    {MODE_COPY[mKey].label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Hook Headline */}
        <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
          <p className="font-heading text-base font-extrabold tracking-tight text-[#0B1220] sm:text-lg">
            We deliver your{" "}
            <span className="text-brand-gradient">Website &amp; App</span>{" "}
            before Flipkart or Amazon delivers your parcel.
          </p>
          <span className="inline-flex items-center gap-1 rounded-md bg-[#0B1220] px-2 py-0.5 text-[11px] font-bold text-white">
            <Clock className="h-3 w-3 text-[#25D366]" />
            <span>2–4d* Build · {activeCopy.startingInr}</span>
          </span>
        </div>

        {/* Animated Speed Race Stage */}
        <div className="mt-4 space-y-3 rounded-2xl border border-[#E6EAF2] bg-[#F8FAFC]/80 p-3.5 sm:p-4">
          {/* Track 1: PlayLaunch < 24h */}
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
              <span className="inline-flex items-center gap-1.5 text-[#00754B]">
                <Rocket className="h-3.5 w-3.5 text-[#00C07F]" />
                <span>{activeCopy.trackLabel}</span>
              </span>
              <m.span
                animate={
                  prefersReduced
                    ? { opacity: 1 }
                    : { opacity: [0.6, 1, 1, 0.6], scale: [0.97, 1, 1, 0.97] }
                }
                transition={
                  prefersReduced
                    ? undefined
                    : {
                        duration: 5.4,
                        times: [0, 0.34, 0.85, 1],
                        repeat: Infinity,
                        ease: EASE_STANDARD,
                      }
                }
                className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2 py-0.5 text-[11px] font-bold text-[#00754B] ring-1 ring-[#A7F3D0]"
              >
                <CheckCircle2 className="h-3 w-3 text-[#00C07F]" />
                <span>2–4 Days* Build</span>
              </m.span>
            </div>

            <div className="relative h-3.5 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
              <m.div
                initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0.06 }}
                animate={
                  prefersReduced
                    ? { scaleX: 1 }
                    : { scaleX: [0.06, 1, 1, 0.06] }
                }
                transition={
                  prefersReduced
                    ? undefined
                    : {
                        duration: 5.4,
                        times: [0, 0.34, 0.85, 1],
                        repeat: Infinity,
                        ease: EASE_STANDARD,
                      }
                }
                style={{ transformOrigin: "left center" }}
                className="relative h-full w-full overflow-hidden rounded-full bg-gradient-to-r from-[#00C07F] via-[#25D366] to-[#2F6BFF]"
              >
                {!prefersReduced && (
                  <m.div
                    aria-hidden="true"
                    animate={{ x: ["-100%", "220%"] }}
                    transition={{
                      duration: 1.8,
                      repeat: Infinity,
                      repeatDelay: 1.1,
                      ease: "easeInOut",
                    }}
                    className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent"
                  />
                )}
              </m.div>
            </div>
          </div>

          {/* Track 2: Flipkart / Amazon Parcel */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[11px] font-medium text-[#5B6577]">
              <span className="inline-flex items-center gap-1.5">
                <Package className="h-3.5 w-3.5 text-[#64748B]" />
                <span>Flipkart / Amazon Parcel Delivery</span>
              </span>
              <span className="font-semibold">3–5 Days Shipping</span>
            </div>
            <div className="relative h-2 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
              <m.div
                initial={prefersReduced ? { scaleX: 0.42 } : { scaleX: 0.04 }}
                animate={
                  prefersReduced
                    ? { scaleX: 0.42 }
                    : { scaleX: [0.04, 0.42, 0.42, 0.04] }
                }
                transition={
                  prefersReduced
                    ? undefined
                    : {
                        duration: 5.4,
                        times: [0, 0.62, 0.85, 1],
                        repeat: Infinity,
                        ease: "easeOut",
                      }
                }
                style={{ transformOrigin: "left center" }}
                className="h-full w-full rounded-full bg-[#94A3B8]"
              />
            </div>
          </div>

          {/* Track 3: Traditional Agency */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[11px] font-medium text-[#5B6577]">
              <span>Traditional Software Agency</span>
              <span className="font-semibold">3–6 Weeks</span>
            </div>
            <div className="relative h-2 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
              <m.div
                initial={prefersReduced ? { scaleX: 0.14 } : { scaleX: 0.03 }}
                animate={
                  prefersReduced
                    ? { scaleX: 0.14 }
                    : { scaleX: [0.03, 0.14, 0.14, 0.03] }
                }
                transition={
                  prefersReduced
                    ? undefined
                    : {
                        duration: 5.4,
                        times: [0, 0.7, 0.85, 1],
                        repeat: Infinity,
                        ease: "easeOut",
                      }
                }
                style={{ transformOrigin: "left center" }}
                className="h-full w-full rounded-full bg-[#CBD5E1]"
              />
            </div>
          </div>

          {/* Synchronized 4-Step Express Milestones */}
          <AnimatePresence mode="wait">
            <m.div
              key={mode}
              initial={prefersReduced ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: EASE_STANDARD }}
              className="grid grid-cols-2 gap-1.5 pt-1 sm:grid-cols-4"
            >
              {activeCopy.timelineSteps.map((step, i) => (
                <div
                  key={step}
                  className={`flex items-center gap-1 rounded-lg border px-2 py-1 text-[10px] font-semibold ${
                    i === 3
                      ? "border-[#A7F3D0] bg-[#ECFDF5] text-[#00754B]"
                      : "border-[#E6EAF2] bg-white text-[#293244]"
                  }`}
                >
                  <Zap
                    className={`h-2.5 w-2.5 shrink-0 ${
                      i === 3 ? "text-[#00C07F]" : "text-[#2F6BFF]"
                    }`}
                  />
                  <span className="truncate">{step}</span>
                </div>
              ))}
            </m.div>
          </AnimatePresence>
        </div>

        {/* Footer Actions */}
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2.5">
          <p className="text-[11px] text-[#5B6577]">
            *For prebuilt websites (₹999+) &amp; apps (₹4,999+) with content ready.
          </p>
          <div className="flex items-center gap-2.5">
            <Link
              href="/services"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#1D56E0] hover:underline"
            >
              <span>203 Services &amp; Quote Calculator</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
            <a
              href={buildWhatsAppUrl(activeCopy.whatsappMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-[#25D366] px-3 py-1.5 text-[11px] font-bold text-[#0B1220] shadow-2xs transition-transform hover:-translate-y-0.5"
            >
              Book Express
            </a>
          </div>
        </div>
      </div>
    </MotionProvider>
  );
}
