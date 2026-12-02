import { PageHero } from "@/kit/chrome";
import { Terms } from "@/kit/legal";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, SITE } from "../../data";
import { I18N } from "../../i18n";

const TITLE = { fr: "Mentions légales", en: "Legal notice", ar: "الإشعار القانوني", da: "المعلومات القانونية" };
export const generateMetadata = () => pageMeta(I18N, "/mentions-legales", { title: TITLE });
const HOME = { fr: "Accueil", en: "Home", ar: "الرئيسية", da: "الرئيسية" };

export default async function Page() {
  const { t, lang } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(HOME) }, { href: `${BASE}/mentions-legales`, label: t(TITLE) }]} title={t({ fr: "Mentions légales et conditions", en: "Legal notice and terms", ar: "الإشعار القانوني والشروط", da: "المعلومات القانونية والشروط" })} />
      <Terms lang={lang} site={SITE} />
    </>
  );
}
