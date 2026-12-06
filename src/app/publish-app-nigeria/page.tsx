import type { Metadata } from "next";
import { buildRegionMetadata } from "@/lib/seo";
import { RegionLandingTemplate } from "@/components/sections/RegionLandingTemplate";

export const metadata: Metadata = buildRegionMetadata("publish-app-nigeria");

export default function PublishAppNigeriaPage() {
  return <RegionLandingTemplate slug="publish-app-nigeria" />;
}
