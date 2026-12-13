import type { Metadata } from "next";
import { COMPARE_PAGES } from "@/config/compare";
import { SITE_URL } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { ComparePageView } from "@/components/compare/ComparePageView";

const page = COMPARE_PAGES["testerscommunity-vs-playlaunch"];

const baseMeta = buildPageMetadata({
  title: page.seoTitle,
  description: page.seoDescription,
  path: page.path,
  keywords: page.keywords,
});

export const metadata: Metadata = {
  ...baseMeta,
  openGraph: {
    ...baseMeta.openGraph,
    images: [
      {
        url: `${SITE_URL}${page.ogImage}`,
        width: 1200,
        height: 630,
        alt: page.h1,
      },
    ],
  },
};

export default function TestersCommunityVsPlayLaunchPage() {
  return <ComparePageView config={page} />;
}
