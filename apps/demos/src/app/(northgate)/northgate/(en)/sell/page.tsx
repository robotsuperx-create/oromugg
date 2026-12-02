import { PageHero } from "@/kit/chrome";
import type { Tx } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, FIRM, pct } from "../../data";
import { I18N } from "../../i18n";
import { FeeCase, Ledger } from "../../parts";
import { ValuationForm } from "./ValuationForm";

export const generateMetadata = () => pageMeta(I18N, "/sell", {
  title: { en: "Sell with us", fr: "Vendre avec nous", ar: "بِع معنا", da: "بيع معانا" },
  description: { en: "A fixed 1.5% fee, a published track record and a free valuation within 48 hours.", fr: "Des honoraires fixes de 1,5 %, des résultats publiés et une estimation gratuite sous 48 heures.", ar: "عمولة ثابتة بنسبة 1.5%، وسجل نتائج منشور، وتقييم مجاني خلال 48 ساعة.", da: "عمولة ثابتة ديال 1.5%، النتائج ديالنا منشورة، وتقييم فابور ف 48 ساعة." },
});

const STEPS: [Tx, Tx][] = [
  [{ en: "Valuation", fr: "Estimation", ar: "التقييم", da: "التقييم" }, { en: "We visit, compare the last 20 sales on your street and give you a price range in writing within 48 hours.", fr: "Nous venons sur place, comparons les 20 dernières ventes de votre rue et vous remettons une fourchette de prix écrite sous 48 heures.", ar: "نزورك، ونقارن آخر 20 عملية بيع في شارعك، ونقدّم لك نطاقًا سعريًا مكتوبًا خلال 48 ساعة.", da: "كنجيو عندك، كنقارنو آخر 20 بيعة فالزنقة ديالك، وكنعطيوك الثمن من شحال حتى لشحال مكتوب ف 48 ساعة." }],
  [{ en: "Preparation", fr: "Préparation", ar: "التحضير", da: "التوجاد" }, { en: "Professional photos, a floor plan and a 3D tour, included in the fee. Listed within a week.", fr: "Photos professionnelles, plan et visite 3D, compris dans les honoraires. En ligne sous une semaine.", ar: "صور احترافية، ومخطط، وجولة ثلاثية الأبعاد، كلها ضمن العمولة. يُعرض المنزل خلال أسبوع.", da: "تصاور ديال البروفيسيونيل، البلان وزيارة 3D، داخلين فالعمولة. كتعرض الدار فسيمانة." }],
  [{ en: "Viewings", fr: "Visites", ar: "الزيارات", da: "الزيارات" }, { en: "We host every viewing and send you written feedback the same evening.", fr: "Nous assurons chaque visite et vous envoyons un compte rendu écrit le soir même.", ar: "نستقبل الزوار في كل زيارة ونرسل لك ملاحظات مكتوبة في المساء نفسه.", da: "كنستقبلو الناس فكل زيارة وكنصيفطو ليك الملاحظات مكتوبة فنفس العشية." }],
  [{ en: "Offer to keys", fr: "De l’offre aux clés", ar: "من العرض إلى المفاتيح", da: "من العرض حتى للساروت" }, { en: "We negotiate, chase the buyer's lender and keep you updated every Friday until closing.", fr: "Nous négocions, relançons la banque de l’acheteur et vous tenons informé chaque vendredi jusqu’à la vente.", ar: "نتفاوض، ونتابع جهة تمويل المشتري، ونُطلعك على المستجدات كل يوم جمعة حتى إتمام البيع.", da: "كنتفاوضو، كنتابعو البنك ديال المشتري، وكنعلموك بالجديد كل جمعة حتى تسالي البيعة." }],
];

export default async function Sell() {
  const { t, lang } = await getI18n(I18N);
  const fee = pct(FIRM.fee, lang), ratio = pct(FIRM.ratio, lang, 0);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, { href: `${BASE}/sell`, label: t({ en: "Sell", fr: "Vendre", ar: "البيع", da: "بيع" }) }]} eyebrow={t({ en: "Selling in Northgate", fr: "Vendre à Northgate", ar: "البيع في Northgate", da: "البيع ف Northgate" })} title={t({ en: "One fee. Every number public.", fr: "Des honoraires fixes. Tous les chiffres publics.", ar: "عمولة واحدة. وكل الأرقام معلنة.", da: "عمولة وحدة. وكاع الأرقام باينين." })}
        intro={t({ en: `We charge a fixed ${FIRM.fee}%, agreed in writing before we list. Our median home sells in ${FIRM.dom} days at ${FIRM.ratio}% of the asking price.`, fr: `Nous prenons ${fee} fixe, convenu par écrit avant la mise en vente. Notre bien médian se vend en ${FIRM.dom} jours à ${ratio} du prix demandé.`, ar: `نتقاضى ${fee} ثابتة، يُتفق عليها كتابةً قبل عرض المنزل. يُباع المنزل الوسيط لدينا في ${FIRM.dom} يومًا بنسبة ${ratio} من السعر المطلوب.`, da: `كناخدو ${fee} ثابتة، متافقين عليها بالكتابة قبل ما نعرضو الدار. الدار الوسطية عندنا كتتباع ف ${FIRM.dom} يوم ب ${ratio} من الثمن المطلوب.` })} />
      <section className="ng-block">
        <div className="ng-sell">
          <div className="ng-sell-fee">
            <p className="ng-sell-big" dir="ltr"><span data-count>{FIRM.fee}</span>%</p>
            <p className="ng-sell-lede">{t({ en: "One fixed fee, written into the contract before we list. Photographs, floor plan and a 3D tour are inside it.", fr: "Des honoraires fixes, inscrits au contrat avant la mise en vente. Photos, plan et visite 3D sont compris.", ar: "عمولة واحدة ثابتة، مكتوبة في العقد قبل أن نعرض المنزل. الصور والمخطط والجولة ثلاثية الأبعاد مشمولة فيها.", da: "عمولة وحدة ثابتة، مكتوبة فالعقد قبل ما نعرضو الدار. التصاور، البلان والزيارة 3D داخلين فيها." })}</p>
            <dl className="ng-sell-nums">
              <div><dt>{t({ en: "Median days to sell", fr: "Délai de vente médian", ar: "الوسيط لأيام البيع", da: "الأيام الوسطية باش تتباع" })}</dt><dd>{FIRM.dom}</dd></div>
              <div><dt>{t({ en: "Sale price against asking", fr: "Prix de vente / prix demandé", ar: "سعر البيع مقابل المطلوب", da: "ثمن البيع مقابل المطلوب" })}</dt><dd>{ratio}</dd></div>
            </dl>
          </div>
          <div className="ng-sell-case"><FeeCase lang={lang} /></div>
        </div>
      </section>
      <section className="ng-block ng-sell-grid">
        <ol className="ng-steps">{STEPS.map(([title, d], i) => <li key={title.en}><span>{String(i + 1).padStart(2, "0")}</span><h2>{t(title)}</h2><p>{t(d)}</p></li>)}</ol>
        <div className="ng-sell-form"><h2>{t({ en: "Free valuation", fr: "Estimation gratuite", ar: "تقييم مجاني", da: "تقييم فابور" })}</h2><ValuationForm /></div>
      </section>
      <section className="ng-block ng-block-flush"><Ledger as="h2" lang={lang} /></section>
    </>
  );
}
