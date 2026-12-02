import type { CSSProperties } from "react";
import Link from "@/kit/i18n/client";
import { PageHero } from "@/kit/chrome";
import type { Tx } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, CLOTH, PHOTOS } from "../../data";
import { I18N } from "../../i18n";

const TITLE = { en: "The atelier", fr: "L’atelier", ar: "المشغل", da: "الأتولي" };
export const generateMetadata = () => pageMeta(I18N, "/about", { title: TITLE, description: { en: "How Maison Lune makes clothes: one run of 200 pieces per style, cut and sewn by eleven people in Lisbon.", fr: "Comment Maison Lune fabrique ses vêtements : une série de 200 pièces par modèle, coupées et cousues par onze personnes à Lisbonne.", ar: "كيف تصنع Maison Lune ملابسها: دفعة واحدة من 200 قطعة لكل تصميم، يقصّها ويخيطها أحد عشر شخصًا في لشبونة.", da: "كيفاش كتصاوب Maison Lune الحوايج ديالها: دفعة وحدة ديال 200 حويجة لكل موديل، كيقصوها ويخيطوها حداش واحد فلشبونة." } });
const HOME = { en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" };

const STEPS: [Tx, Tx][] = [
  [{ en: "Fabric", fr: "Tissu", ar: "القماش", da: "الثوب" }, { en: "Flax grown in Flanders and woven in Guimarães, wool from Biella, merino spun in Porto. We buy exactly what one run needs.", fr: "Du lin cultivé en Flandre et tissé à Guimarães, de la laine de Biella, du mérinos filé à Porto. Nous achetons exactement ce qu’une série demande.", ar: "كتان مزروع في فلاندرز ومنسوج في غيماريش، وصوف من بييلا، وميرينو مغزول في بورتو. نشتري بالضبط ما تحتاجه دفعة واحدة.", da: "كتان مزروع ففلاندرز ومنسوج فغيماريش، صوف من بييلا، وميرينو مغزول فبورتو. كنشريو غير داكشي اللي خاص الدفعة." }],
  [{ en: "Pattern", fr: "Patron", ar: "النموذج", da: "الباطرون" }, { en: "Every pattern is drafted by hand by Inês, then tested on three body types before we cut a single piece.", fr: "Chaque patron est tracé à la main par Inês, puis essayé sur trois morphologies avant de couper la moindre pièce.", ar: "ترسم إينيش كل نموذج بيدها، ثم يُجرَّب على ثلاثة أنماط من الأجسام قبل أن نقصّ قطعة واحدة.", da: "كل باطرون كترسمو إينيش بيدها، ومن بعد كيتجرب على تلاتة د الأجسام قبل ما نقصو حتى حويجة." }],
  [{ en: "Cut & sew", fr: "Coupe et couture", ar: "القصّ والخياطة", da: "التقصاص والخياطة" }, { en: "Eleven people cut, sew and finish each piece in our workshop on Rua da Rosa. A shirt takes about four hours.", fr: "Onze personnes coupent, cousent et finissent chaque pièce dans notre atelier rua da Rosa. Une chemise demande environ quatre heures.", ar: "يقصّ أحد عشر شخصًا كل قطعة ويخيطونها ويشطّبونها في مشغلنا بـRua da Rosa. يستغرق القميص نحو أربع ساعات.", da: "حداش واحد كيقصو، كيخيطو وكيكملو كل حويجة فالأتولي ديالنا ف Rua da Rosa. القميجة كتاخد تقريبا ربعة د السوايع." }],
  [{ en: "Repair", fr: "Réparation", ar: "الإصلاح", da: "الترقاع" }, { en: "Send any Maison Lune piece back, at any age, and we mend it for free. Most repairs take ten days.", fr: "Renvoyez n’importe quelle pièce Maison Lune, quel que soit son âge, et nous la réparons gratuitement. La plupart des réparations prennent dix jours.", ar: "أعِد أي قطعة من Maison Lune، مهما كان عمرها، ونصلحها مجانًا. تستغرق معظم الإصلاحات عشرة أيام.", da: "رجع أي حويجة ديال Maison Lune، كيفما كان العمر ديالها، ونصلحوها فابور. أغلب الترقيعات كتاخد عشرة د الأيام." }],
];

export default async function About() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(HOME) }, { href: `${BASE}/about`, label: t(TITLE) }]} eyebrow={t({ en: "Since 2019", fr: "Depuis 2019", ar: "منذ 2019", da: "من 2019" })} title={t({ en: <>Made slowly,<br />on Rua da Rosa.</>, fr: <>Fait lentement,<br />rua da Rosa.</>, ar: <>صُنع على مهل،<br />في Rua da Rosa.</>, da: <>متصاوب على خاطرو،<br />ف Rua da Rosa.</> })} intro={t({ en: "Maison Lune is a small clothing atelier in Lisbon. We make a few things well, in runs of two hundred, and then we stop.", fr: "Maison Lune est un petit atelier de vêtements à Lisbonne. Nous faisons peu de choses, bien, en séries de deux cents, puis nous nous arrêtons.", ar: "Maison Lune مشغل ملابس صغير في لشبونة. نصنع أشياء قليلة بإتقان، في دفعات من مئتي قطعة، ثم نتوقف.", da: "Maison Lune أتولي صغير ديال الحوايج فلشبونة. كنصاوبو شوية ديال الحوايج مزيان، بدفعات ديال ميتين، ومن بعد كنحبسو." })} />
      <section className="ml-section ml-about">
        <figure className="ml-about-fig">
          <img src={PHOTOS.atelier.src} alt={t(PHOTOS.atelier.alt)} width={PHOTOS.atelier.width} height={PHOTOS.atelier.height} fetchPriority="high" />
          <figcaption><b>Rua da Rosa 112</b>{t({ en: "The bench by the window, a Tuesday in October. Collection 04 under the needle, Collection 05 still on the roll.", fr: "L’établi près de la fenêtre, un mardi d’octobre. La Collection 04 sous l’aiguille, la Collection 05 encore en rouleau.", ar: "الطاولة قرب النافذة، يوم ثلاثاء من أكتوبر. المجموعة 04 تحت الإبرة، والمجموعة 05 ما تزال ملفوفة.", da: "الطابلة حدا السرجم، نهار ثلاثاء فأكتوبر. المجموعة 04 تحت الإبرة، والمجموعة 05 باقا ملفوفة." })}</figcaption>
        </figure>
        <ol className="ml-process">
          {STEPS.map(([x, d], i) => <li key={x.en} data-rise="" style={{ ["--d" as string]: i } as CSSProperties}><span>{String(i + 1).padStart(2, "0")}</span><h2>{t(x)}</h2><p>{t(d)}</p></li>)}
        </ol>
      </section>
      <section className="ml-cloth ml-cloth-solo" aria-labelledby="ml-cloth-h">
        <div className="ml-cloth-copy">
          <p className="ml-eyebrow">{t({ en: "The cloth", fr: "Le tissu", ar: "القماش", da: "الثوب" })}</p>
          <h2 id="ml-cloth-h">{t({ en: <>Four fibres.<br />Every mill <em>named.</em></>, fr: <>Quatre fibres.<br />Chaque filature <em>nommée.</em></>, ar: <>أربعة ألياف.<br />وكل مصنع <em>باسمه.</em></>, da: <>ربعة د الخيوط.<br />وكل معمل <em>بسميتو.</em></> })}</h2>
          <p className="ml-cloth-lede">{t({ en: "We buy exactly what one run needs, from weavers we visit. The furthest loom is 340 kilometres from the atelier door.", fr: "Nous achetons exactement ce qu’une série demande, à des tisserands que nous visitons. Le métier le plus éloigné est à 340 kilomètres de la porte de l’atelier.", ar: "نشتري بالضبط ما تحتاجه دفعة واحدة، من نسّاجين نزورهم. أبعد نَول على بعد 340 كيلومترًا من باب المشغل.", da: "كنشريو غير داكشي اللي خاص الدفعة، من دراري ديال النسيج اللي كنزوروهم. أبعد مرمة بعيدة ب 340 كيلومتر على الباب ديال الأتولي." })}</p>
          <Link href={`${BASE}/shop`} className="ml-more">{t({ en: "See what it became", fr: "Voir ce qu’il est devenu", ar: "شاهد ما صار إليه", da: "شوف شنو ولا" })}</Link>
          <div className="ml-cloth-figs">
            <figure className="ml-cloth-main" data-rise="">
              <img src={PHOTOS.cloth.src} alt={t(PHOTOS.cloth.alt)} width={PHOTOS.cloth.width} height={PHOTOS.cloth.height} loading="lazy" decoding="async" />
              <figcaption>{t({ en: "This season on the shelf by the window: merino, tropical wool and two weights of linen.", fr: "Cette saison, sur l’étagère près de la fenêtre : mérinos, laine tropicale et deux grammages de lin.", ar: "هذا الموسم على الرف قرب النافذة: ميرينو، وصوف استوائي، ووزنان من الكتان.", da: "هاد الموسم فوق الرف حدا السرجم: ميرينو، صوف خفيف، وجوج أوزان ديال الكتان." })}</figcaption>
            </figure>
            <figure className="ml-cloth-detail" data-rise="">
              <img src={PHOTOS.cuff.src} alt={t(PHOTOS.cuff.alt)} width={PHOTOS.cuff.width} height={PHOTOS.cuff.height} loading="lazy" decoding="async" />
              <figcaption>{t({ en: "Buttons go on last, by hand.", fr: "Les boutons viennent en dernier, à la main.", ar: "تُخاط الأزرار في النهاية، يدويًا.", da: "السدادات كيتخيطو فاللخر، باليد." })}</figcaption>
            </figure>
          </div>
        </div>
        <dl className="ml-spec">
          {CLOTH.map((c) => (
            <div key={c.fibre.en} data-rise="">
              <dt>{t(c.fibre)}</dt>
              <dd className="ml-spec-w">{t(c.weight)}</dd>
              <dd className="ml-spec-from">{t(c.from)}</dd>
              <dd className="ml-spec-in">{t(c.in)}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
