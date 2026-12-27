"use client";

import { useState } from "react";
import { Check, Cpu, MessageCircle, Monitor, Layers, MapPin } from "lucide-react";
import { buildKioskWhatsAppUrl } from "@/config/kiosk";
import { trackWhatsAppClick } from "@/lib/analytics";

const INDUSTRIES = [
  { id: "Retail & Endless Aisle", label: "Retail / Storefront" },
  { id: "Jewellery & Watches", label: "Jewellery / Luxury" },
  { id: "Real Estate Sales Gallery", label: "Real Estate Gallery" },
  { id: "Automobile & EV Showroom", label: "Auto / EV Dealership" },
  { id: "Hospital / Dental / Optical", label: "Healthcare / Dental" },
  { id: "Expo / Campus / Museum", label: "Expo / Museum" },
] as const;

const SCREEN_MODES = [
  {
    id: "Software Only (Existing Touch Screen)",
    label: "Software Only (I Have a Touch Screen)",
    benchmark: "Custom quote per screen & 3D SKU count",
    ram: "Min 8 GB RAM · Chrome/Edge Kiosk Mode",
  },
  {
    id: "21.5\"–32\" Countertop Stand",
    label: "21.5\"–32\" Counter Stand",
    benchmark: "Hardware benchmark ₹15,000–₹55,000 + setup*",
    ram: "Mini-PC / Android Player · 8 GB RAM",
  },
  {
    id: "43\"–55\" Floor Storefront Totem",
    label: "43\"–55\" Showroom Totem",
    benchmark: "Hardware benchmark ₹60,000–₹1,10,000 + setup*",
    ram: "Capacitive 10-Point Touch · Offline Cache",
  },
  {
    id: "55\"–65\" 4K GPU Walkthrough Bay",
    label: "55\"–65\" 4K 3D Table / Totem",
    benchmark: "Hardware benchmark ₹1,20,000–₹2,50,000+ + setup*",
    ram: "Dedicated GPU Workstation · 16 GB+ RAM",
  },
] as const;

const MODEL_STATES = [
  { id: "Ready 3D Files (GLB / FBX / OBJ / CAD)", label: "I already have 3D / CAD files" },
  { id: "Need 3D Model Creation from Product Photos", label: "Create 3D models from photos" },
  { id: "Start with Ready Showroom Templates", label: "Customize a live template first" },
] as const;

