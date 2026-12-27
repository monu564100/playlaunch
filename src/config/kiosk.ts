import { buildWhatsAppUrl } from "@/config/site";

export interface KioskFaqItem {
  question: string;
  answer: string;
}

export interface KioskTemplatePreview {
  id: string;
  title: string;
  brandDemo: string;
  category: string;
  summary: string;
  liveUrl: string;
  image: string;
  imageAlt: string;
  highlights: string[];
}

export interface KioskPackageTier {
  id: string;
  name: string;
  badge: string;
  indicativeRange: string;
  screenSpec: string;
  bestFor: string;
  features: string[];
  whatsappMessage: string;
  featured?: boolean;
}

export interface KioskSolutionPage {
  slug: string;
  h1: string;
  seoTitle: string; // Strictly <= 60 chars
  seoDescription: string; // Strictly <= 155 chars
  eyebrow: string;
  shortTitle: string;
  targetKeyword: string;
  secondaryKeywords: string[];
  summary: string;
  directAnswer: string;
  heroImage: string;
  heroImageAlt: string;
  ogImage: string;
  indicativeStartingRange: string;
  recommendedScreen: string;
  recommendedOs: string;
  liveViewerUrl: string;
  storeBenefits: Array<{
    title: string;
    detail: string;
  }>;
  interactiveFeatures: string[];
  deploymentSteps: Array<{
    step: string;
    title: string;
    detail: string;
  }>;
  hardwareSpecs: Array<{
    spec: string;
    recommendation: string;
  }>;
  useCaseCities: string[];
  faqs: KioskFaqItem[];
  whatsappMessage: string;
}

export const KIOSK_LIVE_URLS = {
  viewer3d: "https://viewer.xerod.net/3d-kiosk",
  marketplace: "https://viewer.xerod.net/marketplace",
  carShowroomPreview: "https://viewer.xerod.net/template-preview/kiosk_velocita_v1",
  furnitureShowroomPreview: "https://viewer.xerod.net/template-preview/kiosk_oak_linen_v1",
  realEstateGalleryPreview: "https://viewer.xerod.net/template-preview/kiosk_skyline_v1",
  electronicsStorePreview: "https://viewer.xerod.net/template-preview/kiosk_volt_hub_v1",
  carShowroomPage: "https://viewer.xerod.net/marketplace/kiosks/car-showroom-kiosk",
} as const;

export function buildKioskWhatsAppUrl(customText?: string): string {
  return buildWhatsAppUrl(
    customText ??
      "Hi PlayLaunch! I want an interactive 3D Kiosk system for our store / showroom in India. Can we discuss setup and pricing?"
  );
}

export const KIOSK_HUB_METADATA = {
  title: "3D Kiosk Service India | Interactive Storefront Kiosks", // 56 chars
  description:
    "India's 3D model kiosk service for stores and showrooms. Let customers rotate 3D products on touchscreens, try live demos, and book setup on WhatsApp.", // 153 chars
  keywords: [
    "kiosk service",
    "kiosk service india",
    "3d kiosk service india",
    "interactive 3d kiosk showroom",
    "touchscreen kiosk india",
    "self service kiosk india",
    "digital kiosk for retail store",
    "showroom kiosk price india",
    "3d product configurator kiosk",
    "virtual showroom kiosk india",
  ],
};

export const KIOSK_TEMPLATES: KioskTemplatePreview[] = [
  {
    id: "velocita-auto",
    title: "3D Car & EV Showroom Kiosk",
    brandDemo: "Velocita Motors · Live 3D",
    category: "Automobile & EV Dealerships",
    summary:
      "Visitors rotate vehicles 360°, compare trims side-by-side, switch paint colors and alloy wheels, switch English/Hindi UI, and scan QR to view in AR.",
    liveUrl: "https://viewer.xerod.net/3d-kiosk",
    image: "/images/kiosk/xerod-3d-kiosk-desktop-960.webp",
    imageAlt:
      "Interactive 3D car showroom touchscreen kiosk interface powered by XeroD live 3D engine",
    highlights: ["360° paint & rim switcher", "EN / हिन्दी bilingual UI", "AR mobile handoff"],
  },
  {
    id: "marketplace-hub",
    title: "Multi-Trade 3D Kiosk Marketplace",
    brandDemo: "16 Touch Kiosks · 9 Sign Sets",
    category: "Showrooms, Retail & Hospitality",
    summary:
      "Ready showroom kiosk templates across furniture, real estate, endless-aisle retail, café self-ordering, electronics stores, and festive digital signs.",
    liveUrl: "https://viewer.xerod.net/marketplace",
    image: "/images/kiosk/xerod-marketplace-desktop-960.webp",
    imageAlt:
      "XeroD 3D kiosk template marketplace showing retail, real estate, furniture, and auto kiosks",
    highlights: ["GLB / STL / OBJ / FBX ready", "Offline cache mode", "Accessibility height toggle"],
  },
  {
    id: "live-3d-canvas",
    title: "Interactive Live 3D Touch Stage",
    brandDemo: "Real-Time WebGL Configurator",
    category: "In-Store Conversion Display",
    summary:
      "Real-time WebGL viewport runs inside Chrome or Edge kiosk mode on Windows, Android, Linux, or ChromeOS with live rupee price updates per variant.",
    liveUrl: "https://viewer.xerod.net/template-preview/kiosk_velocita_v1",
    image: "/images/kiosk/xerod-3d-live-canvas-960.webp",
    imageAlt:
      "Live WebGL 3D kiosk configurator running interactively inside Chrome browser",
    highlights: ["Exploded cutaway inspect", "UPI / GST quote capture", "Zero third-party bloat"],
  },
];

