"use client";

import { ArrowRight, LockKeyhole, ShieldCheck, Smartphone, UserCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const nodeIcons = [Smartphone, ShieldCheck, UserCheck];

export function OwnershipJourneySection() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-[#7C5CFF]">
            {siteConfig.ownershipJourney.eyebrow}
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#0B1220] sm:text-4xl">
            {siteConfig.ownershipJourney.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#5B6577] sm:text-lg">
            {siteConfig.ownershipJourney.subtitle}
          </p>
        </Reveal>

        <div className="mt-12 grid items-stretch gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:gap-3">
          {siteConfig.ownershipJourney.nodes.map((node, index) => {
            const Icon = nodeIcons[index];
            const isMiddle = index === 1;
            const isLast = index === 2;

            return (
              <div key={node.title} className="contents">
                <div
                  className={`card-surface flex flex-col justify-between p-6 sm:p-7 ${
                    isLast
                      ? "border-[#A7F3D0] bg-[#ECFDF5]/40"
                      : isMiddle
                        ? "border-[#BFDBFE] bg-[#F8FAFC]"
                        : "bg-white"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${
                          isLast
                            ? "bg-[#25D366]/20 text-[#00754B]"
                            : isMiddle
                              ? "bg-[#2F6BFF]/12 text-[#1D56E0]"
                              : "bg-[#F8FAFC] border border-[#E6EAF2] text-[#0B1220]"
                        }`}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.85} />
                      </span>
                      <span className="rounded-full border border-[#E6EAF2] bg-white px-3 py-1 text-xs font-semibold text-[#0B1220]">
                        {node.step}
                      </span>
                    </div>
                    <h3 className="mt-5 font-heading text-xl font-bold text-[#0B1220]">
                      {node.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5B6577]">
                      {node.caption}
                    </p>
                  </div>

                  {isLast && (
                    <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[#A7F3D0] bg-white px-3 py-2 text-xs font-semibold text-[#00754B]">
                      <LockKeyhole className="h-4 w-4 shrink-0" />
                      <span>Verified Play Console Transfer</span>
                    </div>
                  )}
                </div>

                {index < 2 && (
                  <div
                    aria-hidden="true"
                    className="flex items-center justify-center py-2 lg:py-0"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E6EAF2] bg-[#F8FAFC] text-[#1D56E0] rotate-90 lg:rotate-0 transition-transform duration-300">
                      <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col items-center gap-3 text-center">
          <WhatsAppButton
            label="Ask about ownership transfer on WhatsApp"
            message={siteConfig.whatsappMessages.ownership}
            location="ownership"
          />
          <p className="text-xs text-[#5B6577]">
            * {siteConfig.brand.timelineFootnote}
          </p>
        </div>
      </div>
    </section>
  );
}
