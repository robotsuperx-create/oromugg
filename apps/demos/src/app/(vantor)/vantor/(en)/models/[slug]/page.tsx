import { notFound } from "next/navigation";
import Link from "@/kit/i18n/client";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { LineCar } from "../../../Car";
import { BASE, MODELS, NAME, W, modelById } from "../../../data";
import { I18N } from "../../../i18n";
import { Figure, Photo } from "../../../parts";

export const dynamicParams = false;
export function generateStaticParams() { return MODELS.map((m) => ({ slug: m.id })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const m = modelById(slug);
  if (!m) return {};
  return pageMeta(I18N, `/models/${slug}`, {
    title: `Vantor ${m.name}`,
    description: { en: `${m.kind.en}. ${m.intro.en}`, fr: `${m.kind.fr}. ${m.intro.fr}`, ar: `${m.kind.ar}. ${m.intro.ar}`, da: `${m.kind.da ?? m.kind.ar}. ${m.intro.da ?? m.intro.ar}` },
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const m = modelById(slug);
  if (!m) notFound();
  const { t, money } = await getI18n(I18N);
  const eur = (v: number) => money(v, "EUR", { maximumFractionDigits: 0 });
  const others = MODELS.filter((x) => x.id !== m.id);
  const ld = { "@context": "https://schema.org", "@type": "Car", name: `Vantor ${m.name}`, brand: { "@type": "Brand", name: NAME }, offers: { "@type": "Offer", price: m.price, priceCurrency: "EUR" } };

  return (
    <div className="vm-model" data-model={m.id}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <header className="vm-model-hero">
        <Photo id={m.hero} alt={t(m.heroAlt)} eager className="vm-model-photo" />
        <div className="vm-model-head">
          <ol className="vm-crumbs" aria-label={t({ en: "Breadcrumb", fr: "Fil d’Ariane", ar: "مسار التنقل", da: "فين كاين" })}>
            <li><Link href={BASE}>{t(W.home)}</Link></li>
            <li><span aria-current="page" dir="ltr">{m.name}</span></li>
          </ol>
          <p className="vm-plate-kind">{t(m.kind)}</p>
          <h1 className="vm-model-name" dir="ltr">{m.name}</h1>
          <p className="vm-model-line">{t(m.line)}</p>
        </div>
      </header>

      <section className="vm-model-intro" aria-labelledby="vm-intro-title">
        <h2 id="vm-intro-title" className="vm-sr">{t({ en: "Overview", fr: "Présentation", ar: "نظرة عامة", da: "نظرة عامة" })}</h2>
        <p className="vm-lede">{t(m.intro)}</p>
        <dl className="vm-figs vm-figs-lg">
          {m.figures.map((f) => <Figure key={f.unit + f.v} v={f.v} unit={f.unit} label={t(f.label)} />)}
        </dl>
        <div className="vm-buy">
          <p>{t(W.from)} <b>{eur(m.price)}</b></p>
          <div className="vm-actions">
            <Link className="vm-btn" href={`${BASE}/configure?model=${m.id}`}>{t({ en: `Configure the ${m.short}`, fr: `Configurer la ${m.short}`, ar: `هيّئ ${m.short}`, da: `ركّب ${m.short}` })}</Link>
            <Link className="vm-btn vm-btn-ghost" href={`${BASE}/test-drive?model=${m.id}`}>{t(W.bookDrive)}</Link>
          </div>
        </div>
      </section>

      <section className="vm-model-line-sec" aria-labelledby="vm-line-title">
        <h2 id="vm-line-title">{t({ en: "The line", fr: "La ligne", ar: "الخط", da: "الخط" })}</h2>
        <LineCar model={m.id} className="vm-line-static" label={t({ en: `Line drawing of the ${m.name}`, fr: `Dessin au trait de la ${m.name}`, ar: `رسم خطّي لسيارة ${m.name}`, da: `رسمة بالخط ديال ${m.name}` })} />
      </section>

      <section className="vm-notes" aria-label={t({ en: "Details", fr: "Détails", ar: "التفاصيل", da: "التفاصيل" })}>
        {m.notes.map(([h, body], i) => (
          <article key={h.en} className="vm-note">
            {m.gallery[i] && <Photo id={m.gallery[i].id} alt={t(m.gallery[i].alt)} sizes="(max-width: 860px) 100vw, 50vw" />}
            <div>
              <h3>{t(h)}</h3>
              <p>{t(body)}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="vm-specs" aria-labelledby="vm-specs-title">
        <h2 id="vm-specs-title">{t({ en: "Specification", fr: "Caractéristiques", ar: "المواصفات", da: "المواصفات" })}</h2>
        <dl>
          {m.specs.map(([k, v]) => <div key={k.en}><dt>{t(k)}</dt><dd>{typeof v === "string" ? <bdi dir="ltr">{v}</bdi> : t(v)}</dd></div>)}
        </dl>
      </section>

      <nav className="vm-others" aria-label={t({ en: "The other cars", fr: "Les autres voitures", ar: "السيارات الأخرى", da: "الطوموبيلات الأخرى" })}>
        {others.map((o) => (
          <Link key={o.id} href={`${BASE}/models/${o.id}`} className="vm-other">
            <LineCar model={o.id} className="vm-line-static" label="" />
            <span dir="ltr">{o.name}</span>
            <small>{t(o.kind)}</small>
          </Link>
        ))}
      </nav>
    </div>
  );
}
