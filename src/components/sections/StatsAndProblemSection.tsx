"use client";

import {
  ClockAlert,
  FileWarning,
  ImageOff,
  ShieldAlert,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  CountUpNumber,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const problemIcons = {
  ShieldAlert,
  FileWarning,
  ImageOff,
  ClockAlert,
};

export function StatsStrip() {
  return (
    <section
      aria-label="Key launch metrics"
      className="border-b border-[#E6EAF2] bg-[#F8FAFC] py-10 sm:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
          {siteConfig.stats.map((stat) => (
            <div
              key={stat.id}
              className="rounded-2xl border border-[#E6EAF2] bg-white p-5 shadow-2xs"
            >
              <div className="font-heading text-3xl font-extrabold tracking-tight text-[#0B1220] sm:text-4xl">
                <span>{stat.prefix}</span>
                <CountUpNumber target={stat.value} />
                <span className="text-[#1D56E0]">{stat.suffix}</span>
              </div>
              <p className="mt-1.5 text-sm font-semibold text-[#0B1220]">
                {stat.label}
              </p>
              <p className="mt-0.5 text-xs text-[#5B6577]">{stat.sublabel}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-center text-xs text-[#5B6577]">
          * {siteConfig.brand.timelineFootnote}
        </p>
      </div>
    </section>
  );
}

export function ProblemSection() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-[#1D56E0]">
            {siteConfig.problems.eyebrow}
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#0B1220] sm:text-4xl">
            {siteConfig.problems.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#5B6577] sm:text-lg">
            {siteConfig.problems.subtitle}
          </p>
        </Reveal>

        <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.problems.items.map((item) => {
            const Icon = problemIcons[item.icon];
            return (
              <StaggerItem key={item.id}>
                <article className="card-surface flex h-full flex-col p-6 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-[#CFD8EA] hover:shadow-[0_16px_36px_-14px_rgba(11,18,32,0.12)]">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#E6EAF2] bg-[#F8FAFC] text-[#1D56E0]">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-bold text-[#0B1220]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5B6577]">
                    {item.description}
                  </p>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <div className="mt-10 flex justify-center">
          <WhatsAppButton
            label={siteConfig.problems.nextStepLabel}
            message={siteConfig.whatsappMessages.howItWorks}
            location="problem"
            variant="outline"
          />
        </div>
      </div>
    </section>
  );
}
