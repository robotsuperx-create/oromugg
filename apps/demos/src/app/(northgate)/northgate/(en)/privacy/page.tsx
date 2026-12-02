import { PageHero } from "@/kit/chrome";
import { Privacy } from "@/kit/legal";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE } from "../../data";
import { I18N } from "../../i18n";

const TITLE = { en: "Privacy policy", fr: "Politique de confidentialité", ar: "سياسة الخصوصية", da: "سياسة الخصوصية" };
export const generateMetadata = () => pageMeta(I18N, "/privacy", { title: TITLE });

export default async function Page() {
  const { t, lang } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, { href: `${BASE}/privacy`, label: t(TITLE) }]} title={t(TITLE)} />
      <Privacy lang={lang} site={{ name: "Northgate Realty", base: BASE, email: "hello@northgate.example", address: "480 Canal Street, Northgate, IL 60614" }} />
    </>
  );
}
