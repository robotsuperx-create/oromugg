import { PageHero } from "@/kit/chrome";
import type { Tx } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { L } from "../../copy";
import { BASE, GATHERINGS, PHOTO_META } from "../../data";
import { GatheringForm } from "../../GatheringForm";
import { I18N } from "../../i18n";
import { PhotoSlot } from "../../Stand";

const TITLE: Tx = { en: "Weddings & gatherings", fr: "Mariages et réceptions", ar: "الأعراس والتجمعات", da: "العراسات واللمّات" };
export const generateMetadata = () => pageMeta(I18N, "/gatherings", {
  title: TITLE,
  description: { en: "Take all twelve rooms for a small wedding, a family reunion or a midweek team retreat in the Hudson Valley.", fr: "Prenez les douze chambres pour un petit mariage, des retrouvailles en famille ou un séminaire d’équipe en semaine dans la vallée de l’Hudson.", ar: "احجز الغرف الاثنتي عشرة كلها لعرس صغير، أو لمّ شمل عائلي، أو خلوة لفريق عمل وسط الأسبوع في وادي هدسون.", da: "خود الطناش د البيوت كاملين لعرس صغير، للمة ديال العائلة، ولا لخلوة ديال الخدمة وسط السيمانة ف وادي هدسون." },
});

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(L.home) }, { href: `${BASE}/gatherings`, label: t(L.gatherings) }]} eyebrow={t({ en: "The whole house, just for you", fr: "Toute la maison, rien que pour vous", ar: "البيت كله، لكم وحدكم", da: "الدار كاملة، غير ليكم" })} title={t(TITLE)}
        intro={t({ en: "Twelve rooms, a barn, an orchard and a kitchen that can feed sixty. Tell us what you have in mind and we'll send a proposal within two working days.", fr: "Douze chambres, une grange, un verger et une cuisine qui peut nourrir soixante personnes. Dites-nous ce que vous avez en tête et nous vous enverrons une proposition sous deux jours ouvrés.", ar: "اثنتا عشرة غرفة، وحظيرة، وبستان، ومطبخ يكفي لإطعام ستين شخصًا. أخبرنا بما تفكر فيه وسنرسل لك عرضًا خلال يومي عمل.", da: "طناش ديال البيوت، كوري، بستان، وكوزينة تقدر توكّل ستين واحد. قول لينا شنو ف بالك ونصيفطو ليك عرض ف جوج أيام ديال الخدمة." })} />
      <figure className="ah-plate-band">
        <PhotoSlot k="barn" className="ah-plate-img" />
        <figcaption>{t(PHOTO_META.barn.caption)}. {t({ en: "The 1880s timber barn: sixty at long tables, dancing until eleven.", fr: "La grange en bois des années 1880 : soixante convives à de longues tables, danse jusqu’à vingt-trois heures.", ar: "الحظيرة الخشبية من ثمانينيات القرن التاسع عشر: ستون ضيفًا على طاولات طويلة، ورقص حتى الحادية عشرة.", da: "الكوري ديال الخشب من سنوات 1880: ستين واحد ف طبلات طوال، والشطيح حتى للحداش." })}</figcaption>
      </figure>
      <section className="ah-section">
        <div className="ah-formats">
          {GATHERINGS.map((f) => (
            <article key={f.id} className="ah-format">
              <h2>{t(f.name)}</h2>
              <p className="ah-exp-meta">{t(f.cap)} · {t(f.price)} · {t(f.when)}</p>
              <p>{t(f.text)}</p>
              <ul className="ah-ticks">{f.inc.map((x) => <li key={x.en}>{t(x)}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>
      <section className="ah-section ah-enquire" id="enquire">
        <div>
          <h2 className="ah-h2">{t({ en: "Ask for a proposal", fr: "Demander une proposition", ar: "اطلب عرضًا", da: "طلب عرض" })}</h2>
          <p className="ah-muted">{t({ en: "We reply within two working days with dates that work, a sample menu and a full price. No obligation.", fr: "Nous répondons sous deux jours ouvrés avec des dates possibles, un exemple de menu et un prix complet. Sans engagement.", ar: "نردّ خلال يومي عمل بتواريخ مناسبة وقائمة طعام مقترحة وسعر كامل. دون أي التزام.", da: "كنجاوبو ف جوج أيام ديال الخدمة بتواريخ مناسبة، مثال ديال المينو، والثمن كامل. بلا حتى التزام." })}</p>
        </div>
        <GatheringForm />
      </section>
    </>
  );
}
