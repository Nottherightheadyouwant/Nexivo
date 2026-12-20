import React from 'react';
import { Code, TrendingUp, Search, Share2, PenTool, Target } from 'lucide-react';

// Service content. Each key is the URL slug: /services/<key>
export const servicesMap = {
  'website-development': {
    id: 'web-dev',
    slug: 'website-development',
    icon: <Code size={36} color="#5DCAA5" />,
    tag: 'Development',
    title: 'Website Development',
    subtitle: 'High-performance React & Vite websites built for fast mobile loading and easy WhatsApp enquiries.',
    fullDesc: 'We build custom, mobile-first websites for local Indian businesses, clinics, pharmacies, and e-commerce brands. By using modern React architecture instead of bloated WordPress templates, your website stays fast on mobile 4G networks across India, giving visitors a smooth experience that turns them into enquiries.',
    deliverables: [
      'Custom React + Vite Architecture (Built for Fast Mobile Loading)',
      'Target of 95+ Google Lighthouse Performance Score',
      'Direct WhatsApp Instant Enquiry Flow & Floating Button',
      'Mobile Responsive & Touch-Optimized Layouts',
      'Free SSL Security, Domain Setup & High-Speed CDN Hosting',
      'Optional CMS so you can edit content yourself (+₹2,000)',
      'Google Analytics & Search Console Setup',
      'On-Page Basic SEO & Meta Tag Optimization'
    ],
    process: [
      { step: 'Phase 01', title: 'Discovery & Wireframing', desc: 'Understanding your business goals, target customer profiles, and defining optimal user flows.' },
      { step: 'Phase 02', title: 'UI/UX Design Mockups', desc: 'Crafting dark-mode, high-converting interfaces with clear calls-to-action.' },
      { step: 'Phase 03', title: 'React Coding & Speed Optimization', desc: 'Developing clean, lightweight React code with zero bloat.' },
      { step: 'Phase 04', title: 'Testing, Launch & Handoff', desc: 'Domain pointing, SSL activation, speed audit, and owner training.' }
    ],
    budget: 'Starts at ₹7,000',
    timeline: 'Starter 10–14 days, Standard 14–21 days',
    faqs: [
      { q: 'Will my website work well on slow mobile internet?', a: 'Yes! Our React & Vite architecture compiles into lightweight static files, so pages stay quick even on slower 4G connections.' },
      { q: 'Can I edit photos and prices myself?', a: 'Yes, with our CMS add-on (+₹2,000). It gives you a simple dashboard to update text, upload images or edit prices without writing code.' }
    ]
  },

  'digital-marketing': {
    id: 'digital-marketing',
    slug: 'digital-marketing',
    icon: <TrendingUp size={36} color="#378ADD" />,
    tag: 'Growth Strategy',
    title: 'Digital Marketing',
    subtitle: 'Comprehensive customer acquisition funnels and conversion rate optimization designed to increase monthly revenue.',
    fullDesc: 'Our digital marketing services focus on one clear metric: revenue growth. We build end-to-end sales funnels, optimize your website conversion flow, and deploy automated lead capture systems that drive qualified customer inquiries directly into your business WhatsApp.',
    deliverables: [
      'Full Customer Acquisition Funnel Strategy',
      'Conversion Rate Optimization (CRO)',
      'Automated Lead Nurturing & WhatsApp Triggers',
      'Landing Page Copywriting & Visual Assets',
      'Weekly Performance & ROI Reporting',
      'Competitor & Local Market Analysis',
      'Customer Lifetime Value (LTV) Optimization',
      'A/B Testing of Offers & Lead Hooks'
    ],
    process: [
      { step: 'Phase 01', title: 'Traffic & Funnel Audit', desc: 'Analyzing existing visitor drop-offs and defining lead generation bottlenecks.' },
      { step: 'Phase 02', title: 'Funnel & Lead Trigger Build', desc: 'Designing high-converting landing pages with direct WhatsApp triggers.' },
      { step: 'Phase 03', title: 'Campaign Execution', desc: 'Driving targeted local traffic to optimized conversion flows.' },
      { step: 'Phase 04', title: 'Optimization & Scaling', desc: 'A/B testing copy, offers, and creative assets for maximum ROI.' }
    ],
    budget: 'Starts at ₹8,999 / mo',
    timeline: 'Ongoing Growth Campaign',
    faqs: [
      { q: 'How do you track sales leads?', a: 'We set up conversion tracking in Google Analytics and your ad accounts, so you can see which pages, ads and campaigns bring in calls, WhatsApp chats and form enquiries. You get a performance report every week.' }
    ]
  },

  'seo': {
    id: 'seo',
    slug: 'seo',
    icon: <Search size={36} color="#5DCAA5" />,
    tag: 'Visibility',
    title: 'SEO (Search Engine Optimization)',
    shortTitle: 'SEO Services',
    subtitle: 'Grow your visibility in Google search and Google Maps "near me" results in your target area.',
    fullDesc: 'Get found by customers actively searching for your services in your city. We optimize your website code, Google Business Profile (GBP), and local citations to place your business at the top of Google search and the Google Maps local pack.',
    deliverables: [
      'Google Business Profile (GBP) Verification & Full Optimization',
      'Local "Near Me" Keyword Targeting',
      'Technical On-Page & Schema Markup SEO',
      'High-Authority Local Citations & Backlink Building',
      'Google Maps Pack Top 3 Ranking Strategy',
      'Monthly Keyword Rank Tracking Reports',
      'Review Generation & Reputation Management',
      'Site Speed & Mobile Usability Optimization'
    ],
    process: [
      { step: 'Phase 01', title: 'Keyword Research', desc: 'Identifying high-volume local buyer search terms in your city.' },
      { step: 'Phase 02', title: 'On-Page & Technical SEO', desc: 'Optimizing titles, meta tags, schema markup, and speed.' },
      { step: 'Phase 03', title: 'Google Maps Optimization', desc: 'Optimizing GBP category setup, photos, geo-tagging, and reviews.' },
      { step: 'Phase 04', title: 'Citation & Link Building', desc: 'Building local directory links and maintaining top positions.' }
    ],
    budget: 'Starts at ₹6,999 / mo',
    timeline: 'Monthly; results build over 60–90 days',
    faqs: [
      { q: 'How long until I see SEO results?', a: 'It depends on your area and how strong your competitors are. Fixes to your Google Business Profile and website can start helping within a few weeks, but local SEO usually takes 2 to 3 months to build up, and no one can promise a fixed position.' }
    ]
  },

  'social-media': {
    id: 'social-media',
    slug: 'social-media',
    icon: <Share2 size={36} color="#378ADD" />,
    tag: 'Branding',
    title: 'Social Media Marketing',
    subtitle: 'Consistent Instagram & Facebook brand management, reel strategies, and community engagement for modern brands.',
    fullDesc: 'Stand out on social media with premium graphics, engaging Reels, and a strategic content calendar that reflects your brand prestige. We manage your Instagram and Facebook presence so you do not have to spend hours creating content.',
    deliverables: [
      'Monthly Content Calendar (Graphics + Reels)',
      'High-Converting Caption Writing & Hashtag Strategy',
      'Brand Grid Aesthetic Design & Custom Templates',
      'Direct Message (DM) & Comment Engagement Strategy',
      'Influencer Collaboration & Campaign Outreach',
      'Monthly Analytics & Audience Growth Reports',
      'Story Designs & Interactive Polls',
      'Profile Bio & Link-in-Bio Optimization'
    ],
    process: [
      { step: 'Phase 01', title: 'Brand Audit & Strategy', desc: 'Defining your visual tone, content pillars, and buyer demographics.' },
      { step: 'Phase 02', title: 'Content Production', desc: 'Designing branded graphics, carousels, and high-impact reel scripts.' },
      { step: 'Phase 03', title: 'Scheduled Publishing', desc: 'Publishing at peak engagement hours automatically.' },
      { step: 'Phase 04', title: 'Engagement & Reporting', desc: 'Interacting with potential clients and tracking follower growth.' }
    ],
    budget: 'Starts at ₹7,499 / mo',
    timeline: 'Monthly Rolling Package',
    faqs: [
      { q: 'Do you create video reels?', a: 'Yes! We write reel scripts, design animated reel templates, and provide direction for high-engagement video reels.' }
    ]
  },

  'content-creation': {
    id: 'content-creation',
    slug: 'content-creation',
    icon: <PenTool size={36} color="#5DCAA5" />,
    tag: 'Creative Assets',
    title: 'Content Creation',
    subtitle: 'High-converting website copywriting, Meta & Google ad graphic banners, promotional video scripts, and visual brand assets.',
    fullDesc: 'Great design needs persuasive content to convert. We craft persuasive website copy, ad creative graphics, promotional video scripts, and brand brochures designed to compel prospects to choose your business over competitors.',
    deliverables: [
      'Persuasive Website & Landing Page Copywriting',
      'Ad Creative Banners (Meta & Google Display Ads)',
      'Short-Form Video Scripts for Reels & Shorts',
      'Digital PDF Brochures & Product Catalogs',
      'Brand Voice & Style Guidelines',
      'High-Resolution Graphic Assets',
      'Email Newsletter Copywriting',
      'Social Media Ad Templates'
    ],
    process: [
      { step: 'Phase 01', title: 'Creative Brief', desc: 'Understanding your product features, customer psychology, and offer hook.' },
      { step: 'Phase 02', title: 'Copy & Visual Drafting', desc: 'Writing compelling headlines and designing banner concepts.' },
      { step: 'Phase 03', title: 'Review & Polishing', desc: 'Refining copy and visual assets based on your feedback.' },
      { step: 'Phase 04', title: 'Final Asset Delivery', desc: 'Delivering export-ready digital files for web and marketing campaigns.' }
    ],
    budget: 'Starts at ₹4,999',
    timeline: '3–5 days turnaround',
    faqs: [
      { q: 'What formats do you deliver content in?', a: 'We deliver copy in editable Google Docs/Word format and graphic assets in high-res PNG, JPG, and Figma/Canva source formats.' }
    ]
  },

  'ads-management': {
    id: 'ads-management',
    slug: 'ads-management',
    icon: <Target size={36} color="#378ADD" />,
    tag: 'Paid Ads',
    title: 'Google Ads & Meta Ads',
    subtitle: 'Laser-targeted Facebook, Instagram, and Google PPC ad campaigns built to bring in leads at a sensible cost.',
    fullDesc: 'Get immediate phone calls and leads using paid advertising. We design, launch, and manage targeted Meta (Instagram & Facebook) ads and Google Search campaigns that put your business directly in front of active buyers in your target area.',
    deliverables: [
      'Google Search PPC Campaign Setup & Management',
      'Meta Ads (Instagram & Facebook Lead Ads & Retargeting)',
      'High-Converting Ad Creatives & Video Copywriting',
      'Custom Conversion Tracking & Meta Pixel Setup',
      'Negative Keyword Exclusions (Prevents Wasted Spend)',
      'Dedicated Campaign ROI & Cost-Per-Lead Dashboard',
      'A/B Testing of Audiences & Demographics',
      'Weekly Budget Optimization Pass'
    ],
    process: [
      { step: 'Phase 01', title: 'Account & Pixel Setup', desc: 'Setting up Google Ads, Meta Pixel, and conversion API tracking.' },
      { step: 'Phase 02', title: 'Creatives & Copy', desc: 'Designing high-CTR ad banners and writing persuasive sales copy.' },
      { step: 'Phase 03', title: 'Campaign Launch', desc: 'Testing multiple audience sets to identify lowest cost-per-lead.' },
      { step: 'Phase 04', title: 'Optimization & Scaling', desc: 'Scaling winning campaigns while turning off underperforming ads.' }
    ],
    budget: 'Starts at ₹9,999 / mo',
    timeline: 'Monthly campaign management',
    faqs: [
      { q: 'How much ad budget do I need?', a: 'We recommend starting with a daily ad budget of ₹300 - ₹500 for local campaigns to test and generate leads quickly.' }
    ]
  }
};

export const serviceSlugs = Object.keys(servicesMap);
