import { Suspense } from "react";
import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE } from "../../data";
import { I18N } from "../../i18n";
import { RdvBooking } from "../../RdvBooking";

const TITLE = { fr: "Prendre rendez-vous", en: "Book a meeting", ar: "احجز موعدًا", da: "خود موعد" };
export const generateMetadata = () => pageMeta(I18N, "/rendez-vous", {
  title: TITLE,
  description: { fr: "Réservez un premier échange offert de 30 minutes avec un expert-comptable, au cabinet à Lyon 6e, en visio ou par téléphone.", en: "Book a free 30-minute first conversation with a chartered accountant, at the office in Lyon 6th, by video or by phone.", ar: "احجز لقاءً أول مجانيًا لمدة 30 دقيقة مع خبير محاسب، في المكتب بليون 6، أو بالفيديو، أو بالهاتف.", da: "حجز أول لقاء فابور ديال 30 دقيقة مع خبير فالمحاسبة، فالمكتب فليون 6، بالفيديو ولا فالتيليفون." },
});
const HOME = { fr: "Accueil", en: "Home", ar: "الرئيسية", da: "الرئيسية" };

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(HOME) }, { href: `${BASE}/rendez-vous`, label: t({ fr: "Rendez-vous", en: "Meetings", ar: "المواعيد", da: "المواعيد" }) }]} eyebrow={t({ fr: "Premier échange offert", en: "First conversation free", ar: "اللقاء الأول مجاني", da: "أول لقاء فابور" })} title={t(TITLE)} intro={t({ fr: "Choisissez l’objet, le format et le créneau qui vous conviennent. La confirmation est immédiate.", en: "Choose the subject, format and time slot that suit you. Confirmation is immediate.", ar: "اختر الموضوع والصيغة والموعد المناسب لك. التأكيد فوري.", da: "ختار الموضوع، الطريقة والوقت اللي مناسبين ليك. التأكيد كيكون دغيا." })} />
      <section className="cm-section cm-section-tight"><Suspense fallback={<div className="cm-skel" aria-hidden="true" />}><RdvBooking /></Suspense></section>
    </>
  );
}
