import Link from "@/kit/i18n/client";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { Art } from "../../Art";
import { Cartel } from "../../Cartel";
import { BASE, COPY, piece, type PieceCode } from "../../data";
import { I18N } from "../../i18n";
import { CRUMB, Mast } from "../../Mast";

/** One exhibit per piece: a second format of the same piece shares its label. */
const EXHIBITS: [PieceCode, PieceCode | undefined, string][] = [
  ["couronne", undefined, "sr-r45"],
  ["strata", "strata-slice", "sr-r45"],
  ["croissant", "croissants-6", "sr-r34"],
  ["sphere", undefined, "sr-r11"],
];

const TITLE = { en: "The collection", fr: "La collection", ar: "المجموعة", da: "المجموعة" };
export const generateMetadata = () => pageMeta(I18N, "/collection", {
  title: TITLE,
  description: {
    en: "Every piece on the plinths at Sucré Royale today: La Couronne, Strata, the Croissant Royale and Sphère Noire, with what is inside each one.",
    fr: "Chaque pièce exposée aujourd’hui chez Sucré Royale : La Couronne, Strata, le Croissant Royale et Sphère Noire, avec la composition de chacune.",
    ar: "كل القطع المعروضة اليوم في Sucré Royale: La Couronne وStrata والكرواسون الملكي وSphère Noire، مع مكوّنات كل واحدة.",
    da: "كاع القطع اللي معروضين اليوم ف Sucré Royale: La Couronne، Strata، الكرواسون الملكي و Sphère Noire، مع شنو داخل كل وحدة.",
  },
});

