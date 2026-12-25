"use client";

import Image from "next/image";
import { Check, LockKeyhole, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function TestimonialsAndSecuritySection() {
  const verifiedItems = siteConfig.testimonials.items.filter(
    (item) => !("isPlaceholder" in item && item.isPlaceholder)
  );
  const loopItems =
    verifiedItems.length > 0 ? [...verifiedItems, ...verifiedItems] : [];

  const deliveryStandards = [
    {
      badge: "Step 01 · Day 0 Audit",
      title: "Full Pre-Submission Compliance Audit",
      detail:
        "Every AAB is inspected for Android 16 (API 36), merged permissions, Data Safety accuracy, and login-wall demo credentials before Console upload.",
      tag: "Policy Safety",
    },
    {
      badge: "Step 02 · Day 1 ASO",
      title: "Store-Ready Icon, Banner & Screenshots",
      detail:
        "Custom 512x512 icon, 1024x500 feature graphic, annotated 1080p phone frames, and keyword-aligned 80c/4000c Play Store copy included.",
      tag: "Conversion Assets",
    },
    {
      badge: "Step 03 · 2–3 Days*",
      title: "Established Org Console Publishing",
      detail:
        "Launched cleanly through PlayLaunch's verified organization developer account so compliant releases avoid solo personal testing queues.",
      tag: "Fast Release*",
    },
    {
      badge: "Step 04 · Post-Review <48h*",
      title: "Zero Lock-In Console Ownership Transfer",
      detail:
        "Once published and your Play Console is active, full ownership, package ID, store listing, and metrics transfer directly to your console (typically under 48 hours* once Google processes the transfer).",
      tag: "100% Client IP",
    },
  ];

  return (
    <>
      {loopItems.length > 0 ? (
        <section className="section-defer overflow-hidden border-t border-[#E6EAF2] bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold text-[#5B6577]">
                {siteConfig.testimonials.eyebrow}
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#0B1220] sm:text-4xl">
                {siteConfig.testimonials.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5B6577] sm:text-base">
                {siteConfig.testimonials.subtitle}
              </p>
            </Reveal>
          </div>

          <div className="marquee-container relative mt-12 w-full overflow-hidden">
            <div className="marquee-track gap-6 px-4">
              {loopItems.map((item, idx) => (
                <article
                  key={`${item.id}-${idx}`}
                  className="card-surface flex w-[320px] shrink-0 flex-col justify-between bg-[#F8FAFC]/70 p-6 sm:w-[370px]"
                >
                  <div>
                    <span className="inline-flex items-center rounded-full border border-[#E6EAF2] bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#5B6577]">
                      {item.badge}
                    </span>
                    <p className="mt-4 text-sm leading-relaxed text-[#0B1220]">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-6 border-t border-[#E6EAF2] pt-4">
                    <p className="text-sm font-bold text-[#0B1220]">
                      {item.author}
                    </p>
                    <p className="text-xs text-[#5B6577]">{item.role}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className="section-defer border-t border-[#E6EAF2] bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold text-[#00754B]">
                Launch Standards &amp; Service SLA
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#0B1220] sm:text-4xl">
                Every milestone documented before you pay or ship
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5B6577] sm:text-base">
                Clear written audit checkpoints, real ASO deliverables, and zero developer account lock-in. Verified public case studies are added only with founder permission.
              </p>
            </Reveal>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {deliveryStandards.map((card) => (
                <article
                  key={card.badge}
                  className="card-surface flex flex-col justify-between bg-[#F8FAFC]/70 p-6"
                >
                  <div>
                    <span className="inline-flex items-center rounded-full border border-[#E6EAF2] bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#1D56E0]">
                      {card.badge}
                    </span>
                    <h3 className="mt-4 font-heading text-base font-bold text-[#0B1220]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5B6577]">
                      {card.detail}
                    </p>
                  </div>
                  <div className="mt-5 border-t border-[#E6EAF2] pt-3">
                    <span className="text-xs font-semibold text-[#00754B]">
                      {card.tag}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Security & Ownership Promise */}
      <section className="section-defer border-t border-[#E6EAF2] bg-[#F8FAFC] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="card-surface grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:p-12">
            <div className="lg:col-span-5">
              <div className="relative mx-auto aspect-square w-full max-w-[340px] overflow-hidden rounded-3xl border border-[#E6EAF2] bg-white p-4">
                <Image
                  src={siteConfig.security.image}
                  alt={siteConfig.security.imageAlt}
                  fill
                  sizes="(max-width: 768px) 80vw, 340px"
                  className="object-contain p-3"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-3 py-1 text-xs font-semibold text-[#00754B]">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>{siteConfig.security.eyebrow}</span>
              </div>

              <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-[#0B1220] sm:text-4xl">
                {siteConfig.security.title}
              </h2>

              <p className="mt-3 text-base leading-relaxed text-[#5B6577]">
                {siteConfig.security.subtitle}
              </p>

              <ul className="mt-6 space-y-3">
                {siteConfig.security.commitments.map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-3 text-sm font-medium text-[#0B1220]"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#00C07F]/18 text-[#00754B]">
                      <LockKeyhole className="h-3 w-3" strokeWidth={2.5} />
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 rounded-2xl border border-[#E6EAF2] bg-[#F8FAFC] p-5">
                <h3 className="font-heading text-base font-bold text-[#0B1220]">
                  {siteConfig.security.checklistTitle}
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {siteConfig.security.checklist.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#5B6577]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#1D56E0]"
                        strokeWidth={2.5}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <WhatsAppButton
                  label="Verify security & transfer process"
                  message={siteConfig.whatsappMessages.ownership}
                  location="security"
                />
                <span className="text-xs text-[#5B6577]">
                  * {siteConfig.brand.timelineFootnote}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
