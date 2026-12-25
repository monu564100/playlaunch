import Image from "next/image";
import Link from "next/link";
import {
  Check,
  ArrowDownRight,
  ShieldCheck,
  Rocket,
  KeyRound,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { ExpressDeliveryHook } from "@/components/sections/ExpressDeliveryHook";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-[#E6EAF2]/80 bg-white pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28">
      {/* White-dominant subtle grid + smooth zero-blur radial washes + static 2% noise tile */}
      <div
        aria-hidden="true"
        className="bg-dotted-grid pointer-events-none absolute inset-0 opacity-75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[6%] h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(0,192,127,0.11)_0%,rgba(47,107,255,0.05)_48%,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-[2%] h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(47,107,255,0.09)_0%,rgba(124,92,255,0.04)_52%,transparent_74%)]"
      />
      <div aria-hidden="true" className="noise-overlay absolute inset-0" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left copy */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E6EAF2] bg-[#F8FAFC] px-3.5 py-1.5 text-xs font-medium text-[#5B6577] shadow-2xs">
            <span className="h-2 w-2 rounded-full bg-[#00C07F]" />
            <span>{siteConfig.hero.eyebrow}</span>
          </div>

          <h1 className="mt-6 font-heading text-[clamp(40px,5.1vw,72px)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#0B1220]">
            Launch Your App on{" "}
            <span className="text-brand-gradient">Google Play</span> in 2–3 Days*.
            Own It After Review.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#5B6577] sm:text-xl">
            {siteConfig.hero.subheading}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <WhatsAppButton
              label={siteConfig.hero.primaryCta}
              message={siteConfig.whatsappMessages.hero}
              location="hero"
              size="lg"
              magnetic
            />
            <Link
              href="#how-it-works"
              className="inline-flex items-center gap-2 rounded-2xl border border-[#E6EAF2] bg-white px-6 py-4 text-base font-semibold text-[#0B1220] shadow-2xs transition-[border-color,background-color,transform] duration-200 hover:border-[#CFD8EA] hover:bg-[#F8FAFC] active:scale-[0.98]"
            >
              <span>{siteConfig.hero.secondaryCta}</span>
              <ArrowDownRight
                className="h-4 w-4 text-[#1D56E0]"
                strokeWidth={2}
              />
            </Link>
          </div>

          <ul
            aria-label="Key service highlights"
            className="mt-8 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
          >
            {siteConfig.hero.trustChips.map((chip) => (
              <li
                key={chip}
                className="flex items-center gap-2.5 text-sm font-medium text-[#0B1220]"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#00C07F]/15 text-[#00754B]">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                </span>
                <span>{chip}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 max-w-2xl">
            <ExpressDeliveryHook compact />
          </div>

          <p className="mt-5 text-xs text-[#5B6577]">
            * {siteConfig.brand.timelineFootnote}
          </p>
        </div>

        {/* Right visual: 3D phone mockup + gentle floating notification cards */}
        <div className="relative mx-auto w-full max-w-[480px] lg:col-span-5 lg:max-w-none">
          <div className="relative rounded-[28px] border border-[#E6EAF2] bg-white p-3 shadow-[0_24px_64px_-24px_rgba(11,18,32,0.14)] transition-transform duration-300 hover:-translate-y-1 sm:p-4">
            <div className="relative aspect-square overflow-hidden rounded-[22px] bg-white">
              <Image
                src={siteConfig.hero.image.src}
                alt={siteConfig.hero.image.alt}
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 768px) 92vw, 480px"
                className="object-contain"
              />
            </div>
          </div>

          <div className="animate-float-slow absolute -top-4 left-2 z-20 flex items-center gap-2.5 rounded-2xl border border-[#E6EAF2] bg-white px-3.5 py-2.5 shadow-[0_12px_28px_-8px_rgba(11,18,32,0.12)] sm:-left-6">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#00C07F]/15 text-[#00754B]">
              <ShieldCheck className="h-4 w-4" strokeWidth={2} />
            </span>
            <div>
              <p className="text-xs font-semibold text-[#0B1220]">
                {siteConfig.hero.floatingBadges[0].label}
              </p>
              <p className="text-[11px] text-[#5B6577]">Audit passed</p>
            </div>
          </div>

          <div className="animate-float-delayed absolute top-1/2 -right-2 z-20 flex -translate-y-1/2 items-center gap-2.5 rounded-2xl border border-[#E6EAF2] bg-white px-3.5 py-2.5 shadow-[0_12px_28px_-8px_rgba(11,18,32,0.12)] sm:-right-6">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#2F6BFF]/12 text-[#1D56E0]">
              <Rocket className="h-4 w-4" strokeWidth={2} />
            </span>
            <div>
              <p className="text-xs font-semibold text-[#0B1220]">
                {siteConfig.hero.floatingBadges[1].label}
              </p>
              <p className="text-[11px] text-[#5B6577]">Target 2–3 days*</p>
            </div>
          </div>

          <div className="animate-float-slow absolute -bottom-4 left-6 z-20 flex items-center gap-2.5 rounded-2xl border border-[#E6EAF2] bg-white px-3.5 py-2.5 shadow-[0_12px_28px_-8px_rgba(11,18,32,0.12)] sm:left-4">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#7C5CFF]/12 text-[#6442EB]">
              <KeyRound className="h-4 w-4" strokeWidth={2} />
            </span>
            <div>
              <p className="text-xs font-semibold text-[#0B1220]">
                {siteConfig.hero.floatingBadges[2].label}
              </p>
              <p className="text-[11px] text-[#5B6577]">Post-review &lt;48h* target</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
