export type ServiceSlug =
  | "website-development"
  | "digital-marketing"
  | "seo"
  | "social-media"
  | "content-creation"
  | "ads-management";

export type ServicePageData = {
  slug: ServiceSlug;
  category: string;
  title: string;
  seoTitle: string;
  tagline: string;
  listPriceLabel: string;
  priceLabel: string;
  setupLabel: string;
  description: string;
  deliverables: string[];
  bestFor: string[];
  ctaLabel: string;
  accent: "accent" | "sky" | "spark";
  underTheHood?: string[];
};

export const SERVICE_PAGES: ServicePageData[] = [
  {
    slug: "website-development",
    category: "Websites",
    title: "Website Development",
    seoTitle: "Website Development in Ahmedabad | Fast Mobile-First Websites",
    tagline: "Fast-loading sites built to bring more calls and enquiries.",
    listPriceLabel: "₹12,999",
    priceLabel: "From ₹8,999",
    setupLabel: "10–21 days typical delivery",
    description:
      "We build clean, mobile-first websites that open fast on Indian mobile networks and make it effortless for customers to call, message on WhatsApp, or order online — with zero bloated templates.",
    deliverables: [
      "Starter (₹8,999, list ₹12,999): 4–5 pages, WhatsApp button, Google Maps + free Google Business Profile setup",
      "Standard (₹13,999, list ₹19,999): dynamic site, up to 10 pages, basic SEO setup",
      "Redesign (₹9,999+, list ₹14,999+) & E-commerce (₹24,999, list ₹34,999 — up to 50 products, Razorpay/UPI, COD)",
      "Start with ₹999 token, ₹3,000 after homepage design approval, rest on launch day",
      "Domain in your name + Year 1 hosting included (Care Plan ₹4,999/year after Year 1)",
    ],
    bestFor: [
      "Local businesses & retail stores",
      "Clinics, salons & service studios",
      "Brands upgrading slow, outdated sites",
    ],
    ctaLabel: "Plan my website",
    accent: "accent",
    underTheHood: [
      "Built on modern React / Next.js with static prerendering where possible for minimal load time.",
      "Self-hosted web fonts, compressed image layouts, semantic HTML, sitemap, and structured data markup.",
      "Clean, easy-to-update content setup available as an optional add-on (+₹2,000).",
    ],
  },
  {
    slug: "digital-marketing",
    category: "Marketing & Ads",
    title: "Digital Bundle (SEO + Maps + Social)",
    seoTitle: "Digital Marketing Bundle in Ahmedabad | SEO, Maps & Social",
    tagline: "SEO + Google Maps + Social media handled under one plan.",
    listPriceLabel: "₹24,999/mo",
    priceLabel: "₹16,999/mo",
    setupLabel: "Paid monthly in advance",
    description:
      "One steady monthly growth plan combining local Google search visibility, Google Maps management, and consistent Instagram & Facebook content — so buyers find you, trust you, and message you.",
    deliverables: [
      "Local SEO + Google Maps management",
      "12 social posts + 4 Reels every month (Instagram + Facebook)",
      "Clear website & offer recommendations for more enquiries",
      "Direct monthly review with Jay & Saurav",
    ],
    bestFor: [
      "Local businesses wanting all-in-one online growth",
      "Brands getting views but not enough calls/messages",
      "Founders who prefer one direct team over 3 vendors",
    ],
    ctaLabel: "Start Digital Bundle",
    accent: "sky",
  },
  {
    slug: "seo",
    category: "SEO & Content",
    title: "SEO + Maps (Local Growth)",
    seoTitle: "SEO & Google Maps Ranking in Ahmedabad | Local Growth",
    tagline: "Show up when nearby buyers search what you sell.",
    listPriceLabel: "₹14,999/mo",
    priceLabel: "₹9,999/mo",
    setupLabel: "Min. 3 months · Maps-only ₹4,999/mo",
    description:
      "Help ready-to-buy customers find your business on Google and Google Maps. We optimise your Google Business Profile, page structure, and local relevance signals across Ahmedabad, Gujarat, India, and London.",
    deliverables: [
      "Google Business Profile optimisation & weekly updates (standalone Maps plan: ₹4,999/mo, list ₹6,999/mo)",
      "On-page titles, headings, local keywords & clear page layout",
      "Fast-loading mobile checks & clean Google indexing setup",
      "Minimum 3-month commitment for steady organic progress",
    ],
    bestFor: [
      "Local shops, clinics & studios needing calls & walk-ins",
      "Service businesses targeting city & regional searches",
      "Brands lowering dependence on paid ads over time",
    ],
    ctaLabel: "Rank on Google & Maps",
    accent: "spark",
  },
  {
    slug: "social-media",
    category: "SEO & Content",
    title: "Social Media Management",
    seoTitle: "Social Media Management in Ahmedabad | 12 Posts + 4 Reels",
    tagline: "12 posts + 4 Reels monthly on Instagram & Facebook.",
    listPriceLabel: "₹14,999/mo",
    priceLabel: "₹9,999/mo",
    setupLabel: "Paid monthly in advance",
    description:
      "Stay active and recognisable without spending evenings designing posts. We handle your monthly calendar, 12 posts, 4 Reels, captions, and posting across Instagram and Facebook.",
    deliverables: [
      "12 custom static/carousel posts per month",
      "4 short-form Reels per month",
      "Captions written to drive calls & DMs",
      "Scheduled across Instagram and Facebook",
    ],
    bestFor: [
      "Salons, studios, retail stores & clinics",
      "Local businesses building trust on Instagram",
      "Founders with no time to plan content",
    ],
    ctaLabel: "Upgrade my feed",
    accent: "spark",
  },
  {
    slug: "content-creation",
    category: "SEO & Content",
    title: "Content Creation",
    seoTitle: "Content Creation & Copywriting | Studio Nexivo",
    tagline: "Clear copy, ad graphics, and reel scripts built to get replies.",
    listPriceLabel: "₹9,999/mo",
    priceLabel: "₹6,999/mo",
    setupLabel: "Paid monthly in advance",
    description:
      "Words and visuals written for real customers — not filler jargon. Get sharp page copy, promotional banners, captions, and short-form video scripts matched to your brand.",
    deliverables: [
      "Plain-English website & offer copywriting",
      "Promotional banners & ad graphics",
      "Short-form Instagram Reel scripts & hooks",
      "Consistent brand tone across channels",
    ],
    bestFor: [
      "New websites needing sharp, simple copy",
      "Brands running ads that need fresh creatives",
      "Businesses refreshing their online voice",
    ],
    ctaLabel: "Order content plan",
    accent: "spark",
  },
  {
    slug: "ads-management",
    category: "Marketing & Ads",
    title: "Ads Management (1 platform)",
    seoTitle: "Google & Meta Ads Management in Ahmedabad",
    tagline: "Targeted campaigns built for calls and WhatsApp enquiries.",
    listPriceLabel: "₹14,999/mo",
    priceLabel: "₹9,999/mo",
    setupLabel: "1 platform · Ad spend extra",
    description:
      "Focused lead campaigns on either Google Search or Meta (Instagram & Facebook). Ad spend is paid directly by you to Google or Meta so you always keep full billing control and transparency.",
    deliverables: [
      "Campaign setup on 1 platform (Google OR Meta)",
      "Audience targeting, location setup & ad copy",
      "Call, form & WhatsApp enquiry tracking",
      "Weekly tuning — ad spend paid directly to Google/Meta",
    ],
    bestFor: [
      "Businesses wanting enquiries right away",
      "Clinics, local services & e-commerce stores",
      "Brands targeting India or London customers",
    ],
    ctaLabel: "Launch ad campaign",
    accent: "sky",
  },
];

