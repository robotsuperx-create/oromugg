import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { Terms } from "@/kit/legal";
import { ADDRESS, BASE, EMAIL, NAME, W } from "../../data";
import { I18N } from "../../i18n";

const TITLE = { en: "Terms of use", fr: "Conditions d’utilisation", ar: "شروط الاستخدام", da: "شروط الاستخدام" };
export const generateMetadata = () => pageMeta(I18N, "/terms", { title: TITLE });

export default async function Page() {
  const { t, lang } = await getI18n(I18N);
  return (
    <div className="vm-plain">
      <PageHero crumbs={[{ href: BASE, label: t(W.home) }, { href: `${BASE}/terms`, label: t(TITLE) }]} title={t(TITLE)} />
      <Terms site={{ name: NAME, base: BASE, email: EMAIL, address: ADDRESS }} lang={lang} />
    </div>
  );
}
