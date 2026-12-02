import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { Appointments } from "../../Appointments";
import { BASE, C } from "../../data";
import { I18N } from "../../i18n";

export const generateMetadata = () => pageMeta(I18N, "/appointments", {
  title: C.mine,
  description: { en: "See, move or cancel your Brightsmile Dental appointments.", fr: "Consultez, déplacez ou annulez vos rendez-vous chez Brightsmile Dental.", ar: "اعرض مواعيدك في Brightsmile Dental أو انقلها أو ألغِها.", da: "شوف، بدّل ولا لغي المواعيد ديالك ف Brightsmile Dental." },
});

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(C.home) }, { href: `${BASE}/appointments`, label: t(C.mine) }]} title={t(C.mine)} intro={t({ en: "Move or cancel for free up to 24 hours before your visit.", fr: "Déplacez ou annulez gratuitement jusqu’à 24 heures avant votre visite.", ar: "انقل موعدك أو ألغِه مجانًا حتى 24 ساعة قبل زيارتك.", da: "بدّل ولا لغي بلاش حتى 24 ساعة قبل الزيارة." })} />
      <Appointments />
    </>
  );
}
