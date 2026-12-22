/**
 * Single source of truth for Studio Nexivo business facts, packages, pricing, and copy.
 * Prices, packages, quotes, and URLs synced with studionexivo.com.
 */

export const SITE = {
  name: "Studio Nexivo",
  shortName: "Nexivo",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.studionexivo.com",
  seoTitle: "Studio Nexivo | Web Design & SEO Agency in Ahmedabad",
  tagline: "Crafting digital presence that connects.",
  description:
    "Web design, SEO and Google & Meta Ads studio in Ahmedabad, India and the UK. Fast websites from ₹7,000, built 1:1 with the founders.",
  location: {
    city: "Ahmedabad",
    region: "Gujarat",
    country: "India",
    countryCode: "IN",
    // TODO: Jay to confirm exact street address / postal code if desired for LocalBusiness JSON-LD
    streetAddress: "",
    postalCode: "",
  },
  openingHours: "Mo-Sa 10:00-19:00" as string,
  hoursDisplay: "Monday to Saturday, 10 AM to 7 PM IST",
  locationDisplay: "Ahmedabad, India & the UK",
  // Same Google Search Console verification as the old site, so verification is never lost
  googleSiteVerification: "hlSMwYjssYtebRyNofidgcSSmDvGKe9-UN9i2HJmigk",
  // Google Tag Manager container from the old site. GA4 (G-0CZB6VMWHG) fires inside it,
  // so it is NOT loaded separately here (the old site loaded it twice and double-counted).
  gtmId: "GTM-N64DNR9D",
  productionHosts: ["studionexivo.com", "www.studionexivo.com"],
  // Google Sheet that collects enquiries (same Apps Script web app as the old site)
  leadSheetUrl:
    process.env.NEXT_PUBLIC_GOOGLE_SHEET_URL ||
    "https://script.google.com/macros/s/AKfycbzZe-yxYcEQs7yfglDP50Xt39cOEsidILQQXJhwzr_vy4SgNJvBbR76_QAUQPFG7EOOlA/exec",
  contact: {
    whatsappDisplay: "+91 97244 70737",
    whatsappNumber: "919724470737",
    email: "studio.nexivo@gmail.com",
    instagramHandle: "@studio.nexivo",
    instagramUrl: "https://instagram.com/studio.nexivo",
  },
  logoPath: "/images/logo.png",
  // Web3Forms access key: emails every enquiry to studio.nexivo@gmail.com.
  // Public by design (it ships in the page code and can only deliver to that inbox).
  web3FormsKey:
    process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "f69b756f-58c0-4a18-99ee-67135cd61299",
  // TODO: Jay to choose privacy-friendly analytics provider (vercel | plausible | umami | none)
  analyticsProvider: "none" as "vercel" | "plausible" | "umami" | "none",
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
  { label: "Website Development", href: "/services/website-development", blurb: "Fast, mobile-first business sites and stores", price: "From ₹7,000" },
  { label: "SEO & Google Maps", href: "/services/seo", blurb: "Get found in Google search and Maps near you", price: "From ₹6,999/mo" },
  { label: "Google & Meta Ads", href: "/services/ads-management", blurb: "Paid campaigns that bring in enquiries", price: "From ₹9,999/mo" },
  { label: "Social Media Marketing", href: "/services/social-media", blurb: "Instagram and Facebook posts, reels and grids", price: "From ₹7,499/mo" },
  { label: "Digital Marketing", href: "/services/digital-marketing", blurb: "Strategy, funnels and conversion improvements", price: "From ₹8,999/mo" },
  { label: "Content Creation", href: "/services/content-creation", blurb: "Website copy, ad banners and video scripts", price: "From ₹4,999" },
] as const;

