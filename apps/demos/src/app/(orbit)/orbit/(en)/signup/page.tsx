import { Suspense } from "react";
import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, JOIN } from "../../data";
import { I18N } from "../../i18n";
import { Signup } from "../../Signup";

export const generateMetadata = () => pageMeta(I18N, "/signup", {
  title: JOIN,
  description: { en: "Orbit is in private beta. Join the waitlist, tell us about your data stack and see your place in the queue.", fr: "Orbit est en bêta privée. Rejoignez la liste d’attente, parlez-nous de vos outils data et voyez votre place dans la file.", ar: "Orbit في نسخة تجريبية خاصة. انضم إلى قائمة الانتظار، وأخبرنا عن أدوات بياناتك، واعرف مكانك في الصف.", da: "Orbit فالبيطا الخاصة. دخل للائحة الانتظار، قول لينا على الأدوات ديال البيانات ديالك وشوف البلاصة ديالك فالصف." },
});

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, { href: `${BASE}/signup`, label: t(JOIN) }]} eyebrow={t({ en: "Private beta", fr: "Bêta privée", ar: "نسخة تجريبية خاصة", da: "بيطا خاصة" })} title={t(JOIN)} intro={t({ en: "We onboard about forty teams a week, in waitlist order. Tell us about your stack and we’ll match you with the right onboarding call.", fr: "Nous accueillons une quarantaine d’équipes par semaine, dans l’ordre de la liste. Parlez-nous de vos outils et nous vous proposerons le bon appel d’accueil.", ar: "نستقبل نحو أربعين فريقًا كل أسبوع، حسب ترتيب قائمة الانتظار. أخبرنا عن أدواتك وسنوجّهك إلى مكالمة الانطلاق المناسبة.", da: "كنستقبلو تقريبا ربعين فريق فالسيمانة، على حساب الترتيب ديال اللائحة. قول لينا على الأدوات ديالك ونوجهوك للمكالمة المناسبة ديال البداية." })} />
      <section className="ob-section ob-section-tight ob-signup-grid">
        <Suspense fallback={<div className="ob-skel" aria-hidden="true" />}><Signup /></Suspense>
        <aside className="ob-side-card">
          <h2 className="ob-h3">{t({ en: "What happens next", fr: "La suite", ar: "ماذا يحدث بعد ذلك", da: "شنو كيوقع من بعد" })}</h2>
          <ol className="ob-setup">
            <li>{t({ en: "You get a place in the queue right away.", fr: "Vous obtenez tout de suite une place dans la file.", ar: "تحصل على مكان في الصف فورًا.", da: "كتاخد البلاصة ديالك فالصف ديريكت." })}</li>
            <li>{t({ en: "When your turn comes, we email an invite link and a 20-minute onboarding slot.", fr: "Quand votre tour arrive, nous envoyons un lien d’invitation et un créneau d’accueil de 20 minutes.", ar: "حين يحين دورك، نرسل إليك رابط دعوة وموعد انطلاق مدته 20 دقيقة.", da: "ملي يجي الدور ديالك، كنصيفطو ليك رابط الدعوة وموعد ديال البداية ديال 20 دقيقة." })}</li>
            <li>{t({ en: "Most teams ask their first real question within a week of the invite.", fr: "La plupart des équipes posent leur première vraie question dans la semaine qui suit l’invitation.", ar: "تطرح معظم الفرق أول سؤال حقيقي خلال أسبوع من الدعوة.", da: "أغلب الفرق كيسوّلو أول سؤال بصح فسيمانة من بعد الدعوة." })}</li>
          </ol>
        </aside>
      </section>
    </>
  );
}
