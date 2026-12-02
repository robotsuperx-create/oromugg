import Link from "@/kit/i18n/client";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE } from "../../data";
import { Diagnostic } from "../../Diagnostic";
import { I18N } from "../../i18n";

export const generateMetadata = () => pageMeta(I18N, "/diagnostic", {
  title: { en: "Skin diagnostic", fr: "Diagnostic de peau", ar: "تشخيص البشرة", da: "التشخيص ديال البشرة" },
  description: {
    en: "Five questions about your skin and your days, and a morning and night routine with the dose for every step.",
    fr: "Cinq questions sur votre peau et vos journées, et une routine du matin et du soir avec la dose de chaque geste.",
    ar: "خمسة أسئلة عن بشرتك وأيامك، وروتين للصباح والليل مع مقدار كل خطوة.",
    da: "خمسة ديال الأسئلة على البشرة ديالك والنهارات ديالك، وروتين ديال الصباح والليل مع القدر ديال كل خطوة.",
  },
});

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <section className="ln-diag-page" data-phase="night" aria-labelledby="mast-title">
      <div className="ln-blade" aria-hidden="true" />
      <div className="ln-wrap ln-diag-in">
        <div className="ln-diag-head">
          <nav className="ln-crumbs" aria-label={t({ en: "Breadcrumb", fr: "Fil d’Ariane", ar: "مسار التنقل", da: "فين كاين" })}>
            <ol><li><Link href={BASE}>Lumière Noire</Link></li><li aria-current="page">{t({ en: "Diagnostic", fr: "Diagnostic", ar: "التشخيص", da: "التشخيص" })}</li></ol>
          </nav>
          <h1 id="mast-title" className="ln-h1 ln-mast-h">{t({ en: "Read your skin in five questions.", fr: "Lisez votre peau en cinq questions.", ar: "اقرأ بشرتك في خمسة أسئلة.", da: "قرا البشرة ديالك ف خمسة ديال الأسئلة." })}</h1>
          <p className="ln-mast-lead">{t({
            en: "Answer for your skin as it is most days, not on its best one. Nothing leaves this browser unless you book a reading.",
            fr: "Répondez pour votre peau telle qu’elle est la plupart du temps, pas lors de ses meilleurs jours. Rien ne quitte ce navigateur, sauf si vous réservez une lecture.",
            ar: "أجب عن بشرتك كما هي في معظم الأيام، لا في أفضلها. لا شيء يغادر هذا المتصفّح إلا إذا حجزت قراءة.",
            da: "جاوب على البشرة ديالك كيف كتكون أغلب الأيام، ماشي ف أحسن نهار. حتى حاجة ما كتخرج من هاد البراوزر إلا حجزتي قراية.",
          })}</p>
        </div>
        <Diagnostic />
      </div>
    </section>
  );
}
