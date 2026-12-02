import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { Terms } from "@/kit/legal";
import { ADDRESS, BASE, C, EMAIL } from "../../data";
import { I18N } from "../../i18n";

const TITLE = { en: "Terms", fr: "Conditions d’utilisation", ar: "الشروط", da: "الشروط" };
export const generateMetadata = () => pageMeta(I18N, "/terms", { title: TITLE });

export default async function Page() {
  const { t, lang } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(C.home) }, { href: `${BASE}/terms`, label: t(TITLE) }]} title={t(TITLE)} />
      <Terms site={{ name: "Brightsmile Dental", base: BASE, email: EMAIL, address: ADDRESS }} lang={lang} />
    </>
  );
}
