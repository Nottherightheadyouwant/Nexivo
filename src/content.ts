/**
 * Single source of truth for Studio Nexivo business facts and copy.
 * Only confirmed facts are populated; every unknown is marked with TODO.
 */

export const SITE = {
  name: "Studio Nexivo",
  shortName: "Nexivo",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://studionexivo.com",
  tagline: "Crafting digital presence that connects.",
  description:
    "Web design, SEO and digital marketing agency in Ahmedabad, India, serving growing businesses across India. Work directly with the founders, 1:1.",
  location: {
    city: "Ahmedabad",
    region: "Gujarat",
    country: "India",
    countryCode: "IN",
    // TODO: Jay to confirm exact street address / postal code if desired for LocalBusiness JSON-LD
    streetAddress: "",
    postalCode: "",
  },
  // TODO: Jay to confirm operating hours for LocalBusiness JSON-LD
  openingHours: "" as string,
  contact: {
    whatsappDisplay: "+91 97244 70737",
    whatsappNumber: "919724470737",
    email: "studio.nexivo@gmail.com",
    instagramHandle: "@studio.nexivo",
    instagramUrl: "https://instagram.com/studio.nexivo",
  },
  // Confirmed brand logo extracted cleanly from uploaded PNG
  logoPath: "/images/logo.png",
  // TODO: Jay to add Web3Forms access key in .env.local as NEXT_PUBLIC_WEB3FORMS_KEY
  web3FormsKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "",
  // TODO: Jay to choose privacy-friendly analytics provider (vercel | plausible | umami | none)
  analyticsProvider: "none" as "vercel" | "plausible" | "umami" | "none",
} as const;

export const NAV_LINKS = [
  { label: "Services", href: "/#services" },
  { label: "Process", href: "/#journey" },
  { label: "Work", href: "/#work" },
  { label: "Estimate", href: "/#estimator" },
  { label: "Audit", href: "/#audit" },
] as const;

export const HERO = {
  eyebrow: "Ahmedabad, India — 1:1 with the founders",
  headlineLines: [
    "Websites that do the",
    "selling before you",
    "say a word.",
  ],
  support:
    "Fast, custom websites, SEO, and ads built directly with our founders — starting from ₹7,000, delivered in 10 to 21 days.",
  primaryCta: "Get free estimate",
  secondaryCta: "Chat on WhatsApp",
  whatsappMessage:
    "Hi Studio Nexivo, I'd like to discuss a website or digital growth project.",
} as const;

export const PROOF_STRIP = [
  { name: "Reel Crafterr", type: "Videography platform" },
  { name: "Shri Radhey Book Depot", type: "Online store & stock ledger" },
  { name: "Nails By Shalvi", type: "Studio booking site" },
] as const;

export type ServiceItem = {
  id: string;
  title: string;
  summary: string;
  tag: string;
};

export const SERVICES = {
  web: {
    label: "Web Development",
    items: [
      {
        id: "business-sites",
        title: "Business Websites",
        summary:
          "Clear, mobile-first websites shaped around your brand and built to turn visitors into enquiries.",
        tag: "01",
      },
      {
        id: "ecommerce-stores",
        title: "E-commerce Stores",
        summary:
          "Online catalogues and storefronts with clean product flows, ready for orders and inventory tracking.",
        tag: "02",
      },
      {
        id: "redesigns",
        title: "Website Redesigns",
        summary:
          "Replace slow, dated pages with a sharp, fast build that earns trust on the first scroll.",
        tag: "03",
      },
    ] satisfies ServiceItem[],
  },
  marketing: {
    label: "Digital Marketing",
    items: [
      {
        id: "conversion-strategy",
        title: "Marketing & Conversion Strategy",
        summary:
          "Messaging, funnels, and landing-page structure built around actions your business actually needs.",
        tag: "01",
      },
      {
        id: "paid-ads",
        title: "Google & Meta Ads",
        summary:
          "Targeted campaigns across Search, Instagram, and Facebook focused on qualified enquiries.",
        tag: "02",
      },
      {
        id: "seo-maps",
        title: "SEO & Google Maps Ranking",
        summary:
          "Search fundamentals and local Google Maps visibility so nearby buyers find you first.",
        tag: "03",
      },
      {
        id: "social-media",
        title: "Social Media Management",
        summary:
          "Consistent, on-brand social presence managed alongside your website and campaigns.",
        tag: "04",
      },
      {
        id: "content-creation",
        title: "Content Creation",
        summary:
          "Sharp copy and visual content crafted for websites, reels, posts, and ad creatives.",
        tag: "05",
      },
    ] satisfies ServiceItem[],
  },
} as const;

