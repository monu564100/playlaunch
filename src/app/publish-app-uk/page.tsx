import type { Metadata } from "next";
import { buildRegionMetadata } from "@/lib/seo";
import { RegionLandingTemplate } from "@/components/sections/RegionLandingTemplate";

export const metadata: Metadata = buildRegionMetadata("publish-app-uk");

export default function PublishAppUkPage() {
  return <RegionLandingTemplate slug="publish-app-uk" />;
}