export const KIOSK_PACKAGE_TIERS: KioskPackageTier[] = [
  {
    id: "countertop-software",
    name: "Software + Existing Screen Setup",
    badge: "Fastest Rollout",
    indicativeRange: "Custom quote · Software & 3D setup",
    screenSpec: "Use your 21.5\"–32\" Windows / Android touch screen or iPad stand",
    bestFor: "Stores, boutiques, and booths that already own a touch display or smart TV kiosk",
    features: [
      "Branded interactive 3D kiosk web app hosted & locked down in kiosk mode",
      "Up to 15 optimized 3D models (GLB/OBJ/FBX conversion + LOD compression)",
      "Color, variant & price configurator + QR AR phone view",
      "WhatsApp / lead form / Razorpay UPI quote capture",
      "Remote Chrome/Edge kiosk setup across Windows, Android, or Linux",
    ],
    whatsappMessage:
      "Hi PlayLaunch! We already have a touch screen and want your 3D Kiosk Software + 3D model setup for our store.",
  },
  {
    id: "showroom-turnkey",
    name: "Showroom 43\"–55\" Floor Kiosk Bundle",
    badge: "Most Popular for Stores",
    indicativeRange: "Benchmarked ₹60k–₹1.1L hardware + 3D setup*",
    screenSpec: "43\" or 55\" upright capacitive touch totem + kiosk mini-PC (8GB+ RAM)",
    bestFor: "Jewellery, furniture, fashion, dental clinics, and flagship retail storefronts",
    features: [
      "Everything in Software Setup + up to 40 interactive 3D SKUs",
      "Guided India hardware procurement (43\"–55\" IR/capacitive totem specs)",
      "Bilingual UI option (English + Hindi or regional Indian language)",
      "Offline cache resilience so power or Wi-Fi drops never blank your display",
      "Accessibility bottom-reach toggle & anti-tamper OS kiosk lock",
    ],
    whatsappMessage:
      "Hi PlayLaunch! We want a complete 43-55 inch Showroom 3D Touchscreen Kiosk setup with hardware guidance and custom 3D catalog.",
    featured: true,
  },
  {
    id: "enterprise-experience",
    name: "Multi-Store / 3D Walkthrough Studio",
    badge: "Real Estate & Auto Chains",
    indicativeRange: "Benchmarked ₹1.2L–₹2.5L+ per experience bay*",
    screenSpec: "55\"–65\" 4K multi-touch totem + dedicated GPU workstation",
    bestFor: "Real estate sales galleries, EV dealerships, malls, universities & multi-branch brands",
    features: [
      "Full 3D building walkthroughs, exploded engineering cutaways & multi-trim configurators",
      "Central cloud sync across multiple showroom kiosks in Bengaluru, Mumbai, Delhi & pan-India",
      "Companion Android Play Store store-associate app (published via PlayLaunch!)",
      "CRM / ERP / WhatsApp Business webhook integration for hot walk-in leads",
      "Dedicated 3D modeling & on-site/remote installation engineering",
    ],
    whatsappMessage:
      "Hi PlayLaunch! We need an Enterprise Multi-Store / 3D Walkthrough Kiosk system (Real Estate / Auto / Chain). Let's talk on WhatsApp.",
  },
];

export const KIOSK_COMPARISON_ROWS = [
  {
    feature: "Customer engagement outside or inside the store",
    printStandee: "Static poster, ignored in 2 seconds",
    videoSignage: "Passive looping video, zero touch control",
    playlaunch3d: "Interactive 3D touch screen — spin, zoom, open & configure live",
  },
  {
    feature: "Full catalog inside small showroom footprint",
    printStandee: "Limited to 1–2 featured offers",
    videoSignage: "Requires pre-rendering heavy MP4 videos per SKU",
    playlaunch3d: "Hundreds of SKUs & finishes stored cleanly inside one 3D stage",
  },
  {
    feature: "Price, stock & festival offer updates",
    printStandee: "Reprint cost + physical courier every promo",
    videoSignage: "Upload new JPEG/MP4 slides manually per TV",
    playlaunch3d: "Instant cloud update to prices, variants & regional languages",
  },
  {
    feature: "Visitor takeaway on smartphone",
    printStandee: "Paper brochure (often thrown away)",
    videoSignage: "None",
    playlaunch3d: "Built-in QR code launches 3D/AR preview or WhatsApp quote on phone",
  },
  {
    feature: "Works if showroom Wi-Fi drops briefly",
    printStandee: "N/A",
    videoSignage: "Depends on player cache",
    playlaunch3d: "Caches 3D assets locally after first launch; auto-recovers cleanly",
  },
];

export const KIOSK_HUB_FAQS: KioskFaqItem[] = [
  {
    question: "What is PlayLaunch's Interactive 3D Model Kiosk Service?",
    answer:
      "It is an end-to-end storefront and showroom touchscreen solution powered by real-time 3D software (try the live viewer at viewer.xerod.net/3d-kiosk and template marketplace at viewer.xerod.net/marketplace). Instead of static posters or looping TV ads, walk-in visitors touch your storefront or showroom kiosk to rotate products 360°, switch colors/materials, zoom into internal cutaways, scan QR for phone AR, or send an instant quote.",
  },
  {
    question: "Can I try the live 3D kiosk software right now before booking a call?",
    answer:
      "Yes. On this page you can switch directly between the live interactive 3D Kiosk viewer (viewer.xerod.net/3d-kiosk) and the full 3D Kiosk Marketplace (viewer.xerod.net/marketplace), test controls inside your browser or fullscreen, and simulate your storefront screen size and budget before messaging +91 87896 01387 on WhatsApp.",
  },
  {
    question: "How much does an interactive 3D kiosk cost in India?",
    answer:
      "Across India's commercial display market, software-only deployment on an existing touch screen has custom per-screen & per-model quoting, compact 24\"–32\" Android/Windows tabletop kiosks generally benchmark around ₹15,000–₹55,000 for hardware, 43\"–55\" showroom floor totems around ₹60,000–₹1,10,000, and 55\"–65\" GPU experience centers at ₹1,20,000–₹2,50,000+. Exact quotes depend on enclosure steel/glass spec, touch panel size, and how many 3D models need modeling or optimization.",
  },
  {
    question: "What 3D file formats and operating systems does the kiosk support?",
    answer:
      "The 3D viewer supports industry-standard GLB, GLTF, STL, OBJ, and FBX files with automatic mesh optimization and LOD fallback. The kiosk runtime runs smoothly in Chrome or Edge fullscreen kiosk mode on Windows 10/11, Android, ChromeOS, Linux, macOS, and commercial smart touch displays with 8 GB RAM and an integrated or discrete GPU from the last 6 years.",
  },
  {
    question: "Can the kiosk work offline if our store or expo Wi-Fi fluctuates?",
    answer:
      "Yes. Once a kiosk loads your 3D project for the first time, cached 3D models, textures, and catalog screens remain available offline so walk-in demos never freeze during spotty store or trade-show internet connections. Online connectivity is only required when syncing new price updates or submitting live WhatsApp/CRM leads.",
  },
  {
    question: "Can you pair a showroom 3D kiosk with a companion Google Play Android app?",
    answer:
      "Yes — that is PlayLaunch's unique advantage. Beyond setting up the physical/touchscreen 3D kiosk outside your store, we can package your catalog or sales-associate companion app as an Android .aab, pass full Play Console compliance audit + ASO assets, publish to Google Play (target 2–3 days* after audit), and transfer ownership to your company account.",
  },
  {
    question: "Which cities in India do you provide 3D kiosk service for?",
    answer:
      "PlayLaunch is headquartered in Bengaluru and deploys 3D kiosk software, 3D product digitization, and vetted hardware coordination pan-India including Mumbai, Delhi NCR, Gurugram, Hyderabad, Pune, Chennai, Ahmedabad, Surat, Jaipur, Kochi, and Kolkata — plus remote global setup.",
  },
  {
    question: "What if we do not have 3D models (GLB/FBX) of our products yet?",
    answer:
      "No problem. Share multi-angle product photos, CAD blueprints, or architectural PDFs on WhatsApp (+91 87896 01387). We scope both clean 3D model creation/photogrammetry conversion and lighting/texture compression so every model spins smoothly at 60fps on kiosk hardware.",
  },
];

