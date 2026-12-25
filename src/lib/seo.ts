import type { Metadata } from "next";
import { SITE_URL, siteConfig } from "@/config/site";
import {
  getRegionBySlug,
  getRegionalHreflangCluster,
} from "@/config/regions";

export const HOME_TITLE =
  "PlayLaunch | Publish Your App on Google Play + Full Transfer";
export const HOME_DESCRIPTION =
  "Launch your Android app on Google Play (target 2–3 days after audit; review up to 7+ days) with Day 0 audit, ASO assets & Console transfer. Book on WhatsApp.";

export function buildPageMetadata({
  title,
  description,
  path = "/",
  type = "website",
  keywords,
  noIndex = false,
}: {
  title: string;
  description: string;
  path?: string;
  type?: "website" | "article";
  keywords?: string[];
  noIndex?: boolean;
}): Metadata {
  const canonicalUrl = path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;

  return {
    title,
    description,
    keywords: keywords ?? [
      "publish app on Google Play",
      "Play Store app publishing service",
      "Google Play app launch service",
      "app ownership transfer Google Play",
      "transfer app to Play Console",
      "Play Store ASO services",
      "app audit before Play Store submission",
      "app publishing service India",
      "Play Store publishing agency India",
      "website development cost calculator india",
      "quick commerce app development",
      "app launch service Bengaluru",
    ],
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "en-IN": canonicalUrl,
        en: canonicalUrl,
        "x-default": canonicalUrl,
      },
    },
    robots: {
      index: !noIndex,
      follow: true,
      googleBot: {
        index: !noIndex,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      type,
      url: canonicalUrl,
      siteName: siteConfig.brand.name,
      title,
      description,
      locale: "en_IN",
      images: [
        {
          url: `${SITE_URL}/images/og-image.png`,
          width: 1200,
          height: 630,
          alt: "PlayLaunch — Publish Your App on Google Play in 2-3 Days + Full Ownership Transfer",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_URL}/images/og-image.png`],
    },
  };
}

export function getHomeJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: siteConfig.brand.name,
      alternateName: ["PlayLaunch India", "playlaunch.space"],
      disambiguatingDescription:
        "Independent Google Play app audit, ASO creative design, Organization Play Console publishing, and app ownership transfer service at playlaunch.space (headquartered in Bengaluru, India).",
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/images/icon-512.png`,
      sameAs: ["https://github.com/monu564100/playlaunch"],
      email: siteConfig.brand.email,
      telephone: siteConfig.brand.whatsappNumber,
      areaServed: "Worldwide",
      contactPoint: {
        "@type": "ContactPoint",
        telephone: siteConfig.brand.whatsappNumber,
        contactType: "sales",
        availableLanguage: ["English"],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: siteConfig.brand.name,
      description: HOME_DESCRIPTION,
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${SITE_URL}/#service`,
      name: "Google Play App Publishing, ASO & Ownership Transfer Service",
      provider: {
        "@id": `${SITE_URL}/#organization`,
      },
      serviceType: [
        "App Audit Before Play Store Submission",
        "Play Store ASO Asset Design",
        "Google Play App Publishing",
        "Google Play Console App Ownership Transfer",
        "Express Website & Mobile App Development",
        "Quick-Commerce & Hyperlocal Delivery Apps",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "PlayLaunch Website & Mobile App Service Catalogue",
        url: `${SITE_URL}/services`,
      },
      areaServed: {
        "@type": "Place",
        name: "Worldwide",
      },
      description: HOME_DESCRIPTION,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: siteConfig.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
    getBreadcrumbJsonLd([{ name: "Home", path: "/" }]),
  ];
}

export function buildRegionMetadata(slug: string): Metadata {
  const region = getRegionBySlug(slug);
  if (!region) {
    return buildPageMetadata({
      title: HOME_TITLE,
      description: HOME_DESCRIPTION,
      path: "/",
    });
  }

  const base = buildPageMetadata({
    title: region.seoTitle,
    description: region.seoDescription,
    path: `/${region.slug}`,
    keywords: region.keywords,
  });

  return {
    ...base,
    alternates: {
      canonical: `${SITE_URL}/${region.slug}`,
      languages: getRegionalHreflangCluster(),
    },
    openGraph: {
      ...base.openGraph,
      locale: region.hreflang.replace("-", "_"),
      images: [
        {
          url: `${SITE_URL}${region.ogImage}`,
          width: 1200,
          height: 630,
          alt: region.h1,
        },
      ],
    },
  };
}

export function getBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${item.path}`,
    })),
  };
}
