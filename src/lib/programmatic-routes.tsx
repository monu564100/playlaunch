import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getProgrammaticCatalog,
  getProgrammaticPage,
  getProgrammaticSlugs,
  isProgrammaticHubIndexable,
  isProgrammaticPageIndexable,
  type ProgrammaticKind,
} from "@/config/seo/programmatic";
import { buildPageMetadata } from "@/lib/seo";
import { ProgrammaticPageTemplate } from "@/components/seo/ProgrammaticPageTemplate";
import { HubIndexTemplate } from "@/components/seo/HubIndexTemplate";

export interface HubConfig {
  title: string;
  description: string;
  path: string;
  eyebrow: string;
  h1: string;
  intro: string;
}

export const HUB_CONFIGS: Record<ProgrammaticKind, HubConfig> = {
  solutions: {
    title: "200+ Website & Android App Solutions | PlayLaunch",
    description:
      "Browse all 203 prebuilt website, SaaS, ecommerce, booking & Android app development scopes from ₹999 with Play Store launch options.",
    path: "/solutions",
    eyebrow: "Express Catalogue Index",
    h1: "203 Website, SaaS & Mobile App Solutions",
    intro:
      "Every standardized website, backend portal, AI tool, and cross-platform Android app in our master catalogue paired with Google Play submission and 2–4 day* express template scoping.",
  },
  "play-store-fixes": {
    title: "Google Play Rejections & Policy Fix Index | PlayLaunch",
    description:
      "Diagnostic playbooks for 48 Google Play rejections: Minimum Functionality, Data Safety, API 36, background location, 16KB native libs & more.",
    path: "/play-store-fixes",
    eyebrow: "Play Console Policy Diagnostics",
    h1: "Google Play Rejections, Permissions & Error Fixes",
    intro:
      "Search every Play Console warning, AndroidManifest permission restriction, targetSdk = 36 regression, and store listing rejection trigger with actionable engineering remedies.",
  },
  deploy: {
    title: "Publish Any Stack on Google Play (28 Guides) | PlayLaunch",
    description:
      "Stack-specific Google Play deployment guides covering Flutter, React Native, Expo EAS, Kotlin, Unity, Capacitor, WebView, TWA, FlutterFlow & Replit.",
    path: "/deploy",
    eyebrow: "Framework & Builder Deployment",
    h1: "Deploy Any App Stack or Builder to Google Play",
    intro:
      "Step-by-step release .aab commands, keystore setup, API 36 compatibility notes, and Play Console submission checklists across 28 Android frameworks and AI/no-code builders.",
  },
  "launch-desk": {
    title: "Global Google Play Developer Launch Desks | PlayLaunch",
    description:
      "Country & city Google Play publishing playbooks covering local payment cards for $25 registration, D-U-N-S business registries & regional rules.",
    path: "/launch-desk",
    eyebrow: "55 Global Ecosystems",
    h1: "Global Country & City Google Play Launch Desks",
    intro:
      "Local developer account verification, international card FX solutions, Dun & Bradstreet entity alignment, and timezone-matched WhatsApp onboarding worldwide.",
  },
  "aso-for": {
    title: "ASO Blueprints by App Industry (50 Niches) | PlayLaunch",
    description:
      "Play Store ASO title formulas, keyword sets, 5-frame screenshot storyboards & sensitive policy checks tailored to 50 distinct Android verticals.",
    path: "/aso-for",
    eyebrow: "Industry Conversion Playbooks",
    h1: "Google Play ASO Blueprints Across 50 App Verticals",
    intro:
      "High-converting store listing blueprints mapping exact Play Store categories, screenshot storyboards, metadata keyword patterns, and industry policy flags.",
  },
  playbooks: {
    title: "Framework × Play Console Technical Playbooks | PlayLaunch",
    description:
      "360 technical playbooks pairing 20 core Android frameworks with 18 critical Play Console deployment, API 36, closed testing & signing milestones.",
    path: "/playbooks",
    eyebrow: "Technical Integration Matrix",
    h1: "360 Framework × Play Console Deployment Playbooks",
    intro:
      "Granular technical walkthroughs combining specific framework tooling (Flutter, Expo, Unity, Kotlin, WebView, FlutterFlow) with every Google Play release compliance milestone.",
  },
  markets: {
    title: "Country × Industry Play Store Launch Guides | PlayLaunch",
    description:
      "300 localized app launch guides pairing 25 major app markets with 12 core industries from FinTech & Quick Commerce to EdTech, SaaS & Telemedicine.",
    path: "/markets",
    eyebrow: "Global Market × Vertical Matrix",
    h1: "300 Country × Industry Google Play Launch Guides",
    intro:
      "Explore country-specific regulatory requirements, local payment rails, merchant settlement notes, and Play Store ASO blueprints tailored per app vertical.",
  },
};

export function generateKindParams(kind: ProgrammaticKind) {
  return getProgrammaticSlugs(kind);
}

export function buildKindItemMetadata(
  kind: ProgrammaticKind,
  slug: string
): Metadata {
  const page = getProgrammaticPage(kind, slug);
  if (!page) {
    return buildPageMetadata({
      title: "PlayLaunch Resource Not Found",
      description: "PlayLaunch Google Play publishing, ASO, and development resources.",
      path: `/${kind}`,
    });
  }
  return buildPageMetadata({
    title: page.seoTitle,
    description: page.seoDescription,
    path: page.path,
    keywords: page.keywords,
    noIndex: !isProgrammaticPageIndexable(kind, slug),
  });
}

export function renderKindItem(kind: ProgrammaticKind, slug: string) {
  const page = getProgrammaticPage(kind, slug);
  if (!page) notFound();
  return <ProgrammaticPageTemplate page={page} />;
}

export function buildHubMetadata(kind: ProgrammaticKind): Metadata {
  const cfg = HUB_CONFIGS[kind];
  return buildPageMetadata({
    title: cfg.title,
    description: cfg.description,
    path: cfg.path,
    noIndex: !isProgrammaticHubIndexable(kind),
  });
}

export function renderHubPage(kind: ProgrammaticKind) {
  const cfg = HUB_CONFIGS[kind];
  const items = getProgrammaticCatalog().byKind[kind];
  return <HubIndexTemplate {...cfg} items={items} />;
}
