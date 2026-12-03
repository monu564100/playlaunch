export type ServiceTrack = "websites" | "mobile-apps" | "bundles" | "ai";

export interface ServiceItem {
  id: string;
  name: string;
  lowBudgetInr: number;
  midRangeInr: number;
  note?: string;
  popular?: boolean;
}

export interface ServiceCategory {
  slug: string;
  code: string;
  track: ServiceTrack;
  title: string;
  shortTitle: string;
  tagline: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  heroImage: string;
  ogImage: string;
  highlights: string[];
  disclaimer?: string;
  items: ServiceItem[];
}

export interface PublicPackage {
  id: string;
  name: string;
  startingPrice: string;
  summary: string;
  categorySlug: string;
  popular?: boolean;
}

export interface AddonItem {
  id: string;
  name: string;
  priceLabel: string;
  minInr: number;
  maxInr: number;
}

export interface OpsServiceItem {
  id: string;
  name: string;
  priceLabel: string;
  minInr: number;
}

export interface TierComparisonRow {
  feature: string;
  lowBudget: string;
  midRange: string;
  advanced: string;
}

export const PUBLIC_PACKAGES: PublicPackage[] = [
  {
    id: "starter-website",
    name: "STARTER WEBSITE",
    startingPrice: "₹999 onwards",
    summary:
      "Landing pages, portfolios and personal websites. Basic responsive design and enquiry form.",
    categorySlug: "business-websites",
  },
  {
    id: "business-website",
    name: "BUSINESS WEBSITE",
    startingPrice: "₹2,999 onwards",
    summary:
      "Professional business presence with contact, service pages, WhatsApp CTA and SEO setup.",
    categorySlug: "business-websites",
    popular: true,
  },
  {
    id: "ecommerce-website",
    name: "ECOMMERCE WEBSITE",
    startingPrice: "₹10,000 onwards",
    summary:
      "Shopping cart, product catalog, checkout, payment gateway and admin panel.",
    categorySlug: "ecommerce-websites",
  },
  {
    id: "android-application",
    name: "ANDROID APPLICATION",
    startingPrice: "₹5,999 onwards",
    summary:
      "Business, utility and customer applications built with Flutter or React Native.",
    categorySlug: "business-utility-apps",
  },
  {
    id: "ecommerce-mobile-app",
    name: "ECOMMERCE MOBILE APP",
    startingPrice: "₹15,000 onwards",
    summary:
      "Customer shopping app, reusable backend, order management and admin dashboard.",
    categorySlug: "ecommerce-shopping-apps",
    popular: true,
  },
  {
    id: "custom-software-mvp",
    name: "CUSTOM SOFTWARE / MVP",
    startingPrice: "₹19,999 onwards",
    summary:
      "Startup MVPs, SaaS products, hyperlocal commerce and multi-role business systems.",
    categorySlug: "web-mobile-bundles",
  },
];

