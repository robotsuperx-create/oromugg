import { Terms } from "@/kit/legal";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { ADDRESS, BASE, COPY, EMAIL, NAME } from "../../data";
import { I18N } from "../../i18n";
import { CRUMB, Mast } from "../../Mast";

const TITLE = { en: "Terms of use", fr: "Conditions d’utilisation", ar: "شروط الاستخدام", da: "شروط الاستخدام" };
export const generateMetadata = () => pageMeta(I18N, "/terms", { title: TITLE });

export default async function Page() {
  const { t, lang } = await getI18n(I18N);
  return (
    <>
      <Mast navLabel={t(CRUMB)} crumbs={[{ href: BASE, label: t(COPY.home) }, { href: `${BASE}/terms`, label: t(TITLE) }]} title={t(TITLE)} />
      <div className="sr-legal"><Terms lang={lang} site={{ name: NAME, base: BASE, email: EMAIL, address: ADDRESS }} /></div>
    </>
  );
}
