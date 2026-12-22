// /llms.txt: a plain summary of the studio for AI answer engines, built from the same data as
// the site so prices, services and new blog posts never go out of date.
import { ESTIMATOR, FOUNDERS, SITE, WORK } from "@/content";
import { getPosts, SERVICES_LIST, serviceName } from "@/lib/site-data";

export const dynamic = "force-static";

export function GET() {
  const u = (p: string) => `${SITE.url}${p}`;
  const lines = [
    `# ${SITE.name}`,
    "",
    `> Web design, SEO, Google & Meta Ads and digital marketing studio based in Ahmedabad, Gujarat, India, with a founder in the UK. Clients work directly 1:1 with the two founders.`,
    "",
    `Website: ${SITE.url}`,
    `Email: ${SITE.contact.email}`,
    `WhatsApp: ${SITE.contact.whatsappDisplay}`,
    `Instagram: ${SITE.contact.instagramUrl}`,
    `Hours: ${SITE.hoursDisplay}`,
    "",
    "## Founders",
    ...FOUNDERS.map((f) => `- **${f.name}** (${f.locationHead}): ${f.role}`),
    "",
    "## Services",
    ...SERVICES_LIST.map((s) => `- [${serviceName(s)}](${u(`/services/${s.slug}`)}): ${s.subtitle} ${s.budget}.`),
    "",
    "## Website packages",
    ...ESTIMATOR.packages.map((p) => `- **${p.name}**: ${p.priceLabel}. ${p.description}`),
    "",
    "## Selected work",
    ...WORK.map((w) => `- **${w.name}**${w.liveUrl ? ` (${w.liveUrl})` : ""}: ${w.category}`),
    "",
    "## Blog",
    ...getPosts().map((p) => `- [${p.title}](${u(`/blog/${p.slug}`)})`),
    "",
    "## Key pages",
    `- [Pricing and estimate planner](${u("/pricing")})`,
    `- [Free website audit](${u("/audit")})`,
    `- [Book a consultation](${u("/book")})`,
    `- [Contact](${u("/contact")})`,
    `- [Privacy Policy](${u("/privacy")})`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
