import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { Privacy } from "@/kit/legal";
import { ADDRESS, BASE, EMAIL, NAME, W } from "../../data";
import { I18N } from "../../i18n";

const TITLE = { en: "Privacy policy", fr: "Politique de confidentialité", ar: "سياسة الخصوصية", da: "سياسة الخصوصية" };
export const generateMetadata = () => pageMeta(I18N, "/privacy", { title: TITLE });

export default async function Page() {
  const { t, lang } = await getI18n(I18N);
  return (
    <div className="vm-plain">
      <PageHero crumbs={[{ href: BASE, label: t(W.home) }, { href: `${BASE}/privacy`, label: t(TITLE) }]} title={t(TITLE)} />
      <Privacy site={{ name: NAME, base: BASE, email: EMAIL, address: ADDRESS }} lang={lang} />
    </div>
  );
}