export const HERO = {
  eyebrow: "Ahmedabad, India & the UK — 1:1 with the founders",
  headlineLines: [
    "Websites that do the",
    "selling before you",
    "say a word.",
  ],
  support:
    "Fast, custom React websites, SEO, and paid ads built directly with founders in India & the UK — tailored to grow real enquiries.",
  primaryCta: "Get free estimate",
  secondaryCta: "Chat on WhatsApp",
  whatsappMessage:
    "Hi Studio Nexivo, I'd like to discuss a website or digital growth project.",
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
    icon: "code" | "trending" | "target" | "search" | "share" | "pen";
    highlights?: string[];
  }[];
}[] = [
  {
    key: "development",
    label: "Development",
    items: [
      {
        id: "website-development",
        title: "Website Development",
        subtitle: "Fast React & Vite builds",
        priceLabel: "From ₹7,000",
        icon: "code",
        highlights: [
          "Business sites",
          "E-commerce stores",
          "Redesigns from ₹8,000",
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
        title: "Digital Marketing",
        subtitle: "Funnel strategy & revenue CRO",
        priceLabel: "From ₹8,999/mo",
        icon: "trending",
      },
      {
        id: "google-meta-ads",
        title: "Google & Meta Ads",
        subtitle: "Paid campaigns built for enquiries",
        priceLabel: "From ₹9,999/mo",
        icon: "target",
      },
    ],
  },
  {
    key: "seo",
    label: "SEO & Branding",
    items: [
      {
        id: "seo-maps",
        title: "SEO & Maps Ranking",
        subtitle: "Local & national search visibility (~14d setup)",
        priceLabel: "From ₹6,999/mo",
        icon: "search",
      },
      {
        id: "social-media-marketing",
        title: "Social Media Marketing",
        subtitle: "Instagram reels & grid management (~7d setup)",
        priceLabel: "From ₹7,499/mo",
        icon: "share",
      },
      {
        id: "content-creation",
        title: "Content Creation",
        subtitle: "High-converting copywriting & banners",
        priceLabel: "From ₹4,999",
        icon: "pen",
      },
    ],
  },
];

export const SERVICES = {
  web: {
    label: "Development",
    items: [
      {
        id: "website-development",
        title: "Website Development",
        summary:
          "Fast React & Vite builds — business sites, e-commerce stores, and redesigns.",
        tag: "01",
        startingPrice: "From ₹7,000",
      },
    ] satisfies ServiceItem[],
  },
  marketing: {
    label: "Marketing & Growth",
    items: [
      {
        id: "digital-marketing",
        title: "Digital Marketing",
        summary: "Funnel strategy & revenue CRO.",
        tag: "02",
        startingPrice: "From ₹8,999/mo",
      },
      {
        id: "google-meta-ads",
        title: "Google & Meta Ads",
        summary: "Paid campaigns built for enquiries.",
        tag: "03",
        startingPrice: "From ₹9,999/mo",
      },
      {
        id: "seo-maps",
        title: "SEO & Maps Ranking",
        summary: "Local & national search visibility.",
        tag: "04",
        startingPrice: "From ₹6,999/mo",
      },
      {
        id: "social-media-marketing",
        title: "Social Media Marketing",
        summary: "Instagram reels & grid management.",
        tag: "05",
        startingPrice: "From ₹7,499/mo",
      },
      {
        id: "content-creation",
        title: "Content Creation",
        summary: "High-converting copywriting & banners.",
        tag: "06",
        startingPrice: "From ₹4,999",
      },
    ] satisfies ServiceItem[],
  },
} as const;

export const JOURNEY = {
  eyebrow: "How we work",
  title: "Six clear steps from first chat to steady growth.",
  deliveryWindow: {
    minDays: 10,
    maxDays: 21,
    label: "10 to 21 days typical delivery",
  },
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
    category: "Cinematic videography platform",
    summary:
      "A fast portfolio website for a videography studio, built to show their work and bring in shoot enquiries.",
    image: "/images/work/reel-crafterr.webp" as string,
    liveUrl: "https://www.reelcrafterr.in",
  },
  {
    slug: "shri-radhey-book-depot",
    name: "Shri Radhey Book Depot",
    category: "Online store with stock ledger",
    summary:
      "An online bookstore catalogue paired with a stock ledger to keep inventory and retail orders organised.",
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
    liveUrl: "https://nailsbyshalvi.netlify.app",
  },
] as const;

export type EstimatorPackage = {
  id: string;
  name: string;
  price: number;
  priceLabel: string;
  isMonthly?: boolean;
  isCustom?: boolean;
  popular?: boolean;
  minDays: number;
  maxDays: number;
  bestFor: string;
  description: string;
  features: string[];
};

