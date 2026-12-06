import type { Metadata } from "next";
import { buildRegionMetadata } from "@/lib/seo";
import { RegionLandingTemplate } from "@/components/sections/RegionLandingTemplate";

export const metadata: Metadata = buildRegionMetadata("publish-app-uae");

export default function PublishAppUaePage() {
  return <RegionLandingTemplate slug="publish-app-uae" />;
}
