import { PageHero } from "@/kit/chrome";
import { Terms } from "@/kit/legal";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { ADDRESS, BASE, EMAIL } from "../../data";
import { I18N } from "../../i18n";

const TITLE = { en: "Terms of use", fr: "Conditions d’utilisation", ar: "شروط الاستخدام", da: "شروط الاستخدام" };
export const generateMetadata = () => pageMeta(I18N, "/terms", { title: TITLE });

export default async function Page() {
  const { t, lang } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, { href: `${BASE}/terms`, label: t(TITLE) }]} title={t(TITLE)} />
      <Terms lang={lang} site={{ name: "Olive & Ember", base: BASE, email: EMAIL, address: ADDRESS }} />
    </>
  );
}
