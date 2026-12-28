import type { EstimatorAddOn, EstimatorPackage } from "@/lib/estimator";

/**
 * Single source of truth for Studio Nexivo business facts, packages, pricing, and copy.
 * Unknown real-world details are marked TODO and kept out of public UI text.
 */

export const FOUNDING_OFFER_BADGE =
  "Founding offer — first 5 clients only, in exchange for a testimonial";

export const DELIVERY_WINDOW = {
  minDays: 10,
  maxDays: 21,
  short: "10–21 days",
  label: "10–21 days typical delivery",
} as const;

export const RESPONSE_PROMISE = "We reply within 2 working hours";

export const SITE = {
  name: "Studio Nexivo",
  shortName: "Nexivo",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.studionexivo.com",
  seoTitle: "Studio Nexivo | Web Design & SEO Agency in Ahmedabad",
  tagline: "Crafting digital presence that connects.",
  description:
    "Studio Nexivo is a web design, SEO, Google & Meta Ads, and digital marketing agency in Ahmedabad, India — serving growing businesses across India and the UK. Websites from ₹8,999, start with ₹999 token, direct 1:1 with the founders.",
  location: {
    city: "Ahmedabad",
    region: "Gujarat",
    country: "India",
    countryCode: "IN",
    // No office: the studio works remotely. If that changes, add the address here and it appears in the footer, /contact and schema
    streetAddress: "",
    postalCode: "",
  },
  // Opening hours shown on /contact and LocalBusiness schema
  openingHours: "Mon–Sat, 10 AM – 7 PM IST",
  hoursDisplay: "Monday to Saturday, 10 AM to 7 PM IST",
  locationDisplay: "Ahmedabad, India & the UK",
  // No office yet: shown wherever a location is
  remoteNote: "We work remotely, with founders in India and the UK",
  // Google Search Console verification: never remove, or the property loses access
  googleSiteVerification: "hlSMwYjssYtebRyNofidgcSSmDvGKe9-UN9i2HJmigk",
  // Meta Business domain verification: never remove, or the domain loses its verified status
  facebookDomainVerification: "pcy46dthn8puzvqxy43gfgngjglk1n",
  // Google Tag Manager container. GA4 (G-0CZB6VMWHG) fires inside it, so it is NOT loaded separately.
  gtmId: "GTM-N64DNR9D",
  productionHosts: ["studionexivo.com", "www.studionexivo.com"],
  // Google Sheet that collects enquiries (Apps Script web app)
  leadSheetUrl:
    process.env.NEXT_PUBLIC_GOOGLE_SHEET_URL ||
    "https://script.google.com/macros/s/AKfycbzZe-yxYcEQs7yfglDP50Xt39cOEsidILQQXJhwzr_vy4SgNJvBbR76_QAUQPFG7EOOlA/exec",
  openingHoursSchema: "Mo-Sa 10:00-19:00",
  responsePromise: RESPONSE_PROMISE,
  contact: {
    whatsappDisplay: "+91 97244 70737",
    whatsappNumber: "919724470737",
    phoneHref: "tel:+919724470737",
    email: "studio.nexivo@gmail.com",
    instagramHandle: "@studio.nexivo",
    instagramUrl: "https://instagram.com/studio.nexivo",
    // Direct Maps listing. The share.google link opens a search page that also lists look-alike studios.
    googleBusinessUrl: "https://www.google.com/maps?cid=8748755244988496276" as string,
    // Add the review link once Google has verified the profile
    googleReviewUrl: "" as string,
    linkedinUrl: "https://www.linkedin.com/company/studionexivo/" as string,
  },
  proof: {
    // Matches the three projects in WORK below. Update both together.
    projectsLaunched: "3" as string,
    projectsNote: "Client projects, all shown in our work section",
    // TODO: Jay to confirm real Google rating & review count once GBP reviews exist
    googleRating: "" as string,
    googleReviewCount: "" as string,
  },
  logoPath: "/images/logo.png",
  // Web3Forms access key: emails every enquiry to the founders' inbox registered with Web3Forms.
  // Public by design (it ships in the page code and can only deliver to that inbox).
  web3FormsKey:
    process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "f69b756f-58c0-4a18-99ee-67135cd61299",
  // TODO: Jay to choose privacy-friendly analytics provider (vercel | plausible | umami | none)
  analyticsProvider: "none" as "vercel" | "plausible" | "umami" | "none",
} as const;

