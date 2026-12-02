import { notFound } from "next/navigation";
import Link from "@/kit/i18n/client";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { PresetLinks } from "../../../Builder";
import { BASE, CATEGORIES, MONOLITH, PRODUCTS, SIZE, img, productBySlug, srcSet } from "../../../data";
import { Rack } from "../../../Gear";
import { I18N } from "../../../i18n";
import { ProductView } from "../../../ProductView";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [...PRODUCTS.map((p) => ({ slug: p.slug })), { slug: MONOLITH.slug }];
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  if (slug === MONOLITH.slug) return pageMeta(I18N, `/gear/${slug}`, { title: "Monolith", description: MONOLITH.line });
  const p = productBySlug(slug);
  if (!p) return {};
  return pageMeta(I18N, `/gear/${slug}`, { title: p.name, description: p.line });
}

const HOME = { en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" };
const GEAR = { en: "Gear", fr: "Matériel", ar: "العتاد", da: "العتاد" };

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const { t } = await getI18n(I18N);

  if (slug === MONOLITH.slug) {
    return (
      <article className="hf-prod hf-prod-pc">
        <nav className="hf-crumbs hf-wrap" aria-label={t({ en: "Breadcrumb", fr: "Fil d’Ariane", ar: "مسار التنقل", da: "فين كاين" })}>
          <Link href={BASE}>{t(HOME)}</Link><Link href={`${BASE}/gear`}>{t(GEAR)}</Link><span aria-current="page">Monolith</span>
        </nav>
        <figure className="hf-prod-wide">
          <img src={img(MONOLITH.image)} srcSet={srcSet(MONOLITH.image)} sizes="100vw" alt={t(MONOLITH.imageAlt)} width={2400} height={1018} fetchPriority="high" />
        </figure>
        <div className="hf-wrap hf-prod-pc-body">
          <h1>Monolith</h1>
          <p className="hf-prod-line">{t(MONOLITH.line)}</p>
          <p>{t({
            en: "A tall slab of bead-blasted aluminium with one smoked glass side and a single line of light down its front edge. There is no fixed spec: you choose every part in the builder, we check that it all fits and draws safely, then one person builds it, cables it and runs it at full load for a day before it ships.",
            fr: "Une haute dalle d’aluminium microbillé, une face en verre fumé et une seule ligne de lumière sur l’arête avant. Pas de configuration figée : vous choisissez chaque pièce dans le configurateur, nous vérifions que tout entre et consomme sans risque, puis une seule personne la monte, la câble et la fait tourner à pleine charge une journée avant l’envoi.",
            ar: "لوح طويل من الألمنيوم المسفوع، بجانب واحد من الزجاج المدخّن وخط ضوء وحيد على حافته الأمامية. لا مواصفات ثابتة: تختار كل قطعة في المُجمِّع، ونتحقق من أن كل شيء يناسب ويستهلك بأمان، ثم يجمّعه شخص واحد ويمدّ كابلاته ويشغّله بكامل طاقته يومًا كاملًا قبل الشحن.",
            da: "بلوك طويل ديال الألومينيوم المرمّل، جنب واحد ديال الزاج المدخّن وخيط واحد ديال الضو فالحاشية القدامية. ما كايناش تركيبة ثابتة: كتختار كل قطعة فالمركّب، كنشيّكو واش كلشي كيدخل وكيستهلك بلا خطر، ومن بعد واحد بوحدو كيركّبو، كيدير الكابلات وكيخدّمو بالجهد كامل نهار قبل ما يتصيفط.",
          })}</p>
          <h2>{t({ en: "Start from a build", fr: "Partir d’une configuration", ar: "ابدأ من تجميع جاهز", da: "بدا من تركيبة واجدة" })}</h2>
          <PresetLinks />
          <Link className="hf-btn hf-btn-hot" href={`${BASE}/builder`}>{t({ en: "Open the builder", fr: "Ouvrir le configurateur", ar: "افتح المُجمِّع", da: "حلّ المركّب" })}</Link>
        </div>
      </article>
    );
  }

  const p = productBySlug(slug);
  if (!p) notFound();
  const cat = CATEGORIES.find((c) => c.id === p.category)!;
  return (
    <article className="hf-prod">
      <nav className="hf-crumbs hf-wrap" aria-label={t({ en: "Breadcrumb", fr: "Fil d’Ariane", ar: "مسار التنقل", da: "فين كاين" })}>
        <Link href={BASE}>{t(HOME)}</Link><Link href={`${BASE}/gear`}>{t(GEAR)}</Link><span aria-current="page">{p.name}</span>
      </nav>
      <div className="hf-prod-top">
        <figure className="hf-prod-img">
          <img src={img(p.image)} srcSet={srcSet(p.image)} sizes="(max-width: 860px) 100vw, 58vw" alt={t(p.imageAlt)} width={SIZE[p.image][0]} height={SIZE[p.image][1]} fetchPriority="high" style={p.image === "s01" ? { objectPosition: "58% 50%" } : undefined} />
        </figure>
        <div className="hf-prod-info">
          <p className="hf-prod-cat">{t(cat.name)}</p>
          <h1>{p.name}</h1>
          <p className="hf-prod-line">{t(p.line)}</p>
          <ProductView slug={p.slug} />
        </div>
      </div>
      <div className="hf-wrap hf-prod-detail">
        <p className="hf-prod-body">{t(p.body)}</p>
        <div>
          <h2>{t({ en: "Measured", fr: "Mesures", ar: "القياسات", da: "القياسات" })}</h2>
          <dl className="hf-specs">
            {p.specs.map(([k, v]) => <div key={k.en}><dt>{t(k)}</dt><dd>{t(v)}</dd></div>)}
          </dl>
          <h2>{t({ en: "In the box", fr: "Dans la boîte", ar: "في العلبة", da: "فالكرطونة" })}</h2>
          <p>{t(p.inBox)}</p>
        </div>
      </div>
      {p.alt && (
        <figure className="hf-prod-alt hf-wrap">
          <img src={img(p.alt)} srcSet={srcSet(p.alt)} sizes="(max-width: 860px) 100vw, 1200px" alt={p.alt === "s05" ? t({ en: "The Anvil 75 separated into its five layers", fr: "L’Anvil 75 séparé en cinq couches", ar: "لوحة Anvil 75 مفصولة إلى خمس طبقات", da: "Anvil 75 مفرّق على خمسة ديال الطبقات" }) : t({ en: "The Reach arm holding a curved screen over a dark desk at night", fr: "Le bras Reach qui tient un écran incurvé au-dessus d’un bureau, la nuit", ar: "ذراع Reach يحمل شاشة منحنية فوق مكتب مظلم ليلًا", da: "الدراع Reach شادّ شاشة معوّجة فوق بيرو مضلم فالليل" })} width={SIZE[p.alt][0]} height={SIZE[p.alt][1]} loading="lazy" decoding="async" />
        </figure>
      )}
      <section className="hf-wrap hf-pairs" aria-labelledby="pairs-title">
        <h2 id="pairs-title">{t({ en: "Goes with", fr: "Va avec", ar: "يناسبه", da: "كيمشي معاه" })}</h2>
        <PairRack slugs={p.pairs} />
      </section>
    </article>
  );
}

function PairRack({ slugs }: { slugs: string[] }) {
  return <Rack only={slugs} />;
}
