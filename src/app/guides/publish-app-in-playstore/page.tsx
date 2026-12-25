import type { Metadata } from "next";
import { buildGuideMetadata } from "@/config/guides";
import { GuidePageTemplate } from "@/components/guides/GuidePageTemplate";

export const metadata: Metadata = buildGuideMetadata("publish-app-in-playstore");

export default function PublishAppInPlaystoreGuidePage() {
  return <GuidePageTemplate slug="publish-app-in-playstore" />;
}