export type BlogPostData = {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedAt: string;
  summary: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
};

export const BLOG_POSTS: BlogPostData[] = [
  {
    slug: "how-to-create-google-business-profile-without-office",
    title: "How to Create a Google Business Profile Without a Physical Office",
    category: "Local SEO",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    summary:
      "Service-area businesses can rank on Google Maps legally without publishing a home address. Here is the exact setup checklist.",
    sections: [
      {
        heading: "Choose a Service-Area Business setup",
        paragraphs: [
          "If you travel to customers or operate online without walk-in visitors, Google lets you hide your street address and list the cities or neighbourhoods you serve instead.",
        ],
        bullets: [
          "Select 'No' when asked if customers can visit your location.",
          "Add up to 20 realistic service areas (for example, Ahmedabad and surrounding zones).",
          "Keep your business name clean — avoid stuffing extra keywords that trigger suspensions.",
        ],
      },
      {
        heading: "Verify and complete every trust signal",
        paragraphs: [
          "Complete profiles win more calls and map clicks. Once Google verifies your listing (often via video verification), fill out every field accurately.",
        ],
        bullets: [
          "Pick the most accurate primary category first, then relevant secondary categories.",
          "Add your website link, WhatsApp/phone number, working hours, and real service descriptions.",
          "Collect genuine client reviews consistently and reply to each one.",
        ],
      },
    ],
  },
  {
    slug: "why-fast-react-websites-outperform-wordpress",
    title: "Why Fast Custom Websites Outperform Heavy WordPress Templates",
    category: "Web Development",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    summary:
      "On mid-range Android phones, every extra second costs real calls and enquiries. Here is why lean custom websites win more customers.",
    sections: [
      {
        heading: "Speed directly brings more enquiries",
        paragraphs: [
          "Heavy page builders load dozens of unused styles, plugins, and scripts before your headline even appears. Visitors hit back to Google before seeing your offer.",
        ],
        bullets: [
          "Clean custom builds ship only what the page actually needs.",
          "Pages open fast even on 4G mobile data and mid-range phones.",
          "Smoother loading and stable layouts also help you rank better on Google.",
        ],
      },
      {
        heading: "Less maintenance, sharper brand identity",
        paragraphs: [
          "Instead of juggling plugin conflicts and constant security patches, a lean codebase stays predictable, reliable, and shaped strictly around your business.",
        ],
      },
    ],
  },
  {
    slug: "top-local-seo-tactics-google-maps-ranking",
    title: "Top Local SEO Tactics for Higher Google Maps Ranking",
    category: "SEO & Maps",
    readTime: "5 min read",
    publishedAt: "2026-12-20",
    summary:
      "Practical steps Ahmedabad and UK local businesses can take to appear more often in Google Maps search results.",
    sections: [
      {
        heading: "Align your website with your Google Business Profile",
        paragraphs: [
          "Google cross-checks your profile against your website. Clear location signals, matching contact details, and dedicated service pages reinforce relevance.",
        ],
        bullets: [
          "Keep Name, Address/Area, and Phone consistent across your site and profiles.",
          "Add structured local business details so Google clearly understands what you offer.",
          "Create focused pages for each core service rather than cramming everything onto one vague page.",
        ],
      },
      {
        heading: "Build real local trust over time",
        paragraphs: [
          "Fresh project photos, accurate business hours, regular Google updates, and steady, authentic reviews signal that your business is active and trustworthy.",
        ],
      },
    ],
  },
  {
    slug: "how-google-meta-ads-drive-instant-high-roas-client-acquisition",
    title: "How Google & Meta Ads Drive Faster Customer Enquiries",
    category: "Paid Ads",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    summary:
      "SEO builds over months, while focused Google Search and Meta campaigns bring enquiries right away — if the offer and page are clear.",
    sections: [
      {
        heading: "Match intent between channel and landing page",
        paragraphs: [
          "Google Search reaches people actively looking right now; Instagram and Facebook create demand with sharp visuals. Both waste budget if sent to a slow or confusing homepage.",
        ],
        bullets: [
          "Use clear, mobile-first pages with one obvious action (WhatsApp or call).",
          "Track real enquiry clicks and calls — not just raw views.",
          "Adjust audiences and keywords weekly to protect your ad budget.",
        ],
      },
      {
        heading: "Pair paid speed with organic stability",
        paragraphs: [
          "The strongest growth setups run targeted ads for immediate leads while SEO and Google Maps steadily bring free calls month after month.",
        ],
      },
    ],
  },
];
