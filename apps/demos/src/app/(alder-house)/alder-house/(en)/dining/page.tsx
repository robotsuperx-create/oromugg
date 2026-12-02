import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { L } from "../../copy";
import { BASE, PHOTO_META } from "../../data";
import { I18N } from "../../i18n";
import { MenuCard } from "../../sections";
import { PhotoSlot } from "../../Stand";
import { SupperForm } from "../../SupperForm";

export const generateMetadata = () => pageMeta(I18N, "/dining", {
  title: L.dining,
  description: { en: "Breakfast every morning and a five-course supper by the fire from Thursday to Sunday, cooked from what the Hudson Valley farms bring in.", fr: "Le petit-déjeuner chaque matin et un souper en cinq plats au coin du feu du jeudi au dimanche, cuisiné avec ce qu’apportent les fermes de la vallée de l’Hudson.", ar: "الفطور كل صباح، وعشاء من خمسة أطباق بجانب النار من الخميس إلى الأحد، يُطهى مما تجلبه مزارع وادي هدسون.", da: "الفطور كل صباح، وعشا ديال خمسة د الطباسل حدا العافية من الخميس حتى للحد، مطيّب بداكشي اللي كتجيبو الفيرمات ديال وادي هدسون." },
});

export default async function Page() {
  const i = await getI18n(I18N);
  const { t } = i;
  const usd = (n: number) => i.money(n, "USD", { maximumFractionDigits: 0 });
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(L.home) }, { href: `${BASE}/dining`, label: t(L.dining) }]} eyebrow={t({ en: "Cooked from the valley", fr: "Cuisiné avec la vallée", ar: "مطبوخ من خيرات الوادي", da: "مطيّب من خير الوادي" })} title={t({ en: "Breakfast, and supper by the fire", fr: "Le petit-déjeuner, et le souper au coin du feu", ar: "الفطور، والعشاء بجانب النار", da: "الفطور، والعشا حدا العافية" })}
        intro={t({ en: "Breakfast is included with every room. From Thursday to Sunday the old parlour turns into a dining room for eight tables and one set menu.", fr: "Le petit-déjeuner est compris avec chaque chambre. Du jeudi au dimanche, l’ancien salon devient une salle à manger de huit tables avec un menu unique.", ar: "الفطور مشمول مع كل غرفة. ومن الخميس إلى الأحد يتحول الصالون القديم إلى غرفة طعام بثماني طاولات وقائمة طعام واحدة ثابتة.", da: "الفطور داخل مع كل بيت. ومن الخميس حتى للحد، الصالون القديم كيولي بيت ديال الماكلة فيها تمنية د الطبلات ومينو واحد." })} />

      <section className="ah-section ah-dine">
        <img src="/img/alder-house/breakfast.webp" alt={t({ en: "Sourdough, butter, eggs and berries on a table on the porch", fr: "Pain au levain, beurre, œufs et baies sur une table de la véranda", ar: "خبز مخمّر وزبدة وبيض وتوت على طاولة في الشرفة", da: "خبز بالخميرة البلدية، زبدة، بيض وتوت فوق طبلة ف البورش" })} width={1200} height={800} loading="lazy" />
        <div>
          <p className="ah-eyebrow">{t({ en: "Every morning", fr: "Chaque matin", ar: "كل صباح", da: "كل صباح" })} · <bdi dir="ltr">7:30 – 10:30</bdi></p>
          <h2>{t({ en: "Breakfast", fr: "Petit-déjeuner", ar: "الفطور", da: "الفطور" })}</h2>
          <p>{t({ en: "Served in the dining room by the window, or on the porch when it's warm. Tell us the night before if you need it early for a hike.", fr: "Servi dans la salle à manger près de la fenêtre, ou sur la véranda quand il fait doux. Prévenez-nous la veille si vous le voulez tôt pour une randonnée.", ar: "يُقدَّم في غرفة الطعام قرب النافذة، أو على الشرفة حين يكون الجو دافئًا. أخبرنا في الليلة السابقة إن احتجته باكرًا من أجل نزهة جبلية.", da: "كيتقدّم ف بيت الماكلة حدا الشرجم، ولا ف البورش ملي كيكون الجو سخون. قول لينا الليلة اللي قبل إلا بغيتيه بكري حيت غادي تمشي تتسارى." })}</p>
          <ul className="ah-ticks">
            <li>{t({ en: "Sourdough baked at five, cultured butter, our own jams", fr: "Pain au levain cuit à cinq heures, beurre de culture, nos propres confitures", ar: "خبز مخمّر يُخبز في الخامسة فجرًا، وزبدة مخمّرة، ومربّيات من صنعنا", da: "خبز بالخميرة البلدية كيطيب مع الخمسة د الصباح، زبدة مخمّرة، والكونفيتور ديالنا" })}</li>
            <li>{t({ en: "Eggs any way from the farm on Mill Road", fr: "Œufs de la ferme de Mill Road, cuisinés comme vous les aimez", ar: "بيض من مزرعة طريق ميل، يُطهى كما تحب", da: "البيض من الفيرمة ديال Mill Road، كيف ما بغيتيه" })}</li>
            <li>{t({ en: "Buckwheat pancakes with maple syrup from Olive, NY", fr: "Crêpes au sarrasin et sirop d’érable d’Olive, NY", ar: "فطائر الحنطة السوداء مع شراب القيقب من أوليف، نيويورك", da: "بغرير ديال الشعير الكحل مع العسل ديال القيقب من أوليف، نيويورك" })}</li>
            <li>{t({ en: "Granola, yoghurt and whatever fruit is in season", fr: "Granola, yaourt et les fruits de saison", ar: "غرانولا ولبن زبادي وما يتوفر من فواكه الموسم", da: "الكرانولا، الدانون، والفاكية اللي كاينة ف الموسم" })}</li>
            <li>{t({ en: "Coffee from a roaster in Kingston, loose-leaf teas", fr: "Café d’un torréfacteur de Kingston, thés en vrac", ar: "قهوة من محمصة في كينغستون، وشاي بأوراقه الكاملة", da: "القهوة من محمصة ف كينغستون، وأتاي بالورقة" })}</li>
          </ul>
        </div>
      </section>

      <figure className="ah-plate-band">
        <PhotoSlot k="supper" className="ah-plate-img" />
        <figcaption>{t(PHOTO_META.supper.caption)}</figcaption>
      </figure>

      <section className="ah-section ah-supper" id="supper">
        <div className="ah-supper-menu">
          <p className="ah-eyebrow">{t({ en: "Thursday to Sunday", fr: "Du jeudi au dimanche", ar: "من الخميس إلى الأحد", da: "من الخميس حتى للحد" })} · <bdi dir="ltr">19:00</bdi> {t({ en: "or", fr: "ou", ar: "أو", da: "ولا" })} <bdi dir="ltr">20:30</bdi></p>
          <h2>{t({ en: "Supper by the fire", fr: "Souper au coin du feu", ar: "العشاء بجانب النار", da: "العشا حدا العافية" })}</h2>
          <p>{t({ en: `Five courses, ${usd(85)} a person. Wine pairing from New York State producers, ${usd(45)}. We cook for vegetarians and most allergies with a day's notice.`, fr: `Cinq plats, ${usd(85)} par personne. Accord mets et vins de producteurs de l’État de New York, ${usd(45)}. Nous cuisinons pour les végétariens et la plupart des allergies si vous nous prévenez la veille.`, ar: `خمسة أطباق، ${usd(85)} للشخص. ومرافقة نبيذ من منتجي ولاية نيويورك، ${usd(45)}. نطبخ للنباتيين ولمعظم أنواع الحساسية إذا أخبرتنا قبل يوم.`, da: `خمسة د الطباسل، ${usd(85)} للواحد. والشراب المرافق من المنتجين ديال ولاية نيويورك، ${usd(45)}. كنطيبو للنباتيين ولأغلب الحساسيات إلا قلتي لينا نهار قبل.` })}</p>
          <div className="ah-fare-card ah-fare-card-page"><MenuCard /></div>
          <p className="ah-muted ah-small">{t({ en: "Thursday to Saturday, supper is for guests staying at the house. On Sundays we open two tables to visitors.", fr: "Du jeudi au samedi, le souper est réservé aux hôtes de la maison. Le dimanche, nous ouvrons deux tables aux visiteurs.", ar: "من الخميس إلى السبت، العشاء للنزلاء المقيمين في البيت. وأيام الأحد نفتح طاولتين للزوار.", da: "من الخميس حتى للسبت، العشا غير للضياف اللي ساكنين ف الدار. ونهار الحد كنحلّو جوج طبلات للزوار." })}</p>
        </div>
        <SupperForm />
      </section>
    </>
  );
}