export const PAYMENT_MODEL = {
  eyebrow: "Simple Payment Plan",
  headline: "Low risk to start. Full ownership from day one.",
  badge: FOUNDING_OFFER_BADGE,
  milestones: [
    {
      step: "01",
      amount: "₹999",
      label: "Token to start",
      detail: "Lock your founding slot and kick off your homepage design.",
    },
    {
      step: "02",
      amount: "₹3,000",
      label: "After design approval",
      detail: "Paid only after you see and love your homepage design.",
    },
    {
      step: "03",
      amount: "Balance",
      label: "On launch day",
      detail: "Paid only when your finished website goes live.",
    },
  ],
  highlights: [
    {
      title: "Easy monthly UPI instalments",
      detail: "Spread your website cost in simple monthly payments via UPI.",
    },
    {
      title: "Website hamesha aapki hai",
      detail:
        "Domain registered in your own name from day 1 — you own everything 100%.",
    },
    {
      title: "Year 1 domain & hosting included",
      detail:
        "First year is covered. After year 1, renew at ~₹4,999/year with our Care Plan or pay the registrar directly.",
    },
    {
      title: "Final prices — no GST charged",
      detail:
        "Monthly plans are paid in advance. SEO requires a 3-month minimum. Ad spend is paid directly by you to Google or Meta.",
    },
  ],
  carePlan: {
    name: "Care Plan (after Year 1)",
    priceLabel: "₹4,999/year",
    detail: "Hosting, domain renewal, SSL security, and small text/image updates.",
  },
} as const;

export const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

/** Services dropdown in the header (desktop) and the services list in the phone menu. */
export const NAV_SERVICES = [
  { label: "Website Development", href: "/services/website-development", blurb: "Fast, mobile-first business sites and stores", price: "From ₹8,999" },
  { label: "SEO & Google Maps", href: "/services/seo", blurb: "Get found in Google search and Maps near you", price: "₹9,999/mo" },
  { label: "Google & Meta Ads", href: "/services/ads-management", blurb: "Paid campaigns that bring in enquiries", price: "₹9,999/mo" },
  { label: "Social Media Marketing", href: "/services/social-media", blurb: "12 posts and 4 Reels on Instagram and Facebook", price: "₹9,999/mo" },
  { label: "Digital Bundle", href: "/services/digital-marketing", blurb: "SEO, Google Maps and social media in one plan", price: "₹16,999/mo" },
  { label: "Content Creation", href: "/services/content-creation", blurb: "Website copy, ad banners and video scripts", price: "₹6,999/mo" },
] as const;

export const HERO = {
  eyebrow: "Ahmedabad, India — 1:1 with the founders",
  headlineLines: [
    "Websites that do the",
    "selling before you",
    "say a word.",
  ],
  offerLine: "Websites from ₹8,999 — start with ₹999 token",
  support:
    "Fast-loading websites, Google Maps ranking, and ads built directly with founders in India & the UK to bring you more calls and enquiries.",
  primaryCta: "Chat on WhatsApp",
  secondaryCta: "See pricing & estimate",
  whatsappMessage:
    "Hi Studio Nexivo, I saw the founding offer (websites from ₹8,999, ₹999 token). I'd like to discuss a project.",
} as const;

export const PROOF_STRIP = [
  { name: "Reel Crafterr", type: "Cinematic videography platform" },
  { name: "Shri Radhey Book Depot", type: "Online store & stock ledger" },
  { name: "Nails By Shalvi", type: "Studio booking site" },
] as const;

export type ServiceItem = {
  id: string;
  title: string;
  summary: string;
  tag: string;
  startingPrice?: string;
};

export type ServiceGroupKey = "development" | "marketing" | "seo";

