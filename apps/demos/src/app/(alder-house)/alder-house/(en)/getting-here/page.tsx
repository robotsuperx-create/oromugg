import Link from "@/kit/i18n/client";
import { PageHero } from "@/kit/chrome";
import { ltr, type Tx } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { L } from "../../copy";
import { ADDRESS, BASE, PHONE } from "../../data";
import { I18N } from "../../i18n";
import { Routes } from "../../sections";

export const generateMetadata = () => pageMeta(I18N, "/getting-here", {
  title: L.gettingHere,
  description: { en: "Directions to The Alder House in Accord, New York: by car from New York City, by train to Poughkeepsie, or by bus to New Paltz.", fr: "Comment venir à The Alder House, à Accord (New York) : en voiture depuis New York, en train jusqu’à Poughkeepsie ou en car jusqu’à New Paltz.", ar: "كيف تصل إلى The Alder House في أكورد، نيويورك: بالسيارة من مدينة نيويورك، أو بالقطار إلى بوكيبسي، أو بالحافلة إلى نيو بالتز.", da: "كيفاش توصل ل The Alder House ف أكورد، نيويورك: بالطوموبيل من مدينة نيويورك، بالتران حتى لبوكيبسي، ولا بالكار حتى لنيو بالتز." },
});

const WAYS: [Tx, (usd: (n: number) => string) => Tx][] = [
  [{ en: "By car", fr: "En voiture", ar: "بالسيارة", da: "بالطوموبيل" }, () => ({
    en: "About two hours from Manhattan. Take the New York State Thruway (I-87) north to Exit 18 for New Paltz, then Route 299 west, Route 44/55 over the ridge to Kerhonkson and Route 209 north to Accord, about 35 minutes. Free parking for every room and two EV chargers by the barn.",
    fr: "Environ deux heures depuis Manhattan. Prenez la New York State Thruway (I-87) vers le nord jusqu’à la sortie 18 pour New Paltz, puis la Route 299 vers l’ouest, la Route 44/55 par-dessus la crête jusqu’à Kerhonkson et la Route 209 vers le nord jusqu’à Accord, environ 35 minutes. Parking gratuit pour chaque chambre et deux bornes de recharge près de la grange.",
    ar: "نحو ساعتين من مانهاتن. اسلك طريق New York State Thruway (I-87) شمالًا حتى المخرج 18 نحو نيو بالتز، ثم الطريق 299 غربًا، فالطريق 44/55 عبر السلسلة الجبلية إلى كيرهونكسون، ثم الطريق 209 شمالًا إلى أكورد، نحو 35 دقيقة. موقف مجاني لكل غرفة وشاحنان للسيارات الكهربائية قرب الحظيرة.",
    da: "تقريبا جوج سوايع من مانهاتن. شد الأوطوروت New York State Thruway (I-87) للشمال حتى للمخرج 18 ديال نيو بالتز، من بعد الطريق 299 للغرب، والطريق 44/55 فوق الجبل حتى لكيرهونكسون، والطريق 209 للشمال حتى لأكورد، تقريبا 35 دقيقة. الباركينغ فابور لكل بيت وجوج شارجورات ديال الطوموبيلات الكهربائية حدا الكوري.",
  })],
  [{ en: "By train", fr: "En train", ar: "بالقطار", da: "بالتران" }, (usd) => ({
    en: `Metro-North from Grand Central to Poughkeepsie takes about 1 hour 50 minutes. We can book a car to meet you at the station for ${usd(95)} each way; the drive is about 45 minutes.`,
    fr: `Le Metro-North de Grand Central à Poughkeepsie met environ 1 h 50. Nous pouvons réserver une voiture qui vous attendra à la gare pour ${usd(95)} par trajet ; la route dure environ 45 minutes.`,
    ar: `تستغرق رحلة مترو نورث من Grand Central إلى بوكيبسي نحو ساعة و50 دقيقة. يمكننا حجز سيارة تستقبلك في المحطة مقابل ${usd(95)} لكل اتجاه، والطريق نحو 45 دقيقة.`,
    da: `مترو نورث من Grand Central حتى لبوكيبسي كياخد تقريبا ساعة و50 دقيقة. نقدرو نحجزو ليك طوموبيل تستناك ف اللاكار ب ${usd(95)} ف كل اتجاه، والطريق تقريبا 45 دقيقة.`,
  })],
  [{ en: "By bus", fr: "En car", ar: "بالحافلة", da: "بالكار" }, () => ({
    en: "Trailways buses run from Port Authority to New Paltz several times a day in about 1 hour 30 minutes. A taxi from New Paltz takes 25 minutes.",
    fr: "Les cars Trailways relient Port Authority à New Paltz plusieurs fois par jour en 1 h 30 environ. Un taxi depuis New Paltz met 25 minutes.",
    ar: "تنطلق حافلات Trailways من Port Authority إلى نيو بالتز عدة مرات يوميًا في نحو ساعة ونصف. وتستغرق سيارة الأجرة من نيو بالتز 25 دقيقة.",
    da: "الكيران ديال Trailways كيمشيو من Port Authority حتى لنيو بالتز بزاف د المرات ف النهار، تقريبا ف ساعة ونص. والطاكسي من نيو بالتز كياخد 25 دقيقة.",
  })],
  [{ en: "By air", fr: "En avion", ar: "بالطائرة", da: "بالطيارة" }, () => ({
    en: "Stewart International Airport (SWF) is 50 minutes away, and Albany (ALB) about 1 hour 30. New York's airports are two to two and a half hours by car.",
    fr: "L’aéroport international Stewart (SWF) est à 50 minutes, et Albany (ALB) à environ 1 h 30. Les aéroports de New York sont à deux heures ou deux heures et demie en voiture.",
    ar: "مطار ستيوارت الدولي (SWF) على بعد 50 دقيقة، وألباني (ALB) نحو ساعة ونصف. أما مطارات نيويورك فعلى بعد ساعتين إلى ساعتين ونصف بالسيارة.",
    da: "المطار الدولي ديال ستيوارت (SWF) على 50 دقيقة، وألباني (ALB) تقريبا ساعة ونص. والمطارات ديال نيويورك على جوج سوايع حتى لجوج سوايع ونص بالطوموبيل.",
  })],
];