export default async function Page() {
  const { t, money } = await getI18n(I18N);
  return (
    <>
      <Mast
        navLabel={t(CRUMB)}
        crumbs={[{ href: BASE, label: t(COPY.home) }, { href: `${BASE}/collection`, label: t(TITLE) }]}
        title={t({ en: "Everything on a plinth today", fr: "Tout ce qui est exposé aujourd’hui", ar: "كل ما على القواعد اليوم", da: "كلشي اللي فوق القواعد اليوم" })}
        lead={t({ en: "Read the label, then take it home. Pieces are made every morning and can be collected from tomorrow, or sent by courier across Paris.", fr: "Lisez le cartel, puis emportez la pièce. Tout est fait chaque matin, à retirer dès demain ou livré par coursier dans Paris.", ar: "اقرأ البطاقة، ثم خذ القطعة معك. تُصنع القطع كل صباح، ويمكن استلامها ابتداءً من الغد أو إرسالها بالساعي داخل باريس.", da: "قرا البطاقة، ومن بعد دّي القطعة معاك. القطع كيتصاوبو كل صباح، تقدر تاخدهم من غدّا ولا نصيفطوهم بالكورسيي ف باريس." })}
      />
      <section className="sr-wall" aria-label={t(TITLE)}>
        <div className="sr-wrap">
          <ul className="sr-wall-grid">
            {EXHIBITS.map(([code, also, ratio]) => {
              const p = piece(code);
              return (
                <li key={code} className="sr-work" id={code}>
                  <div className={`sr-frame ${ratio}`}><Art id={p.art} alt={t(p.alt)} pos={p.pos} sizes="(max-width: 760px) 92vw, 30vw" /></div>
                  <Cartel code={code} also={also} />
                </li>
              );
            })}
            <li className="sr-work" id="ecrin">
              <div className="sr-frame sr-r45"><Art id="s07" alt={t({ en: "An open red lacquered box holding twelve macarons on white marble", fr: "Un écrin laqué rouge ouvert, douze macarons sur du marbre blanc", ar: "علبة حمراء مطليّة مفتوحة فيها اثنتا عشرة ماكرون على رخام أبيض", da: "علبة حمرا مدهونة محلولة فيها تناش ماكرون فوق رخام بيض" })} sizes="(max-width: 760px) 92vw, 30vw" /></div>
              <div className="sr-cartel">
                <p className="sr-cartel-title"><cite lang="fr">Écrin</cite>, <span dir="ltr">2026</span></p>
                <p className="sr-cartel-kind">{t({ en: "Macarons, by the box", fr: "Macarons, à l’écrin", ar: "ماكرون بالعلبة", da: "ماكرون بالعلبة" })}</p>
                <p className="sr-cartel-medium">{t({ en: "Five flavours in a lacquered box with a brass edge, filled in the order you choose", fr: "Cinq parfums dans un écrin laqué cerclé de laiton, garni dans l’ordre que vous choisissez", ar: "خمس نكهات في علبة مطليّة بحافة نحاسية، تُملأ بالترتيب الذي تختاره", da: "خمسة د النكهات ف علبة مدهونة بحاشية ديال النحاس، كتعمّر بالترتيب اللي بغيتي" })}</p>
                <p className="sr-cartel-size">{t({ en: "6, 12 or 24 pieces, from €19", fr: "6, 12 ou 24 pièces, dès 19 €", ar: `6 أو 12 أو 24 قطعة، ابتداءً من ${money(19, "EUR", { maximumFractionDigits: 0 })}`, da: `6 ولا 12 ولا 24 حبة، من ${money(19, "EUR", { maximumFractionDigits: 0 })}` })}</p>
                <Link className="sr-acquire" href={`${BASE}/box`}><span>{t(COPY.box)}</span></Link>
              </div>
            </li>
            <li className="sr-work" id="ceremonie">
              <div className="sr-frame sr-r34"><Art id="s08" alt={t({ en: "A three-tier ivory cake wrapped in oxblood sugar ribbons, in a red gallery", fr: "Un gâteau ivoire à trois étages enrubanné de sucre sang-de-bœuf, dans une galerie rouge", ar: "كعكة عاجية من ثلاث طبقات ملفوفة بأشرطة سكّر قانية في قاعة حمراء", da: "گاطو بلون العاج ديال تلت طبقات ملفوف بشرائط ديال السكر حمرين غامقين ف صالة حمرا" })} sizes="(max-width: 760px) 92vw, 30vw" /></div>
              <div className="sr-cartel">
                <p className="sr-cartel-title"><cite lang="fr">Grand Cérémonie</cite>, <span dir="ltr">2026</span></p>
                <p className="sr-cartel-kind">{t({ en: "Celebration cake, to order", fr: "Gâteau de fête, sur commande", ar: "كعكة احتفال، عند الطلب", da: "گاطو ديال الحفلة، على الطلب" })}</p>
                <p className="sr-cartel-medium">{t({ en: "Vanilla and raspberry tiers in ivory, sculpted sugar ribbons, sugar roses edged in gold leaf", fr: "Étages vanille et framboise sous ivoire, rubans de sucre sculptés, roses en sucre bordées d’or", ar: "طبقات بالفانيليا والتوت بلون العاج، أشرطة سكّر منحوتة، وورود سكّر بحواف من ورق الذهب", da: "طبقات بالفانيلا والفرامبواز بلون العاج، شرائط ديال السكر منحوتة، وورود ديال السكر بحواشي ديال الذهب" })}</p>
                <p className="sr-cartel-size">{t({ en: "30 to 80 servings, a week’s notice", fr: "30 à 80 parts, une semaine de délai", ar: "من 30 إلى 80 حصة، بمهلة أسبوع", da: "من 30 حتى ل 80 طرف، بمهلة ديال سيمانة" })}</p>
                <Link className="sr-acquire" href={`${BASE}/cakes`}><span>{t({ en: "Order a cake", fr: "Commander un gâteau", ar: "اطلب كعكة", da: "طلب گاطو" })}</span></Link>
              </div>
            </li>
          </ul>
          <div className="sr-wall-more">
            <p>{t({ en: "Macarons are sold by the box, and cakes for more than six are made to order.", fr: "Les macarons se vendent à l’écrin, et les gâteaux de plus de six parts se font sur commande.", ar: "تُباع الماكرون بالعلبة، وتُصنع الكعكات التي تزيد على ست حصص عند الطلب.", da: "الماكرون كيتباعو بالعلبة، والگاطوات اللي فوق ستة د الطراف كيتصاوبو على الطلب." })}</p>
            <div className="sr-row">
              <Link className="sr-btn" href={`${BASE}/box`}>{t(COPY.box)}</Link>
              <Link className="sr-btn sr-btn-ghost" href={`${BASE}/cakes`}>{t(COPY.cakes)}</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