export const SERVICE_GROUPS: {
  key: ServiceGroupKey;
  label: string;
  items: {
    id: string;
    title: string;
    subtitle: string;
    priceLabel?: string;
    listPriceLabel?: string;
    icon: "code" | "trending" | "target" | "search" | "share" | "pen";
    highlights?: string[];
  }[];
}[] = [
  {
    key: "development",
    label: "Websites",
    items: [
      {
        id: "website-development",
        title: "Website Development",
        subtitle: "Fast-loading sites built for more calls & enquiries",
        listPriceLabel: "₹12,999",
        priceLabel: "From ₹8,999",
        icon: "code",
        highlights: [
          "Starter ₹8,999 + free Google profile",
          "E-commerce ₹24,999",
          "Redesigns ₹9,999+",
        ],
      },
    ],
  },
  {
    key: "marketing",
    label: "Marketing & Ads",
    items: [
      {
        id: "digital-marketing",
        title: "Digital Bundle",
        subtitle: "SEO + Maps + Social media in one plan",
        listPriceLabel: "₹24,999/mo",
        priceLabel: "₹16,999/mo",
        icon: "trending",
      },
      {
        id: "google-meta-ads",
        title: "Ads Management",
        subtitle: "1 platform (Google or Meta), ad spend extra",
        listPriceLabel: "₹14,999/mo",
        priceLabel: "₹9,999/mo",
        icon: "target",
      },
    ],
  },
  {
    key: "seo",
    label: "SEO & Content",
    items: [
      {
        id: "seo-maps",
        title: "SEO + Maps (Local Growth)",
        subtitle: "Google Maps alone from ₹4,999/mo",
        listPriceLabel: "₹14,999/mo",
        priceLabel: "₹9,999/mo",
        icon: "search",
      },
      {
        id: "social-media-marketing",
        title: "Social Media",
        subtitle: "12 posts + 4 Reels on Instagram & Facebook",
        listPriceLabel: "₹14,999/mo",
        priceLabel: "₹9,999/mo",
        icon: "share",
      },
      {
        id: "content-creation",
        title: "Content Creation",
        subtitle: "Ready-to-post graphics, captions & ad copy",
        listPriceLabel: "₹9,999/mo",
        priceLabel: "₹6,999/mo",
        icon: "pen",
      },
    ],
  },
];

export const SERVICES = {
  web: {
    label: "Websites",
    items: [
      {
        id: "website-development",
        title: "Website Development",
        summary:
          "Fast-loading business sites, e-commerce stores, and redesigns built to bring more calls and enquiries.",
        tag: "01",
        startingPrice: "From ₹8,999",
      },
    ] satisfies ServiceItem[],
  },
  marketing: {
    label: "Marketing & Growth",
    items: [
      {
        id: "digital-marketing",
        title: "Digital Bundle (SEO + Maps + Social)",
        summary: "Search ranking, Google Maps, and social media managed together.",
        tag: "02",
        startingPrice: "₹16,999/mo",
      },
      {
        id: "google-meta-ads",
        title: "Ads Management",
        summary: "Lead-focused campaigns on 1 platform (Google or Meta). Ad spend extra.",
        tag: "03",
        startingPrice: "₹9,999/mo",
      },
      {
        id: "seo-maps",
        title: "SEO + Maps (Local Growth)",
        summary: "Show up when nearby customers search for your business.",
        tag: "04",
        startingPrice: "₹9,999/mo",
      },
      {
        id: "social-media-marketing",
        title: "Social Media Management",
        summary: "12 posts + 4 Reels every month across Instagram & Facebook.",
        tag: "05",
        startingPrice: "₹9,999/mo",
      },
      {
        id: "content-creation",
        title: "Content Creation",
        summary: "Clear website copy, ad banners, and short-form video scripts.",
        tag: "06",
        startingPrice: "₹6,999/mo",
      },
    ] satisfies ServiceItem[],
  },
} as const;

