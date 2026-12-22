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
  priceLabel: string;
  setupLabel: string;
  description: string;
  deliverables: string[];
  bestFor: string[];
  ctaLabel: string;
  accent: "accent" | "sky" | "spark";
};

export const SERVICE_PAGES: ServicePageData[] = [
  {
    slug: "website-development",
    category: "Development",
    title: "Website Development",
    seoTitle: "Website Development in Ahmedabad | Fast React & Vite Builds",
    tagline: "Fast React & Vite builds engineered to convert.",
    priceLabel: "From ₹7,000",
    setupLabel: "10–21 days delivery",
    description:
      "We build custom, mobile-first websites with modern React stacks — no bloated templates or sluggish plugins. From 4-page business sites to dynamic service portals and e-commerce stores with WhatsApp click-to-chat built in.",
    deliverables: [
      "Custom mobile-first React / Next.js architecture",
      "Starter (₹7,000), Standard (₹12,000), Redesign (from ₹8,000), or Complete E-Commerce",
      "WhatsApp direct enquiry button & Google Maps setup",
      "SEO-friendly semantic HTML, metadata & sitemap",
      "Optional CMS (+₹2,000) & 95+ Lighthouse speed pass (+₹1,500)",
    ],
    bestFor: [
      "Local businesses & retail stores",
      "Clinics, salons & service studios",
      "Growing brands moving off slow templates",
    ],
    ctaLabel: "Plan my website",
    accent: "accent",
  },
  {
    slug: "digital-marketing",
    category: "Marketing & Ads",
    title: "Digital Marketing",
    seoTitle: "Digital Marketing & Growth Strategy in Ahmedabad",
    tagline: "Funnel strategy & revenue CRO.",
    priceLabel: "From ₹8,999/mo",
    setupLabel: "Strategy in 7–14 days",
    description:
      "Traffic means nothing without enquiries. We map your buyer journey, tighten landing-page messaging, remove conversion leaks, and connect your website, SEO, ads, and WhatsApp follow-ups into one measurable growth funnel.",
    deliverables: [
      "End-to-end funnel & conversion rate audit",
      "Landing-page messaging & CTA structure",
      "WhatsApp / form lead-trigger setup",
      "Monthly performance review directly with founders",
    ],
    bestFor: [
      "Businesses getting clicks but few enquiries",
      "Brands launching new services or offers",
      "Founders wanting clear growth direction 1:1",
    ],
    ctaLabel: "Build my funnel",
    accent: "sky",
  },
  {
    slug: "seo",
    category: "SEO & Branding",
    title: "SEO & Maps Ranking",
    seoTitle: "SEO & Google Maps Ranking Agency in Ahmedabad",
    tagline: "Local & national search visibility.",
    priceLabel: "From ₹6,999/mo",
    setupLabel: "~14 days initial setup",
    description:
      "Show up when ready-to-buy customers search your service on Google and Google Maps. We optimise your Google Business Profile, technical site health, on-page structure, and local relevance signals for Ahmedabad, Gujarat, India, and London.",
    deliverables: [
      "Google Business Profile & local Maps optimisation",
      "Technical SEO & Core Web Vitals checks",
      "On-page titles, headings, schema & internal links",
      "Service-area keyword targeting ('near me' & city terms)",
    ],
    bestFor: [
      "Local shops, clinics & studios needing footfall/calls",
      "Service companies targeting city & national search",
      "Brands reducing reliance on paid ads alone",
    ],
    ctaLabel: "Rank my business",
    accent: "spark",
  },
  {
    slug: "social-media",
    category: "SEO & Branding",
    title: "Social Media Marketing",
    seoTitle: "Social Media Marketing & Instagram Management in Ahmedabad",
    tagline: "Instagram reels & grid management.",
    priceLabel: "From ₹7,499/mo",
    setupLabel: "~7 days initial setup",
    description:
      "Stay consistent, sharp, and unmistakable on Instagram and Facebook. We plan content calendars, reel strategies, cohesive visual grids, and engagement habits tailored to support your website and ad campaigns.",
    deliverables: [
      "Monthly content calendar & reel ideas",
      "Cohesive visual grid direction & post layouts",
      "Caption copywriting with clear conversion hooks",
      "Active alignment with active offers & campaigns",
    ],
    bestFor: [
      "Consumer brands, salons & studios",
      "Local businesses building trust on Instagram",
      "Founders without time to plan daily posts",
    ],
    ctaLabel: "Upgrade my feed",
    accent: "spark",
  },
  {
    slug: "content-creation",
    category: "SEO & Branding",
    title: "Content Creation",
    seoTitle: "Content Creation, Copywriting & Ad Creatives | Studio Nexivo",
    tagline: "High-converting copywriting & banners.",
    priceLabel: "From ₹4,999",
    setupLabel: "3–5 days turnaround",
    description:
      "Words and visuals built to stop the scroll and drive action. From landing-page copy and promotional banners to short-form reel scripts designed specifically for Indian and UK buyers.",
    deliverables: [
      "Conversion-focused web & landing-page copy",
      "Static ad banners & promotional graphics",
      "Short-form Instagram reel scripts & hooks",
      "Brand-aligned messaging consistent with your logo",
    ],
    bestFor: [
      "New websites needing sharp messaging",
      "Paid ad campaigns needing fresh creatives",
      "Brands refreshing their visual voice",
    ],
    ctaLabel: "Order content pack",
    accent: "spark",
  },
  {
    slug: "ads-management",
    category: "Marketing & Ads",
    title: "Google & Meta Ads",
    seoTitle: "Google & Meta Ads Management Agency in Ahmedabad",
    tagline: "Paid campaigns built for enquiries.",
    priceLabel: "From ₹9,999/mo",
    setupLabel: "Launch in 7–14 days",
    description:
      "Targeted Google Search PPC and Meta (Instagram & Facebook) lead-generation campaigns engineered around qualified enquiries — never vanity impressions. Paired with clean landing flows and direct WhatsApp or form capture.",
    deliverables: [
      "Google Search PPC & Meta Ads campaign setup",
      "Audience targeting, geo-fencing & ad copy",
      "Conversion & enquiry tracking setup",
      "Ongoing optimisation to protect return on ad spend",
    ],
    bestFor: [
      "Businesses ready to scale inbound leads fast",
      "Clinics, local services & e-commerce stores",
      "Brands targeting India or UK audiences",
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
    title: "Why Fast React Websites Outperform Bloated WordPress Templates",
    category: "Web Development",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    summary:
      "On mid-range Android phones, every extra second costs real enquiries. Here is why custom React builds beat heavy plugin-stacked themes.",
    sections: [
      {
        heading: "Speed directly impacts conversions and SEO",
        paragraphs: [
          "Heavy page builders load dozens of unused stylesheets, scripts, and database queries before your headline even appears. Visitors bounce back to Google before seeing your offer.",
        ],
        bullets: [
          "Clean React/Next.js output ships minimal JavaScript and optimised assets.",
          "Static prerendering delivers near-instant response times over mobile networks.",
          "Better Core Web Vitals (LCP, CLS, TBT) support stronger search rankings.",
        ],
      },
      {
        heading: "Less maintenance, sharper brand identity",
        paragraphs: [
          "Instead of juggling plugin conflicts and constant security patches, a custom codebase stays lean, predictable, and shaped strictly around your brand.",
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
      "Practical steps Ahmedabad and UK local businesses can take to appear in Google's top 3 Map Pack results.",
    sections: [
      {
        heading: "Align your website with your Google Business Profile",
        paragraphs: [
          "Google cross-checks your profile against your website. Clear location signals, matching contact details, and dedicated service pages reinforce relevance.",
        ],
        bullets: [
          "Keep Name, Address/Area, and Phone (NAP) consistent across your site and profiles.",
          "Add structured LocalBusiness and Service schema markup.",
          "Create focused pages for each core service rather than cramming everything onto one vague page.",
        ],
      },
      {
        heading: "Build real local authority over time",
        paragraphs: [
          "Fresh project photos, accurate business hours, regular Google updates, and steady, authentic reviews signal that your business is active and trustworthy.",
        ],
      },
    ],
  },
  {
    slug: "how-google-meta-ads-drive-instant-high-roas-client-acquisition",
    title: "How Google & Meta Ads Drive Instant Client Acquisition",
    category: "Paid Ads",
    readTime: "4 min read",
    publishedAt: "2026-12-20",
    summary:
      "SEO compounds over months, while focused Google Search and Meta campaigns capture demand immediately — if the funnel is wired properly.",
    sections: [
      {
        heading: "Match intent between channel and landing page",
        paragraphs: [
          "Google Search captures people actively looking right now; Meta (Instagram & Facebook) creates demand through sharp creative hooks. Both waste budget if sent to a slow or confusing homepage.",
        ],
        bullets: [
          "Use clear, mobile-first landing sections with a single direct action (WhatsApp or call).",
          "Track real enquiry clicks and form submissions — not just raw impressions.",
          "Refine audiences and negative keywords weekly to protect ad spend.",
        ],
      },
      {
        heading: "Pair paid speed with organic stability",
        paragraphs: [
          "The strongest growth engines run targeted ads for immediate leads while SEO and Google Maps steadily lower acquisition cost month over month.",
        ],
      },
    ],
  },
];
