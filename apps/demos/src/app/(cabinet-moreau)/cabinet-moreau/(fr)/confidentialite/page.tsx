import { PageHero } from "@/kit/chrome";
import { Privacy } from "@/kit/legal";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, SITE } from "../../data";
import { I18N } from "../../i18n";

const TITLE = { fr: "Politique de confidentialité", en: "Privacy policy", ar: "سياسة الخصوصية", da: "سياسة الخصوصية" };
export const generateMetadata = () => pageMeta(I18N, "/confidentialite", { title: TITLE });
const HOME = { fr: "Accueil", en: "Home", ar: "الرئيسية", da: "الرئيسية" };

export default async function Page() {
  const { t, lang } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(HOME) }, { href: `${BASE}/confidentialite`, label: t({ fr: "Confidentialité", en: "Privacy", ar: "الخصوصية", da: "الخصوصية" }) }]} title={t(TITLE)} />
      <Privacy lang={lang} site={SITE} />
    </>
  );
}
