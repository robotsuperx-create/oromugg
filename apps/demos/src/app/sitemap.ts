import type { MetadataRoute } from "next";
import { hostUrl } from "@orom/ui";
import { HREFLANG, LANGS, localize, type SiteI18n } from "@/kit/i18n/core";
import { I18N as OLIVE_EMBER } from "./(olive-ember)/olive-ember/i18n";
import { I18N as BRIGHTSMILE } from "./(brightsmile)/brightsmile/i18n";
import { I18N as HALDEN } from "./(halden)/halden/i18n";
import { I18N as MERIDIAN } from "./(meridian)/meridian/i18n";
import { I18N as NOOR } from "./(noor)/noor/i18n";
import { I18N as VANTAGE } from "./(vantage)/vantage/i18n";
import { I18N as FERRAND } from "./(ferrand)/ferrand/i18n";
import { I18N as HARLOW } from "./(harlow)/harlow/i18n";
import { I18N as ALDER_HOUSE } from "./(alder-house)/alder-house/i18n";
import { I18N as KEYSTONE } from "./(keystone)/keystone/i18n";
import { I18N as FORGE } from "./(forge)/forge/i18n";
import { I18N as CABINET_MOREAU } from "./(cabinet-moreau)/cabinet-moreau/i18n";
import { I18N as MAISON_LUNE } from "./(maison-lune)/maison-lune/i18n";
import { I18N as NORTHGATE } from "./(northgate)/northgate/i18n";
import { I18N as ORBIT } from "./(orbit)/orbit/i18n";
import { I18N as NOVASTEP } from "./(novastep)/novastep/i18n";
import { I18N as SUCRE_ROYALE } from "./(sucre-royale)/sucre-royale/i18n";
import { I18N as VANTOR } from "./(vantor)/vantor/i18n";
import { I18N as LUMIERE_NOIRE } from "./(lumiere-noire)/lumiere-noire/i18n";
import { I18N as ORBIX } from "./(orbix)/orbix/i18n";
import { I18N as HYPERFORGE } from "./(hyperforge)/hyperforge/i18n";
import { ROOMS } from "./(alder-house)/alder-house/data";
import { ARTICLES as BS_ARTICLES, TEAM, TREATMENTS } from "./(brightsmile)/brightsmile/data";
import { ARTICLES as CM_ARTICLES, OFFERS } from "./(cabinet-moreau)/cabinet-moreau/data";
import { CLASSES, COACHES } from "./(forge)/forge/data";
import { AREAS as PRACTICE, INSIGHTS, LAWYERS } from "./(harlow)/harlow/data";
import { KINDS, KIND_LIST, PROJECTS } from "./(keystone)/keystone/data";
import { CATEGORIES, PRODUCTS } from "./(maison-lune)/maison-lune/data";
import { AREAS as NEIGHBORHOODS, HOMES } from "./(northgate)/northgate/data";
import { DOCS, POSTS } from "./(orbit)/orbit/content";
import { MONOLITH, PRODUCTS as HF_PRODUCTS } from "./(hyperforge)/hyperforge/data";
import { INTEGRATIONS } from "./(orbit)/orbit/data";
import { MODELS as VANTOR_MODELS } from "./(vantor)/vantor/data";
import { PRODUCTS as ORBIX_PRODUCTS } from "./(orbix)/orbix/data";

/** Public, indexable pages of each demo site. Account, basket and booking-reference pages are noindex and stay out. */
const PAGES: Record<string, string[]> = {
  "alder-house": ["", "/the-house", "/rooms", "/dining", "/experiences", "/gatherings", "/offers", "/gift-cards", "/getting-here", "/book", "/my-stays", "/contact", "/privacy", "/terms"],
  brightsmile: ["", "/treatments", "/dentists", "/new-patients", "/insurance", "/emergency", "/advice", "/visit", "/book", "/appointments", "/privacy", "/terms"],
  "cabinet-moreau": ["", "/cabinet", "/offres", "/creation", "/honoraires", "/actualites", "/calendrier-fiscal", "/devenir-client", "/rendez-vous", "/contact", "/mentions-legales", "/confidentialite"],
  forge: ["", "/classes", "/schedule", "/coaches", "/membership", "/trial", "/join", "/visit", "/privacy", "/terms"],
  harlow: ["", "/practice", "/attorneys", "/fees", "/insights", "/start", "/contact", "/privacy", "/terms"],
  keystone: ["", "/services", "/projects", "/process", "/about", "/estimate", "/estimate/visit", "/contact", "/privacy", "/terms"],
  "maison-lune": ["", "/shop", "/about", "/help", "/contact", "/privacy", "/terms"],
  northgate: ["", "/homes", "/areas", "/agents", "/sell", "/affordability", "/contact", "/privacy", "/terms"],
  "olive-ember": ["", "/menu", "/order", "/reservations", "/private-dining", "/about", "/visit", "/privacy", "/terms"],
  orbit: ["", "/product", "/pricing", "/integrations", "/docs", "/blog", "/changelog", "/playground", "/security", "/about", "/contact", "/signup", "/privacy", "/terms"],
  // the five cinematic showcase sites: one long home page each, plus contact and legal pages
  meridian: ["", "/contact", "/privacy", "/terms"],
  noor: ["", "/contact", "/privacy", "/terms"],
  halden: ["", "/contact", "/privacy", "/terms"],
  vantage: ["", "/contact", "/privacy", "/terms"],
  ferrand: ["", "/contact", "/privacy", "/terms"],
  // the studio wave: campaign-led sites with their own flows
  novastep: ["", "/customize", "/fit", "/help", "/privacy", "/terms"],
  "sucre-royale": ["", "/collection", "/box", "/cakes", "/visit", "/privacy", "/terms"],
  vantor: ["", "/configure", "/test-drive", "/contact", "/privacy", "/terms"],
  "lumiere-noire": ["", "/collection", "/diagnostic", "/contact", "/privacy", "/terms"],
  orbix: ["", "/shop", "/contact", "/privacy", "/terms"],
  hyperforge: ["", "/gear", "/builder", "/support", "/privacy", "/terms"],
};

