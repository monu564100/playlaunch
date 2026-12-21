"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Check, ClipboardCheck, Copy, MessageCircle, Sparkles } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/site";

type AccountType = "personal-new" | "personal-legacy" | "organization";

export function TesterReadinessChecker() {
  const [accountType, setAccountType] = useState<AccountType>("personal-new");
  const [testerCount, setTesterCount] = useState<number>(12);
  const [daysActive, setDaysActive] = useState<number>(0);
  const [shippedFixBuild, setShippedFixBuild] = useState<boolean>(false);
  const [countriesAll, setCountriesAll] = useState<boolean>(true);
  const [api36Ready, setApi36Ready] = useState<boolean>(true);
  const [appCategory, setAppCategory] = useState<string>("SaaS / Utility App");
  const [fixHighlight, setFixHighlight] = useState<string>(
    "fixed keyboard padding on small screens, added offline retry banner, and verified API 36 edge-to-edge UI"
  );
  const [copied, setCopied] = useState(false);

  const assessment = useMemo(() => {
    if (accountType === "organization") {
      return {
        exempt: true,
        headline: "Your Organization Account Does NOT Trigger the Personal 14-Day Rule",
        bufferNeeded: 0,
        remainingDays: 0,
        score: api36Ready ? 95 : 70,
        recommendation:
          "Verified D-U-N-S Organization accounts proceed straight to compliance and production review without collecting 12 opted-in closed testers for 14 days.",
      };
    }
    if (accountType === "personal-legacy") {
      return {
        exempt: true,
        headline: "Pre–Nov 13, 2023 Personal Accounts Follow Standard Review Rules",
        bufferNeeded: 0,
        remainingDays: 0,
        score: api36Ready ? 90 : 65,
        recommendation:
          "Verify your Privacy Policy, Data Safety disclosures, API 36 targeting, and reviewer demo login before production submission.",
      };
    }

    const bufferNeeded = Math.max(0, 16 - testerCount);
    const remainingDays = Math.max(0, 14 - daysActive);
    let score = 20;
    if (testerCount >= 16) score += 25;
    else if (testerCount >= 12) score += 15;
    if (daysActive >= 14) score += 25;
    else score += Math.round((daysActive / 14) * 20);
    if (shippedFixBuild) score += 15;
    if (countriesAll) score += 10;
    if (api36Ready) score += 15;

    return {
      exempt: false,
      headline:
        testerCount >= 12 && daysActive >= 14 && shippedFixBuild && api36Ready
          ? "Ready to Complete Google Play's Apply for Production Form"
          : `Wait Remaining: ${remainingDays} Day(s) · Buffer Needed: +${bufferNeeded} Tester(s)`,
      bufferNeeded,
      remainingDays,
      score: Math.min(100, score),
      recommendation:
        testerCount < 16
          ? "Recruit a 16–20 tester buffer so one uninstall on Day 9 never drops your track below 12 simultaneous opt-ins—or launch in 2–3 days* via PlayLaunch Organization Console."
          : !shippedFixBuild
            ? "Push at least one bug-fix `.aab` increment to your active Closed Testing track between Days 5–11 so Google sees real iteration."
            : "Your closed test hygiene looks strong. Draft specific, concrete answers for Apply for Production below.",
    };
  }, [accountType, testerCount, daysActive, shippedFixBuild, countriesAll, api36Ready]);

  const draftAnswers = useMemo(() => {
    const channelText =
      testerCount >= 15
        ? `We invited ${testerCount} active Android testers across physical devices (Android 13–16) using structured developer communities and early beta contacts, enabling all target regions inside Closed Testing.`
        : `We coordinated closed testing through a Google Group and direct physical-device onboarding, keeping our active opted-in count continuously at or above 12 for 14 full days.`;
    return [
      `Q1 (Recruitment & Engagement): ${channelText} Participants tested core ${appCategory} workflows across multiple sessions over 14 days rather than Day-1-only opens.`,
      `Q2 (Feedback & Changes Made): Based on tester notes regarding layout spacing and network recovery, we ${fixHighlight} and shipped an incremented release bundle directly to the same Closed Testing track.`,
      `Q3 (Production Readiness Criteria): Zero unresolved crashes or startup ANRs appear in Android vitals / Pre-Launch Report, targetSdk 36 compliance passes, and Data Safety + Privacy Policy links match live app behavior.`,
    ].join("\n\n");
  }, [appCategory, fixHighlight, testerCount]);

  function handleCopy() {
    navigator.clipboard.writeText(draftAnswers).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <div className="space-y-10">
      <div className="rounded-[28px] border border-[#E6EAF2] bg-[#F8FAFC] p-6 sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Inputs */}
          <div className="space-y-6 lg:col-span-7">
            <div>
              <span className="text-xs font-bold text-[#0B1220] uppercase">
                1. Your Play Console Account Status
              </span>
              <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
                {[
                  { id: "personal-new" as const, label: "Personal (Post Nov 13, 2023)" },
                  { id: "personal-legacy" as const, label: "Personal (Pre Nov 13, 2023)" },
                  { id: "organization" as const, label: "Verified Organization (D-U-N-S)" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setAccountType(opt.id)}
                    className={`rounded-2xl border p-3.5 text-left text-xs font-semibold transition-all ${
                      accountType === opt.id
                        ? "border-[#2F6BFF] bg-white text-[#0B1220] ring-2 ring-[#2F6BFF]/15"
                        : "border-[#E6EAF2] bg-white/80 text-[#5B6577] hover:border-[#CBD5E1]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {accountType === "personal-new" && (
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="tester-count-range"
                    className="flex items-center justify-between text-xs font-semibold text-[#0B1220]"
                  >
                    <span>Currently Opted-In Testers</span>
                    <span className="font-bold text-[#1D56E0]">{testerCount} testers</span>
                  </label>
                  <input
                    id="tester-count-range"
                    type="range"
                    min={0}
                    max={25}
                    value={testerCount}
                    onChange={(e) => setTesterCount(Number(e.target.value))}
                    className="mt-2 w-full accent-[#2F6BFF]"
                  />
                  <p className="mt-1 text-[11px] text-[#5B6577]">
                    Safe recommended buffer: 16–20 testers (minimum 12 required).
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="days-active-range"
                    className="flex items-center justify-between text-xs font-semibold text-[#0B1220]"
                  >
                    <span>Continuous Closed-Test Days</span>
                    <span className="font-bold text-[#1D56E0]">{daysActive} / 14 days</span>
                  </label>
                  <input
                    id="days-active-range"
                    type="range"
                    min={0}
                    max={14}
                    value={daysActive}
                    onChange={(e) => setDaysActive(Number(e.target.value))}
                    className="mt-2 w-full accent-[#00C07F]"
                  />
                </div>
              </div>
            )}

            <div>
              <span className="text-xs font-bold text-[#0B1220] uppercase">
                2. Compliance & Engagement Signals
              </span>
              <div className="mt-2.5 flex flex-wrap gap-2.5">
                {[
                  {
                    label: "Pushed v1.0.2 Bug-Fix Update to Same Track",
                    state: shippedFixBuild,
                    toggle: () => setShippedFixBuild(!shippedFixBuild),
                  },
                  {
                    label: "Enabled All Tester Countries in Console",
                    state: countriesAll,
                    toggle: () => setCountriesAll(!countriesAll),
                  },
                  {
                    label: "Android 16 (API 36+) + Clean Data Safety",
                    state: api36Ready,
                    toggle: () => setApi36Ready(!api36Ready),
                  },
                ].map((chk) => (
                  <button
                    key={chk.label}
                    type="button"
                    onClick={chk.toggle}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${
                      chk.state
                        ? "border-[#00C07F] bg-[#ECFDF5] text-[#00754B]"
                        : "border-[#E6EAF2] bg-white text-[#5B6577]"
                    }`}
                  >
                    {chk.state && <Check className="h-3.5 w-3.5" />}
                    <span>{chk.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results Card */}
          <div className="lg:col-span-5">
            <div className="rounded-[24px] border border-[#E6EAF2] bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold tracking-wider text-[#1D56E0] uppercase">
                  Readiness Diagnosis
                </span>
                <span className="rounded-full bg-[#ECFDF5] px-3 py-1 text-xs font-extrabold text-[#00754B]">
                  {assessment.score}% Ready
                </span>
              </div>
              <h2 className="mt-2 font-heading text-xl font-extrabold text-[#0B1220]">
                {assessment.headline}
              </h2>
              <p className="mt-2.5 text-xs leading-relaxed text-[#5B6577]">
                {assessment.recommendation}
              </p>

              <div className="mt-5 space-y-2.5 border-t border-[#E6EAF2] pt-4">
                <a
                  href={buildWhatsAppUrl(
                    `Hi PlayLaunch! My readiness score is ${assessment.score}% (${accountType}, ${testerCount} testers, Day ${daysActive}/14). Can we discuss fast Org Console publishing & ownership transfer?`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-4 py-3 text-xs font-bold text-[#0B1220]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Launch in 2–3 Days* via PlayLaunch Org Console
                </a>
                <Link
                  href="/publish-app-without-14-days-testing"
                  className="flex w-full items-center justify-center gap-2 rounded-2xl border border-[#E6EAF2] bg-[#F8FAFC] px-4 py-2.5 text-xs font-semibold text-[#0B1220] hover:border-[#2F6BFF]"
                >
                  See How Org Publishing + &lt;48h* Transfer Works
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Questionnaire Helper */}
      <div className="rounded-[28px] border border-[#E6EAF2] bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#00754B] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              Apply for Production Form Outline Builder
            </span>
            <h2 className="mt-1 font-heading text-xl font-extrabold text-[#0B1220]">
              Draft Specific Google Play Production Access Notes (Edit With Your Real Changes)
            </h2>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6EAF2] bg-[#F8FAFC] px-4 py-2 text-xs font-bold text-[#0B1220] hover:border-[#2F6BFF]"
          >
            {copied ? (
              <>
                <ClipboardCheck className="h-3.5 w-3.5 text-[#00754B]" />
                <span>Copied Draft!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy Custom Draft</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="cat-input" className="block text-xs font-semibold text-[#0B1220]">
              Your App Category / Type
            </label>
            <input
              id="cat-input"
              type="text"
              value={appCategory}
              onChange={(e) => setAppCategory(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#E6EAF2] px-3.5 py-2 text-sm text-[#0B1220] focus:border-[#2F6BFF] focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="fix-input" className="block text-xs font-semibold text-[#0B1220]">
              Real Bug / UI Fixes Shipped During Test
            </label>
            <input
              id="fix-input"
              type="text"
              value={fixHighlight}
              onChange={(e) => setFixHighlight(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#E6EAF2] px-3.5 py-2 text-sm text-[#0B1220] focus:border-[#2F6BFF] focus:outline-none"
            />
          </div>
        </div>

        <pre className="mt-5 overflow-x-auto whitespace-pre-wrap rounded-2xl border border-[#E6EAF2] bg-[#F8FAFC] p-5 text-xs leading-relaxed text-[#293244]">
          {draftAnswers}
        </pre>
      </div>
    </div>
  );
}
