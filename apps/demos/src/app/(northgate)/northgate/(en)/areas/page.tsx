import Link from "@/kit/i18n/client";
import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { AREAS, BASE, HOMES, areaPhoto, money } from "../../data";
import { I18N } from "../../i18n";
import { Comparator } from "../../Comparator";
import { Arrow } from "../../ui";

const TITLE = { en: "Neighbourhoods", fr: "Quartiers", ar: "الأحياء", da: "الحومات" };
export const generateMetadata = () => pageMeta(I18N, "/areas", {
  title: TITLE,
  description: { en: "Compare Canal Quarter, Elm Park, Riverside and Station Hill: prices, days to sell, walk to transit and schools.", fr: "Comparez Canal Quarter, Elm Park, Riverside et Station Hill : prix, délais de vente, transports à pied et écoles.", ar: "قارن بين Canal Quarter وElm Park وRiverside وStation Hill: الأسعار، وأيام البيع، والمشي إلى المواصلات، والمدارس.", da: "قارن بين Canal Quarter وElm Park وRiverside وStation Hill: الأثمنة، أيام البيع، المشي للنقل والمدارس." },
});

export default async function Areas() {
  const { t, lang } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, { href: `${BASE}/areas`, label: t(TITLE) }]} eyebrow={t({ en: "Guide", fr: "Guide", ar: "دليل", da: "دليل" })} title={t({ en: "Four quarters, side by side", fr: "Quatre quartiers côte à côte", ar: "أربعة أحياء جنبًا إلى جنب", da: "ربعة د الحومات، وحدة حدا لوخرى" })} intro={t({ en: "Figures come from our own closed sales over the last twelve months. Sort any column, or pick a quarter on the map.", fr: "Les chiffres viennent de nos propres ventes conclues sur les douze derniers mois. Triez n’importe quelle colonne, ou choisissez un quartier sur la carte.", ar: "الأرقام مأخوذة من صفقات البيع التي أبرمناها خلال الأشهر الاثني عشر الأخيرة. رتّب أي عمود، أو اختر حيًّا على الخريطة.", da: "الأرقام جايين من البيعات اللي درنا حنا ف 12 شهر اللخرين. رتّب أي عمود، ولا ختار حومة فالخريطة." })} />
      <section className="ng-block">
        <Comparator heading="h2" />
        <ul className="ng-quarters">
          {AREAS.map((a) => {
            const homes = HOMES.filter((h) => h.area === a.name);
            const photo = areaPhoto(a, "newest");
            const n = homes.length, m = money(a.median, undefined, lang);
            return (
              <li key={a.slug}>
                <Link href={`${BASE}/areas/${a.slug}`}>
                  <figure><img src={photo.src} alt="" width={1200} height={800} loading="lazy" decoding="async" /><span aria-hidden="true">{a.no}</span></figure>
                  <div>
                    <b>{a.name}</b>
                    <small>{t(a.line)}</small>
                    <small>{t({ en: `Median ${m} · ${n} homes listed`, fr: `Médiane ${m} · ${n} biens en ligne`, ar: `الوسيط ${m} · ${n} منازل معروضة`, da: `الوسطي ${m} · ${n} ديال الديور معروضين` })}</small>
                    <em>{t({ en: "Read the guide", fr: "Lire le guide", ar: "اقرأ الدليل", da: "قرا الدليل" })} <Arrow /></em>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
