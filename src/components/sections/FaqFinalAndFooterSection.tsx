"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown, Mail, MessageCircle } from "lucide-react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import { trackWhatsAppClick } from "@/lib/analytics";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { MotionProvider, Reveal } from "@/components/ui/MotionPrimitives";

export function FaqSection() {
  const prefersReduced = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <MotionProvider>
      <section
        id="faq"
        className="section-defer border-t border-[#E6EAF2] bg-white py-20 sm:py-24"
      >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <p className="text-sm font-semibold text-[#1D56E0]">
            Frequently Asked Questions
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#0B1220] sm:text-4xl">
            Clear answers before we get on a call
          </h2>
        </Reveal>

        <div className="mt-12 space-y-3">
          {siteConfig.faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-[#E6EAF2] bg-white transition-colors hover:border-[#CFD8EA]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${index}`}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-heading text-base font-bold text-[#0B1220] sm:text-lg">
                    {faq.question}
                  </span>
                  <m.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 320, damping: 26 }
                    }
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E6EAF2] bg-[#F8FAFC] text-[#0B1220]"
                  >
                    <ChevronDown className="h-4 w-4" />
                  </m.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <m.div
                      id={`faq-panel-${index}`}
                      initial={
                        prefersReduced ? false : { opacity: 0, height: 0 }
                      }
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 300, damping: 32 }
                      }
                      className="overflow-hidden"
                    >
                      <p className="border-t border-[#E6EAF2]/70 px-6 pt-4 pb-6 text-sm leading-relaxed text-[#5B6577] sm:text-base">
                        {faq.answer}
                      </p>
                    </m.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <WhatsAppButton
            label="Still have a question? Ask on WhatsApp"
            message={siteConfig.whatsappMessages.faq}
            location="faq"
            variant="outline"
          />
        </div>
      </div>
      </section>
    </MotionProvider>
  );
}

export function FinalCtaSection() {
  return (
    <section className="border-t border-[#E6EAF2] bg-[#F8FAFC] py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[28px] border border-[#E6EAF2] bg-white px-6 py-14 text-center shadow-[0_24px_60px_-24px_rgba(11,18,32,0.12)] sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="bg-dotted-grid pointer-events-none absolute inset-0 opacity-60"
          />
          <div className="relative z-10 mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-3.5 py-1 text-xs font-semibold text-[#00754B]">
              Direct Onboarding · Under 30 Minutes
            </span>
            <h2 className="mt-5 font-heading text-3xl font-extrabold tracking-tight text-[#0B1220] sm:text-5xl">
              {siteConfig.finalCta.headline}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5B6577] sm:text-lg">
              {siteConfig.finalCta.subheadline}
            </p>

            <div className="relative mt-9 inline-flex max-w-full items-center justify-center">
              <span
                aria-hidden="true"
                className="animate-pulse-ring pointer-events-none absolute -inset-2 hidden rounded-3xl border-2 border-[#25D366]/60 sm:block"
              />
              <WhatsAppButton
                label={siteConfig.finalCta.ctaLabel}
                message={siteConfig.whatsappMessages.finalCta}
                location="final_cta"
                size="lg"
                magnetic
              />
            </div>

            <p className="mt-4 text-xs font-semibold text-[#0B1220]">
              WhatsApp: {siteConfig.brand.whatsappDisplay}
            </p>
            <p className="mt-2 text-xs text-[#5B6577]">
              * {siteConfig.brand.timelineFootnote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-[#E6EAF2] bg-white pt-14 pb-24 sm:pb-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BrandLogo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#5B6577]">
              {siteConfig.brand.tagline}
            </p>
            <div className="mt-5 space-y-2 text-sm text-[#0B1220]">
              <a
                href={buildWhatsAppUrl(siteConfig.whatsappMessages.floating)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick("floating_button", "footer_wa")}
                className="inline-flex items-center gap-2 font-semibold text-[#00754B] hover:underline"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp: {siteConfig.brand.whatsappDisplay}</span>
              </a>
              <div className="flex items-center gap-2 text-[#5B6577]">
                <Mail className="h-4 w-4" />
                <a
                  href={`mailto:${siteConfig.brand.email}`}
                  className="hover:text-[#0B1220]"
                >
                  {siteConfig.brand.email}
                </a>
                <a
                  href="https://github.com/monu564100/playlaunch"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-[#5B6577] transition-colors hover:text-[#0B1220]"
                >
                  GitHub · playlaunch
                </a>
              </div>
              <p className="text-xs text-[#5B6577]">
                {siteConfig.brand.locationNote}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {siteConfig.footer.columns.map((col) => (
              <div key={col.title}>
                <h3 className="font-heading text-sm font-bold text-[#0B1220]">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-[#5B6577] transition-colors hover:text-[#0B1220]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#E6EAF2] pt-8 text-xs text-[#5B6577] sm:flex-row sm:items-center sm:justify-between sm:pr-20">
          <p>{siteConfig.brand.disclaimer}</p>
          <p>
            &copy; 2026 {siteConfig.brand.legalEntity} ·{" "}
            {siteConfig.brand.domain}
          </p>
        </div>
      </div>
    </footer>
  );
}

export function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(siteConfig.whatsappMessages.floating);
  const [showFab, setShowFab] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowFab(window.scrollY > 360);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Desktop Floating Bottom-Right CTA + Hover/Focus Tooltip */}
      <div
        className={`group fixed right-5 bottom-5 z-40 hidden items-center gap-3 transition-all duration-300 sm:flex ${
          showFab
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <span className="pointer-events-none rounded-xl border border-[#E6EAF2] bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1220] opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
          Reply in minutes
        </span>
        <div className="relative">
          <span
            aria-hidden="true"
            className="animate-pulse-ring pointer-events-none absolute -inset-1 rounded-full border-2 border-[#25D366]/60"
          />
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with PlayLaunch on WhatsApp (Reply in minutes)"
            onClick={() =>
              trackWhatsAppClick("floating_button", "desktop_floating")
            }
            className="relative flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-[#0B1220] shadow-[0_12px_28px_-6px_rgba(37,211,102,0.6)] transition-transform duration-200 hover:scale-105"
          >
            <MessageCircle className="h-6 w-6" strokeWidth={2.2} />
          </a>
        </div>
      </div>

      {/* Mobile Sticky Bottom Bar */}
      <div className="fixed right-0 bottom-0 left-0 z-40 border-t border-[#E6EAF2] bg-white/95 p-3 backdrop-blur-md sm:hidden">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackWhatsAppClick("mobile_sticky_bar", "mobile_bottom_cta")
          }
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-5 py-3.5 text-sm font-bold text-[#0B1220] shadow-sm"
        >
          <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
          <span>Book on WhatsApp · Reply in minutes</span>
        </a>
      </div>
    </>
  );
}
