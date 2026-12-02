import { getI18n, pageMeta } from "@/kit/i18n/server";
import { Bag } from "../../Bag";
import { I18N } from "../../i18n";
import { Mast } from "../../Mast";

const TITLE = { en: "Your bag", fr: "Votre panier", ar: "حقيبتك", da: "الصاك ديالك" };
export const generateMetadata = () => pageMeta(I18N, "/bag", { title: TITLE, robots: { index: false } });

export default async function Page() {
  const i = await getI18n(I18N);
  return (
    <>
      <Mast i={i} here={i.t(TITLE)} title={i.t(TITLE)} />
      <section className="ns-wrap ns-page" aria-label={i.t(TITLE)}>
        <Bag />
      </section>
    </>
  );
}