export const JOURNEY = {
  eyebrow: "How we work",
  title: "Six clear steps from first chat to steady growth.",
  deliveryWindow: DELIVERY_WINDOW,
  steps: [
    {
      id: "talk",
      index: "01",
      title: "Talk",
      lines: [
        "A call or WhatsApp chat directly with the founders.",
        "We learn your business, audience, and what success looks like.",
      ],
      progress: 0.12,
      daysLabel: "Day 1–2",
    },
    {
      id: "plan",
      index: "02",
      title: "Plan",
      lines: [
        "Pick your package, lock your spot with a ₹999 token.",
        "We confirm scope, total price, and your launch date.",
      ],
      progress: 0.28,
      daysLabel: "Day 2–4",
    },
    {
      id: "design",
      index: "03",
      title: "Design",
      lines: [
        "Homepage design built around your brand — reviewed 1:1.",
        "Pay ₹3,000 only after you approve the homepage design.",
      ],
      progress: 0.48,
      daysLabel: "Day 4–8",
    },
    {
      id: "build",
      index: "04",
      title: "Build",
      lines: [
        "Fast-loading, mobile-first pages built for real Android phones.",
        "Easy self-editing and extra speed boost added if chosen.",
      ],
      progress: 0.72,
      daysLabel: "Day 8–16",
    },
    {
      id: "launch",
      index: "05",
      title: "Launch",
      lines: [
        "Domain registered in your name, hosting live, Google Maps set up.",
        "Balance paid only on launch day — with WhatsApp ready to book.",
      ],
      progress: 0.9,
      daysLabel: "Day 16–21",
    },
    {
      id: "grow",
      index: "06",
      title: "Grow",
      lines: [
        "SEO, Google Maps, social media, and ads to bring steady enquiries.",
        "Optional Care Plan after year 1 at ₹4,999/year.",
      ],
      progress: 1,
      daysLabel: "Ongoing",
    },
  ],
} as const;

export const WORK = [
  {
    slug: "reel-crafterr",
    name: "Reel Crafterr",
    category: "Cinematic videography platform",
    summary:
      "A fast-loading portfolio website built for a videography studio to showcase reels and turn visitors into shoot enquiries.",
    image: "/images/work/reel-crafterr.webp" as string,
    liveUrl: "https://www.reelcrafterr.in",
  },
  {
    slug: "shri-radhey-book-depot",
    name: "Shri Radhey Book Depot",
    category: "E-commerce store with stock ledger",
    summary:
      "Fast online bookstore catalogue paired with a stock ledger to keep inventory and retail orders organised.",
    image: "/images/work/shri-radhey-book-depot.webp" as string,
    // Private client system, no public link
    liveUrl: "" as string,
  },
  {
    slug: "nails-by-shalvi",
    name: "Nails By Shalvi",
    category: "Studio booking site",
    summary:
      "A mobile-first booking website with direct WhatsApp slot booking built for a nail studio.",
    image: "/images/work/nails-by-shalvi.webp" as string,
    // No public link until the site is on its own domain. Add that address here.
    liveUrl: "" as string,
  },
] as const;

