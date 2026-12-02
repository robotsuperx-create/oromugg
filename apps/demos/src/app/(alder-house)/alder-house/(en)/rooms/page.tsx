import { PageHero } from "@/kit/chrome";
import type { Tx } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { L } from "../../copy";
import { BASE, ROOMS, type Room } from "../../data";
import { I18N } from "../../i18n";
import { RoomsList } from "../../RoomsList";

const TITLE: Tx = { en: "Rooms & suites", fr: "Chambres et suites", ar: "الغرف والأجنحة", da: "البيوت والأجنحة" };
export const generateMetadata = () => pageMeta(I18N, "/rooms", {
  title: TITLE,
  description: { en: "Garden rooms, fireside suites, attic rooms under the stars and one suite with its own porch. Breakfast included in every rate.", fr: "Chambres jardin, suites avec cheminée, chambres mansardées sous les étoiles et une suite avec sa propre véranda. Petit-déjeuner compris dans chaque tarif.", ar: "غرف حديقة، وأجنحة بمدافئ، وغرف علّية تحت النجوم، وجناح واحد بشرفته الخاصة. الفطور مشمول في كل الأسعار.", da: "بيوت الجردة، أجنحة بالمدفأة، بيوت السطح تحت النجوم، وجناح واحد عندو البورش ديالو. الفطور داخل ف كل ثمن." },
});

export default async function Page() {
  const i = await getI18n(I18N);
  const { t } = i;
  const usd = (n: number) => i.money(n, "USD", { maximumFractionDigits: 0 });
  const yes: Tx = { en: "Yes, one room", fr: "Oui, une chambre", ar: "نعم، غرفة واحدة", da: "إيه، بيت وحدة" };
  const no: Tx = { en: "No", fr: "Non", ar: "لا", da: "لا" };
  const ROWS: [Tx, (r: Room) => string][] = [
    [L.sleeps, (r) => String(r.sleeps)],
    [{ en: "Beds", fr: "Lits", ar: "الأسرّة", da: "النماسي" }, (r) => t(r.bed)],
    [{ en: "Size", fr: "Surface", ar: "المساحة", da: "المساحة" }, (r) => t({ en: `${r.sqft} sq ft`, fr: `${Math.round(r.sqft * 0.0929)} m²`, ar: `${Math.round(r.sqft * 0.0929)} م²`, da: `${Math.round(r.sqft * 0.0929)} متر مربع` })],
    [{ en: "View", fr: "Vue", ar: "الإطلالة", da: "المنظر" }, (r) => t(r.view)],
    [{ en: "Where", fr: "Emplacement", ar: "الموقع", da: "فين" }, (r) => t(r.floor)],
    [{ en: "Dogs", fr: "Chiens", ar: "الكلاب", da: "الكلاب" }, (r) => (r.dogs ? t({ en: "Welcome", fr: "Bienvenus", ar: "مرحّب بها", da: "مرحبا بيهم" }) : t(no))],
    [{ en: "Accessible room", fr: "Chambre accessible", ar: "غرفة مهيّأة لذوي الإعاقة", da: "بيت مجهزة لذوي الإعاقة" }, (r) => (r.accessible ? t(yes) : t(no))],
    [{ en: "Weeknight rate", fr: "Tarif en semaine", ar: "سعر ليلة وسط الأسبوع", da: "الثمن ديال ليلة وسط السيمانة" }, (r) => usd(r.rate)],
  ];
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(L.home) }, { href: `${BASE}/rooms`, label: t(L.rooms) }]} eyebrow={t({ en: "Breakfast included in every rate", fr: "Petit-déjeuner compris dans chaque tarif", ar: "الفطور مشمول في كل الأسعار", da: "الفطور داخل ف كل ثمن" })} title={t(TITLE)}
        intro={t({ en: "Twelve rooms in four kinds, from attic rooms under the roof beams to a suite with its own corner of the porch. Friday and Saturday nights are 20% more than the weeknight rate.", fr: "Douze chambres de quatre types, des chambres mansardées sous les poutres à une suite avec son propre coin de véranda. Les nuits du vendredi et du samedi coûtent 20 % de plus que le tarif en semaine.", ar: "اثنتا عشرة غرفة من أربعة أنواع، من غرف العلّية تحت عوارض السقف إلى جناح له ركنه الخاص من الشرفة. ليالي الجمعة والسبت أغلى بنسبة 20% من سعر وسط الأسبوع.", da: "طناش ديال البيوت من ربعة د الأنواع، من بيوت السطح تحت الخشب ديال السقف حتى لجناح عندو الركن ديالو ف البورش. ليالي الجمعة والسبت غاليين ب 20% على الثمن ديال وسط السيمانة." })} />
      <RoomsList />
      <section className="ah-section">
        <h2 className="ah-h2">{t({ en: "Compare the rooms", fr: "Comparer les chambres", ar: "قارن بين الغرف", da: "قارن بين البيوت" })}</h2>
        <div className="ah-table-wrap" tabIndex={0} role="region" aria-label={t({ en: "Room comparison", fr: "Comparaison des chambres", ar: "مقارنة الغرف", da: "المقارنة ديال البيوت" })}>
          <table className="ah-table">
            <thead><tr><th scope="col"><span className="ah-sr">{t({ en: "Feature", fr: "Caractéristique", ar: "الميزة", da: "الميزة" })}</span></th>{ROOMS.map((r) => <th key={r.id} scope="col"><bdi>{r.name}</bdi></th>)}</tr></thead>
            <tbody>{ROWS.map(([label, get]) => <tr key={label.en}><th scope="row">{t(label)}</th>{ROOMS.map((r) => <td key={r.id}>{get(r)}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className="ah-muted">{t({ en: "Every room has linen sheets, robes, a coffee and tea tray, heating and air conditioning, fast Wi-Fi and no TV. Babies stay free in a cot.", fr: "Chaque chambre a des draps de lin, des peignoirs, un plateau café et thé, le chauffage et la climatisation, un Wi-Fi rapide et pas de télévision. Les bébés dorment gratuitement dans un lit à barreaux.", ar: "في كل غرفة أغطية من الكتان، وأرواب، وصينية قهوة وشاي، وتدفئة وتكييف، وواي فاي سريع، ولا تلفزيون. يبيت الرضّع مجانًا في سرير أطفال.", da: "كل بيت فيه لحفة ديال الكتان، برنوصات، صينية ديال القهوة وأتاي، الشوفاج والكليماتيزور، ويفي سريع، وبلا تلفازة. البيبيات كيباتو فابور ف ناموسية ديال الدراري." })}</p>
      </section>
    </>
  );
}
