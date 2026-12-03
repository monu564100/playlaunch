"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, MessageCircle, Send } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import { trackWhatsAppClick } from "@/lib/analytics";
import {
  Reveal,
  SpotlightCard,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function PackagesAndLeadSection() {
  const [name, setName] = useState("");
  const [appName, setAppName] = useState("");
  const [category, setCategory] = useState<string>(
    siteConfig.leadForm.categories[0]
  );
  const [urgency, setUrgency] = useState<string>(
    siteConfig.leadForm.urgencies[0]
  );
  const [hasConsole, setHasConsole] = useState<string>(
    siteConfig.leadForm.consoleOptions[0]
  );

  const composedMessage = [
    "Hi PlayLaunch! I want to launch my Android app on Google Play.",
    `Name: ${name.trim() || "[My Name]"}`,
    `App name: ${appName.trim() || "[My App]"}`,
    `Category: ${category}`,
    `Urgency: ${urgency}`,
    `Play Console ready: ${hasConsole}`,
    "Can we do a quick under-30-min call?",
  ].join("\n");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    trackWhatsAppClick("lead_form", `lead_${category}`);
    const url = buildWhatsAppUrl(composedMessage);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      {/* Packages (No Prices — Quote on WhatsApp) */}
      <section
        id="packages"
        className="section-defer border-t border-[#E6EAF2] bg-white py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold text-[#1D56E0]">
              {siteConfig.packages.eyebrow}
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#0B1220] sm:text-4xl">
              {siteConfig.packages.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5B6577] sm:text-lg">
              {siteConfig.packages.subtitle}
            </p>
            <div className="mt-5">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-2 text-xs font-semibold text-[#1D56E0] transition-colors hover:bg-[#DBEAFE]"
              >
                Explore Complete Website &amp; App Catalogue (170+ Categories)
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>

          <StaggerContainer className="mt-12 grid gap-6 lg:grid-cols-3">
            {siteConfig.packages.items.map((pkg) => (
              <StaggerItem key={pkg.id} className="h-full">
                <SpotlightCard
                  className={`flex h-full flex-col p-7 sm:p-8 ${
                    pkg.highlighted
                      ? "border-[#2F6BFF]/45 ring-2 ring-[#2F6BFF]/10"
                      : ""
                  }`}
                >
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-heading text-2xl font-bold text-[#0B1220]">
                          {pkg.name}
                        </h3>
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            pkg.highlighted
                              ? "bg-[#1D56E0] text-white"
                              : "border border-[#E6EAF2] bg-[#F8FAFC] text-[#5B6577]"
                          }`}
                        >
                          {pkg.badge}
                        </span>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-[#5B6577]">
                        {pkg.description}
                      </p>

                      <ul className="mt-6 space-y-3 border-t border-[#E6EAF2] pt-6">
                        {pkg.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2.5 text-sm font-medium text-[#0B1220]"
                          >
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#00C07F]/18 text-[#00754B]">
                              <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                            </span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 pt-2">
                      <WhatsAppButton
                        label={pkg.ctaLabel}
                        message={pkg.whatsappMessage}
                        location={pkg.whatsappLocation}
                        variant={pkg.highlighted ? "primary" : "outline"}
                        className="w-full"
                      />
                    </div>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <p className="mt-6 text-center text-xs text-[#5B6577]">
            * {siteConfig.brand.timelineFootnote}
          </p>
        </div>
      </section>

      {/* Mini Lead Form: Get started in 30 seconds */}
      <section
        id="quick-brief"
        className="section-defer border-t border-[#E6EAF2] bg-[#F8FAFC] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="card-surface p-6 sm:p-10">
            <Reveal className="max-w-2xl">
              <p className="text-sm font-semibold text-[#00754B]">
                {siteConfig.leadForm.eyebrow}
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#0B1220]">
                {siteConfig.leadForm.title}
              </h2>
              <p className="mt-2.5 text-base text-[#5B6577]">
                {siteConfig.leadForm.subtitle}
              </p>
            </Reveal>

            <form onSubmit={handleSubmit} className="mt-8 grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="lead-name"
                  className="block text-sm font-semibold text-[#0B1220]"
                >
                  Your name
                </label>
                <input
                  id="lead-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Aarav Mehta"
                  className="mt-2 w-full rounded-xl border border-[#E6EAF2] bg-white px-4 py-3 text-sm text-[#0B1220] placeholder:text-[#94A3B8] focus:border-[#2F6BFF]"
                />
              </div>

              <div>
                <label
                  htmlFor="lead-app"
                  className="block text-sm font-semibold text-[#0B1220]"
                >
                  App name
                </label>
                <input
                  id="lead-app"
                  type="text"
                  value={appName}
                  onChange={(e) => setAppName(e.target.value)}
                  placeholder="e.g. FinFlow"
                  className="mt-2 w-full rounded-xl border border-[#E6EAF2] bg-white px-4 py-3 text-sm text-[#0B1220] placeholder:text-[#94A3B8] focus:border-[#2F6BFF]"
                />
              </div>

              <div>
                <label
                  htmlFor="lead-category"
                  className="block text-sm font-semibold text-[#0B1220]"
                >
                  App category
                </label>
                <select
                  id="lead-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-[#E6EAF2] bg-white px-4 py-3 text-sm text-[#0B1220] focus:border-[#2F6BFF]"
                >
                  {siteConfig.leadForm.categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="lead-urgency"
                  className="block text-sm font-semibold text-[#0B1220]"
                >
                  Launch urgency
                </label>
                <select
                  id="lead-urgency"
                  value={urgency}
                  onChange={(e) => setUrgency(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-[#E6EAF2] bg-white px-4 py-3 text-sm text-[#0B1220] focus:border-[#2F6BFF]"
                >
                  {siteConfig.leadForm.urgencies.map((u) => (
                    <option key={u} value={u}>
                      {u}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="lead-console"
                  className="block text-sm font-semibold text-[#0B1220]"
                >
                  Do you already have a Google Play Console?
                </label>
                <select
                  id="lead-console"
                  value={hasConsole}
                  onChange={(e) => setHasConsole(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-[#E6EAF2] bg-white px-4 py-3 text-sm text-[#0B1220] focus:border-[#2F6BFF]"
                >
                  {siteConfig.leadForm.consoleOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2 flex flex-col gap-4 rounded-2xl border border-[#E6EAF2] bg-[#F8FAFC] p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="text-xs leading-relaxed text-[#5B6577]">
                  <span className="font-semibold text-[#0B1220]">
                    Ready to send:
                  </span>{" "}
                  Opens WhatsApp ({siteConfig.brand.whatsappDisplay}) with your
                  pre-filled launch brief.
                </div>
                <button
                  type="submit"
                  className="btn-shine inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-6 py-3.5 text-sm font-bold text-[#0B1220] shadow-[0_6px_20px_-6px_rgba(37,211,102,0.55)] transition-[background-color,transform] hover:bg-[#1EC45B] active:scale-[0.98]"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
                  <span>Send Brief on WhatsApp</span>
                  <Send className="h-3.5 w-3.5" strokeWidth={2.2} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
