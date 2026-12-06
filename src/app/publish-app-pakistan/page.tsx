import type { Metadata } from "next";
import { buildRegionMetadata } from "@/lib/seo";
import { RegionLandingTemplate } from "@/components/sections/RegionLandingTemplate";

export const metadata: Metadata = buildRegionMetadata("publish-app-pakistan");

export default function PublishAppPakistanPage() {
  return <RegionLandingTemplate slug="publish-app-pakistan" />;
}
