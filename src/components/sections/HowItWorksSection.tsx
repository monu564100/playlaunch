"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Check, CheckCircle2, Sparkles } from "lucide-react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/config/site";
import {
  EASE_STANDARD,
  MotionProvider,
  Reveal,
} from "@/components/ui/MotionPrimitives";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function HowItWorksSection() {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const desktopFlowRef = useRef<HTMLDivElement>(null);
  const mobileFlowRef = useRef<HTMLDivElement>(null);
  const desktopPathRef = useRef<SVGPathElement>(null);
  const mobileLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReduced) return;
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const vh = window.innerHeight;

      if (desktopFlowRef.current && desktopPathRef.current) {
        const rect = desktopFlowRef.current.getBoundingClientRect();
        const start = vh * 0.82;
        const end = vh * 0.25;
        const progress = Math.min(
          1,
          Math.max(0, (start - rect.top) / (start - end + rect.height * 0.25))
        );
        desktopPathRef.current.style.strokeDashoffset = String(1 - progress);
      }

      if (mobileFlowRef.current && mobileLineRef.current) {
        const rect = mobileFlowRef.current.getBoundingClientRect();
        const start = vh * 0.85;
        const progress = Math.min(
          1,
          Math.max(0, (start - rect.top) / Math.max(rect.height * 0.85, 1))
        );
        mobileLineRef.current.style.transform = `scaleY(${progress})`;
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateProgress);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [prefersReduced]);

  const activeStep = siteConfig.howItWorks.steps[activeIndex];
  const isFinalSelected = activeIndex === siteConfig.howItWorks.steps.length;

  return (
    <MotionProvider>
      <section
        id="how-it-works"
        className="section-defer relative border-y border-[#E6EAF2] bg-[#F8FAFC] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold text-[#00754B]">
              {siteConfig.howItWorks.eyebrow}
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#0B1220] sm:text-4xl">
              {siteConfig.howItWorks.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5B6577] sm:text-lg">
              {siteConfig.howItWorks.subtitle}
            </p>
          </Reveal>

          {/* Desktop interactive horizontal SVG flow */}
          <div ref={desktopFlowRef} className="mt-14 hidden lg:block">
            <div className="relative">
              <svg
                viewBox="0 0 1000 96"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute top-3 left-0 h-24 w-full"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient
                    id="flowGrad"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#00C07F" />
                    <stop offset="55%" stopColor="#2F6BFF" />
                    <stop offset="100%" stopColor="#7C5CFF" />
                  </linearGradient>
                </defs>

                <path
                  id="playlaunch-flow-track"
                  d="M 85 48 C 180 18, 230 78, 300 48 C 370 18, 425 78, 505 48 C 585 18, 635 78, 715 48 C 795 18, 845 64, 915 48"
                  stroke="#E6EAF2"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />

                <path
                  ref={desktopPathRef}
                  d="M 85 48 C 180 18, 230 78, 300 48 C 370 18, 425 78, 505 48 C 585 18, 635 78, 715 48 C 795 18, 845 64, 915 48"
                  stroke="url(#flowGrad)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray="1"
                  strokeDashoffset={prefersReduced ? 0 : 0.75}
                />

                {!prefersReduced && (
                  <>
                    <circle r="5" fill="#00C07F">
                      <animateMotion
                        dur="4.2s"
                        repeatCount="indefinite"
                        path="M 85 48 C 180 18, 230 78, 300 48 C 370 18, 425 78, 505 48 C 585 18, 635 78, 715 48 C 795 18, 845 64, 915 48"
                      />
                    </circle>
                    <circle r="4" fill="#2F6BFF">
                      <animateMotion
                        dur="4.2s"
                        begin="2.1s"
                        repeatCount="indefinite"
                        path="M 85 48 C 180 18, 230 78, 300 48 C 370 18, 425 78, 505 48 C 585 18, 635 78, 715 48 C 795 18, 845 64, 915 48"
                      />
                    </circle>
                  </>
                )}
              </svg>

              <div className="relative z-10 grid grid-cols-5 gap-4">
                {siteConfig.howItWorks.steps.map((step, idx) => {
                  const isSelected = activeIndex === idx;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-pressed={isSelected}
                      className={`group flex flex-col items-center rounded-2xl p-3 text-center transition-[transform,background-color] duration-200 ${
                        isSelected
                          ? "bg-white/90 shadow-[0_8px_24px_-10px_rgba(47,107,255,0.22)]"
                          : "hover:bg-white/60"
                      }`}
                    >
                      <div
                        className={`flex h-14 w-14 items-center justify-center rounded-2xl border-2 text-sm font-bold transition-all duration-200 ${
                          isSelected
                            ? "border-[#1D56E0] bg-gradient-to-br from-[#00C07F] to-[#2F6BFF] text-white shadow-[0_0_0_6px_rgba(47,107,255,0.12)]"
                            : "border-[#E6EAF2] bg-white text-[#0B1220] group-hover:border-[#2F6BFF]/60"
                        }`}
                      >
                        {step.step}
                      </div>
                      <span className="mt-3 inline-block rounded-full border border-[#E6EAF2] bg-[#F8FAFC] px-2.5 py-0.5 text-[11px] font-semibold text-[#5B6577]">
                        {step.badge}
                      </span>
                      <span className="mt-1.5 font-heading text-base font-bold text-[#0B1220]">
                        {step.title}
                      </span>
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(siteConfig.howItWorks.steps.length)
                  }
                  aria-pressed={isFinalSelected}
                  className={`group flex flex-col items-center rounded-2xl p-3 text-center transition-[transform,background-color] duration-200 ${
                    isFinalSelected
                      ? "bg-white/90 shadow-[0_8px_24px_-10px_rgba(0,192,127,0.28)]"
                      : "hover:bg-white/60"
                  }`}
                >
                  <div
                    className={`relative flex h-14 w-14 items-center justify-center rounded-2xl border-2 transition-all duration-200 ${
                      isFinalSelected
                        ? "border-[#00C07F] bg-[#25D366] text-[#0B1220] shadow-[0_0_0_6px_rgba(0,192,127,0.18)]"
                        : "border-[#A7F3D0] bg-[#ECFDF5] text-[#00754B]"
                    }`}
                  >
                    <CheckCircle2 className="h-6 w-6" strokeWidth={2.2} />
                  </div>
                  <span className="mt-3 inline-block rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-semibold text-[#00754B]">
                    100% Control
                  </span>
                  <span className="mt-1.5 font-heading text-base font-bold text-[#0B1220]">
                    {siteConfig.howItWorks.finalOutcome.title}
                  </span>
                </button>
              </div>
            </div>

            <div className="mt-8">
              <AnimatePresence mode="wait">
                {isFinalSelected ? (
                  <m.div
                    key="final-outcome"
                    initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: EASE_STANDARD }}
                    className="card-surface grid items-center gap-8 p-8 lg:grid-cols-12"
                  >
                    <div className="lg:col-span-7">
                      <div className="inline-flex items-center gap-2 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-3 py-1 text-xs font-semibold text-[#00754B]">
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>Transfer Complete · You Own It</span>
                      </div>
                      <h3 className="mt-4 font-heading text-2xl font-bold text-[#0B1220]">
                        Your app is live and 100% inside your own Play Console
                      </h3>
                      <p className="mt-2.5 text-base leading-relaxed text-[#5B6577]">
                        {siteConfig.howItWorks.finalOutcome.description} Publish
                        future releases, monitor installs, and respond to user
                        reviews directly under your own Google Play developer
                        profile.
                      </p>
                      <ul className="mt-6 grid grid-cols-2 gap-3">
                        {[
                          "Live Play Store listing preserved",
                          "Full release & signing ownership",
                          "Zero recurring dependency on us",
                          "First-update support available",
                        ].map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-center gap-2 text-sm font-medium text-[#0B1220]"
                          >
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#00C07F]/15 text-[#00754B]">
                              <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                            </span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-7">
                        <WhatsAppButton
                          label="Start Step 1 on WhatsApp"
                          message={siteConfig.whatsappMessages.howItWorks}
                          location="how_it_works"
                        />
                      </div>
                    </div>
                    <div className="relative mx-auto aspect-square w-full max-w-[290px] overflow-hidden rounded-2xl border border-[#E6EAF2] bg-white p-4 lg:col-span-5">
                      <Image
                        src="/images/security-shield.webp"
                        alt="Full Google Play Console app ownership transferred securely"
                        fill
                        sizes="290px"
                        className="object-contain p-3"
                      />
                    </div>
                  </m.div>
                ) : (
                  <m.div
                    key={activeStep.id}
                    initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: EASE_STANDARD }}
                    className="card-surface grid items-center gap-8 p-8 lg:grid-cols-12"
                  >
                    <div className="lg:col-span-7">
                      <div className="flex items-center gap-2.5">
                        <span className="rounded-full bg-[#2F6BFF]/10 px-3 py-1 text-xs font-semibold text-[#1D56E0]">
                          Step {activeStep.step}
                        </span>
                        <span className="rounded-full border border-[#E6EAF2] bg-[#F8FAFC] px-3 py-1 text-xs font-semibold text-[#5B6577]">
                          {activeStep.badge}
                        </span>
                      </div>
                      <h3 className="mt-4 font-heading text-2xl font-bold text-[#0B1220]">
                        {activeStep.title}
                      </h3>
                      <p className="mt-2 text-base leading-relaxed text-[#5B6577]">
                        {activeStep.summary}
                      </p>
                      <ul className="mt-6 space-y-3">
                        {activeStep.checklist.map((item, idx) => (
                          <m.li
                            key={item}
                            initial={
                              prefersReduced ? false : { opacity: 0, x: -8 }
                            }
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              duration: 0.28,
                              delay: idx * 0.05,
                              ease: EASE_STANDARD,
                            }}
                            className="flex items-start gap-3 text-sm font-medium text-[#0B1220]"
                          >
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#00C07F]/15 text-[#00754B]">
                              <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                            </span>
                            <span>{item}</span>
                          </m.li>
                        ))}
                      </ul>
                      <div className="mt-7 flex flex-wrap items-center gap-4">
                        <WhatsAppButton
                          label="Book on WhatsApp"
                          message={siteConfig.whatsappMessages.howItWorks}
                          location="how_it_works"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setActiveIndex(
                              (prev) =>
                                (prev + 1) %
                                (siteConfig.howItWorks.steps.length + 1)
                            )
                          }
                          className="rounded-2xl border border-[#E6EAF2] bg-white px-5 py-3 text-sm font-semibold text-[#0B1220] transition-colors hover:bg-[#F8FAFC]"
                        >
                          Next step →
                        </button>
                      </div>
                    </div>
                    <div className="relative mx-auto aspect-square w-full max-w-[300px] overflow-hidden rounded-2xl border border-[#E6EAF2] bg-white lg:col-span-5">
                      <Image
                        src={activeStep.image}
                        alt={activeStep.imageAlt}
                        fill
                        sizes="300px"
                        className="object-contain p-3"
                      />
                    </div>
                  </m.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile vertical scroll-progress timeline */}
          <div ref={mobileFlowRef} className="relative mt-12 pl-8 lg:hidden">
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-6 left-3 w-[3px] rounded-full bg-[#E6EAF2]"
            />
            <div
              ref={mobileLineRef}
              aria-hidden="true"
              style={{ transform: prefersReduced ? "scaleY(1)" : "scaleY(0.2)" }}
              className="absolute top-3 bottom-6 left-3 w-[3px] origin-top rounded-full bg-gradient-to-b from-[#00C07F] via-[#2F6BFF] to-[#7C5CFF] will-change-transform"
            />

            <div className="space-y-6">
              {siteConfig.howItWorks.steps.map((step) => (
                <div key={step.id} className="relative">
                  <span className="absolute top-5 -left-8 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#1D56E0] bg-white text-[10px] font-bold text-[#0B1220]">
                    {step.step}
                  </span>
                  <article className="card-surface p-5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-heading text-lg font-bold text-[#0B1220]">
                        {step.title}
                      </h3>
                      <span className="rounded-full border border-[#E6EAF2] bg-[#F8FAFC] px-2.5 py-0.5 text-xs font-semibold text-[#5B6577]">
                        {step.badge}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-[#5B6577]">
                      {step.summary}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {step.checklist.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#0B1220]"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#00754B]"
                            strokeWidth={2.5}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </div>
              ))}

              <div className="relative">
                <span className="absolute top-5 -left-8 flex h-6 w-6 items-center justify-center rounded-full bg-[#25D366] text-[#0B1220]">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.8} />
                </span>
                <div className="card-surface border-[#A7F3D0] bg-[#ECFDF5]/60 p-5">
                  <h3 className="font-heading text-lg font-bold text-[#0B1220]">
                    {siteConfig.howItWorks.finalOutcome.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#5B6577]">
                    {siteConfig.howItWorks.finalOutcome.description}
                  </p>
                  <div className="mt-4">
                    <WhatsAppButton
                      label="Book on WhatsApp"
                      message={siteConfig.whatsappMessages.howItWorks}
                      location="how_it_works"
                      size="sm"
                      className="w-full"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-[#5B6577]">
            * {siteConfig.brand.timelineFootnote}
          </p>
        </div>
      </section>
    </MotionProvider>
  );
}
