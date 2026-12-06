import type { Metadata } from "next";
import { buildRegionMetadata } from "@/lib/seo";
import { RegionLandingTemplate } from "@/components/sections/RegionLandingTemplate";

export const metadata: Metadata = buildRegionMetadata("publish-app-kenya");

export default function PublishAppKenyaPage() {
  return <RegionLandingTemplate slug="publish-app-kenya" />;
}
