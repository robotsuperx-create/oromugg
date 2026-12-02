import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BagView } from "../../Bag";
import { Crumbs } from "../../Crumbs";
import { BASE, COPY } from "../../data";
import { I18N } from "../../i18n";

export const generateMetadata = () => pageMeta(I18N, "/bag", {
  title: { en: "Your bag", fr: "Votre panier", ar: "سلتك", da: "الباني ديالك" },
  robots: { index: false },
});

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <header className="ox-mast ox-mast-tight">
        <div className="ox-wrap">
          <Crumbs trail={[{ href: BASE, label: t(COPY.home) }, { href: `${BASE}/bag`, label: t(COPY.bag) }]} />
          <h1>{t({ en: "Your bag", fr: "Votre panier", ar: "سلتك", da: "الباني ديالك" })}</h1>
        </div>
      </header>
      <section className="ox-wrap ox-bagsec" aria-label={t(COPY.bag)}>
        <BagView />
      </section>
    </>
  );
}
