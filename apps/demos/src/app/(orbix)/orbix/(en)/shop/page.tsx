import { getI18n, pageMeta } from "@/kit/i18n/server";
import { Crumbs } from "../../Crumbs";
import { BASE, COPY } from "../../data";
import { I18N } from "../../i18n";
import { Shelf } from "../../Shop";

export const generateMetadata = () => pageMeta(I18N, "/shop", {
  title: { en: "Shop", fr: "Boutique", ar: "المتجر", da: "الحانوت" },
  description: {
    en: "The whole Orbix range: Halo cases, Puck and Brick chargers, Pebble earbuds, Arm mounts, the Lens kit, Cord and Ring. Marked against your phone.",
    fr: "Toute la gamme Orbix : coques Halo, chargeurs Puck et Brick, écouteurs Pebble, supports Arm, Lens kit, Cord et Ring. Avec ce qui va à votre téléphone.",
    ar: "مجموعة Orbix كاملة: أغطية Halo، وشواحن Puck وBrick، وسماعات Pebble، وحوامل Arm، وLens kit، وCord وRing، مع ما يناسب هاتفك.",
    da: "الحوايج ديال Orbix كاملين: كوكات Halo، الشارجورات Puck وBrick، السماعات Pebble، الحوامل Arm، Lens kit، Cord وRing، مع شنو كيجي مع تيليفونك.",
  },
});

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <header className="ox-mast">
        <div className="ox-wrap">
          <Crumbs trail={[{ href: BASE, label: t(COPY.home) }, { href: `${BASE}/shop`, label: t(COPY.shop) }]} />
          <h1>{t({ en: "Everything, cut to fit.", fr: "Tout, taillé sur mesure.", ar: "كل شيء، مفصّل على المقاس.", da: "كلشي، مفصّل على القدّ." })}</h1>
          <p className="ox-mast-lead">{t({ en: "Eight pieces. Choose your phone once and each one tells you whether it fits.", fr: "Huit pièces. Choisissez votre téléphone une fois : chacune vous dit si elle lui va.", ar: "ثماني قطع. اختر هاتفك مرة واحدة وستخبرك كل قطعة إن كانت تناسبه.", da: "تمنية ديال الحوايج. ختار التيليفون ديالك مرة وحدة وكل حاجة غادي تقول ليك واش كتجي معاه." })}</p>
        </div>
      </header>
      <section className="ox-wrap ox-shelfsec" aria-label={t({ en: "Products", fr: "Produits", ar: "المنتجات", da: "المنتوجات" })}>
        <Shelf />
      </section>
    </>
  );
}
