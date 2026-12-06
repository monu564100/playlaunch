import type { Metadata } from "next";
import { buildRegionMetadata } from "@/lib/seo";
import { RegionLandingTemplate } from "@/components/sections/RegionLandingTemplate";

export const metadata: Metadata = buildRegionMetadata("publish-app-bangladesh");

export default function PublishAppBangladeshPage() {
  return <RegionLandingTemplate slug="publish-app-bangladesh" />;
}
