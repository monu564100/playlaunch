import type { Metadata } from "next";
import { buildGuideMetadata } from "@/config/guides";
import { GuidePageTemplate } from "@/components/guides/GuidePageTemplate";

export const metadata: Metadata = buildGuideMetadata(
  "google-play-app-content-data-safety-walkthrough"
);

export default function AppContentDataSafetyGuidePage() {
  return (
    <GuidePageTemplate slug="google-play-app-content-data-safety-walkthrough" />
  );
}