export const CATALOGUE_CATEGORIES: ServiceCategory[] = [
  {
    slug: "business-websites",
    code: "Website 1A",
    track: "websites",
    title: "Business & Professional Websites",
    shortTitle: "Business Websites",
    tagline:
      "High-volume responsive websites for individuals, startups, clinics, schools, law firms, and agencies.",
    seoTitle: "Business & Professional Website Development Pricing India | PlayLaunch",
    seoDescription:
      "Affordable business, portfolio, startup, agency, clinic, hospital, and corporate websites in India starting at ₹999 (Low Budget) and ₹1,999+ (Mid-Range).",
    keywords: [
      "business website development India",
      "portfolio website ₹999",
      "startup website agency India",
      "corporate website pricing INR",
    ],
    heroImage: "/images/catalogue/business-websites-960.webp",
    ogImage: "/og/services-business-websites.png",
    highlights: [
      "Fast mobile-first templates for ₹999–₹4,999 launches",
      "Custom branding, CMS & WhatsApp lead capture in Mid-Range",
      "SEO metadata, clean schema & SSL-ready deployment",
    ],
    items: [
      { id: "personal-portfolio", name: "Personal portfolio", lowBudgetInr: 999, midRangeInr: 2499, popular: true },
      { id: "resume-cv-website", name: "Resume / CV website", lowBudgetInr: 999, midRangeInr: 1999 },
      { id: "freelancer-website", name: "Freelancer website", lowBudgetInr: 1499, midRangeInr: 3499 },
      { id: "small-business-website", name: "Small business website", lowBudgetInr: 2999, midRangeInr: 5999, popular: true },
      { id: "corporate-website", name: "Corporate website", lowBudgetInr: 4999, midRangeInr: 9999, popular: true },
      { id: "agency-website", name: "Agency website", lowBudgetInr: 3999, midRangeInr: 8999 },
      { id: "startup-website", name: "Startup website", lowBudgetInr: 3999, midRangeInr: 8999 },
      { id: "consultant-website", name: "Consultant website", lowBudgetInr: 2999, midRangeInr: 5999 },
      { id: "lawyer-website", name: "Lawyer / law firm website", lowBudgetInr: 3999, midRangeInr: 7999 },
      { id: "doctor-clinic-website", name: "Doctor / clinic website", lowBudgetInr: 3999, midRangeInr: 7999 },
      { id: "hospital-website", name: "Hospital website", lowBudgetInr: 7999, midRangeInr: 14999 },
      { id: "school-college-website", name: "School / college website", lowBudgetInr: 4999, midRangeInr: 9999 },
      { id: "ngo-charity-website", name: "NGO / charity website", lowBudgetInr: 2999, midRangeInr: 5999 },
      { id: "construction-website", name: "Construction company website", lowBudgetInr: 4999, midRangeInr: 9999 },
      { id: "architecture-website", name: "Architecture website", lowBudgetInr: 4999, midRangeInr: 9999 },
    ],
  },
  {
    slug: "ecommerce-websites",
    code: "Website 1B",
    track: "websites",
    title: "Ecommerce & Online Shopping Websites",
    shortTitle: "Ecommerce Websites",
    tagline:
      "D2C storefronts, quick-commerce grocery shops, B2B wholesale portals, and multi-vendor marketplaces.",
    seoTitle: "Ecommerce Website & Multi-Vendor Store Pricing India | PlayLaunch",
    seoDescription:
      "Launch D2C, fashion, grocery, electronics, B2B wholesale, or multi-vendor ecommerce websites in India from ₹3,999 with cart, checkout & admin panel.",
    keywords: [
      "ecommerce website development India",
      "multi vendor marketplace cost India",
      "online store ₹4999",
      "quick commerce storefront India",
    ],
    heroImage: "/images/catalogue/ecommerce-websites-960.webp",
    ogImage: "/og/services-ecommerce-websites.png",
    highlights: [
      "Product catalog, cart, UPI/Razorpay checkout & order panel",
      "Built for fast local delivery workflows beating legacy marketplaces",
      "Supports D2C, B2B wholesale, rentals & multi-vendor models",
    ],
    items: [
      { id: "basic-online-store", name: "Basic online store", lowBudgetInr: 4999, midRangeInr: 9999, popular: true },
      { id: "fashion-ecommerce", name: "Fashion ecommerce", lowBudgetInr: 6999, midRangeInr: 12999 },
      { id: "electronics-ecommerce", name: "Electronics ecommerce", lowBudgetInr: 7999, midRangeInr: 14999 },
      { id: "grocery-ecommerce", name: "Grocery ecommerce", lowBudgetInr: 7999, midRangeInr: 14999 },
      { id: "furniture-ecommerce", name: "Furniture ecommerce", lowBudgetInr: 6999, midRangeInr: 12999 },
      { id: "cosmetics-ecommerce", name: "Cosmetics ecommerce", lowBudgetInr: 5999, midRangeInr: 11999 },
      { id: "jewellery-ecommerce", name: "Jewellery ecommerce", lowBudgetInr: 6999, midRangeInr: 12999 },
      { id: "digital-product-store", name: "Digital product store", lowBudgetInr: 3999, midRangeInr: 7999 },
      { id: "subscription-store", name: "Subscription store", lowBudgetInr: 7999, midRangeInr: 14999 },
      { id: "wholesale-b2b-ecommerce", name: "Wholesale / B2B ecommerce", lowBudgetInr: 9999, midRangeInr: 19999 },
      { id: "multi-vendor-marketplace", name: "Multi-vendor marketplace", lowBudgetInr: 14999, midRangeInr: 24999, popular: true },
      { id: "rental-marketplace", name: "Rental marketplace", lowBudgetInr: 9999, midRangeInr: 19999 },
      { id: "dropshipping-store", name: "Dropshipping store", lowBudgetInr: 4999, midRangeInr: 9999 },
      { id: "print-on-demand-store", name: "Print-on-demand store", lowBudgetInr: 4999, midRangeInr: 9999 },
      { id: "classified-marketplace", name: "Classified marketplace", lowBudgetInr: 7999, midRangeInr: 14999 },
    ],
  },
  {
    slug: "booking-websites",
    code: "Website 1C",
    track: "websites",
    title: "Booking & Appointment Websites",
    shortTitle: "Booking Websites",
    tagline:
      "Real-time slot scheduling for salons, doctors, hospitals, hotels, taxis, events, and sports venues.",
    seoTitle: "Booking & Appointment Website Development India | PlayLaunch",
    seoDescription:
      "Salon, clinic, hotel, taxi, car rental, and event booking websites in India starting at ₹3,999 with calendar slots & WhatsApp alerts.",
    keywords: [
      "booking website development India",
      "doctor appointment website cost",
      "hotel booking website India",
      "salon appointment website",
    ],
    heroImage: "/images/catalogue/booking-websites-960.webp",
    ogImage: "/og/services-booking-websites.png",
    highlights: [
      "Calendar slots, automated confirmations & WhatsApp reminders",
      "Built for clinics, hospitality, rentals & local services",
      "Optional advance payment & invoice generation",
    ],
    items: [
      { id: "salon-booking", name: "Salon booking", lowBudgetInr: 3999, midRangeInr: 7999 },
      { id: "doctor-appointment", name: "Doctor appointment", lowBudgetInr: 4999, midRangeInr: 9999, popular: true },
      { id: "hospital-appointment", name: "Hospital appointment", lowBudgetInr: 7999, midRangeInr: 14999 },
      { id: "hotel-booking", name: "Hotel booking", lowBudgetInr: 7999, midRangeInr: 14999 },
      { id: "travel-booking", name: "Travel booking", lowBudgetInr: 7999, midRangeInr: 15999 },
      { id: "taxi-booking", name: "Taxi booking", lowBudgetInr: 7999, midRangeInr: 14999 },
      { id: "car-rental", name: "Car rental", lowBudgetInr: 5999, midRangeInr: 11999 },
      { id: "event-booking", name: "Event booking", lowBudgetInr: 4999, midRangeInr: 9999 },
      { id: "ticket-booking", name: "Ticket booking", lowBudgetInr: 7999, midRangeInr: 14999 },
      { id: "coaching-class-booking", name: "Coaching class booking", lowBudgetInr: 3999, midRangeInr: 7999 },
      { id: "sports-court-booking", name: "Sports court booking", lowBudgetInr: 5999, midRangeInr: 11999 },
      { id: "property-visit-booking", name: "Property visit booking", lowBudgetInr: 4999, midRangeInr: 9999 },
    ],
  },
  {
    slug: "education-websites",
    code: "Website 1D",
    track: "websites",
    title: "Education & Learning Websites",
    shortTitle: "Education & LMS",
    tagline:
      "LMS portals, coaching institutes, online exam engines, tutor marketplaces, and certificate systems.",
    seoTitle: "LMS & Education Website Development Pricing India | PlayLaunch",
    seoDescription:
      "Coaching institute, online course platform, LMS, school management, and exam portal websites starting at ₹3,999 in India.",
    keywords: [
      "LMS website development India",
      "online course website pricing",
      "coaching institute website",
      "school portal development",
    ],
    heroImage: "/images/catalogue/education-websites-960.webp",
    ogImage: "/og/services-education-websites.png",
    highlights: [
      "Course modules, student dashboards & quiz grading",
      "Fee payment integration & automated certificate PDFs",
      "Scalable from single coaching centers to tutor marketplaces",
    ],
    items: [
      { id: "coaching-institute", name: "Coaching institute", lowBudgetInr: 3999, midRangeInr: 7999 },
      { id: "online-course-platform", name: "Online course platform", lowBudgetInr: 6999, midRangeInr: 12999 },
      { id: "lms-platform", name: "LMS platform", lowBudgetInr: 9999, midRangeInr: 19999, popular: true },
      { id: "school-management", name: "School management", lowBudgetInr: 7999, midRangeInr: 14999 },
      { id: "college-portal", name: "College portal", lowBudgetInr: 9999, midRangeInr: 19999 },
      { id: "online-examination", name: "Online examination", lowBudgetInr: 7999, midRangeInr: 14999 },
      { id: "quiz-platform", name: "Quiz platform", lowBudgetInr: 3999, midRangeInr: 7999 },
      { id: "student-dashboard", name: "Student dashboard", lowBudgetInr: 4999, midRangeInr: 9999 },
      { id: "tutor-marketplace", name: "Tutor marketplace", lowBudgetInr: 9999, midRangeInr: 19999 },
      { id: "certificate-portal", name: "Certificate generation portal", lowBudgetInr: 3999, midRangeInr: 7999 },
    ],
  },
  {
    slug: "industry-websites",
    code: "Website 1E",
    track: "websites",
    title: "Industry-Specific Websites",
    shortTitle: "Industry Websites",
    tagline:
      "Tailored web platforms for real estate, restaurants, logistics, job boards, news portals, and manufacturing.",
    seoTitle: "Industry-Specific Website Development Packages India | PlayLaunch",
    seoDescription:
      "Real estate listings, restaurant ordering, food delivery, job portal, logistics, and news magazine websites built in India from ₹2,999.",
    keywords: [
      "real estate website development India",
      "food delivery website cost",
      "job portal website pricing",
      "restaurant ordering website",
    ],
    heroImage: "/images/catalogue/industry-websites-960.webp",
    ogImage: "/og/services-industry-websites.png",
    highlights: [
      "20 vertical-ready templates across high-demand Indian industries",
      "Location filters, lead forms & payment-ready workflows",
      "SEO-structured schema for local search and Google indexing",
    ],
    items: [
      { id: "real-estate-listings", name: "Real estate listings", lowBudgetInr: 4999, midRangeInr: 9999 },
      { id: "property-marketplace", name: "Property marketplace", lowBudgetInr: 9999, midRangeInr: 19999 },
      { id: "interior-design", name: "Interior design", lowBudgetInr: 4999, midRangeInr: 9999 },
      { id: "automobile-dealership", name: "Automobile dealership", lowBudgetInr: 4999, midRangeInr: 9999 },
      { id: "used-car-marketplace", name: "Used car marketplace", lowBudgetInr: 7999, midRangeInr: 14999 },
      { id: "restaurant-ordering", name: "Restaurant ordering", lowBudgetInr: 4999, midRangeInr: 9999 },
      { id: "food-delivery-platform", name: "Food delivery platform", lowBudgetInr: 9999, midRangeInr: 19999 },
      { id: "agriculture-marketplace", name: "Agriculture marketplace", lowBudgetInr: 7999, midRangeInr: 14999 },
      { id: "transport-logistics", name: "Transport / logistics", lowBudgetInr: 7999, midRangeInr: 14999 },
      { id: "manufacturing-industrial", name: "Manufacturing / industrial", lowBudgetInr: 5999, midRangeInr: 11999 },
      { id: "event-management", name: "Event management", lowBudgetInr: 3999, midRangeInr: 7999 },
      { id: "wedding-services", name: "Wedding services", lowBudgetInr: 4999, midRangeInr: 9999 },
      { id: "job-portal", name: "Job portal", lowBudgetInr: 7999, midRangeInr: 14999 },
      { id: "recruitment-portal", name: "Recruitment portal", lowBudgetInr: 7999, midRangeInr: 14999 },
      { id: "news-magazine-portal", name: "News / magazine portal", lowBudgetInr: 3999, midRangeInr: 7999 },
      { id: "blogging-platform", name: "Blogging platform", lowBudgetInr: 2999, midRangeInr: 5999 },
      { id: "community-portal", name: "Community portal", lowBudgetInr: 5999, midRangeInr: 11999 },
      { id: "directory-listing-portal", name: "Directory listing portal", lowBudgetInr: 4999, midRangeInr: 9999 },
      { id: "ngo-donation-portal", name: "NGO donation portal", lowBudgetInr: 3999, midRangeInr: 7999 },
      { id: "crowdfunding-platform", name: "Crowdfunding platform", lowBudgetInr: 9999, midRangeInr: 19999 },
    ],
  },
  {
    slug: "web-apps-saas",
    code: "Website 1F",
    track: "websites",
    title: "Web Applications & SaaS Products",
    shortTitle: "Web Apps & SaaS",
    tagline:
      "Higher-value operational software: CRM, ERP, POS, billing, HR/payroll, analytics, and SaaS dashboards.",
    seoTitle: "CRM, ERP, POS & SaaS Web Application Pricing India | PlayLaunch",
    seoDescription:
      "Build CRM, ERP, POS, billing software, HR payroll, inventory, and SaaS subscription web apps in India from ₹2,999 with role-based admin panels.",
    keywords: [
      "CRM software development India",
      "SaaS MVP development cost",
      "ERP web application India",
      "POS billing software pricing",
    ],
    heroImage: "/images/catalogue/web-apps-saas-960.webp",
    ogImage: "/og/services-web-apps-saas.png",
    highlights: [
      "Standardized dashboards & modular schemas keep MVPs affordable",
      "Role-based permissions, GST invoicing & CSV/PDF reporting",
      "Multi-tenant SaaS billing and API integrations in Mid-Range",
    ],
    disclaimer:
      "Complex enterprise-grade ERP, payroll, financial, and compliance systems require separate custom scoping.",
    items: [
      { id: "crm-system", name: "CRM system", lowBudgetInr: 7999, midRangeInr: 14999, popular: true },
      { id: "erp-system", name: "ERP system", lowBudgetInr: 14999, midRangeInr: 29999 },
      { id: "inventory-management-web", name: "Inventory management", lowBudgetInr: 5999, midRangeInr: 11999 },
      { id: "billing-software", name: "Billing software", lowBudgetInr: 3999, midRangeInr: 7999 },
      { id: "pos-system", name: "POS system", lowBudgetInr: 7999, midRangeInr: 14999 },
      { id: "hr-management", name: "HR management", lowBudgetInr: 7999, midRangeInr: 14999 },
      { id: "payroll-management", name: "Payroll management", lowBudgetInr: 7999, midRangeInr: 14999 },
      { id: "project-management", name: "Project management", lowBudgetInr: 7999, midRangeInr: 14999 },
      { id: "task-management-web", name: "Task management", lowBudgetInr: 4999, midRangeInr: 9999 },
      { id: "invoice-generator", name: "Invoice generator", lowBudgetInr: 2999, midRangeInr: 5999 },
      { id: "document-management", name: "Document management", lowBudgetInr: 5999, midRangeInr: 11999 },
      { id: "customer-support-portal", name: "Customer support portal", lowBudgetInr: 5999, midRangeInr: 11999 },
      { id: "saas-subscription-platform", name: "SaaS subscription platform", lowBudgetInr: 9999, midRangeInr: 19999, popular: true },
      { id: "analytics-dashboard", name: "Analytics dashboard", lowBudgetInr: 4999, midRangeInr: 9999 },
      { id: "api-management-dashboard", name: "API management dashboard", lowBudgetInr: 7999, midRangeInr: 14999 },
      { id: "workflow-automation-platform", name: "Workflow automation platform", lowBudgetInr: 7999, midRangeInr: 19999 },
    ],
  },
  {
    slug: "business-utility-apps",
    code: "Mobile 2A",
    track: "mobile-apps",
    title: "Business & Utility Mobile Apps",
    shortTitle: "Business Apps",
    tagline:
      "Android & cross-platform Flutter/React Native apps for field teams, attendance, billing, CRM, and delivery tracking.",
    seoTitle: "Business & Utility Android App Development Pricing India | PlayLaunch",
    seoDescription:
      "Affordable Android & Flutter business apps in India: attendance, CRM, billing, field sales, expense tracker, and delivery tracking from ₹4,999.",
    keywords: [
      "Android app development cost India",
      "business mobile app ₹5999",
      "field sales tracking app India",
      "attendance management app",
    ],
    heroImage: "/images/catalogue/business-utility-apps-960.webp",
    ogImage: "/og/services-business-utility-apps.png",
    highlights: [
      "Built in Flutter or React Native with reusable backend modules",
      "API 36 (Android 16) compliant & Play Store submission ready",
      "Optional PlayLaunch 2–3 day* publishing & <48h* ownership transfer",
    ],
    items: [
      { id: "personal-portfolio-app", name: "Personal portfolio app", lowBudgetInr: 4999, midRangeInr: 8999 },
      { id: "business-profile-app", name: "Business profile app", lowBudgetInr: 5999, midRangeInr: 10999, popular: true },
      { id: "company-info-app", name: "Company information app", lowBudgetInr: 5999, midRangeInr: 10999 },
      { id: "employee-management-app", name: "Employee management", lowBudgetInr: 8999, midRangeInr: 15999 },
      { id: "attendance-management-app", name: "Attendance management", lowBudgetInr: 6999, midRangeInr: 12999 },
      { id: "task-management-app", name: "Task management", lowBudgetInr: 7999, midRangeInr: 14999 },
      { id: "expense-tracker-app", name: "Expense tracker", lowBudgetInr: 5999, midRangeInr: 10999 },
      { id: "billing-invoice-app", name: "Billing / invoice app", lowBudgetInr: 6999, midRangeInr: 12999 },
      { id: "crm-mobile-app", name: "CRM mobile app", lowBudgetInr: 9999, midRangeInr: 17999 },
      { id: "inventory-management-app", name: "Inventory management", lowBudgetInr: 9999, midRangeInr: 17999 },
      { id: "field-sales-app", name: "Field sales app", lowBudgetInr: 9999, midRangeInr: 19999 },
      { id: "customer-support-app", name: "Customer support app", lowBudgetInr: 8999, midRangeInr: 15999 },
      { id: "delivery-tracking-app", name: "Delivery tracking app", lowBudgetInr: 12999, midRangeInr: 22999 },
    ],
  },
  {
    slug: "ecommerce-shopping-apps",
    code: "Mobile 2B",
    track: "mobile-apps",
    title: "Ecommerce & Shopping Mobile Apps",
    shortTitle: "Shopping Apps",
    tagline:
      "Core revenue mobile commerce apps for fashion, grocery, electronics, B2B wholesale, and multi-vendor stores.",
    seoTitle: "Ecommerce & Shopping App Development Pricing India | PlayLaunch",
    seoDescription:
      "Build Android shopping apps for fashion, grocery, jewellery, D2C brands, and multi-vendor marketplaces in India starting at ₹7,999.",
    keywords: [
      "ecommerce Android app cost India",
      "grocery shopping app development",
      "multi vendor shopping app India",
      "D2C shopping app",
    ],
    heroImage: "/images/catalogue/ecommerce-shopping-apps-960.webp",
    ogImage: "/og/services-ecommerce-shopping-apps.png",
    highlights: [
      "Smooth cart, wishlist, coupons, UPI payments & push notifications",
      "High-speed local storefront UX built for repeat conversions",
      "Syncs cleanly with web storefront & seller inventory",
    ],
    items: [
      { id: "basic-ecommerce-app", name: "Basic ecommerce app", lowBudgetInr: 9999, midRangeInr: 15999, popular: true },
      { id: "fashion-shopping-app", name: "Fashion shopping app", lowBudgetInr: 11999, midRangeInr: 18999 },
      { id: "grocery-shopping-app", name: "Grocery shopping app", lowBudgetInr: 12999, midRangeInr: 19999 },
      { id: "electronics-shopping-app", name: "Electronics shopping app", lowBudgetInr: 11999, midRangeInr: 18999 },
      { id: "cosmetics-shopping-app", name: "Cosmetics shopping app", lowBudgetInr: 9999, midRangeInr: 16999 },
      { id: "furniture-shopping-app", name: "Furniture shopping app", lowBudgetInr: 11999, midRangeInr: 18999 },
      { id: "jewellery-shopping-app", name: "Jewellery shopping app", lowBudgetInr: 11999, midRangeInr: 18999 },
      { id: "digital-product-app", name: "Digital product app", lowBudgetInr: 7999, midRangeInr: 13999 },
      { id: "subscription-shopping-app", name: "Subscription shopping app", lowBudgetInr: 12999, midRangeInr: 21999 },
      { id: "wholesale-shopping-app", name: "Wholesale shopping app", lowBudgetInr: 14999, midRangeInr: 24999 },
      { id: "multi-vendor-marketplace-app", name: "Multi-vendor marketplace", lowBudgetInr: 19999, midRangeInr: 29999, popular: true },
      { id: "rental-marketplace-app", name: "Rental marketplace app", lowBudgetInr: 14999, midRangeInr: 24999 },
      { id: "reseller-application", name: "Reseller application", lowBudgetInr: 12999, midRangeInr: 21999 },
      { id: "dropshipping-application", name: "Dropshipping application", lowBudgetInr: 9999, midRangeInr: 17999 },
    ],
  },
  {
    slug: "booking-service-apps",
    code: "Mobile 2C",
    track: "mobile-apps",
    title: "Booking & Service Applications",
    shortTitle: "Booking Apps",
    tagline:
      "On-demand service, doctor appointment, salon, taxi, bike-taxi, hotel, and home-service mobile apps.",
    seoTitle: "Booking & On-Demand Service App Development India | PlayLaunch",
    seoDescription:
      "Doctor appointment, salon booking, taxi, home services, and hotel booking Android apps in India starting at ₹7,999.",
    keywords: [
      "on demand service app India",
      "taxi booking app cost India",
      "doctor appointment app development",
      "home services mobile app",
    ],
    heroImage: "/images/catalogue/booking-service-apps-960.webp",
    ogImage: "/og/services-booking-service-apps.png",
    highlights: [
      "Real-time booking slots, push reminders & OTP verification",
      "Google Maps & live driver/technician tracking compatible",
      "Clean customer + provider scheduling modules",
    ],
    items: [
      { id: "salon-booking-app", name: "Salon booking app", lowBudgetInr: 7999, midRangeInr: 14999 },
      { id: "doctor-appointment-app", name: "Doctor appointment app", lowBudgetInr: 9999, midRangeInr: 17999, popular: true },
      { id: "hospital-app", name: "Hospital app", lowBudgetInr: 14999, midRangeInr: 24999 },
      { id: "hotel-booking-app", name: "Hotel booking app", lowBudgetInr: 12999, midRangeInr: 22999 },
      { id: "travel-booking-app", name: "Travel booking app", lowBudgetInr: 14999, midRangeInr: 24999 },
      { id: "taxi-booking-app", name: "Taxi booking app", lowBudgetInr: 19999, midRangeInr: 29999 },
      { id: "bike-taxi-app", name: "Bike taxi app", lowBudgetInr: 17999, midRangeInr: 27999 },
      { id: "car-rental-app", name: "Car rental app", lowBudgetInr: 12999, midRangeInr: 22999 },
      { id: "home-services-app", name: "Home services app", lowBudgetInr: 14999, midRangeInr: 24999 },
      { id: "electrician-plumber-app", name: "Electrician / plumber app", lowBudgetInr: 9999, midRangeInr: 17999 },
      { id: "event-booking-app", name: "Event booking app", lowBudgetInr: 9999, midRangeInr: 17999 },
      { id: "sports-booking-app", name: "Sports booking app", lowBudgetInr: 9999, midRangeInr: 17999 },
      { id: "beauty-services-app", name: "Beauty services app", lowBudgetInr: 9999, midRangeInr: 17999 },
      { id: "appointment-scheduling-app", name: "Appointment scheduling app", lowBudgetInr: 7999, midRangeInr: 13999 },
    ],
  },
  {
    slug: "food-grocery-delivery-apps",
    code: "Mobile 2D",
    track: "mobile-apps",
    title: "Food, Grocery & Hyperlocal Quick-Delivery Apps",
    shortTitle: "Quick-Delivery Apps",
    tagline:
      "First-mile quick-commerce & hyperlocal delivery apps engineered to deliver faster than Flipkart and Amazon.",
    seoTitle: "Hyperlocal Food, Grocery & Quick Delivery App Pricing India | PlayLaunch",
    seoDescription:
      "Build hyperlocal quick-commerce, grocery, food, medicine, milk & courier delivery apps in India engineered to deliver faster than Flipkart and Amazon.",
    keywords: [
      "quick commerce app development India",
      "hyperlocal delivery app cost",
      "grocery delivery app India",
      "faster than Flipkart Amazon delivery app",
    ],
    heroImage: "/images/catalogue/food-grocery-delivery-apps-960.webp",
    ogImage: "/og/services-food-grocery-delivery-apps.png",
    highlights: [
      "Hyperlocal dark-store / zone dispatch for ultra-fast delivery",
      "Dedicated rider/partner apps, live ETA & WhatsApp status hooks",
      "Prebuilt ordering + kitchen/store POS modules from ₹9,999",
    ],
    items: [
      { id: "restaurant-ordering-app", name: "Restaurant ordering app", lowBudgetInr: 9999, midRangeInr: 16999 },
      { id: "food-delivery-app", name: "Food delivery app", lowBudgetInr: 14999, midRangeInr: 24999, popular: true },
      { id: "restaurant-management-app", name: "Restaurant management app", lowBudgetInr: 9999, midRangeInr: 17999 },
      { id: "grocery-delivery-app", name: "Grocery delivery app", lowBudgetInr: 14999, midRangeInr: 24999, popular: true },
      { id: "milk-delivery-app", name: "Milk delivery app", lowBudgetInr: 9999, midRangeInr: 17999 },
      { id: "water-delivery-app", name: "Water delivery app", lowBudgetInr: 9999, midRangeInr: 17999 },
      { id: "medicine-delivery-app", name: "Medicine delivery app", lowBudgetInr: 14999, midRangeInr: 24999 },
      { id: "laundry-delivery-app", name: "Laundry delivery app", lowBudgetInr: 9999, midRangeInr: 17999 },
      { id: "courier-delivery-app", name: "Courier delivery app", lowBudgetInr: 14999, midRangeInr: 24999 },
      { id: "hyperlocal-delivery-app", name: "Hyperlocal delivery app", lowBudgetInr: 19999, midRangeInr: 29999, popular: true },
      { id: "delivery-partner-app", name: "Delivery partner app", lowBudgetInr: 9999, midRangeInr: 17999 },
      { id: "restaurant-pos-app", name: "Restaurant POS app", lowBudgetInr: 9999, midRangeInr: 17999 },
    ],
  },
  {
    slug: "education-student-apps",
    code: "Mobile 2E",
    track: "mobile-apps",
    title: "Education & Student Mobile Apps",
    shortTitle: "Education Apps",
    tagline:
      "E-learning, LMS, online exam, quiz, school management, teacher, and parent communication mobile apps.",
    seoTitle: "Education, LMS & Student App Development India | PlayLaunch",
    seoDescription:
      "Android & Flutter e-learning, quiz, school management, online exam, and tutor marketplace mobile apps in India starting at ₹5,999.",
    keywords: [
      "e-learning app development India",
      "LMS mobile app pricing",
      "school management app India",
      "online quiz app development",
    ],
    heroImage: "/images/catalogue/education-student-apps-960.webp",
    ogImage: "/og/services-education-student-apps.png",
    highlights: [
      "Video lectures, PDF notes, timed mock tests & leaderboards",
      "Parent-teacher alerts, attendance logs & fee reminders",
      "Built for coaching institutes, EdTech startups & schools",
    ],
    items: [
      { id: "e-learning-app", name: "E-learning app", lowBudgetInr: 9999, midRangeInr: 17999 },
      { id: "online-course-app", name: "Online course app", lowBudgetInr: 9999, midRangeInr: 17999 },
      { id: "lms-mobile-app", name: "LMS mobile app", lowBudgetInr: 14999, midRangeInr: 24999 },
      { id: "school-management-app", name: "School management app", lowBudgetInr: 12999, midRangeInr: 22999 },
      { id: "college-student-app", name: "College student app", lowBudgetInr: 9999, midRangeInr: 17999 },
      { id: "teacher-app", name: "Teacher app", lowBudgetInr: 7999, midRangeInr: 14999 },
      { id: "student-attendance-app", name: "Student attendance app", lowBudgetInr: 7999, midRangeInr: 14999 },
      { id: "online-examination-app", name: "Online examination app", lowBudgetInr: 12999, midRangeInr: 21999 },
      { id: "quiz-application", name: "Quiz application", lowBudgetInr: 5999, midRangeInr: 10999 },
      { id: "tutor-marketplace-app", name: "Tutor marketplace app", lowBudgetInr: 14999, midRangeInr: 24999 },
      { id: "parent-communication-app", name: "Parent communication app", lowBudgetInr: 7999, midRangeInr: 14999 },
      { id: "study-material-app", name: "Study material app", lowBudgetInr: 7999, midRangeInr: 14999 },
    ],
  },
  {
    slug: "social-community-apps",
    code: "Mobile 2F",
    track: "mobile-apps",
    title: "Social Media & Community Apps",
    shortTitle: "Social & Community",
    tagline:
      "Community feeds, real-time chat, forums, creator platforms, short-video, dating MVPs, and live-stream apps.",
    seoTitle: "Social, Chat & Community Mobile App Pricing India | PlayLaunch",
    seoDescription:
      "Community, real-time chat, discussion forum, creator platform, and dating/streaming MVP Android apps in India starting at ₹7,999.",
    keywords: [
      "community app development India",
      "chat app development pricing",
      "creator platform mobile app",
      "dating app MVP India",
    ],
    heroImage: "/images/catalogue/social-community-apps-960.webp",
    ogImage: "/og/services-social-community-apps.png",
    highlights: [
      "Moderation & UGC reporting flows built for Play Store compliance",
      "Real-time chat, feed likes, comments & push notifications",
      "Clean MVP architecture ready for scale",
    ],
    items: [
      { id: "social-networking-app", name: "Social networking app", lowBudgetInr: 14999, midRangeInr: 24999 },
      { id: "community-application", name: "Community application", lowBudgetInr: 9999, midRangeInr: 17999 },
      { id: "chat-application", name: "Chat application", lowBudgetInr: 12999, midRangeInr: 22999 },
      { id: "discussion-forum-app", name: "Discussion forum app", lowBudgetInr: 7999, midRangeInr: 14999 },
      { id: "video-sharing-app", name: "Video sharing app", lowBudgetInr: 14999, midRangeInr: 24999 },
      { id: "photo-sharing-app", name: "Photo sharing app", lowBudgetInr: 12999, midRangeInr: 22999 },
      { id: "creator-platform", name: "Creator platform", lowBudgetInr: 14999, midRangeInr: 24999 },
      { id: "dating-app-mvp", name: "Dating app MVP", lowBudgetInr: 19999, midRangeInr: 29999 },
      { id: "professional-networking-app", name: "Professional networking app", lowBudgetInr: 14999, midRangeInr: 24999 },
      { id: "live-streaming-app-mvp", name: "Live streaming app MVP", lowBudgetInr: 19999, midRangeInr: 29999 },
    ],
  },
  {
    slug: "industry-mobile-apps",
    code: "Mobile 2G",
    track: "mobile-apps",
    title: "Industry-Specific Mobile Applications",
    shortTitle: "Industry Apps",
    tagline:
      "Vertical Android apps for real estate, fitness, logistics, agriculture, jobs, news, weddings, and travel.",
    seoTitle: "Industry-Specific Mobile App Development Pricing India | PlayLaunch",
    seoDescription:
      "Real estate, fitness, transport, logistics, news, job search, wedding, and NGO donation mobile apps in India starting at ₹7,999.",
    keywords: [
      "real estate mobile app India",
      "fitness workout app cost",
      "logistics tracking app India",
      "job search Android app",
    ],
    heroImage: "/images/catalogue/industry-mobile-apps-960.webp",
    ogImage: "/og/services-industry-mobile-apps.png",
    highlights: [
      "19 battle-tested vertical blueprints ready for rapid launch",
      "Offline caching, map pins & instant WhatsApp/call handoffs",
      "Admin web console included in Mid-Range packages",
    ],
    items: [
      { id: "real-estate-app", name: "Real estate app", lowBudgetInr: 9999, midRangeInr: 17999 },
      { id: "property-listing-app", name: "Property listing app", lowBudgetInr: 12999, midRangeInr: 21999 },
      { id: "automobile-marketplace-app", name: "Automobile marketplace", lowBudgetInr: 12999, midRangeInr: 21999 },
      { id: "used-car-selling-app", name: "Used car selling app", lowBudgetInr: 12999, midRangeInr: 21999 },
      { id: "agriculture-marketplace-app", name: "Agriculture marketplace", lowBudgetInr: 12999, midRangeInr: 21999 },
      { id: "farmer-management-app", name: "Farmer management app", lowBudgetInr: 9999, midRangeInr: 17999 },
      { id: "transport-management-app", name: "Transport management app", lowBudgetInr: 14999, midRangeInr: 24999 },
      { id: "logistics-tracking-app", name: "Logistics tracking app", lowBudgetInr: 14999, midRangeInr: 24999 },
      { id: "construction-management-app", name: "Construction management app", lowBudgetInr: 12999, midRangeInr: 22999 },
      { id: "gym-fitness-app", name: "Gym / fitness app", lowBudgetInr: 9999, midRangeInr: 17999 },
      { id: "workout-tracking-app", name: "Workout tracking app", lowBudgetInr: 7999, midRangeInr: 14999 },
      { id: "diet-nutrition-app", name: "Diet / nutrition app", lowBudgetInr: 7999, midRangeInr: 14999 },
      { id: "news-application", name: "News application", lowBudgetInr: 7999, midRangeInr: 14999 },
      { id: "job-search-app", name: "Job search app", lowBudgetInr: 12999, midRangeInr: 22999 },
      { id: "recruitment-app", name: "Recruitment app", lowBudgetInr: 12999, midRangeInr: 22999 },
      { id: "event-management-app", name: "Event management app", lowBudgetInr: 9999, midRangeInr: 17999 },
      { id: "wedding-planning-app", name: "Wedding planning app", lowBudgetInr: 9999, midRangeInr: 17999 },
      { id: "ngo-donation-app", name: "NGO / donation app", lowBudgetInr: 7999, midRangeInr: 14999 },
      { id: "travel-guide-app", name: "Travel guide app", lowBudgetInr: 7999, midRangeInr: 14999 },
    ],
  },
  {
    slug: "ai-powered-mobile-apps",
    code: "Mobile 2H",
    track: "ai",
    title: "AI-Powered Mobile Applications",
    shortTitle: "AI Mobile Apps",
    tagline:
      "Premium AI upsell apps: chatbots, PDF/document analyzers, voice assistants, resume builders, and AI tutors.",
    seoTitle: "AI Mobile App Development & Pricing India | PlayLaunch",
    seoDescription:
      "Launch AI chatbot, PDF analyzer, voice assistant, resume builder, and AI customer support mobile apps in India starting at ₹7,999.",
    keywords: [
      "AI mobile app development India",
      "AI chatbot app cost",
      "AI PDF assistant app",
      "AI voice assistant app India",
    ],
    heroImage: "/images/catalogue/ai-powered-mobile-apps-960.webp",
    ogImage: "/og/services-ai-powered-mobile-apps.png",
    highlights: [
      "Streaming LLM UX, prompt presets & clean usage throttling",
      "Document upload, OCR/PDF Q&A & voice-to-action flows",
      "Built-in Google Play AI policy compliance & safety moderation",
    ],
    disclaimer:
      "AI model API usage, voice minutes, vector storage, and third-party inference consumption costs are billed separately.",
    items: [
      { id: "ai-chatbot-app", name: "AI chatbot app", lowBudgetInr: 7999, midRangeInr: 14999, popular: true },
      { id: "ai-personal-assistant", name: "AI personal assistant", lowBudgetInr: 9999, midRangeInr: 17999 },
      { id: "ai-pdf-assistant", name: "AI PDF assistant", lowBudgetInr: 9999, midRangeInr: 17999 },
      { id: "ai-resume-builder", name: "AI resume builder", lowBudgetInr: 7999, midRangeInr: 14999 },
      { id: "ai-image-generation-client", name: "AI image generation client", lowBudgetInr: 9999, midRangeInr: 17999 },
      { id: "ai-content-writer", name: "AI content writer", lowBudgetInr: 7999, midRangeInr: 14999 },
      { id: "ai-voice-assistant", name: "AI voice assistant", lowBudgetInr: 12999, midRangeInr: 22999 },
      { id: "ai-document-analyzer", name: "AI document analyzer", lowBudgetInr: 9999, midRangeInr: 17999 },
      { id: "ai-customer-support", name: "AI customer support", lowBudgetInr: 9999, midRangeInr: 19999 },
      { id: "ai-business-assistant", name: "AI business assistant", lowBudgetInr: 14999, midRangeInr: 24999 },
      { id: "ai-learning-assistant", name: "AI learning assistant", lowBudgetInr: 9999, midRangeInr: 17999 },
      { id: "ai-interview-preparation", name: "AI interview preparation", lowBudgetInr: 9999, midRangeInr: 17999 },
    ],
  },
  {
    slug: "web-mobile-bundles",
    code: "Bundle 2I",
    track: "bundles",
    title: "Combined Web + Mobile Product Packages",
    shortTitle: "Web + App Bundles",
    tagline:
      "Complete full-stack launches pairing website, admin/seller panels, and customer + delivery mobile apps.",
    seoTitle: "Website + Mobile App Combo Packages India | PlayLaunch",
    seoDescription:
      "Complete ecommerce website + Android app, seller panel, grocery customer + delivery apps, and SaaS + mobile bundles starting at ₹14,999 in India.",
    keywords: [
      "ecommerce website and app package India",
      "grocery customer delivery app bundle",
      "restaurant website and app cost",
      "CRM web and mobile app bundle",
    ],
    heroImage: "/images/catalogue/web-mobile-bundles-960.webp",
    ogImage: "/og/services-web-mobile-bundles.png",
    highlights: [
      "Unified backend syncing website, mobile app & admin panel",
      "Quick-commerce grocery & taxi two-app suites for rapid rollout",
      "Built on proven reusable codebases for predictable delivery",
    ],
    disclaimer:
      "Low-budget combo prices apply when using an existing codebase, bounded workflows, and standard integrations. Complex multi-role production systems are quoted separately.",
    items: [
      { id: "ecommerce-website-android-app", name: "Ecommerce website + Android app", lowBudgetInr: 17999, midRangeInr: 27999, popular: true },
      { id: "ecommerce-admin-seller-panel", name: "Ecommerce + Admin + Seller panel", lowBudgetInr: 19999, midRangeInr: 29999 },
      { id: "restaurant-website-app", name: "Restaurant website + app", lowBudgetInr: 14999, midRangeInr: 24999 },
      { id: "taxi-customer-driver-apps", name: "Taxi customer + driver apps", lowBudgetInr: 24999, midRangeInr: 39999 },
      { id: "grocery-customer-delivery-apps", name: "Grocery customer + delivery apps", lowBudgetInr: 24999, midRangeInr: 39999, popular: true },
      { id: "booking-website-mobile-app", name: "Booking website + mobile app", lowBudgetInr: 17999, midRangeInr: 29999 },
      { id: "school-website-parent-app", name: "School website + parent app", lowBudgetInr: 17999, midRangeInr: 29999 },
      { id: "crm-website-mobile-app", name: "CRM website + mobile app", lowBudgetInr: 19999, midRangeInr: 29999 },
      { id: "saas-dashboard-mobile-client", name: "SaaS dashboard + mobile client", lowBudgetInr: 19999, midRangeInr: 29999 },
    ],
  },
];

