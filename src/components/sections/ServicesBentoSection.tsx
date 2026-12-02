"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  Reveal,
  SpotlightCard,
  TiltCard,
} from "@/components/ui/MotionPrimitives";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function ServicesBentoSection() {
  return (
    <section
      id="services"
      className="section-defer border-t border-[#E6EAF2] bg-[#F8FAFC] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-[#1D56E0]">
            {siteConfig.services.eyebrow}
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#0B1220] sm:text-4xl">
            {siteConfig.services.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#5B6577] sm:text-lg">
            {siteConfig.services.subtitle}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {siteConfig.services.items.map((service) => (
            <TiltCard key={service.id} className="h-full">
              <SpotlightCard className="h-full p-6 sm:p-8">
                <div className="flex h-full flex-col justify-between gap-6">
                  <div className="grid items-center gap-6 sm:grid-cols-[1fr_148px]">
                    <div>
                      <h3 className="font-heading text-2xl font-bold text-[#0B1220]">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#5B6577] sm:text-base">
                        {service.description}
                      </p>
                    </div>
                    <div className="relative mx-auto aspect-square w-36 shrink-0 overflow-hidden rounded-2xl border border-[#E6EAF2] bg-white p-2 transition-transform duration-300 group-hover:scale-[1.03]">
                      <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        sizes="148px"
                        className="object-contain p-1"
                      />
                    </div>
                  </div>

                  <div>
                    <ul className="space-y-2.5 border-t border-[#E6EAF2] pt-5">
                      {service.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm font-medium text-[#0B1220]"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#00C07F]/15 text-[#00754B]">
                            <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex items-center justify-between gap-3">
                      <Link
                        href={service.href}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D56E0] transition-colors hover:text-[#0B1220]"
                      >
                        <span>Explore {service.title}</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </TiltCard>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-3">
          <WhatsAppButton
            label="Discuss your app scope on WhatsApp"
            message={siteConfig.whatsappMessages.services}
            location="services"
          />
          <p className="text-xs text-[#5B6577]">
            * {siteConfig.brand.timelineFootnote}
          </p>
        </div>
      </div>
    </section>
  );
}
