"use client";

import {
  Blocks,
  Building2,
  Check,
  Code2,
  Layers,
  Minus,
  Rocket,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const audienceIcons = {
  Rocket,
  Code2,
  Building2,
  Blocks,
  Layers,
};

export function TimelineAndComparisonSection() {
  return (
    <>
      {/* Timeline Strip */}
      <section className="section-defer border-t border-[#E6EAF2] bg-[#F8FAFC] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold text-[#1D56E0]">
              {siteConfig.timelineStrip.eyebrow}
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#0B1220] sm:text-4xl">
              {siteConfig.timelineStrip.title}
            </h2>
          </Reveal>

          <div className="relative mt-12">
            <Reveal className="hidden h-2 w-full overflow-hidden rounded-full bg-[#E6EAF2] lg:block">
              <div className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#00C07F] via-[#2F6BFF] to-[#7C5CFF]" />
            </Reveal>

            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {siteConfig.timelineStrip.milestones.map((m, idx) => (
                <div
                  key={m.day}
                  className="card-surface flex flex-col justify-between p-6"
                >
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6EAF2] bg-[#F8FAFC] px-3 py-1 text-xs font-bold text-[#0B1220]">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          idx === 0
                            ? "bg-[#00C07F]"
                            : idx === 1
                              ? "bg-[#2F6BFF]"
                              : idx === 2
                                ? "bg-[#7C5CFF]"
                                : "bg-[#25D366]"
                        }`}
                      />
                      {m.day}
                    </span>
                    <h3 className="mt-4 font-heading text-lg font-bold text-[#0B1220]">
                      {m.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5B6577]">
                      {m.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center gap-3 text-center">
            <WhatsAppButton
              label="Lock in Day 0 on WhatsApp"
              message={siteConfig.whatsappMessages.hero}
              location="timeline"
            />
            <p className="text-xs text-[#5B6577]">
              * {siteConfig.brand.timelineFootnote}
            </p>
          </div>
        </div>
      </section>

      {/* Why PlayLaunch Comparison Table */}
      <section
        id="why-us"
        className="section-defer border-t border-[#E6EAF2] bg-white py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold text-[#00754B]">
              {siteConfig.comparison.eyebrow}
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#0B1220] sm:text-4xl">
              {siteConfig.comparison.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5B6577] sm:text-lg">
              {siteConfig.comparison.subtitle}
            </p>
          </Reveal>

          <div className="mt-12 overflow-x-auto rounded-[24px] border border-[#E6EAF2] bg-white shadow-[0_12px_32px_-12px_rgba(11,18,32,0.08)]">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E6EAF2] bg-[#F8FAFC]">
                  <th className="px-6 py-5 text-sm font-semibold text-[#5B6577]">
                    Launch Capability
                  </th>
                  <th className="px-6 py-5 text-sm font-semibold text-[#5B6577]">
                    DIY
                  </th>
                  <th className="px-6 py-5 text-sm font-semibold text-[#5B6577]">
                    Typical Agency
                  </th>
                  <th className="bg-[#ECFDF5]/60 px-6 py-5 text-sm font-bold text-[#00754B]">
                    PlayLaunch
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6EAF2]">
                {siteConfig.comparison.rows.map((row) => (
                  <tr
                    key={row.feature}
                    className="transition-colors hover:bg-[#F8FAFC]/70"
                  >
                    <td className="px-6 py-4 text-sm font-semibold text-[#0B1220]">
                      {row.feature}
                    </td>
                    <td className="px-6 py-4 text-sm text-[#5B6577]">
                      <span className="inline-flex items-center gap-2">
                        <Minus className="h-3.5 w-3.5 text-[#94A3B8]" />
                        {row.diy}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-[#5B6577]">
                      {row.agency}
                    </td>
                    <td className="bg-[#ECFDF5]/35 px-6 py-4 text-sm font-semibold text-[#0B1220]">
                      <span className="inline-flex items-center gap-2">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#00C07F]/20 text-[#00754B]">
                          <Check className="h-3.5 w-3.5" strokeWidth={2.8} />
                        </span>
                        <span>{row.playlaunch}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 flex flex-col items-center gap-3">
            <WhatsAppButton
              label="Launch with PlayLaunch on WhatsApp"
              message={siteConfig.whatsappMessages.hero}
              location="comparison"
            />
            <p className="text-xs text-[#5B6577]">
              * {siteConfig.brand.timelineFootnote}
            </p>
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="border-t border-[#E6EAF2] bg-[#F8FAFC] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold text-[#7C5CFF]">
              {siteConfig.whoItsFor.eyebrow}
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#0B1220] sm:text-4xl">
              {siteConfig.whoItsFor.title}
            </h2>
          </Reveal>

          <StaggerContainer className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {siteConfig.whoItsFor.cards.map((card) => {
              const Icon = audienceIcons[card.icon];
              return (
                <StaggerItem key={card.id}>
                  <article className="card-surface flex h-full flex-col p-6 transition-[transform,border-color] duration-200 hover:-translate-y-1 hover:border-[#CFD8EA]">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#E6EAF2] bg-[#F8FAFC] text-[#1D56E0]">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <h3 className="mt-4 font-heading text-lg font-bold text-[#0B1220]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5B6577]">
                      {card.description}
                    </p>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerContainer>

          <div className="mt-10 flex justify-center">
            <WhatsAppButton
              label="Talk to us about your team"
              message={siteConfig.whatsappMessages.services}
              location="who_its_for"
              variant="outline"
            />
          </div>
        </div>
      </section>
    </>
  );
}
