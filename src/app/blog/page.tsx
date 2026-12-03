import type { Metadata } from "next";
import {
  buildSectionIndexMetadata,
  renderSectionArchive,
} from "@/lib/section-routes";

export const metadata: Metadata = buildSectionIndexMetadata("blog", 1);

export default function BlogIndexPage() {
  return renderSectionArchive("blog", 1);
}
