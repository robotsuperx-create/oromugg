import { Privacy } from "@/kit/legal";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { Crumbs } from "../../Crumbs";
import { ADDRESS, BASE, COPY, EMAIL, NAME } from "../../data";
import { I18N } from "../../i18n";

const TITLE = { en: "Privacy policy", fr: "Politique de confidentialité", ar: "سياسة الخصوصية", da: "سياسة الخصوصية" };
export const generateMetadata = () => pageMeta(I18N, "/privacy", { title: TITLE });

export default async function Page() {
  const { t, lang } = await getI18n(I18N);
  return (
    <>
      <header className="ox-mast ox-mast-tight">
        <div className="ox-wrap">
          <Crumbs trail={[{ href: BASE, label: t(COPY.home) }, { href: `${BASE}/privacy`, label: t(TITLE) }]} />
          <h1>{t(TITLE)}</h1>
        </div>
      </header>
      <Privacy lang={lang} site={{ name: NAME, base: BASE, email: EMAIL, address: ADDRESS }} />
    </>
  );
}
