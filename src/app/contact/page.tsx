import type { Metadata } from "next";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/FaqFinalAndFooterSection";
import { ContactRedirectClient } from "@/components/contact/ContactRedirectClient";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact PlayLaunch on WhatsApp (+91 87896 01387)",
  description:
    "Connect directly with PlayLaunch on WhatsApp (+91 87896 01387) to launch your Android app on Google Play or build your website fast.",
  path: "/contact",
  keywords: [
    "contact PlayLaunch",
    "PlayLaunch WhatsApp",
    "publish app on Google Play contact",
    "hire Play Store publisher WhatsApp",
  ],
});

export default function ContactPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact PlayLaunch", path: "/contact" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar />
      <main id="main-content">
        <ContactRedirectClient />
      </main>
      <Footer />
    </>
  );
}
