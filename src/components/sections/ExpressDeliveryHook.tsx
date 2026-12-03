"use client";

import Link from "next/link";
import { ArrowRight, Clock, Package, Rocket, Zap } from "lucide-react";
import { m, useReducedMotion } from "framer-motion";
import { MotionProvider } from "@/components/ui/MotionPrimitives";
import { buildWhatsAppUrl } from "@/config/site";

export function ExpressDeliveryHook({
  compact = false,
}: {
  compact?: boolean;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <MotionProvider>
      <div
        className={`relative overflow-hidden rounded-[22px] border border-[#BFDBFE] bg-gradient-to-br from-[#F8FAFC] via-white to-[#ECFDF5]/60 shadow-[0_12px_36px_-18px_rgba(47,107,255,0.22)] ${
          compact ? "p-4 sm:p-5" : "p-5 sm:p-6"
        }`}
      >
        {/* Header Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-3 py-1 text-[11px] font-bold tracking-wide text-[#00754B] uppercase">
            <Zap className="h-3.5 w-3.5 fill-[#00C07F] text-[#00754B]" />
            <span>Faster Than Flipkart &amp; Amazon Delivery</span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#0B1220] px-2.5 py-1 text-[11px] font-bold text-white">
            <Clock className="h-3 w-3 text-[#25D366]" />
            <span>&lt; 1 Day Express*</span>
          </span>
        </div>

        <p className="mt-3 font-heading text-base font-extrabold tracking-tight text-[#0B1220] sm:text-lg">
          We deliver your{" "}
          <span className="text-brand-gradient">Website &amp; App</span> before
          Flipkart or Amazon delivers your parcel.
        </p>

        {/* Animated Race Tracks */}
        <div className="mt-4 space-y-2.5">
          {/* Track 1: PlayLaunch < 1 Day */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[11px] font-bold">
              <span className="inline-flex items-center gap-1.5 text-[#00754B]">
                <Rocket className="h-3.5 w-3.5 text-[#00C07F]" />
                PlayLaunch Express (App &amp; Website)
              </span>
              <span className="rounded-md bg-[#ECFDF5] px-1.5 py-0.5 text-[#00754B]">
                &lt; 1 Day (&lt; 24 hrs)*
              </span>
            </div>
            <div className="relative h-3 w-full overflow-hidden rounded-full bg-[#E6EAF2]">
              <m.div
                initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0.08 }}
                animate={
                  prefersReduced
                    ? { scaleX: 1 }
                    : { scaleX: [0.08, 1, 1, 0.08] }
                }
                transition={
                  prefersReduced
                    ? undefined
                    : {
                        duration: 4.8,
                        times: [0, 0.36, 0.85, 1],
                        repeat: Infinity,
                        ease: "easeOut",
                      }
                }
                style={{ transformOrigin: "left center" }}
                className="h-full w-full rounded-full bg-gradient-to-r from-[#00C07F] via-[#25D366] to-[#2F6BFF]"
              />
            </div>
          </div>

          {/* Track 2: Flipkart / Amazon Standard Parcel */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[11px] font-medium text-[#5B6577]">
              <span className="inline-flex items-center gap-1.5">
                <Package className="h-3.5 w-3.5 text-[#64748B]" />
                Flipkart / Amazon Parcel Delivery
              </span>
              <span>2–4 Days</span>
            </div>
            <div className="relative h-2 w-full overflow-hidden rounded-full bg-[#E6EAF2]">
              <m.div
                initial={prefersReduced ? { scaleX: 0.44 } : { scaleX: 0.06 }}
                animate={
                  prefersReduced
                    ? { scaleX: 0.44 }
                    : { scaleX: [0.06, 0.44, 0.44, 0.06] }
                }
                transition={
                  prefersReduced
                    ? undefined
                    : {
                        duration: 4.8,
                        times: [0, 0.65, 0.85, 1],
                        repeat: Infinity,
                        ease: "easeOut",
                      }
                }
                style={{ transformOrigin: "left center" }}
                className="h-full w-full rounded-full bg-[#94A3B8]"
              />
            </div>
          </div>

          {/* Track 3: Typical Agency */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[11px] font-medium text-[#5B6577]">
              <span>Typical Dev Agency</span>
              <span>3–6 Weeks</span>
            </div>
            <div className="relative h-2 w-full overflow-hidden rounded-full bg-[#E6EAF2]">
              <m.div
                initial={prefersReduced ? { scaleX: 0.16 } : { scaleX: 0.04 }}
                animate={
                  prefersReduced
                    ? { scaleX: 0.16 }
                    : { scaleX: [0.04, 0.16, 0.16, 0.04] }
                }
                transition={
                  prefersReduced
                    ? undefined
                    : {
                        duration: 4.8,
                        times: [0, 0.72, 0.85, 1],
                        repeat: Infinity,
                        ease: "easeOut",
                      }
                }
                style={{ transformOrigin: "left center" }}
                className="h-full w-full rounded-full bg-[#CBD5E1]"
              />
            </div>
          </div>
        </div>

        {/* Footer CTA & Scope Note */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E6EAF2] pt-3">
          <p className="text-[11px] text-[#5B6577]">
            *Applies to prebuilt websites &amp; apps from ₹999 with content ready.
          </p>
          <div className="flex items-center gap-3">
            <Link
              href="/services"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#1D56E0] hover:underline"
            >
              <span>170+ Services</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
            <a
              href={buildWhatsAppUrl(
                "Hi PlayLaunch! I want <1 day express delivery for my website or mobile app."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-[#25D366] px-3 py-1 text-[11px] font-bold text-[#0B1220] hover:opacity-90"
            >
              Book Express
            </a>
          </div>
        </div>
      </div>
    </MotionProvider>
  );
}
