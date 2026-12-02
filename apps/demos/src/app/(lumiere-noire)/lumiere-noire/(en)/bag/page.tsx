import Link from "@/kit/i18n/client";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { Bag } from "../../Bag";
import { BASE } from "../../data";
import { I18N } from "../../i18n";

const TITLE = { en: "Your bag", fr: "Votre panier", ar: "سلّتك", da: "السلة ديالك" };
export const generateMetadata = () => pageMeta(I18N, "/bag", { title: TITLE, robots: { index: false } });

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <section className="ln-bag-page" data-phase="day" aria-labelledby="mast-title">
      <div className="ln-wrap">
        <nav className="ln-crumbs" aria-label={t({ en: "Breadcrumb", fr: "Fil d’Ariane", ar: "مسار التنقل", da: "فين كاين" })}>
          <ol><li><Link href={BASE}>Lumière Noire</Link></li><li aria-current="page">{t({ en: "Bag", fr: "Panier", ar: "السلة", da: "السلة" })}</li></ol>
        </nav>
        <h1 id="mast-title" className="ln-h1 ln-mast-h">{t(TITLE)}</h1>
        <Bag />
      </div>
    </section>
  );
}
