"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Box,
  ExternalLink,
  Maximize2,
  Minimize2,
  Monitor,
  Play,
  RotateCw,
  Smartphone,
  Sparkles,
  Store,
} from "lucide-react";
import { KIOSK_LIVE_URLS } from "@/config/kiosk";
import { trackWhatsAppClick } from "@/lib/analytics";
import { buildWhatsAppUrl } from "@/config/site";

type DemoTab =
  | "live-stage"
  | "furniture-stage"
  | "realestate-stage"
  | "electronics-stage"
  | "kiosk-studio"
  | "marketplace";
type FrameAspect = "landscape" | "portrait";

interface TabSpec {
  id: DemoTab;
  label: string;
  badge: string;
  url: string;
  externalUrl: string;
  caption: string;
  previewImage: string;
  previewAlt: string;
}

const DEMO_TABS: TabSpec[] = [
  {
    id: "live-stage",
    label: "3D Car Kiosk (Velocita)",
    badge: "Live WebGL",
    url: KIOSK_LIVE_URLS.carShowroomPreview,
    externalUrl: KIOSK_LIVE_URLS.viewer3d,
    caption:
      "Velocita Motors touchscreen stage: spin Aravi/Nila/Meru 360°, switch Signal Red/Graphite paint, toggle EN / हिन्दी UI, and book test drives.",
    previewImage: "/images/kiosk/xerod-3d-kiosk-desktop-960.webp",
    previewAlt: "Velocita Motors interactive WebGL 3D car configurator kiosk interface",
  },
  {
    id: "furniture-stage",
    label: "3D Furniture Kiosk (Oak & Linen)",
    badge: "Room Stage",
    url: KIOSK_LIVE_URLS.furnitureShowroomPreview,
    externalUrl: "https://viewer.xerod.net/marketplace/kiosks/furniture-store-kiosk",
    caption:
      "Kinara 3D furnished room stage: switch Flax/Sage/Rust fabrics, wood finishes & wall tones on an interactive endless-aisle display.",
    previewImage: "/images/kiosk/xerod-furniture-kiosk-960.webp",
    previewAlt: "Oak and Linen interactive 3D furniture room kiosk stage",
  },
  {
    id: "realestate-stage",
    label: "Real Estate Gallery (Skyline)",
    badge: "3D Towers",
    url: KIOSK_LIVE_URLS.realEstateGalleryPreview,
    externalUrl: "https://viewer.xerod.net/marketplace/kiosks/real-estate-sales-kiosk",
    caption:
      "Skyline Residences 3D sales gallery: spin twin residential towers, filter 2 BHK / 3 BHK inventory, jump to Tower A/B & book site visits.",
    previewImage: "/images/kiosk/xerod-realestate-kiosk-960.webp",
    previewAlt: "Skyline Residences 3D real estate towers interactive sales kiosk",
  },
  {
    id: "electronics-stage",
    label: "Electronics Cutaway (Volt Hub)",
    badge: "Look Inside",
    url: KIOSK_LIVE_URLS.electronicsStorePreview,
    externalUrl: "https://viewer.xerod.net/marketplace/kiosks/electronics-store-kiosk",
    caption:
      "Tara 5 3D smartphone showcase: use Look Inside to view exploded internal layers, switch Cobalt/Chalk finishes, or scan shelf barcode labels.",
    previewImage: "/images/kiosk/xerod-3d-live-canvas-960.webp",
    previewAlt: "Volt Hub interactive 3D smartphone electronics kiosk with Look Inside mode",
  },
  {
    id: "kiosk-studio",
    label: "XeroD 3D Kiosk Overview",
    badge: "Docs & Specs",
    url: KIOSK_LIVE_URLS.viewer3d,
    externalUrl: KIOSK_LIVE_URLS.viewer3d,
    caption:
      "Explore Picture vs Film vs Try it here modes, hardware requirements, and UPI / QR AR capabilities at viewer.xerod.net/3d-kiosk.",
    previewImage: "/images/kiosk/xerod-3d-kiosk-desktop-960.webp",
    previewAlt: "XeroD 3D kiosk overview page on viewer.xerod.net",
  },
  {
    id: "marketplace",
    label: "Marketplace (16+ Kiosks)",
    badge: "All Templates",
    url: KIOSK_LIVE_URLS.marketplace,
    externalUrl: KIOSK_LIVE_URLS.marketplace,
    caption:
      "Browse all 16 live 3D touch kiosks, 9 digital menu & festival sign sets, and 3D product pages at viewer.xerod.net/marketplace.",
    previewImage: "/images/kiosk/xerod-marketplace-desktop-960.webp",
    previewAlt: "XeroD 3D kiosk marketplace directory across all industries",
  },
];

