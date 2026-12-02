export const site = {
  name: "OROM UGG",
  // Replace with the agency's real WhatsApp number in international format, digits only.
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "212600000000",
  email: process.env.NEXT_PUBLIC_EMAIL ?? "hello@oromugg.com",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM ?? "https://instagram.com/",
  tiktok: process.env.NEXT_PUBLIC_TIKTOK ?? "https://tiktok.com/",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://oromugg.com",
};

export function whatsappLink(text: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

/**
 * Live addresses of the portfolio examples. They stay hosted on the studio site;
 * this site only links to them. Set either a base domain (same scheme as the studio:
 * demos.<domain>/<slug>, <saas>.<domain>) or explicit URLs per host.
 * With nothing set, cards show only the "request one like it" button.
 */
const STUDIO_DOMAIN = process.env.NEXT_PUBLIC_STUDIO_DOMAIN;
const DEMOS = process.env.NEXT_PUBLIC_DEMOS_URL || (STUDIO_DOMAIN ? `https://demos.${STUDIO_DOMAIN}` : "");
const SAAS: Record<string, string | undefined> = {
  supportly: process.env.NEXT_PUBLIC_URL_SUPPORTLY || (STUDIO_DOMAIN ? `https://supportly.${STUDIO_DOMAIN}` : undefined),
  clinicflow: process.env.NEXT_PUBLIC_URL_CLINICFLOW || (STUDIO_DOMAIN ? `https://clinicflow.${STUDIO_DOMAIN}` : undefined),
  ledgerly: process.env.NEXT_PUBLIC_URL_LEDGERLY || (STUDIO_DOMAIN ? `https://ledgerly.${STUDIO_DOMAIN}` : undefined),
};

export function demoUrl(demo: string): string | null {
  if (demo in SAAS) return SAAS[demo]?.replace(/\/+$/, "") || null;
  if (!DEMOS) return null;
  const base = DEMOS.replace(/\/+$/, "");
  return demo.startsWith("app-") ? `${base}/apps/${demo.slice(4)}/` : `${base}/${demo}`;
}
