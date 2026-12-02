import { PageHero } from "@/kit/chrome";
import { Privacy } from "@/kit/legal";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE } from "../../data";
import { I18N } from "../../i18n";

const TITLE = { en: "Privacy policy", fr: "Politique de confidentialité", ar: "سياسة الخصوصية", da: "سياسة الخصوصية" };
export const generateMetadata = () => pageMeta(I18N, "/privacy", { title: TITLE });
const HOME = { en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" };

export default async function Page() {
  const { t, lang } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(HOME) }, { href: `${BASE}/privacy`, label: t(TITLE) }]} title={t(TITLE)} />
      <Privacy lang={lang} site={{ name: "Maison Lune", base: BASE, email: "hello@maisonlune.example", address: "Rua da Rosa 112, 1200-388 Lisbon, Portugal" }} />
    </>
  );
}
