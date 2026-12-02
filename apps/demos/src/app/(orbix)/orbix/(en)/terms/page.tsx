import { Terms } from "@/kit/legal";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { Crumbs } from "../../Crumbs";
import { ADDRESS, BASE, COPY, EMAIL, NAME } from "../../data";
import { I18N } from "../../i18n";

const TITLE = { en: "Terms of sale", fr: "Conditions de vente", ar: "شروط البيع", da: "شروط البيع" };
export const generateMetadata = () => pageMeta(I18N, "/terms", { title: TITLE });

export default async function Page() {
  const { t, lang } = await getI18n(I18N);
  return (
    <>
      <header className="ox-mast ox-mast-tight">
        <div className="ox-wrap">
          <Crumbs trail={[{ href: BASE, label: t(COPY.home) }, { href: `${BASE}/terms`, label: t(TITLE) }]} />
          <h1>{t(TITLE)}</h1>
        </div>
      </header>
      <Terms lang={lang} site={{ name: NAME, base: BASE, email: EMAIL, address: ADDRESS }} />
    </>
  );
}