export const ESTIMATOR: {
  packages: EstimatorPackage[];
  addOns: EstimatorAddOn[];
  carePlan: { name: string; priceLabel: string; note: string };
} = {
  packages: [
    {
      id: "starter",
      name: "Starter Website",
      kind: "website",
      listPrice: 12999,
      price: 8999,
      listPriceLabel: "₹12,999",
      priceLabel: "₹8,999",
      badge: "Free Google profile setup",
      minDays: 10,
      maxDays: 21,
      bestFor: "Single shop or local business",
      description:
        "4–5 mobile-first pages, WhatsApp enquiry button, Google Maps setup, and free Google Business Profile setup.",
      bonusNote: "Includes FREE Google Business Profile setup + Year 1 domain & hosting.",
      features: [
        "4–5 pages built for mobile phones",
        "Direct WhatsApp chat button",
        "Google Maps + contact info",
        "FREE Google Business Profile setup",
        "Domain registered in your name",
        "Year 1 domain & hosting included",
      ],
    },
    {
      id: "standard",
      name: "Standard Website",
      kind: "website",
      listPrice: 19999,
      price: 13999,
      listPriceLabel: "₹19,999",
      priceLabel: "₹13,999",
      popular: true,
      minDays: 10,
      maxDays: 21,
      bestFor: "Clinics, services & growing brands",
      description:
        "Dynamic website up to 10 pages with basic SEO setup, clear services showcase, and WhatsApp lead capture.",
      features: [
        "Dynamic site, up to 10 pages",
        "Basic SEO setup included",
        "Services & pricing showcase",
        "Direct WhatsApp & call buttons",
        "Domain registered in your name",
        "Year 1 domain & hosting included",
      ],
    },
    {
      id: "launch-bundle",
      name: "Launch Bundle",
      kind: "bundle",
      listPrice: 64996,
      price: 39999,
      listPriceLabel: "₹64,996",
      priceLabel: "₹39,999",
      highlight: true,
      badge: "Best value · Save ₹24,997",
      minDays: 10,
      maxDays: 21,
      bestFor: "Standard Website + 3 months Local Growth",
      description:
        "Our complete launch pack: Standard Website (up to 10 pages) plus 3 full months of SEO + Google Maps (Local Growth).",
      features: [
        "Standard Website (up to 10 pages)",
        "3 months of SEO + Maps (Local Growth)",
        "Basic SEO & Google Business Profile",
        "Domain in your name + Year 1 hosting",
        "Save ₹24,997 vs regular list price",
        "Direct 1:1 founder support",
      ],
    },
    {
      id: "redesign",
      name: "Website Redesign",
      kind: "website",
      listPrice: 14999,
      price: 9999,
      listPriceLabel: "₹14,999+",
      priceLabel: "₹9,999+",
      isPlus: true,
      minDays: 10,
      maxDays: 21,
      bestFor: "Upgrading slow or outdated websites",
      description:
        "Fresh, fast-loading redesign focused on clearer messaging, easier phone navigation, and more calls/enquiries.",
      features: [
        "Modern mobile-first redesign",
        "Faster loading on 4G/5G phones",
        "Basic SEO & clean page layout",
        "Direct WhatsApp & tap-to-call CTAs",
      ],
    },
    {
      id: "ecommerce",
      name: "E-commerce Website",
      kind: "website",
      listPrice: 34999,
      price: 24999,
      listPriceLabel: "₹34,999",
      priceLabel: "₹24,999",
      minDays: 10,
      maxDays: 21,
      bestFor: "Online stores selling up to 50 products",
      description:
        "Ready-to-sell online store for up to 50 products with Razorpay/UPI online payments and Cash on Delivery (COD).",
      features: [
        "Up to 50 products uploaded",
        "Razorpay / UPI payment setup",
        "Cash on Delivery (COD) option",
        "Mobile-first cart & checkout",
        "Basic SEO & WhatsApp order alerts",
        "Year 1 domain & hosting included",
      ],
    },
    {
      id: "google-maps",
      name: "Google Maps Management",
      kind: "monthly",
      listPrice: 6999,
      price: 4999,
      listPriceLabel: "₹6,999/mo",
      priceLabel: "₹4,999/mo",
      isMonthly: true,
      minDays: 10,
      maxDays: 21,
      bestFor: "Local shops wanting more map calls",
      description:
        "Monthly Google Business Profile care, updates, photos, and review guidance to bring more local calls and visits.",
      features: [
        "Profile optimisation & category cleanup",
        "Weekly Google updates & photos",
        "Review response support",
        "Paid monthly in advance",
      ],
    },
    {
      id: "local-growth",
      name: "SEO + Maps (Local Growth)",
      kind: "monthly",
      listPrice: 14999,
      price: 9999,
      listPriceLabel: "₹14,999/mo",
      priceLabel: "₹9,999/mo",
      isMonthly: true,
      minDays: 10,
      maxDays: 21,
      bestFor: "Steady local search & Maps enquiries",
      description:
        "Website SEO plus full Google Maps management so nearby buyers find you first on Google. Minimum 3 months.",
      features: [
        "On-page SEO & local keywords",
        "Full Google Maps management",
        "Monthly progress summary",
        "Minimum 3-month commitment",
      ],
    },
    {
      id: "social-media",
      name: "Social Media Management",
      kind: "monthly",
      listPrice: 14999,
      price: 9999,
      listPriceLabel: "₹14,999/mo",
      priceLabel: "₹9,999/mo",
      isMonthly: true,
      minDays: 10,
      maxDays: 21,
      bestFor: "Instagram + Facebook consistency",
      description:
        "12 posts + 4 Reels every month across Instagram and Facebook — planned, designed, and captioned for you.",
      features: [
        "12 custom posts per month",
        "4 Reels per month",
        "Instagram + Facebook scheduling",
        "Captions & enquiry hooks",
      ],
    },
    {
      id: "ads-management",
      name: "Ads Management (1 platform)",
      kind: "monthly",
      listPrice: 14999,
      price: 9999,
      listPriceLabel: "₹14,999/mo",
      priceLabel: "₹9,999/mo",
      isMonthly: true,
      minDays: 10,
      maxDays: 21,
      bestFor: "Fast enquiries via Google or Meta Ads",
      description:
        "Campaign setup and management on 1 platform (Google or Meta). Ad spend is paid directly by you to Google/Meta.",
      features: [
        "1 platform: Google Ads OR Meta Ads",
        "Targeting, ad copy & setup",
        "Call & WhatsApp lead tracking",
        "Ad spend paid directly to Google/Meta",
      ],
    },
    {
      id: "digital-bundle",
      name: "Digital Bundle",
      kind: "monthly",
      listPrice: 24999,
      price: 16999,
      listPriceLabel: "₹24,999/mo",
      priceLabel: "₹16,999/mo",
      isMonthly: true,
      badge: "Save ₹8,000/mo",
      minDays: 10,
      maxDays: 21,
      bestFor: "SEO + Maps + Social all in one",
      description:
        "Full digital presence management: Local SEO, Google Maps, and Social Media (12 posts + 4 Reels) together.",
      features: [
        "SEO + Google Maps included",
        "12 posts + 4 Reels monthly",
        "Instagram + Facebook management",
        "Single monthly founder check-in",
      ],
    },
    {
      id: "content",
      name: "Content Creation",
      kind: "monthly",
      listPrice: 9999,
      price: 6999,
      listPriceLabel: "₹9,999/mo",
      priceLabel: "₹6,999/mo",
      isMonthly: true,
      minDays: 10,
      maxDays: 21,
      bestFor: "Ad copy, captions & visual creatives",
      description:
        "Consistent brand copywriting, promotional graphics, and short-form video scripts tailored to your customers.",
      features: [
        "Website & offer copywriting",
        "Promotional post & ad banners",
        "Reel scripts & hooks",
        "Monthly advance billing",
      ],
    },
  ],
  addOns: [
    {
      id: "cms",
      name: "Easy self-editing",
      price: 2000,
      extraMinDays: 0,
      extraMaxDays: 0,
      description:
        "Update your text, photos, and offers yourself anytime without calling a developer.",
    },
    {
      id: "speed",
      name: "Extra speed boost",
      price: 1500,
      extraMinDays: 0,
      extraMaxDays: 0,
      description:
        "Extra image and loading optimisation so pages open fast even on mobile data.",
    },
    {
      id: "maintenance",
      name: "Extended updates & support (1 mo)",
      price: 2500,
      isMonthly: true,
      extraMinDays: 0,
      extraMaxDays: 0,
      description:
        "Hands-on text, banner, and small page updates plus priority help for a full month.",
    },
    {
      id: "ecommerce-catalogue",
      name: "Extra product catalogue setup",
      price: 3000,
      extraMinDays: 0,
      extraMaxDays: 0,
      description:
        "Structured product listings organised and uploaded so customers can browse and order easily.",
    },
  ],
  carePlan: {
    name: "Care Plan (after Year 1)",
    priceLabel: "₹4,999/year",
    note: "Includes hosting, domain renewal, SSL security, and small updates. Or pay your registrar directly — website hamesha aapki hai.",
  },
};

