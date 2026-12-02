/**
 * One place for the brand, the contact details and every project's address — OROM UGG.
 *
 * Locally (no NEXT_PUBLIC_BASE_DOMAIN) every link points at the dev servers below, so the agency
 * site and all its examples run on one machine. In production set NEXT_PUBLIC_BASE_DOMAIN
 * (e.g. "oromugg.com") and:
 *   agency site → https://oromugg.com
 *   websites    → https://demos.oromugg.com/<slug>
 *   apps        → https://demos.oromugg.com/apps/<app>/
 *   SaaS        → https://<product>.oromugg.com
 * Everything here is self-contained: nothing points at any other site.
 */
export const SITE = {
  ownerName: "OROM UGG",
  location: "Oujda",
  linkedin: "",
  brand: "OROM UGG",
  domain: process.env.NEXT_PUBLIC_BASE_DOMAIN || "localhost",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@oromugg.com",
} as const;

export type Host = "site" | "demos" | "supportly" | "clinicflow" | "ledgerly";

const LOCAL: Record<Host, string> = {
  site: "http://localhost:3000",
  demos: "http://localhost:3200",
  supportly: "http://localhost:3301",
  clinicflow: "http://localhost:3302",
  ledgerly: "http://localhost:3303",
};

const BASE = process.env.NEXT_PUBLIC_BASE_DOMAIN;

/**
 * Explicit addresses win over the domain scheme (useful while each project lives on its own
 * *.vercel.app host). Each variable is read by its literal name so Next can inline it at build time.
 */
const EXPLICIT: Record<Host, string | undefined> = {
  site: process.env.NEXT_PUBLIC_URL_SITE,
  demos: process.env.NEXT_PUBLIC_URL_DEMOS,
  supportly: process.env.NEXT_PUBLIC_URL_SUPPORTLY,
  clinicflow: process.env.NEXT_PUBLIC_URL_CLINICFLOW,
  ledgerly: process.env.NEXT_PUBLIC_URL_LEDGERLY,
};

export function hostUrl(host: Host): string {
  const explicit = EXPLICIT[host];
  if (explicit) return explicit.replace(/\/+$/, "");
  if (!BASE) return LOCAL[host];
  return host === "site" ? `https://${BASE}` : `https://${host}.${BASE}`;
}

const SAAS = new Set<string>(["supportly", "clinicflow", "ledgerly"]);

/** Live address of any example project, by its slug. */
export function demoUrl(slug: string): string {
  if (SAAS.has(slug)) return hostUrl(slug as Host);
  if (slug.startsWith("app-")) return `${hostUrl("demos")}/apps/${slug.slice(4)}/`;
  return `${hostUrl("demos")}/${slug}`;
}

/** The agency site's language for a demo language (the demos say "da" for Darija, the site "ary"). */
export function siteLang(lang?: string): string {
  if (lang === "da") return "ary";
  return lang === "fr" || lang === "ar" || lang === "en" ? lang : "ar";
}

/** Where "Build something like this" sends people: the agency site's contact section. */
export function caseStudyUrl(_slug?: string, lang?: string): string {
  return `${hostUrl("site")}/${siteLang(lang)}#contact`;
}