export const ESTIMATOR = {
  // Exact packages & pricing from studionexivo.com
  packages: [
    {
      id: "starter",
      name: "Starter Website",
      price: 7000,
      priceLabel: "₹7,000",
      minDays: 10,
      maxDays: 14,
      bestFor: "Single shop or local business",
      description:
        "4 static pages, mobile-responsive layout, WhatsApp click-to-chat button, Google Maps + contact info, and 1 revision round.",
      features: [
        "4 static pages",
        "Mobile-responsive layout",
        "WhatsApp click-to-chat button",
        "Google Maps + contact info",
        "1 round of revisions",
      ],
    },
    {
      id: "standard",
      name: "Standard Website",
      price: 12000,
      priceLabel: "₹12,000",
      popular: true,
      minDays: 14,
      maxDays: 21,
      bestFor: "Clinics, pharmacies & growing brands",
      description:
        "Everything in Starter + 1–2 dynamic pages, services & pricing showcase, SEO-friendly structure, 2 revisions, and 1 month free support.",
      features: [
        "Everything in Starter",
        "1–2 dynamic pages",
        "Services & pricing showcase",
        "SEO-friendly structure",
        "2 rounds of revisions",
        "1 month free post-launch support",
      ],
    },
    {
      id: "redesign",
      name: "Website Redesign",
      price: 8000,
      priceLabel: "From ₹8,000",
      minDays: 10,
      maxDays: 18,
      bestFor: "Replacing slow or dated websites",
      description:
        "Modern React rebuild focused on speed, clear mobile UX, SEO basics, and stronger enquiries.",
      features: [
        "Modern mobile-first UI rebuild",
        "Speed & Core Web Vitals pass",
        "SEO-friendly structure",
        "WhatsApp CTA integration",
      ],
    },
    {
      id: "complete-ecommerce",
      name: "Complete / E-Commerce",
      price: 0,
      priceLabel: "Custom scope",
      isCustom: true,
      minDays: 14,
      maxDays: 21,
      bestFor: "Businesses ready to sell online",
      description:
        "Full dynamic website, shopping cart + payment gateway integration, product catalogue setup, priority support, and 3 months free maintenance.",
      features: [
        "Everything in Standard",
        "Full dynamic website",
        "Shopping cart + payment gateway",
        "Product catalogue setup",
        "Priority technical support",
        "3 months free maintenance",
      ],
    },
    {
      id: "seo-boost",
      name: "SEO & Maps Ranking",
      price: 6999,
      priceLabel: "₹6,999/mo",
      isMonthly: true,
      minDays: 14,
      maxDays: 14,
      bestFor: "Local & national search visibility",
      description:
        "Google Business Profile optimisation and local \"near me\" + organic search SEO (~14-day setup).",
      features: [
        "Google Business Profile & Maps",
        "Local & national SEO setup",
        "On-page keyword structure",
        "~14-day initial setup",
      ],
    },
    {
      id: "digital-marketing",
      name: "Digital Marketing",
      price: 8999,
      priceLabel: "₹8,999/mo",
      isMonthly: true,
      minDays: 7,
      maxDays: 14,
      bestFor: "Funnels & conversion growth",
      description:
        "Sales funnel strategy, conversion rate optimisation (CRO), and automated lead triggers.",
      features: [
        "Funnel & conversion strategy",
        "Revenue CRO recommendations",
        "Lead capture optimisation",
      ],
    },
    {
      id: "google-meta-ads",
      name: "Google & Meta Ads",
      price: 9999,
      priceLabel: "₹9,999/mo",
      isMonthly: true,
      minDays: 7,
      maxDays: 14,
      bestFor: "Paid campaigns built for enquiries",
      description:
        "Targeted Search, Instagram, and Facebook ad campaigns built for qualified enquiries.",
      features: [
        "Google Search & Meta campaigns",
        "Audience targeting & funnels",
        "ROAS & enquiry tracking",
      ],
    },
    {
      id: "social-media",
      name: "Social Media Pack",
      price: 7499,
      priceLabel: "₹7,499/mo",
      isMonthly: true,
      minDays: 7,
      maxDays: 7,
      bestFor: "Instagram reels & grid management",
      description:
        "Content calendars, reel strategies, visual grids, and community engagement (~7-day setup).",
      features: [
        "Content calendar & reel ideas",
        "Visual grid management",
        "~7-day initial setup",
      ],
    },
  ] satisfies EstimatorPackage[],
  addOns: [
    {
      id: "cms",
      name: "CMS integration",
      price: 2000,
      extraMinDays: 1,
      extraMaxDays: 2,
      description: "Edit text, sections, and updates yourself without touching code.",
    },
    {
      id: "speed",
      name: "Speed optimisation pass",
      price: 1500,
      extraMinDays: 0,
      extraMaxDays: 1,
      description: "Extra asset, font, and Core Web Vitals tuning targeting 95+ Lighthouse.",
    },
    {
      id: "maintenance",
      name: "Extended maintenance (1 month)",
      price: 2500,
      extraMinDays: 0,
      extraMaxDays: 0,
      description: "Ongoing updates, checks, and support after launch (₹2,500/month).",
    },
    {
      id: "ecommerce-catalogue",
      name: "E-commerce product catalogue setup",
      price: 3000,
      extraMinDays: 3,
      extraMaxDays: 6,
      description: "Structured product catalogue setup ready for online enquiries or orders.",
    },
  ],
  standaloneContent: {
    name: "Content Creation",
    priceLabel: "From ₹4,999",
    note: "Copywriting, ad graphics, and short-form video scripts.",
  },
} as const;

