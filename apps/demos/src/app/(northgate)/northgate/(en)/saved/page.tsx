import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE } from "../../data";
import { I18N } from "../../i18n";
import { SavedView } from "../../SavedView";

const TITLE = { en: "Saved homes & viewings", fr: "Biens enregistrés et visites", ar: "المنازل المحفوظة والزيارات", da: "الديور المحفوظين والزيارات" };
export const generateMetadata = () => pageMeta(I18N, "/saved", { title: TITLE, robots: { index: false } });

export default async function Saved() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, { href: `${BASE}/saved`, label: t({ en: "Saved", fr: "Enregistrés", ar: "المحفوظات", da: "المحفوظين" }) }]} eyebrow={t({ en: "Your shortlist", fr: "Votre sélection", ar: "قائمتك المختصرة", da: "اللائحة ديالك" })} title={t(TITLE)} />
      <SavedView />
    </>
  );
}
