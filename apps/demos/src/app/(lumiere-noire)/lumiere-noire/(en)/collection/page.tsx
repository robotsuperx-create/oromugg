import Link from "@/kit/i18n/client";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, DIAG, PRODUCTS } from "../../data";
import { Lineup } from "../../Elevation";
import { I18N } from "../../i18n";
import { Plate } from "../../Objects";
import type { Code } from "../../data";

export const generateMetadata = () => pageMeta(I18N, "/collection", {
  title: { en: "The collection", fr: "La collection", ar: "المجموعة", da: "الكوليكسيون" },
  description: {
    en: "Eau Éclipse, Crème Architecte, Sérum Monolithe and Rouge Interdit in six reds: sizes, refills, prices and their elevations.",
    fr: "Eau Éclipse, Crème Architecte, Sérum Monolithe et Rouge Interdit en six rouges : formats, recharges, prix et élévations.",
    ar: "أو إكليبس، وكريم أركيتكت، وسيروم مونوليت، وروج إنتردي بستّة ألوان حمراء: الأحجام وعبوات التعبئة والأسعار والواجهات.",
    da: "أو إكليبس، كريم أركيتكت، سيروم مونوليت وروج إنتردي بستة ديال الحمورية: القياسات، التعبئة، الأثمنة والواجهات.",
  },
});

export default async function Page() {
  const { t, money } = await getI18n(I18N);
  const eur = (n: number) => money(n, "EUR", { maximumFractionDigits: 0 });
  const names = Object.fromEntries(PRODUCTS.map((p) => [p.code, p.name])) as Record<Code, string>;
  return (
    <>
      <section className="ln-mast" data-phase="day" aria-labelledby="mast-title">
        <div className="ln-wrap">
          <nav className="ln-crumbs" aria-label={t({ en: "Breadcrumb", fr: "Fil d’Ariane", ar: "مسار التنقل", da: "فين كاين" })}>
            <ol><li><Link href={BASE}>Lumière Noire</Link></li><li aria-current="page">{t({ en: "Collection", fr: "Collection", ar: "المجموعة", da: "الكوليكسيون" })}</li></ol>
          </nav>
          <h1 id="mast-title" className="ln-h1 ln-mast-h">{t({ en: "The collection, at one scale.", fr: "La collection, à une seule échelle.", ar: "المجموعة، بمقياس واحد.", da: "الكوليكسيون، بسلّم واحد." })}</h1>
          <p className="ln-mast-lead">{t({
            en: "Four objects and their refills. Not sure where to start? The diagnostic writes a routine from five answers.",
            fr: "Quatre objets et leurs recharges. Vous ne savez pas par où commencer ? Le diagnostic écrit une routine à partir de cinq réponses.",
            ar: "أربع قطع وعبوات تعبئتها. لا تعرف من أين تبدأ؟ التشخيص يكتب لك روتينًا من خمس إجابات.",
            da: "ربعة ديال القطع والتعبئة ديالهم. ما عارفش منين تبدا؟ التشخيص كيكتب ليك روتين من خمسة ديال الأجوبة.",
          })} <Link className="ln-link" href={`${BASE}/diagnostic`}>{t(DIAG)}</Link></p>
          <Lineup names={names} title={t({ en: "The four vessels on one ground line, at true relative size", fr: "Les quatre flacons sur une même ligne de sol, à taille relative réelle", ar: "العبوات الأربع على خطّ أرضي واحد، بأحجامها النسبية الحقيقية", da: "الربعة ديال القراعي فوق خط واحد، بالقياس الحقيقي ديالهم" })} />
        </div>
      </section>

      <section className="ln-objects ln-objects-page" data-phase="day" aria-label={t({ en: "The four objects", fr: "Les quatre objets", ar: "القطع الأربع", da: "الربعة ديال القطع" })}>
        <div className="ln-wrap ln-plates">
          {PRODUCTS.map((p, i) => <Plate key={p.code} code={p.code} level={2} flip={i % 2 === 1} />)}
        </div>
      </section>

      <section className="ln-refills" id="refills" data-phase="night" aria-labelledby="refills-title">
        <div className="ln-wrap ln-refills-in">
          <div>
            <h2 id="refills-title" className="ln-h2">{t({ en: "Every object opens.", fr: "Chaque objet s’ouvre.", ar: "كل قطعة تُفتح.", da: "كل قطعة كتتحل." })}</h2>
            <p>{t({
              en: "The vessel is the expensive part, so you buy it once. After that, refills arrive in a paper sleeve or are done at the counter in Paris while you wait.",
              fr: "Le flacon est la partie coûteuse : vous ne l’achetez qu’une fois. Ensuite, les recharges arrivent sous étui de papier ou se font au comptoir à Paris pendant que vous attendez.",
              ar: "العبوة هي الجزء المكلف، فتشتريها مرة واحدة. بعد ذلك تصلك عبوات التعبئة في غلاف ورقي، أو تُعبّأ عند الكاونتر في باريس وأنت تنتظر.",
              da: "القرعة هي الحاجة الغالية، داكشي علاش كتشريها مرة وحدة. من بعد، التعبئة كتوصلك ف غلاف ديال الكاغيط، ولا كتدار فالكونطوار ف باريس وانت كتسنّى.",
            })}</p>
          </div>
          <table className="ln-table">
            <caption className="ln-sr">{t({ en: "First object and refill prices", fr: "Prix du premier objet et des recharges", ar: "أسعار القطعة الأولى وعبوات التعبئة", da: "الأثمنة ديال القطعة اللولة والتعبئة" })}</caption>
            <thead><tr>
              <th scope="col">{t({ en: "Object", fr: "Objet", ar: "القطعة", da: "القطعة" })}</th>
              <th scope="col">{t({ en: "First time", fr: "La première fois", ar: "أول مرة", da: "أول مرة" })}</th>
              <th scope="col">{t({ en: "Refill", fr: "Recharge", ar: "التعبئة", da: "التعبئة" })}</th>
            </tr></thead>
            <tbody>
              {PRODUCTS.map((p) => {
                const refill = p.sizes.find((s) => s.id === "refill");
                return (
                  <tr key={p.code}>
                    <th scope="row" dir="ltr">{p.name}</th>
                    <td>{eur(p.sizes[0].price)}</td>
                    <td>{refill ? eur(refill.price) : t({ en: "At the counter, 30 ml for €230", fr: "Au comptoir, 30 ml pour 230 €", ar: "عند الكاونتر، 30 مل بـ 230 €", da: "فالكونطوار، 30 مل ب 230 €" })}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
