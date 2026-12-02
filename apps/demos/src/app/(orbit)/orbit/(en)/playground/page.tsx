import { Suspense } from "react";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { I18N } from "../../i18n";
import { Playground } from "../../Playground";

const TITLE = { en: "Playground", fr: "Bac à sable", ar: "ساحة التجربة", da: "بلاصة التجربة" };
export const generateMetadata = () => pageMeta(I18N, "/playground", {
  title: TITLE,
  description: { en: "Ask questions of a sample workspace in plain English and see the chart, the answer and the SQL. No signup needed.", fr: "Posez des questions en langage courant à un espace d’exemple et voyez le graphique, la réponse et le SQL. Sans inscription.", ar: "اطرح أسئلة بلغة عادية على مساحة عمل تجريبية وشاهد الرسم البياني والجواب وSQL. دون تسجيل.", da: "سوّل أسئلة بالهضرة العادية لمساحة ديال التجربة وشوف المبيان، الجواب وSQL. بلا تسجيل." },
});

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <div className="pg-wrap">
      <div className="pg-intro">
        <h1>{t(TITLE)}</h1>
        <p>{t({ en: "Ask Tandem’s sample workspace anything about signups, activation, retention or upgrades. Every answer shows its SQL.", fr: "Interrogez l’espace d’exemple de Tandem sur les inscriptions, l’activation, la rétention ou les passages payants. Chaque réponse montre son SQL.", ar: "اسأل مساحة العمل التجريبية لـTandem عن أي شيء يخص التسجيلات أو التفعيل أو الاحتفاظ أو الترقيات. كل جواب يعرض SQL الخاص به.", da: "سوّل المساحة ديال التجربة ديال Tandem على أي حاجة فالتسجيلات، التفعيل، الاحتفاظ ولا الترقيات. كل جواب كيوري SQL ديالو." })}</p>
      </div>
      <Suspense fallback={<div className="ob-skel" aria-hidden="true" />}><Playground /></Suspense>
    </div>
  );
}
