import { Suspense } from "react";
import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { L } from "../../copy";
import { BASE } from "../../data";
import { I18N } from "../../i18n";
import { Intake } from "../../Intake";

export const generateMetadata = () => pageMeta(I18N, "/start", {
  title: L.start,
  description: { en: "Tell Harlow & Price what happened. The right lawyer replies within one working day, with the cost before any work starts.", fr: "Racontez à Harlow & Price ce qui s’est passé. Le bon avocat vous répond sous un jour ouvré, avec le coût avant tout travail.", ar: "أخبر Harlow & Price بما حدث. يردّ عليك المحامي المناسب خلال يوم عمل واحد، مع التكلفة قبل بدء أي عمل.", da: "عاود ل Harlow & Price شنو وقع. المحامي المناسب كيجاوبك ف ظرف نهار ديال الخدمة، مع الثمن قبل ما تبدا أي خدمة." },
});

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(L.home) }, { href: `${BASE}/start`, label: t(L.start) }]}
        eyebrow={t({ en: "Takes about five minutes · costs nothing", fr: "Environ cinq minutes · gratuit", ar: "نحو خمس دقائق · بلا أي تكلفة", da: "تقريبا خمس دقايق · فابور" })}
        title={t({ en: "Tell us what happened", fr: "Racontez-nous ce qui s’est passé", ar: "أخبرنا بما حدث", da: "عاود لينا شنو وقع" })}
        intro={t({ en: "Three short steps. A lawyer reads it, not a call centre, and replies with what we would do and what it would cost.", fr: "Trois courtes étapes. C’est un avocat qui vous lit, pas un centre d’appels, et il vous répond avec ce que nous ferions et ce que cela coûterait.", ar: "ثلاث خطوات قصيرة. يقرؤه محامٍ لا مركز اتصال، ويردّ عليك بما سنفعله وبكم سيكلّف.", da: "تلت خطوات قصيرين. اللي كيقراها محامي، ماشي سونطر ديال المكالمات، وكيجاوبك بشنو غادي نديرو وشحال غادي يكلف." })} />
      {/* the form hydrates after the page shell, so the shared reveal layer must leave it alone */}
      <div data-no-motion><Suspense fallback={<div className="hp-wrap"><div className="hp-skeleton" /></div>}><Intake /></Suspense></div>
    </>
  );
}
