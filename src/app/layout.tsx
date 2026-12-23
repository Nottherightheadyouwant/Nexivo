import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SITE, FOUNDERS, SERVICES, ESTIMATOR, FAQS } from "@/content";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { CustomCursor } from "@/components/motion/CustomCursor";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { MobileDock } from "@/components/layout/MobileDock";
import "./globals.css";

const syne = localFont({
  src: "./fonts/syne-latin.woff2",
  weight: "600 800",
  variable: "--font-syne",
  display: "swap",
});

const plusJakartaSans = localFont({
  src: "./fonts/plus-jakarta-sans-latin.woff2",
  weight: "400 700",
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin.woff2",
  weight: "400 600",
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#070709",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.seoTitle,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "Studio Nexivo",
    "web design agency Ahmedabad",
    "SEO agency Ahmedabad",
    "digital marketing agency Ahmedabad",
    "website development India",
    "e-commerce website development Ahmedabad",
    "Google Maps ranking Ahmedabad",
    "Google Ads agency Ahmedabad",
    "Meta Ads agency India",
    "social media marketing Ahmedabad",
    "React web development agency",
    "web design London India",
    "affordable business website India",
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  alternates: {
    canonical: SITE.url,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE.url,
    siteName: SITE.name,
    title: SITE.seoTitle,
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.seoTitle,
    description: SITE.description,
  },
};

function StructuredData() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE.url}/#website`,
        url: SITE.url,
        name: SITE.name,
        description: SITE.description,
        inLanguage: "en-IN",
        publisher: { "@id": `${SITE.url}/#organization` },
      },
      {
        "@type": "Organization",
        "@id": `${SITE.url}/#organization`,
        name: SITE.name,
        alternateName: ["Nexivo", "Nexivo Digital"],
        url: SITE.url,
        logo: `${SITE.url}${SITE.logoPath}`,
        slogan: SITE.tagline,
        description: SITE.description,
        email: SITE.contact.email,
        telephone: SITE.contact.whatsappDisplay,
        sameAs: [
          SITE.contact.instagramUrl,
          ...(SITE.contact.googleBusinessUrl
            ? [SITE.contact.googleBusinessUrl]
            : []),
          ...(SITE.contact.linkedinUrl ? [SITE.contact.linkedinUrl] : []),
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: SITE.contact.whatsappDisplay,
            email: SITE.contact.email,
            contactType: "sales",
            areaServed: ["IN", "GB"],
            availableLanguage: ["English", "Hindi", "Gujarati"],
          },
        ],
        founder: FOUNDERS.map((founder) => ({
          "@type": "Person",
          name: founder.name,
          jobTitle: `${founder.locationHead} — ${founder.role}`,
        })),
      },
      {
        "@type": ["LocalBusiness", "ProfessionalService"],
        "@id": `${SITE.url}/#localbusiness`,
        name: SITE.name,
        image: `${SITE.url}${SITE.logoPath}`,
        url: SITE.url,
        description: SITE.description,
        email: SITE.contact.email,
        telephone: SITE.contact.whatsappDisplay,
        priceRange: "₹4,999 – ₹39,999",
        openingHours: SITE.openingHoursSchema,
        address: {
          "@type": "PostalAddress",
          addressLocality: SITE.location.city,
          addressRegion: SITE.location.region,
          addressCountry: SITE.location.countryCode,
          ...(SITE.location.streetAddress
            ? { streetAddress: SITE.location.streetAddress }
            : {}),
          ...(SITE.location.postalCode
            ? { postalCode: SITE.location.postalCode }
            : {}),
        },
        areaServed: [
          { "@type": "City", name: "Ahmedabad" },
          { "@type": "State", name: "Gujarat" },
          { "@type": "Country", name: "India" },
          { "@type": "City", name: "London" },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Web Design, SEO & Digital Marketing Services",
          itemListElement: [
            ...ESTIMATOR.packages.map((pkg) => ({
              "@type": "Offer",
              priceCurrency: "INR",
              price: String(pkg.price),
              itemOffered: {
                "@type": "Service",
                name: pkg.name,
                description: pkg.description,
              },
            })),
            ...SERVICES.web.items.concat(SERVICES.marketing.items).map((s) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: s.title,
                description: s.summary,
              },
            })),
          ],
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE.url}/#faq`,
        mainEntity: FAQS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-bg font-sans text-fg antialiased">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <div aria-hidden="true" className="grain-overlay fixed inset-0 z-[60]" />
        <StructuredData />
        <ScrollProgress />
        <SmoothScroll>
          <Header />
          <CustomCursor />
          <main id="main-content">{children}</main>
          <Footer />
          <MobileDock />
        </SmoothScroll>
      </body>
    </html>
  );
}