export const FOUNDERS = [
  {
    name: "Jay Parmar",
    locationHead: "India Head",
    role: "Founder · Design & Development Lead",
    note: "Leads web design, development, mobile speed, and website launches — working directly with you, 1:1.",
    experienceNote:
      "Bachelor's in Computer Science, specialising in AI & ML, and a former cybersecurity intern. Explores software and database architecture, builds scalable systems, and makes exceptional websites." as string,
    linkedinUrl: "https://www.linkedin.com/in/jay-parmar-b5190b309/",
    image: "/images/founders/jay.webp" as string,
  },
  {
    name: "Saurav Vaghela",
    locationHead: "UK Head",
    role: "Co-Founder · Growth & SEO Lead",
    note: "Leads Google Maps ranking, SEO, paid ads, and enquiry growth — working directly with you, 1:1.",
    experienceNote:
      "Completing an MA in Digital Marketing at the University of Portsmouth. HubSpot Academy certified in Social Media." as string,
    linkedinUrl: "https://www.linkedin.com/in/sauravvaghela19/",
    image: "/images/founders/saurav-portrait.webp" as string,
  },
] as const;

/**
 * Only real, client-approved quotes go here, word for word. Never invent or reword a client quote.
 * While the list is empty the homepage shows "founding client reviews will appear here" instead.
 */
