import { notFound } from "next/navigation";
import Link from "@/kit/i18n/client";
import { pick } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { Pic, RingArt } from "../../../Art";
import { Crumbs } from "../../../Crumbs";
import { ASSETS, BASE, COPY, PRODUCTS, bySlug, shot } from "../../../data";
import { I18N } from "../../../i18n";
import { Buy } from "../../../ProductView";

export const dynamicParams = false;
export function generateStaticParams() { return PRODUCTS.map((p) => ({ slug: p.slug })); }

/** What to suggest next to each product. */
const PAIRS: Record<string, string[]> = {
  "halo-case": ["puck-charger", "brick-power-bank", "lens-kit"],
  "puck-charger": ["halo-case", "cord", "arm-mount"],
  "brick-power-bank": ["halo-case", "cord", "pebble-earbuds"],
  "pebble-earbuds": ["puck-charger", "brick-power-bank", "cord"],
  "arm-mount": ["halo-case", "ring", "puck-charger"],
  "lens-kit": ["halo-case", "arm-mount", "brick-power-bank"],
  cord: ["puck-charger", "brick-power-bank", "pebble-earbuds"],
  ring: ["puck-charger", "arm-mount", "brick-power-bank"],
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = bySlug(slug);
  if (!p) return {};
  const desc = (l: "en" | "fr" | "ar" | "da") => `${pick(l, p.kind)}: ${pick(l, p.line)}`;
  const meta = await pageMeta(I18N, `/shop/${slug}`, { title: p.name, description: { en: desc("en"), fr: desc("fr"), ar: desc("ar"), da: desc("da") } });
  return { ...meta, ...(ASSETS && p.shot ? { openGraph: { images: [shot(p.shot)] } } : {}) };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = bySlug((await params).slug);
  if (!p) notFound();
  const { t, money } = await getI18n(I18N);
  const ld = {
    "@context": "https://schema.org", "@type": "Product", name: `Orbix ${p.name}`, description: pick("en", p.line), brand: { "@type": "Brand", name: "Orbix" },
    ...(ASSETS && p.shot ? { image: shot(p.shot) } : {}),
    offers: { "@type": "Offer", price: p.price, priceCurrency: "EUR", availability: "https://schema.org/InStock" },
  };
  const pairs = (PAIRS[p.slug] ?? []).map((s) => bySlug(s)!).filter(Boolean);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="ox-pdp" aria-labelledby="pdp-title">
        <div className="ox-wrap">
          <Crumbs trail={[{ href: BASE, label: t(COPY.home) }, { href: `${BASE}/shop`, label: t(COPY.shop) }, { href: `${BASE}/shop/${p.slug}`, label: p.name }]} />
          <div className="ox-pdp-grid">
            <figure className="ox-pdp-pic" data-shot={p.shot ?? "ring"}>
              <span className="ox-pdp-frame">{p.shot ? <Pic id={p.shot} alt={t(p.alt)} sizes="(max-width: 860px) 100vw, 55vw" eager /> : <RingArt label={t(p.alt)} />}</span>
              <figcaption><b dir="ltr">{p.figure.value}</b> {t(p.figure.label)}</figcaption>
            </figure>
            <div className="ox-pdp-copy">
              <p className="ox-pdp-kind">{t(p.kind)}</p>
              <h1 id="pdp-title">{p.name}</h1>
              <p className="ox-pdp-line">{t(p.line)}</p>
              <Buy p={p} />
              <p className="ox-pdp-long">{t(p.long)}</p>
              <dl className="ox-specs">
                {p.specs.map(([k, v]) => <div key={pick("en", k)}><dt>{t(k)}</dt><dd>{typeof v === "string" ? <bdi dir="ltr">{v}</bdi> : t(v)}</dd></div>)}
                <div><dt>{t({ en: "In the box", fr: "Dans la boîte", ar: "في العلبة", da: "فالكارطونة" })}</dt><dd>{t(p.box)}</dd></div>
              </dl>
            </div>
          </div>
        </div>
      </section>
      <section className="ox-pairs" aria-labelledby="pairs-title">
        <div className="ox-wrap">
          <h2 id="pairs-title">{t({ en: `In orbit with ${p.name}`, fr: `En orbite avec ${p.name}`, ar: `في مدار ${p.name}`, da: `فالمدار مع ${p.name}` })}</h2>
          <ul className="ox-grid ox-grid-3">
            {pairs.map((q) => (
              <li key={q.slug} className="ox-tile">
                <Link href={`${BASE}/shop/${q.slug}`} className="ox-tile-link">
                  <span className="ox-tile-pic">{q.shot ? <Pic id={q.shot} alt={t(q.alt)} sizes="(max-width: 600px) 90vw, 30vw" /> : <RingArt label={t(q.alt)} />}</span>
                  <span className="ox-tile-name">{q.name}</span>
                  <span className="ox-tile-kind">{t(q.kind)}</span>
                  <span className="ox-tile-price">{money(q.price, "EUR")}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