export const ADDON_SERVICES: AddonItem[] = [
  { id: "admin-panel", name: "Admin panel", priceLabel: "₹1,999–₹4,999", minInr: 1999, maxInr: 4999 },
  { id: "seller-dashboard", name: "Seller dashboard", priceLabel: "₹2,999–₹5,999", minInr: 2999, maxInr: 5999 },
  { id: "delivery-partner-panel", name: "Delivery partner panel", priceLabel: "₹2,999–₹5,999", minInr: 2999, maxInr: 5999 },
  { id: "payment-gateway", name: "Payment gateway integration", priceLabel: "₹999–₹2,499", minInr: 999, maxInr: 2499 },
  { id: "whatsapp-integration", name: "WhatsApp integration", priceLabel: "₹999–₹2,999", minInr: 999, maxInr: 2999 },
  { id: "push-notifications", name: "Push notification setup", priceLabel: "₹499–₹1,499", minInr: 499, maxInr: 1499 },
  { id: "google-login", name: "Google login", priceLabel: "₹499–₹999", minInr: 499, maxInr: 999 },
  { id: "otp-auth", name: "OTP authentication", priceLabel: "₹999–₹1,999", minInr: 999, maxInr: 1999 },
  { id: "google-maps", name: "Google Maps integration", priceLabel: "₹1,499–₹3,999", minInr: 1499, maxInr: 3999 },
  { id: "live-location", name: "Live location tracking", priceLabel: "₹2,999–₹5,999", minInr: 2999, maxInr: 5999 },
  { id: "pdf-invoice", name: "PDF invoice generation", priceLabel: "₹999–₹1,999", minInr: 999, maxInr: 1999 },
  { id: "multilingual", name: "Multilingual support", priceLabel: "₹1,499–₹3,999", minInr: 1499, maxInr: 3999 },
  { id: "analytics-addon", name: "Analytics dashboard", priceLabel: "₹1,499–₹3,999", minInr: 1499, maxInr: 3999 },
  { id: "chat-system", name: "Chat system", priceLabel: "₹2,999–₹5,999", minInr: 2999, maxInr: 5999 },
  { id: "ai-chatbot-addon", name: "AI chatbot", priceLabel: "₹1,999–₹4,999", minInr: 1999, maxInr: 4999 },
  { id: "email-automation", name: "Email automation", priceLabel: "₹999–₹2,499", minInr: 999, maxInr: 2499 },
  { id: "custom-api", name: "Custom API integration", priceLabel: "₹1,499–₹4,999", minInr: 1499, maxInr: 4999 },
];