export const TESTIMONIALS: readonly { id: string; quote: string; author: string; context: string }[] = [];

export const FAQS = [
  {
    q: "How much does a website cost with the founding offer?",
    a: "Starter websites (4–5 pages, WhatsApp button, Google Maps, plus free Google Business Profile setup) are ₹8,999 founding (list ₹12,999). Standard dynamic websites (up to 10 pages, basic SEO) are ₹13,999 founding (list ₹19,999). Redesigns start at ₹9,999+ (list ₹14,999+), and e-commerce stores (up to 50 products, Razorpay/UPI, COD) are ₹24,999 founding (list ₹34,999). Founding pricing is for the first 5 clients only, in exchange for a testimonial.",
  },
  {
    q: "How does payment work? Do I have to pay everything upfront?",
    a: "No. Start with just a ₹999 token. Pay ₹3,000 only after you approve the homepage design, and the remaining balance only on launch day. Easy monthly instalments via UPI are also available. All prices are final — no GST charged.",
  },
  {
    q: "Who owns the website and domain?",
    a: "You do — website hamesha aapki hai. Your domain is registered in your own name from day 1. First-year domain and hosting are included; after year 1 you can renew with our Care Plan at ₹4,999/year (hosting, domain, SSL, small updates) or pay the registrar directly.",
  },
  {
    q: "What are your SEO, social media, and ads prices?",
    a: "Google Maps management is ₹4,999/mo (list ₹6,999/mo). SEO + Maps (Local Growth) is ₹9,999/mo (list ₹14,999/mo, minimum 3 months). Social media (12 posts + 4 Reels, Instagram + Facebook) is ₹9,999/mo (list ₹14,999/mo). Ads management (1 platform, ad spend extra) is ₹9,999/mo (list ₹14,999/mo). Digital bundle (SEO + Maps + Social) is ₹16,999/mo (list ₹24,999/mo). Content is ₹6,999/mo (list ₹9,999/mo). Or grab the Launch Bundle: Standard website + 3 months Local Growth for ₹39,999 (list ₹64,996). Monthly plans are paid in advance, and ad spend goes directly to Google/Meta.",
  },
  {
    q: "How long does it take to launch a website?",
    a: "Typical delivery is 10–21 days from your token and content handoff, depending on scope and how quickly feedback comes back.",
  },
  {
    q: "How fast do you reply if I message or request a call?",
    a: "We reply within 2 working hours (Mon–Sat, 10 AM – 7 PM IST). Call or WhatsApp +91 97244 70737, email studio.nexivo@gmail.com, or request a call at /book.",
  },
] as const;
