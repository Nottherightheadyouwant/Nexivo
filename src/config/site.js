// Single source of truth for business details used across the site.
// Change a detail here and every page, form and schema picks it up.

export const SITE = {
  name: 'Studio Nexivo',
  shortName: 'Nexivo',
  url: 'https://www.studionexivo.com',
  email: 'studio.nexivo@gmail.com',
  phoneDisplay: '+91 97244 70737',
  phoneE164: '+919724470737',
  whatsappNumber: '919724470737',
  instagram: 'https://www.instagram.com/studio.nexivo/',
  city: 'Ahmedabad',
  region: 'Gujarat',
  country: 'IN',
  hoursDisplay: 'Monday to Saturday, 10:00 AM to 7:00 PM IST',
  hoursOpens: '10:00',
  hoursCloses: '19:00',
  delivery: {
    starter: '10–14 days',
    standard: '14–21 days',
    range: '10–21 days',
  },
  ogImage: '/og-image.png',
  brochurePath: '/Nexivo-Services-Brochure-2026.pdf',
};

export function absoluteUrl(path = '/') {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE.url}${path.startsWith('/') ? path : `/${path}`}`;
}

export function whatsappLink(message) {
  const base = `https://wa.me/${SITE.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function openWhatsApp(message) {
  if (typeof window !== 'undefined') {
    window.open(whatsappLink(message), '_blank', 'noopener');
  }
}