export const PUBLISHING_MAINTENANCE_SERVICES: OpsServiceItem[] = [
  { id: "apk-generation", name: "Android APK generation", priceLabel: "₹499", minInr: 499 },
  { id: "play-store-publishing", name: "Play Store publishing assistance", priceLabel: "₹2,999", minInr: 2999 },
  { id: "ios-app-store-publishing", name: "iOS App Store publishing assistance", priceLabel: "₹3,999", minInr: 3999 },
  { id: "website-deployment", name: "Website deployment", priceLabel: "₹499", minInr: 499 },
  { id: "vps-deployment", name: "VPS deployment", priceLabel: "₹999", minInr: 999 },
  { id: "domain-config", name: "Domain configuration", priceLabel: "₹299", minInr: 299 },
  { id: "ssl-config", name: "SSL configuration", priceLabel: "₹299", minInr: 299 },
  { id: "database-config", name: "Database configuration", priceLabel: "₹499", minInr: 499 },
  { id: "backend-deployment", name: "Backend deployment", priceLabel: "₹999", minInr: 999 },
  { id: "monthly-web-maint", name: "Monthly website maintenance", priceLabel: "₹499", minInr: 499 },
  { id: "monthly-app-maint", name: "Monthly app maintenance", priceLabel: "₹999", minInr: 999 },
  { id: "monthly-vps-mgmt", name: "Monthly VPS management", priceLabel: "₹999", minInr: 999 },
  { id: "priority-support", name: "Priority technical support", priceLabel: "₹1,499/month", minInr: 1499 },
];

