"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, GripVertical, Check, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function AsoShowcaseSection() {
  const [sliderPos, setSliderPos] = useState(54);
  const [dragging, setDragging] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const screens = siteConfig.asoShowcase.screens;

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % screens.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [paused, screens.length]);

  const updateSliderFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(8, Math.min(92, Math.round(rawPct))));
  };

  return (
    <section
      id="aso-showcase"
      className="section-defer border-t border-[#E6EAF2] bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-[#00754B]">
            {siteConfig.asoShowcase.eyebrow}
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#0B1220] sm:text-4xl">
            {siteConfig.asoShowcase.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#5B6577] sm:text-lg">
            {siteConfig.asoShowcase.subtitle}
          </p>
        </Reveal>

        {/* Interactive Before / After Comparison Slider */}
        <div className="mt-12 grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div
              ref={containerRef}
              onPointerDown={(e) => {
                setDragging(true);
                e.currentTarget.setPointerCapture(e.pointerId);
                updateSliderFromClientX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (dragging) updateSliderFromClientX(e.clientX);
              }}
              onPointerUp={() => setDragging(false)}
              onPointerCancel={() => setDragging(false)}
              className="relative aspect-square max-h-[460px] w-full cursor-ew-resize select-none overflow-hidden rounded-[24px] border border-[#E6EAF2] bg-white shadow-[0_14px_40px_-14px_rgba(11,18,32,0.12)] touch-none"
            >
              {/* After layer (full underneath) */}
              <div className="absolute inset-0 bg-white">
                <Image
                  src={siteConfig.asoShowcase.after.image}
                  alt={siteConfig.asoShowcase.after.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 92vw, 560px"
                  className="object-contain p-4"
                />
                <span
                  className={`absolute top-3 right-3 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-2.5 py-1 text-xs font-semibold text-[#00754B] transition-opacity duration-150 ${
                    sliderPos > 72 ? "opacity-0" : "opacity-100"
                  }`}
                >
                  After · ASO
                </span>
              </div>

              {/* Before layer (clipped from left to sliderPos) */}
              <div
                className="absolute inset-0 bg-[#F8FAFC]"
                style={{
                  clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
                }}
              >
                <Image
                  src={siteConfig.asoShowcase.before.image}
                  alt={siteConfig.asoShowcase.before.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 92vw, 560px"
                  className="object-contain p-4"
                />
                <span
                  className={`absolute top-3 left-3 rounded-full border border-[#E6EAF2] bg-white px-2.5 py-1 text-xs font-semibold text-[#5B6577] transition-opacity duration-150 ${
                    sliderPos < 28 ? "opacity-0" : "opacity-100"
                  }`}
                >
                  Before
                </span>
              </div>

              {/* Divider & Handle */}
              <div
                aria-hidden="true"
                style={{ left: `${sliderPos}%` }}
                className="pointer-events-none absolute top-0 bottom-0 z-20 w-[2px] -translate-x-1/2 bg-[#2F6BFF]"
              >
                <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E6EAF2] bg-white text-[#0B1220] shadow-lg">
                  <GripVertical className="h-5 w-5 text-[#1D56E0]" />
                </div>
              </div>
            </div>

            {/* Accessible range slider control */}
            <div className="mt-4 flex items-center gap-3 px-1">
              <span className="text-xs font-semibold text-[#5B6577]">
                Before
              </span>
              <input
                type="range"
                min={8}
                max={92}
                value={sliderPos}
                aria-label="Compare weak listing versus ASO-optimized listing"
                onChange={(e) => setSliderPos(Number(e.target.value))}
                className="h-2 w-full cursor-pointer accent-[#1D56E0]"
              />
              <span className="text-xs font-semibold text-[#00754B]">
                After ASO
              </span>
            </div>
          </div>

          {/* Side comparison notes */}
          <div className="space-y-5 lg:col-span-5">
            <div className="card-surface bg-[#F8FAFC] p-6">
              <p className="text-xs font-semibold text-[#5B6577]">
                {siteConfig.asoShowcase.before.label}
              </p>
              <ul className="mt-3 space-y-2.5">
                {siteConfig.asoShowcase.before.notes.map((note) => (
                  <li
                    key={note}
                    className="flex items-start gap-2.5 text-sm text-[#5B6577]"
                  >
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-[#94A3B8]" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card-surface border-[#A7F3D0] bg-[#ECFDF5]/40 p-6">
              <p className="text-xs font-semibold text-[#00754B]">
                {siteConfig.asoShowcase.after.label}
              </p>
              <ul className="mt-3 space-y-2.5">
                {siteConfig.asoShowcase.after.notes.map((note) => (
                  <li
                    key={note}
                    className="flex items-start gap-2.5 text-sm font-medium text-[#0B1220]"
                  >
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#00C07F]/20 text-[#00754B]">
                      <Check className="h-3 w-3" strokeWidth={2.8} />
                    </span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <WhatsAppButton
              label="Get ASO assets for your app"
              message={siteConfig.whatsappMessages.aso}
              location="aso_showcase"
              className="w-full"
            />
          </div>
        </div>

        {/* Sample Screenshot Set & Feature Graphic Carousel */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="mt-16 rounded-[24px] border border-[#E6EAF2] bg-[#F8FAFC] p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h3 className="font-heading text-xl font-bold text-[#0B1220] sm:text-2xl">
                {siteConfig.asoShowcase.carouselTitle}
              </h3>
              <p className="mt-1.5 text-sm text-[#5B6577]">
                {siteConfig.asoShowcase.carouselSubtitle}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous app screenshot direction"
                onClick={() =>
                  setActiveSlide(
                    (prev) => (prev - 1 + screens.length) % screens.length
                  )
                }
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6EAF2] bg-white text-[#0B1220] transition-colors hover:border-[#2F6BFF]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next app screenshot direction"
                onClick={() =>
                  setActiveSlide((prev) => (prev + 1) % screens.length)
                }
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6EAF2] bg-white text-[#0B1220] transition-colors hover:border-[#2F6BFF]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((offset) => {
              const item = screens[(activeSlide + offset) % screens.length];
              return (
                <div
                  key={`${item.id}-${offset}`}
                  className="card-surface flex flex-col overflow-hidden p-4 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-white">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 768px) 85vw, 320px"
                      className="object-contain p-2"
                    />
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-2 px-1">
                    <div>
                      <p className="text-xs font-semibold text-[#1D56E0]">
                        {item.category}
                      </p>
                      <p className="mt-0.5 font-heading text-base font-bold text-[#0B1220]">
                        {item.title}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-5 flex justify-center gap-1">
            {screens.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Show ${s.category} sample`}
                onClick={() => setActiveSlide(idx)}
                className="inline-flex h-8 min-w-8 items-center justify-center rounded-full px-1"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-200 ${
                    idx === activeSlide
                      ? "w-7 bg-[#1D56E0]"
                      : "w-2 bg-[#CBD5E1] hover:bg-[#94A3B8]"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
