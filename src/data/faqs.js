import { SITE } from '../config/site';

// General FAQs shown on the Pricing page (and used for its FAQ schema).
export const GENERAL_FAQS = [
  {
    q: 'How fast can my website be launched?',
    a: `Starter websites are usually live in ${SITE.delivery.starter}. Standard websites take ${SITE.delivery.standard}. E-commerce and custom builds are scoped on a call, because timing depends on the catalogue and features.`,
  },
  {
    q: 'Can I update content myself after launch?',
    a: 'Yes. We can add a simple content management system so you can update text, prices, blog posts or products without touching code.',
  },
  {
    q: 'Why do you put WhatsApp at the centre of enquiries?',
    a: 'Most customers in India already use WhatsApp every day, so a one tap chat button is often easier for them than filling in a long form. We still add a normal contact form as well.',
  },
  {
    q: 'Do you manage website hosting and domain setup?',
    a: 'Yes. We handle domain configuration, free SSL setup, and fast hosting on a global CDN.',
  },
  {
    q: 'What are the payment terms?',
    a: '50% advance to start design and development, and the remaining 50% after final review and go-live.',
  },
];
