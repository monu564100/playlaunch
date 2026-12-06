import type { Metadata } from "next";
import { buildRegionMetadata } from "@/lib/seo";
import { RegionLandingTemplate } from "@/components/sections/RegionLandingTemplate";

export const metadata: Metadata = buildRegionMetadata("publish-app-philippines");

export default function PublishAppPhilippinesPage() {
  return <RegionLandingTemplate slug="publish-app-philippines" />;
}
