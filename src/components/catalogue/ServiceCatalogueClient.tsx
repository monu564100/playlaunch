"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  Check,
  Layers,
  MessageCircle,
  Search,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  ADDON_SERVICES,
  CATALOGUE_CATEGORIES,
  PUBLIC_PACKAGES,
  PUBLISHING_MAINTENANCE_SERVICES,
  TIER_COMPARISON,
  formatInr,
  type ServiceCategory,
  type ServiceTrack,
} from "@/config/catalogue";
import { buildWhatsAppUrl } from "@/config/site";

type TierChoice = "low" | "mid" | "advanced";
type TrackFilter = "all" | ServiceTrack;

const TRACK_TABS: Array<{ id: TrackFilter; label: string }> = [
  { id: "all", label: "All Categories (15)" },
  { id: "websites", label: "Websites (6)" },
  { id: "mobile-apps", label: "Mobile Apps (7)" },
  { id: "ai", label: "AI & Automation" },
  { id: "bundles", label: "Web + App Bundles" },
];

export function ServiceCatalogueClient({
  initialCategorySlug,
  hidePublicPackages = false,
  categoryOnlyMode = false,
}: {
  initialCategorySlug?: string;
  hidePublicPackages?: boolean;
  categoryOnlyMode?: boolean;
}) {
  const defaultCategory =
    CATALOGUE_CATEGORIES.find((c) => c.slug === initialCategorySlug) ??
    CATALOGUE_CATEGORIES[0];

  const [trackFilter, setTrackFilter] = useState<TrackFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategorySlug, setSelectedCategorySlug] = useState<string>(
    defaultCategory.slug
  );
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    defaultCategory.items[0].id
  );
  const [tier, setTier] = useState<TierChoice>("mid");
  const [selectedAddons, setSelectedAddons] = useState<string[]>([
    "whatsapp-integration",
  ]);
  const [selectedOps, setSelectedOps] = useState<string[]>([]);
  const [showAllCategories, setShowAllCategories] = useState<boolean>(false);

  const calculatorRef = useRef<HTMLDivElement | null>(null);

  const activeCategory: ServiceCategory = useMemo(
    () =>
      CATALOGUE_CATEGORIES.find((c) => c.slug === selectedCategorySlug) ??
      CATALOGUE_CATEGORIES[0],
    [selectedCategorySlug]
  );

  const activeService = useMemo(
    () =>
      activeCategory.items.find((i) => i.id === selectedServiceId) ??
      activeCategory.items[0],
    [activeCategory, selectedServiceId]
  );

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CATALOGUE_CATEGORIES.filter((cat) => {
      if (initialCategorySlug && !showAllCategories && cat.slug !== initialCategorySlug) {
        return false;
      }
      if (trackFilter !== "all" && cat.track !== trackFilter) return false;
      if (!q) return true;
      return (
        cat.title.toLowerCase().includes(q) ||
        cat.tagline.toLowerCase().includes(q) ||
        cat.items.some((i) => i.name.toLowerCase().includes(q))
      );
    }).map((cat) => {
      if (!q) return cat;
      const matchedItems = cat.items.filter((i) =>
        i.name.toLowerCase().includes(q)
      );
      return {
        ...cat,
        items: matchedItems.length > 0 ? matchedItems : cat.items,
      };
    });
  }, [trackFilter, searchQuery, initialCategorySlug, showAllCategories]);

  const popularServices = useMemo(() => {
    const out: Array<{
      categorySlug: string;
      categoryTitle: string;
      item: ServiceCategory["items"][number];
    }> = [];
    for (const cat of CATALOGUE_CATEGORIES) {
      for (const item of cat.items) {
        if (item.popular) {
          out.push({
            categorySlug: cat.slug,
            categoryTitle: cat.shortTitle,
            item,
          });
        }
      }
    }
    return out;
  }, []);

  const quoteBreakdown = useMemo(() => {
    const base =
      tier === "low"
        ? activeService.lowBudgetInr
        : tier === "mid"
          ? activeService.midRangeInr
          : activeService.midRangeInr;

    let addonMin = 0;
    let addonMax = 0;
    const addonNames: string[] = [];
    for (const id of selectedAddons) {
      const found = ADDON_SERVICES.find((a) => a.id === id);
      if (found) {
        addonMin += found.minInr;
        addonMax += found.maxInr;
        addonNames.push(found.name);
      }
    }

    let opsMin = 0;
    const opsNames: string[] = [];
    for (const id of selectedOps) {
      const found = PUBLISHING_MAINTENANCE_SERVICES.find((o) => o.id === id);
      if (found) {
        opsMin += found.minInr;
        opsNames.push(`${found.name} (${found.priceLabel})`);
      }
    }

    const totalMin = base + addonMin + opsMin;
    const totalMax = base + addonMax + opsMin;
    return { base, totalMin, totalMax, addonNames, opsNames };
  }, [activeService, tier, selectedAddons, selectedOps]);

  const handleSelectService = (catSlug: string, itemId: string) => {
    setSelectedCategorySlug(catSlug);
    setSelectedServiceId(itemId);
    calculatorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleOps = (id: string) => {
    setSelectedOps((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const tierLabel =
    tier === "low"
      ? "Low Budget (Template Foundation)"
      : tier === "mid"
        ? "Mid-Range (Custom UI + Backend + Admin)"
        : "Advanced (Custom Multi-Role Scope)";

  const whatsappMessage = [
    `Hi PlayLaunch! I generated a project quotation from your Service Catalogue:`,
    `• Category: ${activeCategory.title}`,
    `• Service: ${activeService.name}`,
    `• Package Tier: ${tierLabel}`,
    tier === "advanced"
      ? `• Estimated Base: Custom Scope (₹${quoteBreakdown.base.toLocaleString("en-IN")}+)`
      : `• Estimated Total: ${
          quoteBreakdown.totalMin === quoteBreakdown.totalMax
            ? formatInr(quoteBreakdown.totalMin)
            : `${formatInr(quoteBreakdown.totalMin)} – ${formatInr(quoteBreakdown.totalMax)}`
        }`,
    quoteBreakdown.addonNames.length > 0
      ? `• Add-ons: ${quoteBreakdown.addonNames.join(", ")}`
      : null,
    quoteBreakdown.opsNames.length > 0
      ? `• Publishing/Ops: ${quoteBreakdown.opsNames.join(", ")}`
      : null,
    `Can we schedule a quick call to finalize scope and timeline?`,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <div className="space-y-16">
      {/* 6 Public Recommended Starting Packages */}
      {!hidePublicPackages && (
        <section aria-labelledby="public-packages-heading">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-3 py-1 text-xs font-semibold text-[#00754B]">
                <Sparkles className="h-3.5 w-3.5" />
                Clear Starting Packages
              </span>
              <h2
                id="public-packages-heading"
                className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-[#0B1220] sm:text-3xl"
              >
                6 Simple Starting Packages (INR)
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-[#5B6577]">
                All prices are transparent India-market selling prices built on
                reusable, production-tested foundations. Quick-commerce & local
                delivery stacks are engineered to beat legacy marketplace
                turnarounds.
              </p>
            </div>
          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PUBLIC_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`flex flex-col justify-between rounded-[24px] border p-6 transition-shadow hover:shadow-lg ${
                  pkg.popular
                    ? "border-[#2F6BFF]/40 bg-gradient-to-b from-[#EFF6FF]/60 to-white"
                    : "border-[#E6EAF2] bg-white"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold tracking-wider text-[#1D56E0] uppercase">
                      {pkg.name}
                    </span>
                    {pkg.popular && (
                      <span className="rounded-full bg-[#2F6BFF] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                        Popular
                      </span>
                    )}
                  </div>
                  <p className="mt-2 font-heading text-2xl font-extrabold text-[#0B1220]">
                    {pkg.startingPrice}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#5B6577]">
                    {pkg.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-2.5 border-t border-[#E6EAF2] pt-4">
                  <Link
                    href={`/services/${pkg.categorySlug}`}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#E6EAF2] bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#0B1220] transition-colors hover:border-[#1D56E0] hover:text-[#1D56E0]"
                  >
                    View Categories
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href={buildWhatsAppUrl(
                      `Hi PlayLaunch! I am interested in the ${pkg.name} (${pkg.startingPrice}) package.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#25D366] px-3.5 py-2 text-xs font-bold text-[#0B1220] transition-opacity hover:opacity-90"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Quote
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Interactive Project Quotation Calculator */}
      <section
        ref={calculatorRef}
        id="quotation-calculator"
        aria-labelledby="calculator-heading"
        className="scroll-mt-24 rounded-[28px] border border-[#E6EAF2] bg-[#F8FAFC] p-6 sm:p-8 lg:p-10"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BFDBFE] bg-white px-3 py-1 text-xs font-semibold text-[#1D56E0]">
              <Calculator className="h-3.5 w-3.5" />
              Interactive Project Quotation Calculator
            </span>
            <h2
              id="calculator-heading"
              className="mt-2.5 font-heading text-2xl font-extrabold tracking-tight text-[#0B1220] sm:text-3xl"
            >
              {categoryOnlyMode
                ? `Configure Your ${activeCategory.shortTitle} Solution & Estimate INR Scope`
                : "Configure Your Website or App & Get an Instant INR Estimate"}
            </h2>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Left Configuration Column */}
          <div className="space-y-6 lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {categoryOnlyMode ? (
                <div>
                  <span className="block text-xs font-semibold text-[#0B1220]">
                    1. Active Service Track
                  </span>
                  <div className="mt-1.5 rounded-xl border border-[#E6EAF2] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#0B1220]">
                    {activeCategory.code}: {activeCategory.title}
                  </div>
                </div>
              ) : (
                <div>
                  <label
                    htmlFor="calc-category"
                    className="block text-xs font-semibold text-[#0B1220]"
                  >
                    1. Service Category
                  </label>
                  <select
                    id="calc-category"
                    value={activeCategory.slug}
                    onChange={(e) => {
                      const nextCat =
                        CATALOGUE_CATEGORIES.find(
                          (c) => c.slug === e.target.value
                        ) ?? CATALOGUE_CATEGORIES[0];
                      setSelectedCategorySlug(nextCat.slug);
                      setSelectedServiceId(nextCat.items[0].id);
                    }}
                    className="mt-1.5 w-full rounded-xl border border-[#E6EAF2] bg-white px-3.5 py-2.5 text-sm font-medium text-[#0B1220] focus:border-[#2F6BFF] focus:outline-none"
                  >
                    {CATALOGUE_CATEGORIES.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.code}: {c.title}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label
                  htmlFor="calc-service"
                  className="block text-xs font-semibold text-[#0B1220]"
                >
                  2. Specific Solution
                </label>
                <select
                  id="calc-service"
                  value={activeService.id}
                  onChange={(e) => setSelectedServiceId(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#E6EAF2] bg-white px-3.5 py-2.5 text-sm font-medium text-[#0B1220] focus:border-[#2F6BFF] focus:outline-none"
                >
                  {activeCategory.items.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name} ({formatInr(item.lowBudgetInr)} /{" "}
                      {formatInr(item.midRangeInr)})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Tier Selector */}
            <div>
              <span className="block text-xs font-semibold text-[#0B1220]">
                3. Select Tier
              </span>
              <div className="mt-2 grid gap-3 sm:grid-cols-3">
                {[
                  {
                    id: "low" as const,
                    label: "Low Budget",
                    sub: "Reusable template",
                    price: formatInr(activeService.lowBudgetInr),
                  },
                  {
                    id: "mid" as const,
                    label: "Mid-Range",
                    sub: "Custom UI + Admin",
                    price: formatInr(activeService.midRangeInr),
                  },
                  {
                    id: "advanced" as const,
                    label: "Advanced",
                    sub: "Custom multi-role",
                    price: `${formatInr(activeService.midRangeInr)}+`,
                  },
                ].map((opt) => {
                  const selected = tier === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setTier(opt.id)}
                      className={`rounded-2xl border p-3.5 text-left transition-all ${
                        selected
                          ? "border-[#2F6BFF] bg-white ring-2 ring-[#2F6BFF]/15"
                          : "border-[#E6EAF2] bg-white/80 hover:border-[#CBD5E1]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#0B1220]">
                          {opt.label}
                        </span>
                        <span className="text-xs font-extrabold text-[#1D56E0]">
                          {opt.price}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-[#5B6577]">
                        {opt.sub}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Add-ons checkboxes */}
            <div>
              <span className="block text-xs font-semibold text-[#0B1220]">
                4. Optional Feature Add-ons
              </span>
              <div className="mt-2 flex flex-wrap gap-2">
                {ADDON_SERVICES.map((addon) => {
                  const active = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-medium transition-colors ${
                        active
                          ? "border-[#00C07F] bg-[#ECFDF5] text-[#00754B]"
                          : "border-[#E6EAF2] bg-white text-[#5B6577] hover:border-[#CBD5E1]"
                      }`}
                    >
                      {active && <Check className="h-3 w-3" />}
                      <span>{addon.name}</span>
                      <span className="text-[11px] opacity-75">
                        {addon.priceLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Publishing & Deployment checkboxes */}
            <div>
              <span className="block text-xs font-semibold text-[#0B1220]">
                5. Publishing, Deployment &amp; Maintenance
              </span>
              <div className="mt-2 flex flex-wrap gap-2">
                {PUBLISHING_MAINTENANCE_SERVICES.slice(0, 9).map((ops) => {
                  const active = selectedOps.includes(ops.id);
                  return (
                    <button
                      key={ops.id}
                      type="button"
                      onClick={() => toggleOps(ops.id)}
                      className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-medium transition-colors ${
                        active
                          ? "border-[#2F6BFF] bg-[#EFF6FF] text-[#1D56E0]"
                          : "border-[#E6EAF2] bg-white text-[#5B6577] hover:border-[#CBD5E1]"
                      }`}
                    >
                      {active && <Check className="h-3 w-3" />}
                      <span>{ops.name}</span>
                      <span className="text-[11px] opacity-75">
                        {ops.priceLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Live Quotation Card */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-[24px] border border-[#E6EAF2] bg-white p-6 shadow-sm">
              <p className="text-xs font-bold tracking-wider text-[#1D56E0] uppercase">
                Selected Project Quotation
              </p>
              <h3 className="mt-1.5 font-heading text-xl font-extrabold text-[#0B1220]">
                {activeService.name}
              </h3>
              <p className="text-xs text-[#5B6577]">
                {activeCategory.title} · {tierLabel}
              </p>

              <div className="mt-5 rounded-2xl border border-[#E6EAF2] bg-[#F8FAFC] p-4">
                <span className="text-xs font-medium text-[#5B6577]">
                  Estimated Starting Investment
                </span>
                <p className="mt-1 font-heading text-3xl font-extrabold text-[#0B1220]">
                  {tier === "advanced"
                    ? `${formatInr(quoteBreakdown.totalMin)}+ (Custom Scope)`
                    : quoteBreakdown.totalMin === quoteBreakdown.totalMax
                      ? formatInr(quoteBreakdown.totalMin)
                      : `${formatInr(quoteBreakdown.totalMin)} – ${formatInr(quoteBreakdown.totalMax)}`}
                </p>
                <p className="mt-1.5 text-[11px] leading-relaxed text-[#5B6577]">
                  Final quotation depends on exact scope, third-party APIs, and
                  content readiness. Developer account fees, hosting, domains, and
                  AI API usage billed separately.
                </p>
              </div>

              <div className="mt-5 space-y-2 text-xs text-[#293244]">
                <div className="flex justify-between">
                  <span className="text-[#5B6577]">Base ({tier})</span>
                  <span className="font-semibold">
                    {formatInr(quoteBreakdown.base)}
                    {tier === "advanced" ? "+" : ""}
                  </span>
                </div>
                {quoteBreakdown.addonNames.length > 0 && (
                  <div className="flex justify-between gap-4">
                    <span className="text-[#5B6577]">Add-ons ({quoteBreakdown.addonNames.length})</span>
                    <span className="text-right font-medium">
                      {quoteBreakdown.addonNames.join(", ")}
                    </span>
                  </div>
                )}
                {quoteBreakdown.opsNames.length > 0 && (
                  <div className="flex justify-between gap-4">
                    <span className="text-[#5B6577]">Deployment / Store</span>
                    <span className="text-right font-medium">
                      {quoteBreakdown.opsNames.join(", ")}
                    </span>
                  </div>
                )}
              </div>

              <a
                href={buildWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-5 py-3.5 text-sm font-bold text-[#0B1220] shadow-sm transition-transform hover:-translate-y-0.5"
              >
                <MessageCircle className="h-4 w-4" />
                Generate Project Quotation on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Popular 18 Quick-Pick Services */}
      {!initialCategorySlug && (
        <section aria-labelledby="popular-services-heading">
          <h2
            id="popular-services-heading"
            className="font-heading text-2xl font-extrabold tracking-tight text-[#0B1220] sm:text-3xl"
          >
            Popular Website &amp; Mobile App Builds
          </h2>
          <p className="mt-1.5 text-sm text-[#5B6577]">
            Tap any high-demand service below to pre-load it into the quotation
            calculator, or browse all 15 categories underneath.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {popularServices.map(({ categorySlug, categoryTitle, item }) => (
              <button
                key={`${categorySlug}-${item.id}`}
                type="button"
                onClick={() => handleSelectService(categorySlug, item.id)}
                className="flex items-center justify-between rounded-2xl border border-[#E6EAF2] bg-white p-4 text-left transition-all hover:border-[#2F6BFF] hover:shadow-sm"
              >
                <div>
                  <span className="text-[11px] font-semibold text-[#1D56E0]">
                    {categoryTitle}
                  </span>
                  <p className="font-heading text-sm font-bold text-[#0B1220]">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[#5B6577]">
                    Low {formatInr(item.lowBudgetInr)} · Mid{" "}
                    {formatInr(item.midRangeInr)}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#5B6577]" />
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Filter & Full Category Directory */}
      <section aria-labelledby="master-catalogue-heading">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#1D56E0] uppercase">
              <Layers className="h-3.5 w-3.5" />
              Master Service Directory
            </span>
            <h2
              id="master-catalogue-heading"
              className="mt-1 font-heading text-2xl font-extrabold tracking-tight text-[#0B1220] sm:text-3xl"
            >
              {initialCategorySlug && !showAllCategories
                ? activeCategory.title
                : "All Website & Mobile App Categories"}
            </h2>
          </div>

          {initialCategorySlug && !showAllCategories ? (
            categoryOnlyMode ? (
              <Link
                href="/services#master-catalogue-heading"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#E6EAF2] bg-white px-4 py-2 text-xs font-semibold text-[#0B1220] hover:border-[#2F6BFF]"
              >
                Explore All 15 Categories
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => setShowAllCategories(true)}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#E6EAF2] bg-white px-4 py-2 text-xs font-semibold text-[#0B1220] hover:border-[#2F6BFF]"
              >
                Browse All 15 Categories
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )
          ) : (
            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5B6577]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search e.g. grocery, LMS, CRM..."
                aria-label="Search service categories"
                className="w-full rounded-xl border border-[#E6EAF2] bg-white py-2.5 pr-4 pl-10 text-sm text-[#0B1220] placeholder:text-[#8A94A6] focus:border-[#2F6BFF] focus:outline-none"
              />
            </div>
          )}
        </div>

        {/* Track Filter Tabs */}
        {(!initialCategorySlug || showAllCategories) && (
          <div className="mt-5 flex flex-wrap gap-2">
            {TRACK_TABS.map((tab) => {
              const active = trackFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setTrackFilter(tab.id)}
                  className={`min-h-[38px] rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? "border-[#0B1220] bg-[#0B1220] text-white"
                      : "border-[#E6EAF2] bg-white text-[#5B6577] hover:border-[#CBD5E1]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Category Cards & Pricing Tables */}
        <div className="mt-8 space-y-10">
          {filteredCategories.map((category) => (
            <article
              key={category.slug}
              id={category.slug}
              className="overflow-hidden rounded-[26px] border border-[#E6EAF2] bg-white"
            >
              <div className="grid gap-6 border-b border-[#E6EAF2] bg-[#F8FAFC] p-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-[#BFDBFE] bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#1D56E0]">
                      {category.code}
                    </span>
                    {category.slug === "food-grocery-delivery-apps" && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-bold text-[#00754B]">
                        <Zap className="h-3 w-3" />
                        Faster Than Flipkart &amp; Amazon Delivery
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 font-heading text-2xl font-extrabold text-[#0B1220]">
                    <Link
                      href={`/services/${category.slug}`}
                      className="hover:text-[#1D56E0]"
                    >
                      {category.title}
                    </Link>
                  </h3>
                  <p className="mt-1.5 text-sm text-[#5B6577]">
                    {category.tagline}
                  </p>
                  <ul className="mt-4 space-y-1.5">
                    {category.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-xs text-[#293244]"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00754B]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <Link
                      href={`/services/${category.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D56E0] hover:underline"
                    >
                      Open dedicated {category.shortTitle} page
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-[#E6EAF2] bg-white">
                    <Image
                      src={category.heroImage}
                      alt={`${category.title} pricing and solution showcase`}
                      fill
                      sizes="(max-width: 1024px) 92vw, 480px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Pricing Table */}
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E6EAF2] bg-white text-xs font-semibold text-[#5B6577]">
                      <th className="px-6 py-3">Solution / Category</th>
                      <th className="px-4 py-3">Low Budget</th>
                      <th className="px-4 py-3">Mid-Range</th>
                      <th className="px-6 py-3 text-right">Quote</th>
                    </tr>
                  </thead>
                  <tbody>
                    {category.items.map((item) => (
                      <tr
                        key={item.id}
                        className="border-t border-[#E6EAF2]/80 hover:bg-[#F8FAFC]"
                      >
                        <td className="px-6 py-3 font-medium text-[#0B1220]">
                          {item.name}
                        </td>
                        <td className="px-4 py-3 font-semibold text-[#00754B]">
                          {formatInr(item.lowBudgetInr)}
                        </td>
                        <td className="px-4 py-3 font-semibold text-[#1D56E0]">
                          {formatInr(item.midRangeInr)}
                        </td>
                        <td className="px-6 py-3 text-right">
                          <button
                            type="button"
                            onClick={() =>
                              handleSelectService(category.slug, item.id)
                            }
                            className="inline-flex items-center gap-1 rounded-lg border border-[#E6EAF2] bg-white px-2.5 py-1 text-xs font-semibold text-[#0B1220] hover:border-[#2F6BFF] hover:text-[#1D56E0]"
                          >
                            Select
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {category.disclaimer && (
                <p className="border-t border-[#E6EAF2] bg-[#F8FAFC] px-6 py-3 text-xs text-[#5B6577]">
                  Note: {category.disclaimer}
                </p>
              )}
            </article>
          ))}
        </div>
      </section>

      {categoryOnlyMode ? (
        <section
          aria-labelledby="category-scope-link-heading"
          className="rounded-[24px] border border-[#E6EAF2] bg-[#F8FAFC] p-6 sm:p-8"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2
                id="category-scope-link-heading"
                className="font-heading text-xl font-extrabold text-[#0B1220]"
              >
                Need Full Tier Specs or Standalone Store Deployment?
              </h2>
              <p className="mt-1 max-w-2xl text-sm text-[#5B6577]">
                Compare Low Budget vs. Mid-Range vs. Advanced engineering tiers, or book Play Store &amp; iOS publishing add-ons for {activeCategory.title}.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/services#scope-comparison-heading"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#E6EAF2] bg-white px-4 py-2 text-xs font-semibold text-[#0B1220] hover:border-[#2F6BFF]"
              >
                Full Tier Matrix
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/play-store-publishing"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#25D366] px-4 py-2 text-xs font-bold text-[#0B1220]"
              >
                2–3 Day Play Launch
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>
      ) : (
        <>
          {/* Low Budget vs Mid-Range vs Advanced Scope Matrix */}
          <section aria-labelledby="scope-comparison-heading">
            <h2
              id="scope-comparison-heading"
              className="font-heading text-2xl font-extrabold tracking-tight text-[#0B1220] sm:text-3xl"
            >
              What Low Budget, Mid-Range &amp; Advanced Actually Include
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-[#5B6577]">
              Clear scope boundaries keep pricing affordable through reusable
              templates and modular engineering—so expectations stay 100% aligned.
            </p>

            <div className="mt-6 overflow-x-auto rounded-[24px] border border-[#E6EAF2] bg-white">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E6EAF2] bg-[#F8FAFC] text-xs font-bold text-[#0B1220]">
                    <th className="px-6 py-3.5">Feature / Deliverable</th>
                    <th className="px-4 py-3.5">Low Budget</th>
                    <th className="px-4 py-3.5">Mid-Range</th>
                    <th className="px-6 py-3.5">Advanced (Custom Quote)</th>
                  </tr>
                </thead>
                <tbody>
                  {TIER_COMPARISON.map((row) => (
                    <tr key={row.feature} className="border-t border-[#E6EAF2]">
                      <td className="px-6 py-3 font-semibold text-[#0B1220]">
                        {row.feature}
                      </td>
                      <td className="px-4 py-3 text-[#5B6577]">{row.lowBudget}</td>
                      <td className="px-4 py-3 font-medium text-[#1D56E0]">
                        {row.midRange}
                      </td>
                      <td className="px-6 py-3 text-[#0B1220]">{row.advanced}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Publishing, Deployment & Maintenance */}
          <section aria-labelledby="ops-pricing-heading">
            <h2
              id="ops-pricing-heading"
              className="font-heading text-2xl font-extrabold tracking-tight text-[#0B1220] sm:text-3xl"
            >
              Publishing, Deployment &amp; Maintenance
            </h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {PUBLISHING_MAINTENANCE_SERVICES.map((ops) => (
                <div
                  key={ops.id}
                  className="flex items-center justify-between rounded-2xl border border-[#E6EAF2] bg-white px-4 py-3.5"
                >
                  <span className="text-sm font-medium text-[#0B1220]">
                    {ops.name}
                  </span>
                  <span className="text-sm font-bold text-[#1D56E0]">
                    {ops.priceLabel}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs leading-relaxed text-[#5B6577]">
              Developer account fees, hosting, domains, paid plugins, AI model API
              usage, and third-party subscriptions are billed separately. Publishing
              assistance does not guarantee store approval or a fixed review
              timeline. Fast 2–4 day delivery targets apply only to prebuilt,
              tested solutions with all client content available upfront.
            </p>
          </section>
        </>
      )}
    </div>
  );
}
