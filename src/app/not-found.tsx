import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/FaqFinalAndFooterSection";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { siteConfig } from "@/config/site";

export default function NotFoundPage() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-[70vh] items-center justify-center bg-white px-4 py-20">
        <div className="max-w-lg text-center">
          <span className="inline-flex rounded-full border border-[#E6EAF2] bg-[#F8FAFC] px-3.5 py-1 text-xs font-semibold text-[#1D56E0]">
            404 · Page Not Found
          </span>
          <h1 className="mt-4 font-heading text-4xl font-extrabold tracking-tight text-[#0B1220]">
            This launch route doesn&apos;t exist
          </h1>
          <p className="mt-3 text-base text-[#5B6577]">
            Return to the PlayLaunch home page or message us directly on
            WhatsApp to start your app launch.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-2xl border border-[#E6EAF2] bg-white px-5 py-3 text-sm font-semibold text-[#0B1220] hover:bg-[#F8FAFC]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Home</span>
            </Link>
            <WhatsAppButton
              label="Chat on WhatsApp"
              message={siteConfig.whatsappMessages.floating}
              location="subpage"
            />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
