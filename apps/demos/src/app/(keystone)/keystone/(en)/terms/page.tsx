import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { Terms } from "@/kit/legal";
import { ADDRESS, BASE, EMAIL, W } from "../../data";
import { I18N } from "../../i18n";

const TITLE = { en: "Terms", fr: "Conditions d’utilisation", ar: "الشروط", da: "الشروط" };
export const generateMetadata = () => pageMeta(I18N, "/terms", { title: TITLE });

export default async function Page() {
  const { t, lang } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(W.home) }, { href: `${BASE}/terms`, label: t(TITLE) }]} title={t(TITLE)} />
      <Terms site={{ name: "Keystone Renovations", base: BASE, email: EMAIL, address: ADDRESS }} lang={lang} />
    </>
  );
}
