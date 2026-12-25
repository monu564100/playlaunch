import type { Metadata } from "next";
import { buildGuideMetadata } from "@/config/guides";
import { GuidePageTemplate } from "@/components/guides/GuidePageTemplate";

export const metadata: Metadata = buildGuideMetadata(
  "google-play-closed-testing-to-production-walkthrough"
);

export default function ClosedTestingProductionGuidePage() {
  return (
    <GuidePageTemplate slug="google-play-closed-testing-to-production-walkthrough" />
  );
}
