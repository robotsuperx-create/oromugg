import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { Terms } from "@/kit/legal";
import { ADDRESS, BASE, EMAIL, W } from "../../data";
import { I18N } from "../../i18n";

const TITLE = { en: "Terms & waiver", fr: "Conditions et décharge", ar: "الشروط وإقرار المسؤولية", da: "الشروط وإبراء الذمة" };
export const generateMetadata = () => pageMeta(I18N, "/terms", { title: TITLE });

const MEMBERSHIP = {
  en: [
    "Monthly plans renew every 30 days and can be cancelled with 30 days’ notice from your account. There is no joining fee.",
    "Memberships can be frozen for one to three months, up to twice a year. Your renewal date moves back by the same time.",
    "Cancel a class at least two hours before it starts and it doesn’t count. Later cancellations and no-shows use the class.",
    "Class packs are valid for three months from purchase.",
  ],
  fr: [
    "Les formules mensuelles se renouvellent tous les 30 jours et peuvent être résiliées avec 30 jours de préavis depuis votre compte. Il n’y a pas de frais d’inscription.",
    "Un abonnement peut être suspendu d’un à trois mois, jusqu’à deux fois par an. Votre date de renouvellement est décalée d’autant.",
    "Annulez un cours au moins deux heures avant son début et il n’est pas décompté. Les annulations plus tardives et les absences consomment le cours.",
    "Les carnets de cours sont valables trois mois à compter de l’achat.",
  ],
  ar: [
    "تتجدد الخطط الشهرية كل 30 يومًا، ويمكن إلغاؤها بإشعار قبل 30 يومًا من حسابك. لا توجد رسوم انضمام.",
    "يمكن تجميد الاشتراك من شهر إلى ثلاثة أشهر، حتى مرتين في السنة. ويتأخر موعد التجديد بالمدة نفسها.",
    "ألغِ الحصة قبل بدايتها بساعتين على الأقل ولن تُحتسب. أما الإلغاء المتأخر أو الغياب فيُحتسب حصة.",
    "باقات الحصص صالحة لمدة ثلاثة أشهر من تاريخ الشراء.",
  ],
  da: [
    "الاشتراكات الشهرية كيتجددو كل 30 يوم، وتقدر تلغيهم بإشعار ديال 30 يوم من الحساب ديالك. ما كاينش خلاص التسجيل.",
    "تقدر تجمد الاشتراك من شهر حتى لتلت شهور، حتى لجوج مرات ف العام. والتاريخ ديال التجديد كيتأخر بنفس المدة.",
    "لغي الحصة على الأقل جوج سوايع قبل ما تبدا وما كتتحسبش. الإلغاء المعطل والغياب كيتحسبو حصة.",
    "باقات الحصص صالحين تلت شهور من نهار الشرا.",
  ],
};
const WAIVER = {
  en: "Strength and conditioning training involves physical exertion and a risk of injury. By training at Forge you confirm that you are fit to exercise or have consulted a doctor, that you will follow your coach’s instructions and tell them about any injury or condition before class, and that you train at your own risk except where an injury is caused by our negligence.",
  fr: "L’entraînement de force et de conditionnement implique un effort physique et un risque de blessure. En vous entraînant chez Forge, vous confirmez être apte à l’exercice ou avoir consulté un médecin, suivre les consignes de votre coach et le prévenir de toute blessure ou pathologie avant le cours, et vous entraîner à vos propres risques, sauf blessure causée par notre négligence.",
  ar: "ينطوي تدريب القوة واللياقة على مجهود بدني وخطر الإصابة. بتدرّبك في Forge تؤكد أنك لائق لممارسة الرياضة أو أنك استشرت طبيبًا، وأنك ستتبع تعليمات مدرّبك وتخبره بأي إصابة أو حالة صحية قبل الحصة، وأنك تتدرّب على مسؤوليتك الخاصة إلا إذا كانت الإصابة ناتجة عن إهمال منا.",
  da: "التدريب ديال القوة واللياقة فيه مجهود بدني وخطر ديال الإصابة. ملي كتدرب ف Forge كتأكد بلي صحتك كتسمح ليك بالرياضة ولا شاورتي طبيب، وبلي غادي تتبع التعليمات ديال الكوتش وتقولو على أي إصابة ولا حالة صحية قبل الحصة، وبلي كتدرب على مسؤوليتك، من غير إلا كانت الإصابة بسبب إهمال منا.",
};

export default async function Page() {
  const { t, lang } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(W.home) }, { href: `${BASE}/terms`, label: t(TITLE) }]} title={t(TITLE)} />
      <Terms site={{ name: "Forge Fitness", base: BASE, email: EMAIL, address: ADDRESS }} lang={lang} />
      <section className="kit-legal" id="waiver">
        <h2>{t({ en: "Membership terms", fr: "Conditions d’abonnement", ar: "شروط الاشتراك", da: "شروط الاشتراك" })}</h2>
        <ul>{t(MEMBERSHIP).map((x) => <li key={x}>{x}</li>)}</ul>
        <h2>{t({ en: "Waiver", fr: "Décharge de responsabilité", ar: "إقرار المسؤولية", da: "إبراء الذمة" })}</h2>
        <p>{t(WAIVER)}</p>
      </section>
    </>
  );
}
