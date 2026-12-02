import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BagView } from "../../BagView";
import { BASE, COPY } from "../../data";
import { I18N } from "../../i18n";
import { CRUMB, Mast } from "../../Mast";

const TITLE = { en: "Your bag", fr: "Votre panier", ar: "سلتك", da: "القفة ديالك" };
export const generateMetadata = () => pageMeta(I18N, "/bag", { title: TITLE, robots: { index: false } });

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <Mast navLabel={t(CRUMB)} crumbs={[{ href: BASE, label: t(COPY.home) }, { href: `${BASE}/bag`, label: t(COPY.bag) }]} title={t(TITLE)} />
      <section className="sr-flow" aria-label={t(TITLE)}>
        <div className="sr-wrap"><BagView /></div>
      </section>
    </>
  );
}