export const JOURNEY = {
  // TODO: Jay to confirm or edit the 6 proposed step wordings below
  eyebrow: "How we work",
  title: "Six clear steps from first chat to steady growth.",
  deliveryWindow: { minDays: 10, maxDays: 21, label: "10 to 21 days typical delivery" },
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
        "Free estimate with your package and chosen add-ons.",
        "We agree on scope, milestones, and a clear delivery date.",
      ],
      progress: 0.28,
      daysLabel: "Day 2–4",
    },
    {
      id: "design",
      index: "03",
      title: "Design",
      lines: [
        "A visual direction shaped around your brand and logo.",
        "Shared early for honest, 1:1 feedback before building.",
      ],
      progress: 0.48,
      daysLabel: "Day 4–8",
    },
    {
      id: "build",
      index: "04",
      title: "Build",
      lines: [
        "A fast React build, crafted mobile first for real phones.",
        "CMS integration and speed optimisation added if chosen.",
      ],
      progress: 0.72,
      daysLabel: "Day 8–16",
    },
    {
      id: "launch",
      index: "05",
      title: "Launch",
      lines: [
        "Domain, hosting, SEO basics, and Google Maps listing set up.",
        "A direct WhatsApp booking button ready from day one.",
      ],
      progress: 0.9,
      daysLabel: "Day 16–21",
    },
    {
      id: "grow",
      index: "06",
      title: "Grow",
      lines: [
        "SEO, Google and Meta Ads, social, and content creation.",
        "Extended maintenance included if you choose to keep us on.",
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
    category: "Videography platform",
    summary:
      "A platform crafted to showcase videography work cleanly and guide visitors toward booking.",
    // TODO: Jay to add real screenshot at /public/images/work/reel-crafterr.webp
    image: "" as string,
    // TODO: Jay to add live URL if public
    liveUrl: "" as string,
  },
  {
    slug: "shri-radhey-book-depot",
    name: "Shri Radhey Book Depot",
    category: "Online store with stock ledger",
    summary:
      "An online bookstore paired with a stock ledger to keep inventory and orders organised.",
    // TODO: Jay to add real screenshot at /public/images/work/shri-radhey-book-depot.webp
    image: "" as string,
    // TODO: Jay to add live URL if public
    liveUrl: "" as string,
  },
  {
    slug: "nails-by-shalvi",
    name: "Nails By Shalvi",
    category: "Studio booking site",
    summary:
      "A mobile-first booking website built for a nail studio so clients can browse and book easily.",
    // TODO: Jay to add real screenshot at /public/images/work/nails-by-shalvi.webp
    image: "" as string,
    // TODO: Jay to add live URL if public
    liveUrl: "" as string,
  },
] as const;

export const ESTIMATOR = {
  // Only confirmed prices are included.
  // TODO: Jay to confirm any additional package tiers above Starter Website.
  packages: [
    {
      id: "starter",
      name: "Starter Website",
      price: 7000,
      minDays: 10,
      maxDays: 14,
      description: "Custom mobile-first website with core SEO basics and WhatsApp button.",
    },
  ],
  addOns: [
    {
      id: "cms",
      name: "CMS integration",
      price: 2000,
      // TODO: Jay to confirm exact day delta for each add-on
      extraMinDays: 1,
      extraMaxDays: 2,
      description: "Edit text, sections, and updates yourself without touching code.",
    },
    {
      id: "speed",
      name: "Speed optimisation",
      price: 1500,
      extraMinDays: 0,
      extraMaxDays: 1,
      description: "Extra asset, font, and Core Web Vitals tuning for fast mobile loads.",
    },
    {
      id: "maintenance",
      name: "Extended maintenance",
      price: 2500,
      extraMinDays: 0,
      extraMaxDays: 0,
      description: "Ongoing updates, checks, and support after launch.",
    },
    {
      id: "ecommerce-catalogue",
      name: "E-commerce catalogue setup",
      price: 3000,
      extraMinDays: 3,
      extraMaxDays: 6,
      description: "Structured product catalogue setup ready for online enquiries or orders.",
    },
  ],
} as const;

export const FOUNDERS = [
  {
    name: "Jay",
    // TODO: Jay to add full surname if desired
    role: "Founder · Creative Director & Lead Developer",
    note: "Leads design direction, frontend architecture, and build quality — directly with you, 1:1.",
    // TODO: Jay to add optional portrait at /public/images/founders/jay.webp
    image: "" as string,
  },
  {
    name: "Saurav Vaghela",
    role: "Co-Founder · Digital Growth & SEO Lead",
    note: "Leads search visibility, Google Maps ranking, paid ads, and conversion strategy — directly with you, 1:1.",
    // TODO: Jay to add optional portrait at /public/images/founders/saurav.webp
    image: "" as string,
  },
] as const;

export const TESTIMONIALS = [
  {
    id: "quote-1",
    // TODO: Jay to paste exact verbatim client quote #1 from current studionexivo.com
    quote: "",
    // TODO: Jay to add client name only with permission
    author: "",
    context: "",
  },
  {
    id: "quote-2",
    // TODO: Jay to paste exact verbatim client quote #2 from current studionexivo.com
    quote: "",
    // TODO: Jay to add client name only with permission
    author: "",
    context: "",
  },
  {
    id: "quote-3",
    // TODO: Jay to paste exact verbatim client quote #3 from current studionexivo.com
    quote: "",
    // TODO: Jay to add client name only with permission
    author: "",
    context: "",
  },
] as const;