export default async function Page() {
  const i = await getI18n(I18N);
  const { t } = i;
  const usd = (n: number) => i.money(n, "USD", { maximumFractionDigits: 0 });
  const phone = ltr(PHONE);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(L.home) }, { href: `${BASE}/getting-here`, label: t(L.gettingHere) }]} eyebrow={t({ en: "Accord, Ulster County", fr: "Accord, comté d’Ulster", ar: "أكورد، مقاطعة ألستر", da: "أكورد، إقليم ألستر" })} title={t(L.gettingHere)} intro={ltr(ADDRESS)} />
      <section className="ah-section ah-here-lines" aria-label={t({ en: "From New York", fr: "Depuis New York", ar: "من نيويورك", da: "من نيويورك" })}>
        <Routes />
      </section>
      <section className="ah-section ah-here">
        <div className="ah-ways">
          {WAYS.map(([h, p]) => <div key={h.en}><h2>{t(h)}</h2><p>{t(p(usd))}</p></div>)}
          <p className="ah-muted">{t({ en: `Check-in from 3pm to 8pm. Arriving later? Call ${phone} and we'll leave a key in an envelope by the door.`, fr: `Arrivée de 15:00 à 20:00. Vous arrivez plus tard ? Appelez le ${phone} et nous laisserons une clé dans une enveloppe près de la porte.`, ar: `الوصول من 3 عصرًا حتى 8 مساءً. ستصل متأخرًا؟ اتصل بالرقم ${phone} وسنترك لك مفتاحًا في ظرف قرب الباب.`, da: `الدخول من 3 د العشية حتى ل 8 د الليل. غادي توصل معطّل؟ عيّط ل ${phone} ونخليو ليك الساروت ف جوا حدا الباب.` })}</p>
          <Link className="ah-link" href={`${BASE}/contact#faq`}>{t({ en: "More questions", fr: "D’autres questions", ar: "أسئلة أخرى", da: "أسئلة أخرى" })} {t(L.arrow)}</Link>
        </div>
        <figure className="ah-map">
          <svg viewBox="0 0 400 320" role="img" aria-labelledby="ah-map-t">
            <title id="ah-map-t">{t({ en: "Map: the inn sits off Route 209 in Accord, west of New Paltz and south-west of Kingston", fr: "Carte : l’auberge se trouve en retrait de la Route 209 à Accord, à l’ouest de New Paltz et au sud-ouest de Kingston", ar: "خريطة: يقع النُّزُل قرب الطريق 209 في أكورد، غرب نيو بالتز وجنوب غرب كينغستون", da: "خريطة: الدار كاينة حدا الطريق 209 ف أكورد، غرب نيو بالتز وجنوب غرب كينغستون" })}</title>
            <rect width="400" height="320" fill="#e7dfcc" />
            <path d="M0 250 C 80 230, 140 260, 210 235 S 330 200, 400 210" fill="none" stroke="#bfd0d8" strokeWidth="14" />
            <path d="M40 0 L120 320" stroke="#fff" strokeWidth="7" />
            <path d="M0 120 L400 80" stroke="#fff" strokeWidth="5" />
            <path d="M260 0 L330 320" stroke="#fff" strokeWidth="9" />
            <path d="M120 0 C 160 80, 120 200, 170 320" fill="none" stroke="#c9d4bf" strokeWidth="26" opacity=".9" />
            <text x="276" y="40" fontSize="12" fill="#61675f">I-87</text>
            <text x="52" y="30" fontSize="12" fill="#61675f">{t({ en: "Route 209", fr: "Route 209", ar: "الطريق 209", da: "الطريق 209" })}</text>
            <text x="300" y="150" fontSize="13" fill="#1d221e">{t({ en: "New Paltz", fr: "New Paltz", ar: "نيو بالتز", da: "نيو بالتز" })}</text>
            <circle cx="292" cy="146" r="4" fill="#1d221e" />
            <text x="250" y="70" fontSize="13" fill="#1d221e">{t({ en: "Kingston", fr: "Kingston", ar: "كينغستون", da: "كينغستون" })}</text>
            <circle cx="244" cy="66" r="4" fill="#1d221e" />
            <text x="140" y="250" fontSize="11" fill="#61675f">{t({ en: "Shawangunk Ridge", fr: "Crête des Shawangunk", ar: "سلسلة شاوانغانك", da: "جبل شاوانغانك" })}</text>
            <circle cx="86" cy="156" r="9" fill="#a5582f" />
            <text x="102" y="160" fontSize="14" fontWeight="700" fill="#1d221e">The Alder House</text>
          </svg>
          <figcaption><a className="ah-link" href="https://www.openstreetmap.org/search?query=Accord%2C%20NY" target="_blank" rel="noopener noreferrer">{t({ en: "Open Accord, NY in a map", fr: "Ouvrir Accord, NY sur une carte", ar: "افتح أكورد، نيويورك على خريطة", da: "حلّ أكورد، نيويورك ف الخريطة" })} ↗</a></figcaption>
        </figure>
      </section>
    </>
  );
}
