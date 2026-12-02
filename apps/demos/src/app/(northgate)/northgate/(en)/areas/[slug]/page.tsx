import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "@/kit/i18n/client";
import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { AREAS, BASE, HOMES, PER_FLOOR, areaPhoto, minTx, money, num, perFloor } from "../../../data";
import { I18N } from "../../../i18n";
import { AreaHomes } from "../../../AreaHomes";
import { Arrow } from "../../../ui";

export const dynamicParams = false;
export function generateStaticParams() { return AREAS.map((a) => ({ slug: a.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = AREAS.find((x) => x.slug === slug);
  if (!a) return {};
  const { lang } = await getI18n(I18N);
  const m = money(a.median, undefined, lang);
  return pageMeta(I18N, `/areas/${a.slug}`, {
    title: { en: `${a.name} homes and neighbourhood guide`, fr: `${a.name} : biens et guide du quartier`, ar: `${a.name}: المنازل ودليل الحي`, da: `${a.name}: الديور والدليل ديال الحومة` },
    description: { en: `${a.line.en} Median sale ${m}, ${a.commute} minutes to downtown.`, fr: `${a.line.fr} Prix médian ${m}, à ${a.commute} minutes du centre.`, ar: `${a.line.ar} السعر الوسيط ${m}، و${a.commute} دقيقة إلى وسط المدينة.`, da: `${a.line.da ?? a.line.ar} الثمن الوسطي ${m}، و${a.commute} دقيقة لوسط المدينة.` },
  });
}

export default async function AreaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = AREAS.find((x) => x.slug === slug);
  if (!a) notFound();
  const { t, lang } = await getI18n(I18N);
  const usd = (n: number) => money(n, undefined, lang);
  const homes = HOMES.filter((h) => h.area === a.name);
  const cover = areaPhoto(a);
  const buy = homes.filter((h) => h.deal === "buy").length, rent = homes.filter((h) => h.deal === "rent").length;
  const MEDIAN = { en: "Median", fr: "Médiane", ar: "الوسيط", da: "الوسطي" };
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, { href: `${BASE}/areas`, label: t({ en: "Neighbourhoods", fr: "Quartiers", ar: "الأحياء", da: "الحومات" }) }, { href: `${BASE}/areas/${a.slug}`, label: a.name }]} eyebrow={t({ en: `Neighbourhood guide ${a.no}`, fr: `Guide de quartier ${a.no}`, ar: `دليل الحي ${a.no}`, da: `الدليل ديال الحومة ${a.no}` })} title={a.name} intro={t(a.line)} />
      <figure className="ng-area-band">
        <img src={cover.src} alt={t(cover.alt)} width={1200} height={800} fetchPriority="high" />
        <b aria-hidden="true">{a.no}</b>
        {cover.home ? <span>{t({ en: "Pictured:", fr: "En photo :", ar: "في الصورة:", da: "فالتصويرة:" })} <Link href={`${BASE}/homes/${cover.home.slug}`}>{t(cover.home.title)} · {money(cover.home.price, cover.home.deal, lang)}</Link></span> : <span>{cover.caption ? t(cover.caption) : null}</span>}
      </figure>
      <section className="ng-block ng-area-stats">
        <dl>
          <div><dt>{t({ en: "Median sale price", fr: "Prix de vente médian", ar: "السعر الوسيط للبيع", da: "الثمن الوسطي ديال البيع" })}</dt><dd>{usd(a.median)}</dd><p>{perFloor(a.ppsf, lang)} {t(PER_FLOOR)}</p></div>
          <div><dt>{t({ en: "Median rent", fr: "Loyer médian", ar: "الإيجار الوسيط", da: "الكرا الوسطي" })}</dt><dd>{usd(a.rent)}<small>{t({ en: "/mo", fr: "/mois", ar: " شهريًا", da: " فالشهر" })}</small></dd><p>{t({ en: "Two-bedroom, unfurnished", fr: "Deux chambres, non meublé", ar: "غرفتا نوم، غير مفروش", da: "جوج بيوت، بلا فرش" })}</p></div>
          <div><dt>{t({ en: "Days to sell", fr: "Délai de vente", ar: "أيام البيع", da: "أيام البيع" })}</dt><dd>{a.dom}</dd><p>{t({ en: "Listing to accepted offer", fr: "De la mise en vente à l’offre acceptée", ar: "من عرض المنزل إلى قبول العرض", da: "من نهار تعرضات حتى لقبول العرض" })}</p></div>
          <div><dt>{t({ en: "Sale to ask", fr: "Vendu / demandé", ar: "البيع مقابل المطلوب", da: "البيع مقابل المطلوب" })}</dt><dd dir="ltr">{num(a.ratio, lang === "fr" ? "fr" : "en", 1)}<small>{lang === "fr" ? " %" : "%"}</small></dd><p>{a.ratio >= 100 ? t({ en: "Homes go over asking", fr: "Les biens partent au-dessus du prix demandé", ar: "تُباع المنازل بأكثر من السعر المطلوب", da: "الديور كيتباعو فوق الثمن المطلوب" }) : t({ en: "Buyers negotiate here", fr: "Ici, les acheteurs négocient", ar: "المشترون يتفاوضون هنا", da: "هنا المشترين كيتفاوضو" })}</p></div>
          <div><dt>{t({ en: "To downtown", fr: "Jusqu’au centre", ar: "إلى وسط المدينة", da: "لوسط المدينة" })}</dt><dd>{a.commute}<small> {t({ en: "min", fr: "min", ar: "دقيقة", da: "دقيقة" })}</small></dd><p>{t({ en: "Morning train or bus to the loop", fr: "Train ou bus du matin jusqu’au centre", ar: "القطار أو الحافلة صباحًا إلى وسط المدينة", da: "التران ولا الطوبيس فالصباح لوسط المدينة" })}</p></div>
          <div><dt>{t({ en: "Walk to transit", fr: "Transports à pied", ar: "المشي إلى المواصلات", da: "على رجليك للنقل" })}</dt><dd>{a.transit}<small> {t({ en: "min", fr: "min", ar: "دقيقة", da: "دقيقة" })}</small></dd><p>{t({ en: `To ${a.stop.en}`, fr: `Jusqu’à ${a.stop.fr}`, ar: `إلى ${a.stop.ar}`, da: `حتى ل${a.stop.da ?? a.stop.ar}` })}</p></div>
          <div><dt>{t({ en: "School rating", fr: "Note de l’école", ar: "تقييم المدرسة", da: "تنقيط المدرسة" })}</dt><dd dir="ltr">{num(a.school, lang === "fr" ? "fr" : "en", 1)}<small> / 10</small></dd><p>{a.schools}</p></div>
          <div><dt>{t({ en: "Listed now", fr: "En vente", ar: "المعروض حاليًا", da: "معروضين دابا" })}</dt><dd>{homes.length}</dd><p>{t({ en: `${buy} for sale · ${rent} for rent`, fr: `${buy} à vendre · ${rent} à louer`, ar: `${buy} للبيع · ${rent} للإيجار`, da: `${buy} للبيع · ${rent} للكرا` })}</p></div>
        </dl>
      </section>
      <AreaHomes area={a.name} homes={homes} />
      <section className="ng-block ng-area-other">
        <h2>{t({ en: "Other neighbourhoods", fr: "Les autres quartiers", ar: "أحياء أخرى", da: "حومات أخرى" })}</h2>
        <ul>{AREAS.filter((x) => x.slug !== a.slug).map((x) => <li key={x.slug}><Link href={`${BASE}/areas/${x.slug}`}><span>{x.name}<small>{t(MEDIAN)} {usd(x.median)} · {t({ en: `${x.commute} min to downtown`, fr: `${x.commute} min du centre`, ar: `${t(minTx(x.commute))} إلى وسط المدينة`, da: `${t(minTx(x.commute))} لوسط المدينة` })}</small></span><Arrow /></Link></li>)}</ul>
      </section>
    </>
  );
}

