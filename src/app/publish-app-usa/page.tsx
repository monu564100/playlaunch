import type { Metadata } from "next";
import { buildRegionMetadata } from "@/lib/seo";
import { RegionLandingTemplate } from "@/components/sections/RegionLandingTemplate";

export const metadata: Metadata = buildRegionMetadata("publish-app-usa");

export default function PublishAppUsaPage() {
  return <RegionLandingTemplate slug="publish-app-usa" />;
}