export function KioskInteractiveStudio({
  defaultTab = "live-stage",
}: {
  defaultTab?: DemoTab;
}) {
  const [activeTab, setActiveTab] = useState<DemoTab>(defaultTab);
  const [frameAspect, setFrameAspect] = useState<FrameAspect>("landscape");
  const [iframeMounted, setIframeMounted] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [reloadNonce, setReloadNonce] = useState(0);

  const currentTab = DEMO_TABS.find((t) => t.id === activeTab) ?? DEMO_TABS[0];

  const handleSelectTab = (tabId: DemoTab) => {
    setActiveTab(tabId);
    setIframeMounted(true);
    setReloadNonce((n) => n + 1);
  };

  return (
    <div
      className={
        fullscreen
          ? "fixed inset-0 z-50 flex flex-col bg-[#0B1220]/95 p-3 sm:p-6 backdrop-blur-md"
          : "rounded-[28px] border border-[#E6EAF2] bg-white p-4 sm:p-6 lg:p-8 shadow-[0_24px_60px_-28px_rgba(11,18,32,0.16)]"
      }
    >
      {/* Top Toolbar */}
      <div
        className={`flex flex-wrap items-center justify-between gap-3 ${
          fullscreen ? "text-white" : "text-[#0B1220]"
        }`}
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#00C07F]/12 px-3 py-1 text-xs font-bold text-[#008A5B]">
            <span className="h-2 w-2 rounded-full bg-[#00C07F] animate-pulse" />
            Interactive Live Preview
          </span>
          <span
            className={`text-xs font-medium ${
              fullscreen ? "text-slate-300" : "text-[#5B6577]"
            }`}
          >
            Powered by viewer.xerod.net
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Bezel Orientation Toggle */}
          <div
            role="group"
            aria-label="Kiosk hardware screen aspect"
            className={`inline-flex rounded-xl border p-1 ${
              fullscreen
                ? "border-slate-700 bg-slate-800/80"
                : "border-[#E6EAF2] bg-[#F8FAFC]"
            }`}
          >
            <button
              type="button"
              onClick={() => setFrameAspect("landscape")}
              aria-pressed={frameAspect === "landscape"}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                frameAspect === "landscape"
                  ? "bg-white text-[#0B1220] shadow-xs"
                  : fullscreen
                    ? "text-slate-300 hover:text-white"
                    : "text-[#5B6577] hover:text-[#0B1220]"
              }`}
            >
              <Monitor className="h-3.5 w-3.5" />
              <span>Wide Screen</span>
            </button>
            <button
              type="button"
              onClick={() => setFrameAspect("portrait")}
              aria-pressed={frameAspect === "portrait"}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                frameAspect === "portrait"
                  ? "bg-white text-[#0B1220] shadow-xs"
                  : fullscreen
                    ? "text-slate-300 hover:text-white"
                    : "text-[#5B6577] hover:text-[#0B1220]"
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
              <span>Store Totem (9:16)</span>
            </button>
          </div>

          {iframeMounted && (
            <button
              type="button"
              onClick={() => setReloadNonce((n) => n + 1)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                fullscreen
                  ? "border-slate-700 bg-slate-800 text-white hover:bg-slate-700"
                  : "border-[#E6EAF2] bg-white text-[#0B1220] hover:bg-[#F8FAFC]"
              }`}
            >
              <RotateCw className="h-3.5 w-3.5" />
              <span>Reload</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setIframeMounted(true);
              setFullscreen((f) => !f);
            }}
            aria-label={fullscreen ? "Exit kiosk fullscreen" : "Expand kiosk viewer fullscreen"}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
              fullscreen
                ? "border-slate-700 bg-slate-800 text-white hover:bg-slate-700"
                : "border-[#E6EAF2] bg-white text-[#0B1220] hover:bg-[#F8FAFC]"
            }`}
          >
            {fullscreen ? (
              <>
                <Minimize2 className="h-3.5 w-3.5" />
                <span>Exit Fullscreen</span>
              </>
            ) : (
              <>
                <Maximize2 className="h-3.5 w-3.5" />
                <span>Fullscreen</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Mode Selector Tabs */}
      <div className="mt-4 grid gap-2 sm:grid-cols-3" role="tablist" aria-label="Choose live 3D kiosk demo">
        {DEMO_TABS.map((tab) => {
          const isSelected = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleSelectTab(tab.id)}
              className={`flex flex-col items-start rounded-2xl border p-3.5 text-left transition-all ${
                isSelected
                  ? "border-[#2F6BFF] bg-[#EFF6FF] shadow-xs"
                  : fullscreen
                    ? "border-slate-700 bg-slate-800/70 text-slate-200 hover:border-slate-500"
                    : "border-[#E6EAF2] bg-[#F8FAFC] hover:border-[#CBD5E1] hover:bg-white"
              }`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span
                  className={`text-xs font-bold ${
                    isSelected
                      ? "text-[#1D56E0]"
                      : fullscreen
                        ? "text-white"
                        : "text-[#0B1220]"
                  }`}
                >
                  {tab.label}
                </span>
                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                    isSelected
                      ? "bg-[#2F6BFF] text-white"
                      : fullscreen
                        ? "bg-slate-700 text-slate-200"
                        : "bg-white text-[#5B6577] border border-[#E6EAF2]"
                  }`}
                >
                  {tab.badge}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Interactive Kiosk Bezel Frame */}
      <div
        className={`mt-5 flex justify-center ${
          fullscreen ? "flex-1 min-h-0" : ""
        }`}
      >
        <div
          className={`relative overflow-hidden rounded-[24px] border-4 border-[#0B1220] bg-[#F8FAFC] shadow-2xl transition-all duration-300 ${
            frameAspect === "portrait"
              ? fullscreen
                ? "h-full w-full max-w-[460px]"
                : "h-[580px] sm:h-[640px] w-full max-w-[410px]"
              : fullscreen
                ? "h-full w-full max-w-6xl"
                : "h-[420px] sm:h-[520px] lg:h-[580px] w-full"
          }`}
        >
          {/* Kiosk Top Glass Header */}
          <div className="flex items-center justify-between border-b border-[#E6EAF2] bg-white px-4 py-2 text-[11px] font-medium text-[#5B6577]">
            <div className="flex items-center gap-2">
              <Store className="h-3.5 w-3.5 text-[#00C07F]" />
              <span className="font-semibold text-[#0B1220] truncate">
                {frameAspect === "portrait"
                  ? "Upright Storefront Kiosk (43\"–55\" Simulation)"
                  : "Wide Showroom Touch Bay (Interactive Browser View)"}
              </span>
            </div>
            <a
              href={currentTab.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#1D56E0] hover:underline"
            >
              <span>Open direct</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          {!iframeMounted ? (
            <div className="relative flex h-[calc(100%-34px)] w-full items-center justify-center overflow-hidden bg-white">
              <Image
                src={currentTab.previewImage}
                alt={currentTab.previewAlt}
                fill
                sizes="(max-width: 768px) 100vw, 1024px"
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/80 via-[#0B1220]/30 to-[#0B1220]/10" />
              <div className="relative z-10 mx-auto max-w-md px-5 text-center text-white">
                <div className="mx-auto inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3.5 py-1 text-xs font-bold backdrop-blur-md">
                  <Sparkles className="h-3.5 w-3.5 text-[#00C07F]" />
                  <span>Try Real-Time 3D In Browser</span>
                </div>
                <h3 className="mt-3 font-heading text-xl font-extrabold sm:text-2xl">
                  Launch {currentTab.label}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {currentTab.caption}
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setIframeMounted(true)}
                    className="inline-flex items-center gap-2 rounded-2xl bg-[#00C07F] px-6 py-3.5 text-sm font-bold text-[#0B1220] shadow-lg transition-transform hover:scale-[1.02] hover:bg-[#10D18D] cursor-pointer"
                  >
                    <Play className="h-4 w-4 fill-current" />
                    <span>Start Interactive 3D Viewer</span>
                  </button>
                  <a
                    href={currentTab.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-2xl border border-white/30 bg-white/15 px-4 py-3.5 text-xs font-semibold text-white backdrop-blur-md hover:bg-white/25"
                  >
                    <span>Open viewer.xerod.net</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <iframe
              key={`${currentTab.id}-${reloadNonce}`}
              src={currentTab.url}
              title={`Interactive Preview: ${currentTab.label}`}
              className="h-[calc(100%-34px)] w-full border-0 bg-white"
              allow="fullscreen; autoplay; xr-spatial-tracking"
              loading="eager"
            />
          )}
        </div>
      </div>

      {/* Action Footer Under Kiosk Screen */}
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-[#E6EAF2] pt-4">
        <p
          className={`text-xs sm:text-sm ${
            fullscreen ? "text-slate-300" : "text-[#5B6577]"
          }`}
        >
          <strong className={fullscreen ? "text-white" : "text-[#0B1220]"}>
            Direct links:
          </strong>{" "}
          <a
            href={KIOSK_LIVE_URLS.viewer3d}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#1D56E0] hover:underline"
          >
            viewer.xerod.net/3d-kiosk
          </a>{" "}
          ·{" "}
          <a
            href={KIOSK_LIVE_URLS.marketplace}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#1D56E0] hover:underline"
          >
            viewer.xerod.net/marketplace
          </a>
        </p>

        <div className="flex flex-wrap items-center gap-3">
          {!iframeMounted && (
            <button
              type="button"
              onClick={() => setIframeMounted(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#2F6BFF]/30 bg-[#EFF6FF] px-3.5 py-2 text-xs font-bold text-[#1D56E0] hover:bg-[#DBEAFE] cursor-pointer"
            >
              <Box className="h-3.5 w-3.5" />
              <span>Load 3D Frame Here</span>
            </button>
          )}
          <a
            href={buildWhatsAppUrl(
              `Hi PlayLaunch! I just tried the ${currentTab.label} demo on playlaunch.space/kiosk and want this for our store / showroom.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick("kiosk", `studio_${currentTab.id}`)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-4 py-2 text-xs sm:text-sm font-bold text-[#0B1220] shadow-xs hover:bg-[#1EC45B]"
          >
            <span>Book This Kiosk on WhatsApp (+91 87896 01387)</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