/** Detail pages generated from each site's data, mirroring their generateStaticParams. */
const DETAIL: string[] = [
  ...ROOMS.map((r) => `/alder-house/rooms/${r.slug}`),
  ...TREATMENTS.map((t) => `/brightsmile/treatments/${t.slug}`),
  ...TEAM.map((p) => `/brightsmile/dentists/${p.slug}`),
  ...BS_ARTICLES.map((a) => `/brightsmile/advice/${a.slug}`),
  ...OFFERS.map((o) => `/cabinet-moreau/offres/${o.slug}`),
  ...CM_ARTICLES.map((a) => `/cabinet-moreau/actualites/${a.slug}`),
  ...CLASSES.map((c) => `/forge/classes/${c.slug}`),
  ...COACHES.map((c) => `/forge/coaches/${c.slug}`),
  ...PRACTICE.map((a) => `/harlow/practice/${a.slug}`),
  ...LAWYERS.map((l) => `/harlow/attorneys/${l.slug}`),
  ...INSIGHTS.map((p) => `/harlow/insights/${p.slug}`),
  ...KIND_LIST.map((k) => `/keystone/services/${KINDS[k].slug}`),
  ...PROJECTS.map((p) => `/keystone/projects/${p.slug}`),
  ...CATEGORIES.map((c) => `/maison-lune/shop/${c.slug}`),
  ...PRODUCTS.map((p) => `/maison-lune/product/${p.slug}`),
  ...HOMES.map((h) => `/northgate/homes/${h.slug}`),
  ...NEIGHBORHOODS.map((a) => `/northgate/areas/${a.slug}`),
  ...INTEGRATIONS.map((i) => `/orbit/integrations/${i.slug}`),
  ...DOCS.map((d) => `/orbit/docs/${d.slug}`),
  ...POSTS.map((p) => `/orbit/blog/${p.slug}`),
  ...VANTOR_MODELS.map((m) => `/vantor/models/${m.id}`),
  ...ORBIX_PRODUCTS.map((p) => `/orbix/shop/${p.slug}`),
  ...[...HF_PRODUCTS, MONOLITH].map((p) => `/hyperforge/gear/${p.slug}`),
];

const APPS = ["brightsmile", "stride", "dashly", "pennywise", "fieldpro", "supportly"];

/** Sites available in English, French, Arabic and Darija: every page is listed once per language, with hreflang alternates. */
const TRANSLATED: Record<string, SiteI18n> = {
  "olive-ember": OLIVE_EMBER,
  brightsmile: BRIGHTSMILE,
  halden: HALDEN,
  meridian: MERIDIAN,
  noor: NOOR,
  vantage: VANTAGE,
  ferrand: FERRAND,
  harlow: HARLOW,
  "alder-house": ALDER_HOUSE,
  keystone: KEYSTONE,
  forge: FORGE,
  "cabinet-moreau": CABINET_MOREAU,
  "maison-lune": MAISON_LUNE,
  northgate: NORTHGATE,
  orbit: ORBIT,
  novastep: NOVASTEP,
  "sucre-royale": SUCRE_ROYALE,
  vantor: VANTOR,
  "lumiere-noire": LUMIERE_NOIRE,
  orbix: ORBIX,
  hyperforge: HYPERFORGE,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const base = hostUrl("demos");
  /** One entry, or one per language with alternates for a translated site. */
  const entries = (path: string, priority: number): MetadataRoute.Sitemap => {
    const site = TRANSLATED[path.split("/")[1]];
    if (!site) return [{ url: `${base}${path}`, changeFrequency: "monthly", priority }];
    const languages = Object.fromEntries(LANGS.map((l) => [HREFLANG[l], `${base}${localize(site, l, path)}`]));
    return LANGS.map((l) => ({ url: `${base}${localize(site, l, path)}`, changeFrequency: "monthly", priority, alternates: { languages } }));
  };
  const pages = Object.entries(PAGES).flatMap(([site, paths]) => paths.flatMap((p) => entries(`/${site}${p}`, p ? 0.6 : 0.9)));
  const details = DETAIL.flatMap((p) => entries(p, 0.5));
  const apps = APPS.map((a) => ({ url: `${base}/apps/${a}`, changeFrequency: "monthly" as const, priority: 0.7 }));
  // The bare host redirects to the portfolio's work section, so it is not listed.
  return [...pages, ...details, ...apps];
}