export const KIOSK_SOLUTIONS: KioskSolutionPage[] = [
  {
    slug: "retail-showroom-3d-kiosk",
    h1: "Retail Store & Showroom 3D Interactive Kiosk India",
    seoTitle: "Retail Store 3D Kiosk Service India | PlayLaunch", // 50 chars
    seoDescription:
      "Turn store footfall into buyers with interactive 3D endless-aisle kiosks in India. Rotate products, pick colors & capture WhatsApp/UPI leads. Try live 3D.", // 153 chars
    eyebrow: "Retail Storefronts & Flagship Showrooms",
    shortTitle: "Retail & Endless Aisle 3D Kiosk",
    targetKeyword: "retail kiosk interactive 3d india",
    secondaryKeywords: [
      "retail store touchscreen kiosk india",
      "endless aisle 3d kiosk",
      "digital kiosk for shop front",
      "kiosk service india",
    ],
    summary:
      "Stop losing walk-by shoppers or telling customers 'that size is in the warehouse.' Place an upright 43\"–55\" interactive 3D kiosk outside or inside your retail store so visitors explore every color, fabric, and out-of-stock SKU on touch.",
    directAnswer:
      "A retail store 3D interactive kiosk replaces static posters and limited shelf stock with an endless-aisle touchscreen where shoppers rotate 3D furniture, footwear, electronics, or appliances, compare live prices, view items in mobile AR via QR, and book or pay immediately via UPI.",
    heroImage: "/images/kiosk/xerod-furniture-kiosk-960.webp",
    heroImageAlt:
      "Oak and Linen retail store interactive 3D furniture room kiosk preview",
    ogImage: "/og/kiosk-retail-showroom.png",
    indicativeStartingRange: "₹15k–₹55k (compact) / ₹60k–₹1.1L (43\"–55\" floor totem)*",
    recommendedScreen: "32\" or 43\" Portrait Capacitive Touch Totem (600+ nits anti-glare)",
    recommendedOs: "Windows 11 Pro Kiosk Mode or Android Industrial Player (8GB+ RAM)",
    liveViewerUrl: "https://viewer.xerod.net/template-preview/kiosk_oak_linen_v1",
    storeBenefits: [
      {
        title: "Endless-Aisle Inventory in 2 Sq Ft",
        detail:
          "Show 200+ sofa fabrics, sneaker colorways, luggage sizes, or electronics trims even inside a compact high-street shop without holding dead showroom stock.",
      },
      {
        title: "Window-Shopper Lead Magnet",
        detail:
          "Even when sales staff are busy during weekend rushes or after closing hours outside a glass storefront, shoppers self-serve and send an inquiry to your WhatsApp.",
      },
      {
        title: "Instant Festival & Discount Updates",
        detail:
          "Push Diwali, Holi, or clearance price badges to every retail kiosk screen across all branches simultaneously from one dashboard.",
      },
    ],
    interactiveFeatures: [
      "360° finger spin, pinch-to-zoom, and variant/material swatch bar",
      "Real-time INR pricing & EMI/GST summary updates per configuration",
      "Bilingual UI toggle (English + हिन्दी or regional store language)",
      "QR-to-Phone AR placement for furniture, appliances & home decor",
      "One-tap WCAG lower-control accessibility mode on tall upright screens",
    ],
    deploymentSteps: [
      {
        step: "01",
        title: "Catalog & Store Audit (WhatsApp Call)",
        detail:
          "Share your store type, number of branches, and product photos on +91 87896 01387 to lock screen size and 3D model count.",
      },
      {
        step: "02",
        title: "3D Model Prep & Touch UI Branding",
        detail:
          "We convert CAD/photos into lightweight GLB scenes, map your colors, brand fonts, and bilingual Hindi/English pricing cards.",
      },
      {
        step: "03",
        title: "Kiosk Lockdown & Staff Onboarding",
        detail:
          "Deploy cleanly onto your Windows/Android touchscreen in auto-boot locked Chrome/Edge kiosk mode with offline asset caching.",
      },
    ],
    hardwareSpecs: [
      { spec: "Display Panel", recommendation: "32\" or 43\" Commercial IPS, PCAP 10-point touch, 500–700 nits" },
      { spec: "Compute & Memory", recommendation: "Mini-PC i5 / Ryzen 5 or ARM Android 13+, 8GB–16GB RAM" },
      { spec: "Connectivity", recommendation: "Ethernet / Dual-band Wi-Fi + offline PWA/cache fallback" },
      { spec: "Checkout / Lead Flow", recommendation: "Razorpay UPI QR, WhatsApp Order Summary, Email Quote" },
    ],
    useCaseCities: ["Bengaluru", "Mumbai", "Delhi NCR", "Hyderabad", "Pune", "Chennai"],
    faqs: [
      {
        question: "Can a retail kiosk show 3D products when our showroom Wi-Fi goes down?",
        answer:
          "Yes. Once the interactive 3D project loads once inside Chrome or Edge kiosk mode, its 3D models and product pages stay cached locally so shoppers keep rotating and configuring products without blank screens.",
      },
      {
        question: "Can we place the touchscreen facing outside our shop glass or at the store entrance?",
        answer:
          "Yes. For semi-outdoor storefronts or bright glass mall entrances, we recommend high-brightness (700–1500 nits) capacitive touch enclosures or ruggedized metal floor totems positioned just inside the entrance.",
      },
      {
        question: "Does it integrate with existing Shopify, WooCommerce, or billing counters?",
        answer:
          "Yes. Orders or quote baskets configured on the kiosk can generate an instant Razorpay UPI payment QR, send a structured WhatsApp order message to your floor manager, or push via webhook to your POS/CRM.",
      },
      {
        question: "Can customers view a sofa or appliance inside their own room from the kiosk?",
        answer:
          "Yes. Every 3D product includes an automatic 'View on Your Phone / AR' QR code so shoppers scan the kiosk with iOS or Android and place the true-scale item in their living room without downloading an app.",
      },
    ],
    whatsappMessage:
      "Hi PlayLaunch! I want an interactive 3D Retail Showroom Kiosk for our store. Can we schedule a quick call?",
  },
  {
    slug: "jewellery-watch-3d-kiosk",
    h1: "Jewellery & Watch Showroom 3D Interactive Kiosk India",
    seoTitle: "Jewellery 3D Kiosk & Customizer India | PlayLaunch", // 52 chars
    seoDescription:
      "Showcase bespoke gold, diamond rings, and luxury watches in micro-detail 3D on showroom countertops. Switch metals, stones & carat weights live.", // 143 chars
    eyebrow: "Jewellery, Bridal & Luxury Boutiques",
    shortTitle: "Jewellery & Luxury Counter Kiosk",
    targetKeyword: "jewellery store 3d interactive kiosk",
    secondaryKeywords: [
      "diamond ring 3d configurator kiosk",
      "jewellery showroom digital display india",
      "luxury boutique touchscreen kiosk",
      "gold jewellery kiosk india",
    ],
    summary:
      "Displaying 5,000 bridal ring variations or high-value solitaire settings in physical velvet trays poses inventory cost and security risks. Let buyers inspect crisp micro-facets, switch 18K/22K gold or platinum, and test stone cuts on a sleek counter touchscreen.",
    directAnswer:
      "A jewellery showroom 3D interactive kiosk runs on a 21.5\"–32\" capacitive countertop stand, letting bridal and luxury buyers inspect diamond cuts, engrave rings, switch metal karats, and calculate live price estimates securely before vault pieces are brought out.",
    heroImage: "/images/kiosk/xerod-3d-live-canvas-960.webp",
    heroImageAlt:
      "Interactive 3D product configurator touchscreen showcasing studio metal and lighting reflections",
    ogImage: "/og/kiosk-jewellery.png",
    indicativeStartingRange: "₹18k–₹55k (countertop stand) + custom PBR 3D metals setup*",
    recommendedScreen: "21.5\" or 27\" Tilted 4K Anti-Fingerprint Countertop Touch Display",
    recommendedOs: "Windows 11 / iPadOS Pro / Dedicated Mini-PC with PBR Metal Shaders",
    liveViewerUrl: "https://viewer.xerod.net/marketplace",
    storeBenefits: [
      {
        title: "Vault-Safe High-Value Browsing",
        detail:
          "Show customizable bridal sets, uncut polki, and platinum solitaires without pulling dozens of uninsured trays onto the counter at once.",
      },
      {
        title: "PBR Gold, Rose Gold & Diamond Refraction",
        detail:
          "Physically-based rendering highlights facet fire, prong geometry, hallmarked band engravings, and watch dial guilloché under studio reflections.",
      },
      {
        title: "Higher Average Ticket Value on Made-to-Order",
        detail:
          "Customers comfortably upgrade diamond clarity, band width, or side-stones when they see real-time 3D differences right in front of them.",
      },
    ],
    interactiveFeatures: [
      "Real-time switch between Yellow Gold, White Gold, Rose Gold & Platinum",
      "Carat, cut & stone shape selector (Round, Oval, Emerald, Marquise)",
      "Custom inner-band text engraving preview in 3D",
      "Macro zoom lock up to 6x detail + studio/warm evening lighting toggle",
      "Instant WhatsApp custom order card sent directly to your master karigar desk",
    ],
    deploymentSteps: [
      {
        step: "01",
        title: "CAD / Matrix / Rhino File Intake",
        detail:
          "Send `.3dm`, `.stl`, or `.obj` CAD jewellery molds (or clear studio macro photos) via WhatsApp (+91 87896 01387).",
      },
      {
        step: "02",
        title: "Lightweight WebGL PBR Optimization",
        detail:
          "We retopologize heavy jewel CAD meshes into smooth fast-loading GLB models tuned for sharp specular reflections.",
      },
      {
        step: "03",
        title: "Branded Countertop Kiosk Launch",
        detail:
          "Lock cleanly on velvet-counter capacitive stands alongside guided pricing logic synced to your daily gold/diamond rate sheet.",
      },
    ],
    hardwareSpecs: [
      { spec: "Counter Stand", recommendation: "21.5\"–27\" Full HD / 4K Optical Bonded Capacitive Screen" },
      { spec: "GPU / Compute", recommendation: "Discrete or Iris Xe / Apple M-series for crisp WebGL reflections" },
      { spec: "Integration", recommendation: "Configurable making charges & gold rate API / CSV multiplier" },
      { spec: "Offline Safety", recommendation: "Cached boutique mode with staff PIN exit" },
    ],
    useCaseCities: ["Surat", "Mumbai", "Jaipur", "Bengaluru", "Delhi", "Ahmedabad"],
    faqs: [
      {
        question: "Can we import existing Rhino, MatrixGold, or STL CAD files into the 3D kiosk?",
        answer:
          "Yes. We accept standard STL, OBJ, FBX, and GLB jewellery meshes, clean up prong/stone polygon counts so high-poly CAD files spin effortlessly at 60fps on showroom screens.",
      },
      {
        question: "Does the kiosk support custom daily Indian gold rate calculations?",
        answer:
          "Yes. Your showroom configurator can map estimated weight × daily gold rate + making charges cleanly as an indicative studio estimate sent straight to your billing desk.",
      },
      {
        question: "Can sales associates also carry the exact same 3D viewer on an iPad or Android tablet?",
        answer:
          "Yes. Because PlayLaunch deploys the interactive 3D project as a responsive touchscreen web/kiosk interface—and optionally packages an Android app—tablets and counter totems run the exact same catalog.",
      },
      {
        question: "How long does it take to launch a bespoke jewellery configurator kiosk?",
        answer:
          "For 10 to 25 hero SKU rings or watches where CAD or clean product photos are supplied, software setup and interactive 3D packaging are scoped rapidly during your Day 0 WhatsApp consultation.",
      },
    ],
    whatsappMessage:
      "Hi PlayLaunch! We run a jewellery / watch showroom and want a counter 3D interactive kiosk. Let's discuss.",
  },
  {
    slug: "real-estate-3d-walkthrough-kiosk",
    h1: "Real Estate 3D Walkthrough & Experience Center Kiosk",
    seoTitle: "Real Estate 3D Sales Gallery Kiosk India | PlayLaunch", // 54 chars
    seoDescription:
      "Interactive 55\"–65\" 3D building walkthrough, sun-path & floor-plan kiosks for Indian real estate sales galleries. Convert site visits faster.", // 140 chars
    eyebrow: "Real Estate Developers & Experience Centers",
    shortTitle: "Real Estate 3D Gallery Kiosk",
    targetKeyword: "real estate 3d kiosk india",
    secondaryKeywords: [
      "3d architectural walkthrough touchscreen kiosk",
      "property sales gallery interactive display",
      "real estate digital scale model india",
      "real estate kiosk india",
    ],
    summary:
      "Physical acrylic architectural scale models take months to build, break during expos, and never change when floor plans revise. Deploy an ultra-crisp 55\"–65\" interactive 3D Sales Gallery Kiosk where homebuyers orbit towers, inspect sunlight by hour, and step inside apartment floor plans.",
    directAnswer:
      "A real estate 3D walkthrough kiosk equips developer experience centers and property expos with an interactive multi-touch screen showing full 3D tower massing, cutaway floor plates, live unit availability, balcony views, and one-tap brochure/site-visit sharing to buyer WhatsApp.",
    heroImage: "/images/kiosk/xerod-realestate-kiosk-960.webp",
    heroImageAlt:
      "Skyline Residences 3D real estate sales gallery touchscreen kiosk preview",
    ogImage: "/og/kiosk-realestate.png",
    indicativeStartingRange: "₹1.2L–₹2.5L+ (55\"–65\" 4K multi-touch GPU experience bay)*",
    recommendedScreen: "55\" or 65\" 4K Ultra-HD Multi-Touch Landscape Table or Upright Totem",
    recommendedOs: "Windows 11 Workstation Kiosk (Dedicated RTX / Discrete GPU + 16GB RAM)",
    liveViewerUrl: "https://viewer.xerod.net/template-preview/kiosk_skyline_v1",
    storeBenefits: [
      {
        title: "Replace Fragile Acrylic Scale Models",
        detail:
          "Fly the exact same 3D tower model to Dubai, London, Mumbai, or CREDAI property expos on a portable flight-cased touchscreen.",
      },
      {
        title: "Explore Interiors + Balcony Views Live",
        detail:
          "Tap any tower wing, isolate the 14th floor 3BHK plate, view Vastu compass orientation, and toggle day/sunset clubhouse lighting.",
      },
      {
        title: "Instant Lead & Brochure Handoff",
        detail:
          "Buyers scan the screen QR or enter their phone number to receive the exact unit floor plan, carpet area sheet, and site-visit booking via WhatsApp.",
      },
    ],
    interactiveFeatures: [
      "3D masterplan zoom with clickable Towers, Clubhouse, Parks & Roads",
      "Floor-by-floor cutaway selector & Available / Reserved / Sold tags",
      "Unit interior 3D Dollhouse & First-Person room walkthrough",
      "Interactive Vastu compass, daylight time-of-day slider & amenity hotspots",
      "Multi-screen presentation sync for sales channel partners",
    ],
    deploymentSteps: [
      {
        step: "01",
        title: "Revit / SketchUp / FBX Architectural Import",
        detail:
          "Share your masterplan CAD, SketchUp, Revit `.fbx`, or Blender `.glb` scenes on WhatsApp (+91 87896 01387).",
      },
      {
        step: "02",
        title: "Touch Table & Experience UI Build",
        detail:
          "We structure interactive tower pins, floor-plan drawers, unit availability filters, and RERA compliance disclaimers cleanly.",
      },
      {
        step: "03",
        title: "On-Site / Remote Experience Center Setup",
        detail:
          "Deploy on 55\"–65\" multi-touch tables or vertical monoliths plus optionally mirror onto your sales app on Android/iOS.",
      },
    ],
    hardwareSpecs: [
      { spec: "Recommended Format", recommendation: "55\"–65\" 4K IR/PCAP Multi-Touch Wall Totem or Slanted Touch Table" },
      { spec: "GPU Workstation", recommendation: "NVIDIA RTX-class or equivalent modern discrete GPU, 16GB+ RAM" },
      { spec: "Asset Support", recommendation: "Compressed GLB/Draco scenes with fast baked ambient occlusion" },
      { spec: "CRM Sync", recommendation: "Salesforce / LeadSquared / WhatsApp API webhook support" },
    ],
    useCaseCities: ["Bengaluru", "Gurugram", "Noida", "Mumbai", "Pune", "Hyderabad"],
    faqs: [
      {
        question: "Can it replace or work alongside our physical real estate scale model?",
        answer:
          "Yes. Many RERA-registered Indian developers deploy interactive 3D kiosks at both site experience centers and airport/mall pop-up booths because digital models update instantly when phases launch or units sell out.",
      },
      {
        question: "Can visitors filter apartments by 2BHK/3BHK budget, wing, and facing direction?",
        answer:
          "Yes. Buyers touch filters directly on the kiosk to highlight East-facing units, podium-view balconies, or available floors in real time.",
      },
      {
        question: "Will heavy architectural Revit or SketchUp models lag on a touch screen?",
        answer:
          "Not when optimized properly. Our workflow strips hidden internal BIM geometry, compresses textures, and uses automatic LOD levels so multi-building masterplans stay fluid under multi-finger touch.",
      },
      {
        question: "Can NRI buyers try the same 3D gallery remotely from a browser link?",
        answer:
          "Yes! Because the same XeroD project powers both physical showroom kiosks and web URLs, your channel partners can share a live web walkthrough link alongside the physical kiosk experience.",
      },
    ],
    whatsappMessage:
      "Hi PlayLaunch! We are building a real estate project / experience center and want a 3D Walkthrough Kiosk.",
  },
  {
    slug: "automobile-ev-showroom-3d-kiosk",
    h1: "Automobile & EV Dealership 3D Car Configurator Kiosk",
    seoTitle: "Automobile & EV 3D Showroom Kiosk India | PlayLaunch", // 54 chars
    seoDescription:
      "Let car and EV buyers spin vehicles 360°, test paint, alloys & battery specs on dealership touchscreens in English/Hindi. Try Velocita 3D live.", // 146 chars
    eyebrow: "Cars, Two-Wheelers, EV & Dealership Floors",
    shortTitle: "Auto & EV 3D Configurator Kiosk",
    targetKeyword: "car showroom interactive 3d kiosk india",
    secondaryKeywords: [
      "automobile dealership touchscreen kiosk",
      "ev scooter showroom 3d display",
      "3d car configurator kiosk india",
      "dealer digital showroom india",
    ],
    summary:
      "No dealership floor can physically park every paint shade, battery variant, and accessory pack simultaneously. Put PlayLaunch's interactive 3D Auto Kiosk beside your display bay (try the live Velocita Motors demo right on `/kiosk`) so buyers build their vehicle on touch.",
    directAnswer:
      "An automobile and EV dealership 3D kiosk lets showroom visitors rotate cars or electric scooters 360°, switch factory paint colors, open doors, compare ex-showroom trims, toggle English/Hindi UI, and book test drives directly from the touchscreen.",
    heroImage: "/images/kiosk/xerod-3d-kiosk-desktop-960.webp",
    heroImageAlt:
      "Velocita Motors live 3D car showroom configurator running inside touchscreen kiosk UI",
    ogImage: "/og/kiosk-auto-ev.png",
    indicativeStartingRange: "₹60k–₹1.1L (43\"–55\" totem) / Custom multi-dealer rollout*",
    recommendedScreen: "43\" Upright or 55\" Wide 4K Capacitive Floor Totem",
    recommendedOs: "Windows 11 Kiosk PC / ChromeOS Flex / High-Spec Android Display",
    liveViewerUrl: "https://viewer.xerod.net/3d-kiosk",
    storeBenefits: [
      {
        title: "Every Trim, Shade & Accessory in One Bay",
        detail:
          "Show metallic shades, matte wraps, dual-tone roofs, alloy wheel options, and crash guards in real time—never hear 'we don't have that color in stock to look at.'",
      },
      {
        title: "Bilingual EN + हिन्दी / Regional Interface",
        detail:
          "Just like our live Velocita Motors demo ('Build your car / अपनी कार बनाएँ'), buyers tap once to read specs, range, and EMI breakdowns in their preferred language.",
      },
      {
        title: "Test-Drive & Dealership Booking Pipeline",
        detail:
          "Shoppers lock their exact trim + color code and book a test drive or print/WhatsApp an on-road quote sheet straight from the kiosk.",
      },
    ],
    interactiveFeatures: [
      "Side-by-side model & trim comparison (Saloon, Coupé, SUV, EV Two-Wheeler)",
      "Exploded battery-pack & motor cutaway hotspot inspections",
      "Dynamic factory paint metallic flake & alloy rim switching",
      "Interior cabin 360° viewpoint + ambient lighting preview",
      "Accessibility mode lowers control dock for comfortable seated reach",
    ],
    deploymentSteps: [
      {
        step: "01",
        title: "Test Velocita Demo & Map Lineup",
        detail:
          "Review our live car showroom kiosk template (`viewer.xerod.net/3d-kiosk`) and share your vehicle trims/shades on WhatsApp.",
      },
      {
        step: "02",
        title: "3D Vehicle Optimization & Price Matrix",
        detail:
          "We calibrate accurate paint materials, headlight glow, dealer accessory toggles, and city-wise ex-showroom pricing tables.",
      },
      {
        step: "03",
        title: "Dealership Totem Deployment",
        detail:
          "Install across single city flagship showrooms or roll out synchronized updates across dozens of franchise dealerships.",
      },
    ],
    hardwareSpecs: [
      { spec: "Screen Orientation", recommendation: "Upright Portrait (43\"–55\") or Wide Horizontal (55\") Toggle Ready" },
      { spec: "Touch Responsiveness", recommendation: "Capacitive 10-point multitouch for zero-lag 60fps vehicle orbit" },
      { spec: "Languages", recommendation: "English, Hindi, Marathi, Tamil, Telugu, Kannada, Gujarati toggle" },
      { spec: "Fleet Sync", recommendation: "Central cloud catalog sync across regional dealership totems" },
    ],
    useCaseCities: ["Delhi NCR", "Pune", "Chennai", "Bengaluru", "Ahmedabad", "Kochi"],
    faqs: [
      {
        question: "Can we preview the Velocita Motors car showroom 3D kiosk right now?",
        answer:
          "Yes! Visit `/kiosk` on playlaunch.space and click 'Try it here' in the live studio panel to spin the 3D car demo, test English/Hindi UI, or explore `viewer.xerod.net/3d-kiosk`.",
      },
      {
        question: "Does it work for electric scooters, superbikes, tractors, and commercial vehicles too?",
        answer:
          "Yes. We build custom 3D showroom configurators for two-wheeler EV brands, heavy equipment exhibitors, tractors, and passenger cars using lightweight GLB/FBX pipelines.",
      },
      {
        question: "Can the kiosk show battery range calculators or EMI estimates?",
        answer:
          "Yes. Custom sliders or spec drawers let showroom buyers compare real-world range modes, down payment, and monthly EMI figures alongside the live 3D model.",
      },
      {
        question: "How fast can we launch an auto expo kiosk before an upcoming motor show?",
        answer:
          "Software and existing 3D vehicle models can be configured rapidly after your Day 0 call—message +91 87896 01387 with your event date so we prioritize turnkey delivery.",
      },
    ],
    whatsappMessage:
      "Hi PlayLaunch! We run an automobile / EV dealership or brand and want a 3D configurator kiosk like the Velocita Motors demo.",
  },
  {
    slug: "healthcare-dental-3d-kiosk",
    h1: "Hospital, Clinic & Dental 3D Anatomy & Check-In Kiosk",
    seoTitle: "Hospital & Dental 3D Kiosk Service India | PlayLaunch", // 54 chars
    seoDescription:
      "Interactive 3D anatomical explainers, clinic wayfinding, and OP check-in kiosks for hospitals, dental studios & optical stores in India.", // 138 chars
    eyebrow: "Hospitals, Dental Studios & Eyewear Clinics",
    shortTitle: "Healthcare & Dental 3D Kiosk",
    targetKeyword: "hospital dental 3d kiosk india",
    secondaryKeywords: [
      "healthcare self check-in kiosk india",
      "dental clinic 3d patient education kiosk",
      "hospital wayfinding 3d map kiosk",
      "optical frame 3d kiosk display",
    ],
    summary:
      "Help patients understand root canals, aligners, orthopedic implants, or hospital wing directions visually instead of reading dense clinic pamphlets. Combine interactive 3D anatomy explainers with multilingual lobby wayfinding and patient check-in.",
    directAnswer:
      "A healthcare and dental 3D kiosk runs on sanitization-ready capacitive screens in clinic waiting areas and hospital lobbies, delivering interactive 3D procedure models (aligners, crowns, joints, lenses), 3D floor wayfinding maps, and multilingual self-check-in.",
    heroImage: "/images/kiosk/xerod-marketplace-desktop-960.webp",
    heroImageAlt:
      "Medical and specialty showroom interactive 3D touchscreen kiosk interface preview",
    ogImage: "/og/kiosk-healthcare.png",
    indicativeStartingRange: "₹25k–₹55k (clinic check-in + 3D) / ₹65k+ (lobby totem)*",
    recommendedScreen: "24\" Wall/Counter Display or 43\" Tempered Glass Hospital Totem",
    recommendedOs: "Windows / Android Kiosk Mode with Accessibility Reach Dock",
    liveViewerUrl: "https://viewer.xerod.net/3d-kiosk",
    storeBenefits: [
      {
        title: "Higher Treatment Acceptance Through Visual Trust",
        detail:
          "Patients approve aligner treatments, dental implants, or lens upgrades much faster when doctors rotate crisp 3D anatomical cutaways beside the chair or in the lounge.",
      },
      {
        title: "Interactive 3D Hospital Wing Wayfinding",
        detail:
          "Replace confusing lobby arrows with a 3D multi-floor campus map guiding patients straight from OPD lobby to MRI, Pharmacy, and lifts.",
      },
      {
        title: "Multilingual & Wheelchair Accessible",
        detail:
          "Built-in bottom-dock accessibility toggle brings buttons comfortably within wheelchair reach alongside English + regional language selectors.",
      },
    ],
    interactiveFeatures: [
      "3D anatomical & dental cutaway stages (Implants, Braces, Knee/Spine, Lens coatings)",
      "Multi-floor 3D campus wayfinding with animated route paths",
      "Clean antimicrobial-wipeable capacitive touch kiosk enclosure advice",
      "Built-in accessibility mode moving UI controls lower and larger",
      "QR takeaway links sending patient-friendly care guides via WhatsApp",
    ],
    deploymentSteps: [
      {
        step: "01",
        title: "Specialty & Lobby Workflow Mapping",
        detail:
          "Tell us whether you need chair-side patient 3D explainers, optical frame previews, or multi-floor hospital lobby wayfinding.",
      },
      {
        step: "02",
        title: "Anatomical / Floor-Map 3D Assembly",
        detail:
          "We package accurate clean 3D medical/optical visuals and regional language tooltips with zero visual clutter.",
      },
      {
        step: "03",
        title: "Safe Lockdown & Reception Integration",
        detail:
          "Deploy on lobby pedestals or clinic wall mounts with hardened kiosk lockdown (patients cannot exit to OS desktop).",
      },
    ],
    hardwareSpecs: [
      { spec: "Glass Front", recommendation: "Edge-to-edge tempered IP54 glass easy to sanitize daily" },
      { spec: "ADA / Wheelchair Ergonomics", recommendation: "One-tap lower-control UI mode built directly into XeroD viewer" },
      { spec: "Wayfinding Engine", recommendation: "3D multi-floor building viewer with instant search to department" },
      { spec: "Companion App", recommendation: "Optional Google Play patient/booking Android app built by PlayLaunch" },
    ],
    useCaseCities: ["Bengaluru", "Chennai", "Hyderabad", "Mumbai", "Delhi NCR", "Chandigarh"],
    faqs: [
      {
        question: "Can dental chains or optical stores use the kiosk for chairside or counter consulting?",
        answer:
          "Yes. On a compact 21.5\"–27\" swivel touch display, dentists and optometrists turn 3D teeth aligners, crowns, or progressive lenses smoothly while explaining options in Hindi, English, or regional languages.",
      },
      {
        question: "Does the hospital wayfinding kiosk work across multiple wings and basement parking levels?",
        answer:
          "Yes. Visitors tap Diagnostics, Billing, ICU Waiting, or Pharmacy and view a clean 3D floor-by-floor path highlight or scan the QR map onto their phone.",
      },
      {
        question: "Can we deploy one standard configuration across 10+ clinic branches?",
        answer:
          "Yes. Update a treatment explanation or festive checkup package once centrally and sync every clinic kiosk simultaneously.",
      },
      {
        question: "Does PlayLaunch also build & publish hospital/clinic Android apps to Google Play?",
        answer:
          "Yes! In addition to 3D kiosks, our Services catalogue (`/services/booking-and-appointments`) offers Healthcare & Doctor Appointment apps published compliantly on Google Play.",
      },
    ],
    whatsappMessage:
      "Hi PlayLaunch! We need an interactive 3D kiosk for our clinic, dental studio, optical showroom, or hospital lobby.",
  },
  {
    slug: "education-museum-3d-kiosk",
    h1: "Education Campus, Expo & Museum 3D Model Kiosk India",
    seoTitle: "Museum, Expo & Campus 3D Kiosk India | PlayLaunch", // 52 chars
    seoDescription:
      "Deploy interactive 3D exhibition, university campus wayfinding, and science museum touchscreen kiosks in India. Offline safe & fast touch response.", // 146 chars
    eyebrow: "Universities, Trade Expos & Cultural Museums",
    shortTitle: "Campus, Expo & Museum 3D Kiosk",
    targetKeyword: "museum expo 3d touchscreen kiosk india",
    secondaryKeywords: [
      "trade show interactive 3d booth kiosk",
      "college campus 3d wayfinding kiosk",
      "science museum digital 3d exhibit",
      "machinery 3d expo kiosk india",
    ],
    summary:
      "Machinery manufacturers can't haul a 4-ton CNC machine to every industrial trade fair—and museums can't let visitors hold delicate artifacts. Let visitors rotate, explode-apart, and inspect industrial engineering, science models, or campus maps on rugged 43\"–65\" touchscreens.",
    directAnswer:
      "An education, expo, or museum 3D kiosk lets students, trade buyers, and gallery visitors turn heavy machinery cutaways, historical artifacts, or full university campuses in real-time 3D—running completely reliably on cached offline hardware during crowded events.",
    heroImage: "/images/kiosk/xerod-3d-live-canvas-960.webp",
    heroImageAlt:
      "Interactive 3D exhibition and industrial engineering cutaway viewer on kiosk screen",
    ogImage: "/og/kiosk-education-expo.png",
    indicativeStartingRange: "₹45k–₹1.1L+ (expo rental or owned campus monoliths)*",
    recommendedScreen: "43\"–55\" Ruggedized Touch Totem or Horizontal Museum Exhibit Deck",
    recommendedOs: "Windows / Linux / ChromeOS Locked Kiosk with Full Offline 3D Cache",
    liveViewerUrl: "https://viewer.xerod.net/marketplace",
    storeBenefits: [
      {
        title: "Showcase 10-Ton Industrial Machines at B2B Expos",
        detail:
          "At Pragati Maidan, BIEC Bengaluru, or Auto Expo booths, let B2B buyers explode engines, valves, turbines, or robotics assemblies down to internal bolts.",
      },
      {
        title: "Hands-On Museum Artifacts & STEM Learning",
        detail:
          "Students zoom into heritage sculptures, fossils, molecular structures, or engineering assemblies without risk of physical wear.",
      },
      {
        title: "Zero Convention-Hall Wi-Fi Anxiety",
        detail:
          "Crowded expo halls always throttle cell and Wi-Fi networks; PlayLaunch caches the complete interactive 3D project directly on your kiosk PC before Day 1.",
      },
    ],
    interactiveFeatures: [
      "Exploded-assembly cutaway slider (separate housing, gears & PCB layers)",
      "Indexed callout hotspots explaining engineering tolerances or historical context",
      "Attract-loop idle animation that snaps back when a visitor walks up",
      "Multi-language visitor switcher (English, Hindi & regional languages)",
      "Instant QR datasheet download or B2B exhibitor badge inquiry trigger",
    ],
    deploymentSteps: [
      {
        step: "01",
        title: "Export STEP / CAD / Photogrammetry Assets",
        detail:
          "Send industrial STEP/IGES/FBX assemblies or campus map files to PlayLaunch via WhatsApp (+91 87896 01387).",
      },
      {
        step: "02",
        title: "Build Interactive Cutaway & Hotspot Guide",
        detail:
          "We animate explosion steps, add branded callouts, and optimize every frame to load offline under tight expo deadlines.",
      },
      {
        step: "03",
        title: "Booth / Campus Kiosk Lock & Test",
        detail:
          "We test auto-reset timers and offline cache behavior before shipping/configuring your booth screen.",
      },
    ],
    hardwareSpecs: [
      { spec: "Exhibition Mode", recommendation: "Auto-reset attract screen after 60s inactivity" },
      { spec: "CAD Format Pipeline", recommendation: "STEP / FBX / OBJ / GLB converted to smooth WebGL" },
      { spec: "Offline Guarantee", recommendation: "Full local asset bundle runs zero-internet inside halls" },
      { spec: "Campus Sync", recommendation: "CMS control for upcoming events, admissions & lecture halls" },
    ],
    useCaseCities: ["Bengaluru", "New Delhi", "Mumbai", "Pune", "Chennai", "Coimbatore"],
    faqs: [
      {
        question: "Can we show heavy industrial CAD assemblies (pumps, EVs, CNC parts) at a B2B expo?",
        answer:
          "Yes. Our manufacturing workflow simplifies dense engineering CAD into smooth interactive 3D with exploded view layers so trade buyers inspect internal engineering without shipping heavy physical units.",
      },
      {
        question: "Does the kiosk automatically reset to the home welcome screen after a visitor walks away?",
        answer:
          "Yes. Idle-timeout attract loops automatically reset zoom angles, selected tabs, and cart state after a configurable timeout (e.g., 45–60 seconds) so every new visitor sees a clean hero stage.",
      },
      {
        question: "Can a university or engineering college deploy this for Open House and campus wayfinding?",
        answer:
          "Yes! Campus totems combine interactive 3D hostel/lab maps, admission program browsers, and virtual lab tours cleanly on standard Windows/Android displays.",
      },
      {
        question: "How quickly can you prepare a 3D expo kiosk before an upcoming exhibition?",
        answer:
          "Software templates launch quickly when CAD files are ready. Message +91 87896 01387 with your stall dates and hardware plan for a realistic build timeline.",
      },
    ],
    whatsappMessage:
      "Hi PlayLaunch! We want an interactive 3D Kiosk for an industrial expo, university campus, or museum exhibit.",
  },
];

export function getKioskSolutionBySlug(slug: string): KioskSolutionPage | undefined {
  return KIOSK_SOLUTIONS.find((item) => item.slug === slug);
}