export const TIER_COMPARISON: TierComparisonRow[] = [
  { feature: "UI design", lowBudget: "Existing template", midRange: "Customized UI", advanced: "Bespoke design system" },
  { feature: "Branding", lowBudget: "Basic", midRange: "Custom", advanced: "Full brand identity" },
  { feature: "Backend", lowBudget: "Reusable backend", midRange: "Customized backend", advanced: "Scalable custom architecture" },
  { feature: "Database", lowBudget: "Standard schema", midRange: "Extended schema", advanced: "Multi-tenant / custom schema" },
  { feature: "Admin panel", lowBudget: "Basic", midRange: "Advanced", advanced: "Multi-role enterprise console" },
  { feature: "User roles", lowBudget: "1–2", midRange: "Multiple", advanced: "Unlimited granular RBAC" },
  { feature: "Integrations", lowBudget: "1–2 basic", midRange: "Multiple", advanced: "Custom third-party & ERP APIs" },
  { feature: "Notifications", lowBudget: "Basic", midRange: "Advanced", advanced: "Automated omnichannel rules" },
  { feature: "Analytics", lowBudget: "Basic", midRange: "Detailed", advanced: "Custom BI & telemetry" },
  { feature: "Revisions", lowBudget: "1 round", midRange: "2 rounds", advanced: "Milestone-scoped sprints" },
  { feature: "Support", lowBudget: "7 days", midRange: "30 days", advanced: "Dedicated SLA support" },
];

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function getCategoryBySlug(slug: string): ServiceCategory | undefined {
  return CATALOGUE_CATEGORIES.find((c) => c.slug === slug);
}
