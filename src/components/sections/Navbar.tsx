"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import {
  EASE_STANDARD,
  MotionProvider,
  ScrollProgressBar,
} from "@/components/ui/MotionPrimitives";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <ScrollProgressBar />
      <header
        className={`sticky top-0 z-40 w-full transition-[background-color,border-color,box-shadow,backdrop-filter] duration-200 ${
          scrolled
            ? "border-b border-[#E6EAF2]/90 bg-white/85 shadow-[0_6px_24px_-12px_rgba(11,18,32,0.09)] backdrop-blur-md"
            : "border-b border-transparent bg-white/60 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <BrandLogo />

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-4 lg:gap-6 xl:gap-7 lg:flex"
          >
            {siteConfig.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-[13px] xl:text-sm font-medium text-[#5B6577] transition-colors hover:text-[#0B1220]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <WhatsAppButton
                label="Chat on WhatsApp"
                message={siteConfig.whatsappMessages.navbar}
                location="navbar"
                size="sm"
                showArrow={false}
              />
            </div>

            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6EAF2] bg-white text-[#0B1220] transition-colors hover:bg-[#F8FAFC] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" strokeWidth={1.75} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <MotionProvider>
          <AnimatePresence>
            <div className="fixed inset-0 z-50 lg:hidden">
            <m.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#0B1220]/30 backdrop-blur-xs"
            />
            <m.aside
              id="mobile-nav-drawer"
              aria-label="Mobile navigation menu"
              initial={prefersReduced ? false : { x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.26, ease: EASE_STANDARD }}
              className="fixed top-0 right-0 bottom-0 flex w-80 max-w-[85vw] flex-col border-l border-[#E6EAF2] bg-white p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#E6EAF2] pb-4">
                <BrandLogo />
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E6EAF2] text-[#0B1220]"
                >
                  <X className="h-5 w-5" strokeWidth={1.75} />
                </button>
              </div>

              <nav className="mt-6 flex flex-col gap-2">
                {siteConfig.navigation.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-3.5 py-3 text-base font-medium text-[#0B1220] transition-colors hover:bg-[#F8FAFC]"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="mt-auto border-t border-[#E6EAF2] pt-5">
                <WhatsAppButton
                  label="Chat on WhatsApp"
                  message={siteConfig.whatsappMessages.navbar}
                  location="navbar"
                  size="md"
                  className="w-full"
                />
                <p className="mt-3 text-center text-xs text-[#5B6577]">
                  {siteConfig.brand.whatsappDisplay} · Under 30-min call
                </p>
              </div>
            </m.aside>
          </div>
          </AnimatePresence>
        </MotionProvider>
      )}
    </>
  );
}