export const FOUNDERS = [
  {
    name: "Jay Parmar",
    locationHead: "India Head",
    role: "Founder · Creative Director & Lead Developer",
    note: "Leads design direction, frontend architecture, and build quality — directly with you, 1:1.",
    image: "/images/founders/jay.webp" as string,
  },
  {
    name: "Saurav Vaghela",
    locationHead: "UK Head",
    role: "Co-Founder · Digital Growth & SEO Lead",
    note: "Leads search visibility, Google Maps ranking, paid ads, and conversion strategy — directly with you, 1:1.",
    image: "/images/founders/saurav.webp" as string,
  },
] as const;

/**
 * Only real, client-approved quotes go here, word for word. Leave the list empty
 * and the reviews section stays hidden. Never invent or reword a client quote.
 */
export const TESTIMONIALS: readonly { id: string; quote: string; author: string; context: string }[] = [];

export const FAQS = [
  {
    q: "How much does a website cost at Studio Nexivo?",
    a: "Starter websites start at ₹7,000 (4 static pages, mobile-responsive, WhatsApp button, Google Maps). The Standard package is ₹12,000 (adds dynamic pages, SEO-friendly structure, 2 revision rounds, and 1 month free support). Website redesigns start from ₹8,000, and Complete E-Commerce stores are custom-scoped based on catalogue size.",
  },
  {
    q: "What are your SEO, ads, and marketing prices?",
    a: "SEO & Google Maps ranking starts at ₹6,999/month, Social Media Marketing starts at ₹7,499/month, Digital Marketing & Growth Strategy starts at ₹8,999/month, Google & Meta Ads start at ₹9,999/month, and Content Creation starts at ₹4,999.",
  },
  {
    q: "What optional add-ons are available?",
    a: "You can add CMS integration (+₹2,000), a Speed Optimisation pass targeting 95+ Lighthouse (+₹1,500), 1-month Extended Maintenance (+₹2,500/month), or E-commerce product catalogue setup (+₹3,000).",
  },
  {
    q: "How long does it take to launch a website?",
    a: "Most Studio Nexivo projects ship within 10 to 21 days depending on scope, content readiness, and add-ons. Larger catalogues or custom e-commerce scopes can take longer (~30 days max).",
  },
  {
    q: "Where is Studio Nexivo based and who do I work with?",
    a: "Studio Nexivo is based in Ahmedabad, Gujarat, India (Jay Parmar, India Head), with Saurav Vaghela (UK Head) working from the UK. Every client works 1:1 directly with the founders — no account managers or junior handoffs.",
  },
  {
    q: "How do I get started or request a free estimate?",
    a: "Use the free project estimate planner on this page to select your package and add-ons and send it directly to WhatsApp (+91 97244 70737), run the free PageSpeed website audit, email studio.nexivo@gmail.com, or book a consultation at /book.",
  },
] as const;