export function KioskConfigurator() {
  const [industry, setIndustry] = useState<string>(INDUSTRIES[0].id);
  const [screenMode, setScreenMode] = useState<(typeof SCREEN_MODES)[number]>(SCREEN_MODES[2]);
  const [modelsState, setModelsState] = useState<string>(MODEL_STATES[1].id);
  const [branches, setBranches] = useState<string>("1 Store / Showroom");
  const [city, setCity] = useState<string>("");
  const [wantAndroidApp, setWantAndroidApp] = useState<boolean>(false);

  const composedMessage = [
    "Hi PlayLaunch! I configured an Interactive 3D Kiosk requirement on playlaunch.space/kiosk:",
    `• Industry: ${industry}`,
    `• Kiosk Setup: ${screenMode.id}`,
    `• 3D Assets: ${modelsState}`,
    `• Screens / Stores: ${branches}`,
    city.trim() ? `• City: ${city.trim()}` : null,
    wantAndroidApp ? "• Companion Android Play Store App: Yes, bundle it" : null,
    "Can we have a quick <30 min call to finalize timeline and quote?",
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappHref = buildKioskWhatsAppUrl(composedMessage);

  return (
    <div className="rounded-[28px] border border-[#E6EAF2] bg-white p-6 sm:p-8 lg:p-10 shadow-[0_20px_55px_-28px_rgba(11,18,32,0.12)]">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00C07F]/30 bg-[#00C07F]/10 px-3 py-1 text-xs font-bold text-[#00754B]">
              Interactive Kiosk Spec Builder
            </span>
            <h3 className="mt-3 font-heading text-2xl font-extrabold text-[#0B1220] sm:text-3xl">
              Plan Your Storefront 3D Kiosk in 30 Seconds
            </h3>
            <p className="mt-2 text-sm text-[#5B6577]">
              Pick your store format and hardware tier to see recommended hardware specs and send a pre-filled brief directly on WhatsApp (+91 87896 01387).
            </p>
          </div>

          {/* Step 1: Industry */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#0B1220]">
              1. Store or Showroom Industry
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {INDUSTRIES.map((item) => {
                const active = industry === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setIndustry(item.id)}
                    className={`rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? "border-[#2F6BFF] bg-[#EFF6FF] text-[#1D56E0]"
                        : "border-[#E6EAF2] bg-[#F8FAFC] text-[#334155] hover:border-[#CBD5E1] hover:bg-white"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Screen Tier */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#0B1220]">
              2. Display Format & Indicative Market Tier
            </p>
            <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
              {SCREEN_MODES.map((mode) => {
                const active = screenMode.id === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setScreenMode(mode)}
                    className={`rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                      active
                        ? "border-[#00C07F] bg-[#ECFDF5] shadow-xs"
                        : "border-[#E6EAF2] bg-[#F8FAFC] hover:border-[#CBD5E1] hover:bg-white"
                    }`}
                  >
                    <div className="text-xs font-bold text-[#0B1220]">{mode.label}</div>
                    <div className="mt-1 text-[11px] font-medium text-[#5B6577]">
                      {mode.benchmark}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: 3D Assets */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#0B1220]">
              3. Product 3D Models Status
            </p>
            <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
              {MODEL_STATES.map((item) => {
                const active = modelsState === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setModelsState(item.id)}
                    className={`rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? "border-[#7C5CFF] bg-[#F5F3FF] text-[#5B21B6]"
                        : "border-[#E6EAF2] bg-[#F8FAFC] text-[#334155] hover:border-[#CBD5E1] hover:bg-white"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 4: Branch Count + City + Add-on */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="kiosk-branches"
                className="block text-xs font-bold uppercase tracking-wider text-[#0B1220]"
              >
                4. Number of Stores / Screens
              </label>
              <select
                id="kiosk-branches"
                value={branches}
                onChange={(e) => setBranches(e.target.value)}
                className="mt-2 w-full rounded-xl border border-[#E6EAF2] bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-medium text-[#0B1220] focus:border-[#2F6BFF] focus:bg-white focus:outline-none"
              >
                <option value="1 Store / Showroom">1 Store / Showroom</option>
                <option value="2–5 Stores / Dealerships">2–5 Stores / Dealerships</option>
                <option value="6–20+ Franchise / Multi-City Locations">
                  6–20+ Franchise / Multi-City Locations
                </option>
                <option value="Short-Term Trade Expo Booth">Short-Term Trade Expo Booth</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="kiosk-city"
                className="block text-xs font-bold uppercase tracking-wider text-[#0B1220]"
              >
                Your City in India (Optional)
              </label>
              <div className="relative mt-2">
                <MapPin className="pointer-events-none absolute top-3 left-3 h-4 w-4 text-[#5B6577]" />
                <input
                  id="kiosk-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g., Bengaluru, Mumbai, Delhi..."
                  className="w-full rounded-xl border border-[#E6EAF2] bg-[#F8FAFC] py-2.5 pr-3.5 pl-9 text-sm text-[#0B1220] placeholder:text-[#94A3B8] focus:border-[#2F6BFF] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </div>

          <label className="flex items-start gap-2.5 rounded-2xl border border-[#E6EAF2] bg-[#F8FAFC] p-3.5 cursor-pointer">
            <input
              type="checkbox"
              checked={wantAndroidApp}
              onChange={(e) => setWantAndroidApp(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-[#CBD5E1] text-[#00C07F] focus:ring-[#00C07F]"
            />
            <span className="text-xs sm:text-sm text-[#334155]">
              <strong className="text-[#0B1220]">Bundle Companion Android App:</strong> Publish a companion store or sales-team Android app onto Google Play (audit + ASO + Play Console transfer included).
            </span>
          </label>
        </div>

        {/* Live Spec Summary Card */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-[24px] border border-[#E6EAF2] bg-[#F8FAFC] p-6">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1D56E0]">
                Recommended Deployment Spec
              </span>
              <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-[#008A5B] border border-[#E6EAF2]">
                Ready for WhatsApp Quote
              </span>
            </div>

            <div className="mt-5 space-y-3.5 text-sm">
              <div className="flex items-start gap-3 rounded-2xl border border-[#E6EAF2] bg-white p-3.5">
                <Monitor className="mt-0.5 h-4 w-4 shrink-0 text-[#2F6BFF]" />
                <div>
                  <div className="text-xs font-semibold text-[#5B6577]">Display Tier</div>
                  <div className="font-bold text-[#0B1220]">{screenMode.id}</div>
                  <div className="mt-0.5 text-xs text-[#008A5B] font-medium">
                    {screenMode.benchmark}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-[#E6EAF2] bg-white p-3.5">
                <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-[#7C5CFF]" />
                <div>
                  <div className="text-xs font-semibold text-[#5B6577]">Compute & OS Mode</div>
                  <div className="font-bold text-[#0B1220]">{screenMode.ram}</div>
                  <div className="mt-0.5 text-xs text-[#5B6577]">
                    Chrome/Edge fullscreen lock · Offline 3D cache included
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-[#E6EAF2] bg-white p-3.5">
                <Layers className="mt-0.5 h-4 w-4 shrink-0 text-[#00C07F]" />
                <div>
                  <div className="text-xs font-semibold text-[#5B6577]">3D Catalog & Controls</div>
                  <div className="font-bold text-[#0B1220]">{modelsState}</div>
                  <div className="mt-0.5 text-xs text-[#5B6577]">
                    GLB / FBX / STL / OBJ · QR phone AR · EN / हिन्दी toggle
                  </div>
                </div>
              </div>
            </div>

            <ul className="mt-5 space-y-2 text-xs text-[#475569]">
              <li className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 shrink-0 text-[#00C07F]" />
                <span>Accessible bottom-reach toggle built into XeroD viewer UI</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 shrink-0 text-[#00C07F]" />
                <span>No long multi-month agency delays — rapid showroom scoping</span>
              </li>
            </ul>
          </div>

          <div className="mt-6 pt-4 border-t border-[#E6EAF2]">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick("kiosk", "kiosk_configurator")}
              className="btn-shine flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-5 py-4 text-sm sm:text-base font-bold text-[#0B1220] shadow-[0_10px_25px_-8px_rgba(37,211,102,0.65)] transition-transform hover:scale-[1.01] hover:bg-[#1EC45B]"
            >
              <MessageCircle className="h-5 w-5 shrink-0" />
              <span>Get Custom Quote on WhatsApp</span>
            </a>
            <p className="mt-2.5 text-center text-[11px] text-[#5B6577]">
              * Hardware figures reflect general India market benchmarks; final quote confirmed after store call (+91 87896 01387).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
