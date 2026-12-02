import Link from "@/kit/i18n/client";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { L } from "../copy";
import { BASE, CANCEL_DAYS, GATHERINGS, PHOTO_META, ROOMS, WEEKEND_UPLIFT } from "../data";
import { GroundsMap } from "../GroundsMap";
import { I18N } from "../i18n";
import { Newsletter } from "../Newsletter";
import { Almanac, DayLine, MenuCard, OffersLedger, RoomIndex, Routes } from "../sections";
import { PhotoSlot } from "../Stand";
import { BookingBar } from "../ui";

export const generateMetadata = () => pageMeta(I18N, "", {});

export default async function Home() {
  const i = await getI18n(I18N);
  const { t } = i;
  const lodging = {
    "@context": "https://schema.org", "@type": "BedAndBreakfast", name: "The Alder House", numberOfRooms: 12, checkinTime: "15:00", checkoutTime: "11:00", petsAllowed: true,
    address: { "@type": "PostalAddress", streetAddress: "41 Old Mill Road", addressLocality: "Accord", addressRegion: "NY", postalCode: "12404", addressCountry: "US" },
    priceRange: "$195 – $520",
  };
  const low = i.money(Math.min(...ROOMS.map((r) => r.rate)), "USD", { maximumFractionDigits: 0 });
  const pct = Math.round(WEEKEND_UPLIFT * 100);
  const arrow = t(L.arrow);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(lodging) }} />

      {/* 1. arrival */}
      <section className="ah-hero" aria-labelledby="ah-hero-h">
        <img className="ah-hero-bg" src="/img/alder-house/hero.webp" srcSet="/img/alder-house/hero-900.webp 900w, /img/alder-house/hero.webp 1680w" sizes="100vw"
          alt={t({ en: "The white farmhouse at dusk, its wraparound porch lit, among maples in full autumn colour", fr: "La ferme blanche au crépuscule, sa véranda qui fait le tour de la maison éclairée, parmi des érables aux couleurs d’automne", ar: "بيت المزرعة الأبيض عند الغسق، وشرفته الملتفّة حوله مضاءة، بين أشجار القيقب بألوان الخريف", da: "دار الفيرمة البيضا مع المغرب، والبورش اللي دايرة بيها شاعلة، وسط شجر القيقب بألوان الخريف" })} width={1680} height={944} fetchPriority="high" />
        <div className="ah-hero-copy">
          <p className="ah-hero-eyebrow">{t({ en: "Accord, New York", fr: "Accord, New York", ar: "أكورد، نيويورك", da: "أكورد، نيويورك" })} <span aria-hidden="true">·</span> {t({ en: "two hours from Manhattan", fr: "à deux heures de Manhattan", ar: "على بعد ساعتين من مانهاتن", da: "جوج سوايع من مانهاتن" })}</p>
          <h1 id="ah-hero-h">{t({
            en: <>Twelve rooms, twelve acres of <em>quiet.</em></>,
            fr: <>Douze chambres, cinq hectares de <em>calme.</em></>,
            ar: <>اثنتا عشرة غرفة، وخمسة هكتارات من <em>السكينة.</em></>,
            da: <>طناش ديال البيوت، وخمسة هكتارات ديال <em>الهدنة.</em></>,
          })}</h1>
          <p className="ah-hero-lead">{t({ en: "An 1843 farmhouse at the foot of the Shawangunk Ridge, with fires in the suites, a cedar sauna by the creek and supper by the fire four nights a week.", fr: "Une ferme de 1843 au pied de la crête des Shawangunk, avec des feux de cheminée dans les suites, un sauna en cèdre au bord du ruisseau et un souper au coin du feu quatre soirs par semaine.", ar: "بيت مزرعة من عام 1843 عند سفح سلسلة شاوانغانك، بمدافئ في الأجنحة، وساونا من خشب الأرز بجانب الجدول، وعشاء بجانب النار أربع ليالٍ في الأسبوع.", da: "دار ديال الفيرمة من 1843 تحت الجبل ديال شاوانغانك، فيها العافية ف الأجنحة، ساونا ديال الأرز حدا الساقية، والعشا حدا العافية ربع ليالي ف السيمانة." })}</p>
        </div>
        <div className="ah-hero-book">
          <BookingBar />
          <ul className="ah-hero-terms">
            <li>{t({ en: "Breakfast in every rate", fr: "Petit-déjeuner dans chaque tarif", ar: "الفطور في كل الأسعار", da: "الفطور داخل ف كل ثمن" })}</li>
            <li>{t({ en: "No deposit, pay when you leave", fr: "Sans acompte, réglez en partant", ar: "بلا عربون، ادفع عند المغادرة", da: "بلا عربون، خلّص ملي تمشي" })}</li>
            <li>{t({ en: `Free cancellation up to ${CANCEL_DAYS} days before`, fr: `Annulation gratuite jusqu’à ${CANCEL_DAYS} jours avant`, ar: `إلغاء مجاني حتى ${CANCEL_DAYS} أيام قبل الوصول`, da: `الإلغاء فابور حتى ل ${CANCEL_DAYS} أيام قبل` })}</li>
          </ul>
        </div>
      </section>

      {/* 2. the house in one breath */}
      <section className="ah-open" aria-label={t(L.theHouse)}>
        <p className="ah-open-text">{t({
          en: <>Built in <b>1843</b> for a family who farmed apples, the house now has <b>twelve rooms</b>, <b>140 apple trees</b>, a library where the television would be and a kitchen that buys from no farther than <b>twenty miles</b> away.</>,
          fr: <>Construite en <b>1843</b> pour une famille qui cultivait des pommes, la maison compte aujourd’hui <b>douze chambres</b>, <b>140 pommiers</b>, une bibliothèque là où serait la télévision et une cuisine qui ne s’approvisionne pas plus loin qu’<b>une trentaine de kilomètres</b>.</>,
          ar: <>بُني البيت عام <b>1843</b> لعائلة كانت تزرع التفاح، وفيه اليوم <b>اثنتا عشرة غرفة</b>، و<b>140 شجرة تفاح</b>، ومكتبة في مكان التلفزيون، ومطبخ لا يشتري من أبعد من <b>نحو ثلاثين كيلومترًا</b>.</>,
          da: <>تبنات ف <b>1843</b> لعائلة كانت كتزرع التفاح، ودابا فيها <b>طناش ديال البيوت</b>، و<b>140 شجرة ديال التفاح</b>، ومكتبة ف البلاصة اللي كانت غادي تكون فيها التلفازة، وكوزينة ما كتشري من حتى بلاصة أبعد من <b>شي تلاتين كيلومتر</b>.</>,
        })}</p>
        <p className="ah-open-side">
          <span>{t({ en: "Check-in from 3pm, out by 11am.", fr: "Arrivée dès 15:00, départ avant 11:00.", ar: "الوصول من 3 عصرًا، والمغادرة قبل 11 صباحًا.", da: "الدخول من 3 د العشية، والخروج قبل 11 د الصباح." })}</span>
          <span>{t({ en: `Rooms from ${low} a weeknight.`, fr: `Chambres à partir de ${low} la nuit en semaine.`, ar: `الغرف ابتداءً من ${low} لليلة وسط الأسبوع.`, da: `البيوت من ${low} لليلة ف وسط السيمانة.` })}</span>
          <Link className="ah-link" href={`${BASE}/the-house`}>{t({ en: "The story of the house", fr: "L’histoire de la maison", ar: "حكاية البيت", da: "الحكاية ديال الدار" })} {arrow}</Link>
        </p>
      </section>

      {/* 3. rooms */}
      <section className="ah-section ah-rooms-home" aria-labelledby="ah-rooms-h">
        <div className="ah-head">
          <p className="ah-eyebrow">{t({ en: "Rooms and suites", fr: "Chambres et suites", ar: "الغرف والأجنحة", da: "البيوت والأجنحة" })}</p>
          <h2 id="ah-rooms-h">{t({ en: "Four kinds of room, twelve in all", fr: "Quatre types de chambres, douze en tout", ar: "أربعة أنواع من الغرف، اثنتا عشرة غرفة في المجموع", da: "ربعة د الأنواع ديال البيوت، طناش ف المجموع" })}</h2>
          <p className="ah-head-note">{t({ en: `Breakfast is in every rate. Friday and Saturday nights are ${pct}% more.`, fr: `Le petit-déjeuner est compris dans chaque tarif. Les nuits du vendredi et du samedi coûtent ${pct} % de plus.`, ar: `الفطور مشمول في كل الأسعار. ليالي الجمعة والسبت أغلى بنسبة ${pct}%.`, da: `الفطور داخل ف كل ثمن. ليالي الجمعة والسبت غاليين ب ${pct}%.` })}</p>
          <Link className="ah-link" href={`${BASE}/rooms`}>{t({ en: "Compare the rooms", fr: "Comparer les chambres", ar: "قارن بين الغرف", da: "قارن بين البيوت" })} {arrow}</Link>
        </div>
        <RoomIndex />
      </section>

      {/* 4. the grounds, drawn */}
      <section className="ah-grounds" id="grounds" aria-labelledby="ah-grounds-h">
        <div className="ah-grounds-in">
          <div className="ah-head ah-head-wide">
            <p className="ah-eyebrow">{t({ en: "The grounds", fr: "Le domaine", ar: "الأراضي", da: "الأرض ديال الدار" })}</p>
            <h2 id="ah-grounds-h">{t({
              en: <>Everything here is <em>a short walk</em> from the front door</>,
              fr: <>Tout ici est <em>à quelques pas</em> de la porte d’entrée</>,
              ar: <>كل شيء هنا <em>على بعد خطوات</em> من الباب الأمامي</>,
              da: <>كلشي هنا <em>غير بجوج خطوات</em> من الباب ديال الدار</>,
            })}</h2>
            <p className="ah-head-note">{t({ en: "Twelve acres between Old Mill Road and the ridge. Choose a place to see what it is, when it is open and how long it takes on foot.", fr: "Cinq hectares entre Old Mill Road et la crête. Choisissez un lieu pour voir ce que c’est, quand il est ouvert et combien de temps il faut à pied.", ar: "خمسة هكتارات بين طريق Old Mill Road والسلسلة الجبلية. اختر مكانًا لترى ما هو، ومتى يفتح، وكم يستغرق الوصول إليه سيرًا.", da: "خمسة هكتارات بين Old Mill Road والجبل. ختار شي بلاصة باش تشوف شنو هي، فوقاش محلولة، وشحال كتاخد على رجليك." })}</p>
          </div>
          <GroundsMap />
        </div>
      </section>

      {/* 5. a day */}
      <DayLine />

      {/* 6. the table */}
      <section className="ah-section ah-fare" aria-labelledby="ah-fare-h">
        <div className="ah-fare-copy">
          <p className="ah-eyebrow">{t({ en: "Breakfast and supper", fr: "Petit-déjeuner et souper", ar: "الفطور والعشاء", da: "الفطور والعشا" })}</p>
          <h2 id="ah-fare-h">{t({ en: "Bread at five, supper by the fire four nights a week", fr: "Le pain à cinq heures, le souper au coin du feu quatre soirs par semaine", ar: "الخبز في الخامسة فجرًا، والعشاء بجانب النار أربع ليالٍ في الأسبوع", da: "الخبز مع الخمسة د الصباح، والعشا حدا العافية ربع ليالي ف السيمانة" })}</h2>
          <p>{t({ en: "Breakfast comes with every room, from 7:30 to 10:30 in the dining room or on the porch when it is warm. Tell us the night before if you need it early for a hike.", fr: "Le petit-déjeuner est compris avec chaque chambre, de 7:30 à 10:30 dans la salle à manger ou sur la véranda quand il fait doux. Prévenez-nous la veille si vous le voulez tôt pour une randonnée.", ar: "الفطور مع كل غرفة، من 7:30 إلى 10:30 في غرفة الطعام أو على الشرفة حين يكون الجو دافئًا. أخبرنا في الليلة السابقة إن احتجته باكرًا من أجل نزهة جبلية.", da: "الفطور مع كل بيت، من 7:30 حتى ل 10:30 ف بيت الماكلة ولا ف البورش ملي كيكون الجو سخون. قول لينا الليلة اللي قبل إلا بغيتيه بكري حيت غادي تمشي تتسارى ف الجبل." })}</p>
          <figure className="ah-fare-photo">
            <img src="/img/alder-house/breakfast.webp" alt={t({ en: "Sourdough, cultured butter, soft-boiled eggs and berries on a table on the porch, hills in autumn colour behind", fr: "Pain au levain, beurre de culture, œufs mollets et baies sur une table de la véranda, collines aux couleurs d’automne derrière", ar: "خبز مخمّر، وزبدة مخمّرة، وبيض مسلوق طريّ، وتوت على طاولة في الشرفة، وخلفها تلال بألوان الخريف", da: "خبز بالخميرة البلدية، زبدة مخمّرة، بيض مسلوق رطب، وتوت فوق طبلة ف البورش، وموراها جبال بألوان الخريف" })} width={1200} height={800} loading="lazy" decoding="async" />
            <figcaption>{t({ en: "Breakfast on the porch: eggs from the farm on Mill Road, our own sourdough and jam.", fr: "Petit-déjeuner sur la véranda : œufs de la ferme de Mill Road, notre pain au levain et nos confitures.", ar: "الفطور على الشرفة: بيض من مزرعة طريق ميل، وخبزنا المخمّر ومربّانا.", da: "الفطور ف البورش: البيض من الفيرمة ديال Mill Road، والخبز والكونفيتور ديالنا." })}</figcaption>
          </figure>
        </div>
        <div className="ah-fare-card">
          <MenuCard />
          <div className="ah-cta">
            <Link className="ah-btn" href={`${BASE}/dining#supper`}>{t({ en: "Reserve supper", fr: "Réserver le souper", ar: "احجز العشاء", da: "حجز العشا" })}</Link>
            <Link className="ah-btn ah-btn-ghost" href={`${BASE}/dining`}>{t({ en: "Breakfast and supper", fr: "Petit-déjeuner et souper", ar: "الفطور والعشاء", da: "الفطور والعشا" })}</Link>
          </div>
          <p className="ah-fare-how">{t({ en: "Choose your evenings when you book, add supper later from your booking page, or ask the desk by noon on the day.", fr: "Choisissez vos soirées en réservant, ajoutez le souper plus tard depuis votre page de réservation, ou demandez à la réception avant midi le jour même.", ar: "اختر أمسياتك عند الحجز، أو أضف العشاء لاحقًا من صفحة حجزك، أو اطلبه من الاستقبال قبل الظهر في اليوم نفسه.", da: "ختار العشيات ديالك ملي تحجز، ولا زيد العشا من بعد من الصفحة ديال الحجز ديالك، ولا طلبو من الاستقبال قبل الطناش د النهار نيت." })}</p>
        </div>
      </section>

      {/* 7. the year */}
      <section className="ah-section ah-year" aria-labelledby="ah-year-h">
        <div className="ah-head ah-head-split">
          <div>
            <p className="ah-eyebrow">{t({ en: "The year at the house", fr: "L’année à la maison", ar: "العام في البيت", da: "العام ف الدار" })}</p>
            <h2 id="ah-year-h">{t({ en: "What it is like, month by month", fr: "À quoi ça ressemble, mois par mois", ar: "كيف يكون الحال، شهرًا بشهر", da: "كيفاش كتكون، شهر ب شهر" })}</h2>
          </div>
          <p className="ah-head-note">{t({ en: "What is coming out of the garden, what it turns into at supper and the walk worth doing. The rate is the lowest room open each night that month, from the quietest night to the busiest.", fr: "Ce qui sort du jardin, ce que cela devient au souper et la balade qui vaut le détour. Le tarif est celui de la chambre la moins chère disponible chaque nuit du mois, de la nuit la plus calme à la plus chargée.", ar: "ما تجود به الحديقة، وما يصير إليه على مائدة العشاء، والنزهة التي تستحق. والسعر هو أدنى سعر لغرفة متاحة في كل ليلة من ذلك الشهر، من أهدأ ليلة إلى أكثرها ازدحامًا.", da: "شنو كيخرج من الجردة، شنو كيولي ف العشا، والتسارية اللي تستاهل. والثمن هو أرخص بيت خاوية ف كل ليلة ديال داك الشهر، من أهدأ ليلة حتى لأعمر ليلة." })}</p>
        </div>
        <Almanac />
      </section>

      {/* 8. gatherings */}
      <section className="ah-barn" aria-labelledby="ah-barn-h">
        <figure className="ah-barn-fig">
          <PhotoSlot k="barn" className="ah-barn-img" />
          <figcaption>{t(PHOTO_META.barn.caption)}</figcaption>
        </figure>
        <div className="ah-barn-copy">
          <p className="ah-eyebrow">{t({ en: "Weddings, reunions and retreats", fr: "Mariages, retrouvailles et séminaires", ar: "أعراس ولمّ شمل وخلوات", da: "العراسات، اللمّات والخلوات" })}</p>
          <h2 id="ah-barn-h">{t({ en: "Take the whole house, and the barn with it", fr: "Prenez toute la maison, et la grange avec", ar: "خذ البيت كله، والحظيرة معه", da: "خود الدار كاملة، والكوري معاها" })}</h2>
          <p>{t({ en: "The 1880s timber barn seats sixty at long tables, and twenty-six people can sleep in the house. We send a proposal with dates, a sample menu and a full price within two working days.", fr: "La grange en bois des années 1880 accueille soixante personnes à de longues tables, et vingt-six peuvent dormir dans la maison. Nous envoyons une proposition avec des dates, un exemple de menu et un prix complet sous deux jours ouvrés.", ar: "تتسع الحظيرة الخشبية التي تعود إلى ثمانينيات القرن التاسع عشر لستين شخصًا على طاولات طويلة، ويمكن لستة وعشرين شخصًا المبيت في البيت. نرسل عرضًا بالتواريخ وقائمة طعام مقترحة وسعر كامل خلال يومي عمل.", da: "الكوري ديال الخشب من سنوات 1880 كيقعّد ستين واحد ف طبلات طوال، وستة وعشرين واحد يقدرو يباتو ف الدار. كنصيفطو عرض فيه التواريخ، مثال ديال المينو، والثمن كامل ف جوج أيام ديال الخدمة." })}</p>
          <dl className="ah-barn-list">
            {GATHERINGS.map((g) => (
              <div key={g.id}>
                <dt>{t(g.name)}<small>{t(g.when)}</small></dt>
                <dd><span>{t(g.cap)}</span><b>{t(g.price)}</b></dd>
              </div>
            ))}
          </dl>
          <div className="ah-cta">
            <Link className="ah-btn" href={`${BASE}/gatherings#enquire`}>{t({ en: "Ask for a proposal", fr: "Demander une proposition", ar: "اطلب عرضًا", da: "طلب عرض" })}</Link>
            <Link className="ah-btn ah-btn-ghost-light" href={`${BASE}/gatherings`}>{t({ en: "What each one includes", fr: "Ce que comprend chaque formule", ar: "ما يشمله كل منها", da: "شنو داخل ف كل وحدة" })}</Link>
          </div>
        </div>
      </section>

      {/* 9. offers */}
      <section className="ah-section ah-offers-home" aria-labelledby="ah-offers-h">
        <div className="ah-head ah-head-split">
          <div>
            <p className="ah-eyebrow">{t({ en: "Only when you book with us", fr: "Uniquement en réservant chez nous", ar: "فقط عند الحجز لدينا", da: "غير ملي كتحجز عندنا" })}</p>
            <h2 id="ah-offers-h">{t({ en: "Three offers, and exactly how they work", fr: "Trois offres, et exactement comment elles fonctionnent", ar: "ثلاثة عروض، وكيف يعمل كل منها بالضبط", da: "تلت عروض، وكيفاش كيخدمو بالضبط" })}</h2>
          </div>
          <p className="ah-head-note">{t({ en: "The booking page applies the better of the midweek and long-stay offers on its own. One offer per booking, on the room rate before tax.", fr: "La page de réservation applique d’elle-même la meilleure des offres en semaine et long séjour. Une offre par réservation, sur le prix de la chambre hors taxes.", ar: "تطبّق صفحة الحجز من تلقاء نفسها الأفضل بين عرضَي وسط الأسبوع والإقامة الطويلة. عرض واحد لكل حجز، على سعر الغرفة قبل الضرائب.", da: "الصفحة ديال الحجز كتطبّق بوحدها الأحسن بين العرض ديال وسط السيمانة والإقامة الطويلة. عرض واحد ف كل حجز، على الثمن ديال البيت قبل الضرائب." })}</p>
        </div>
        <OffersLedger />
      </section>

      {/* 10. getting here */}
      <section className="ah-section ah-here-home" aria-labelledby="ah-here-h">
        <div className="ah-head ah-head-split">
          <div>
            <p className="ah-eyebrow">{t(L.gettingHere)}</p>
            <h2 id="ah-here-h">{t({ en: "Two hours from the city, no car needed", fr: "À deux heures de la ville, sans voiture", ar: "ساعتان من المدينة، ولا حاجة إلى سيارة", da: "جوج سوايع من المدينة، وما محتاجش طوموبيل" })}</h2>
          </div>
          <p className="ah-head-note">{t({ en: "Free parking for every room and two EV chargers by the barn. Stewart airport (SWF) is 50 minutes away, Albany about 1 h 30.", fr: "Parking gratuit pour chaque chambre et deux bornes de recharge près de la grange. L’aéroport Stewart (SWF) est à 50 minutes, Albany à environ 1 h 30.", ar: "موقف مجاني لكل غرفة وشاحنان للسيارات الكهربائية قرب الحظيرة. مطار ستيوارت (SWF) على بعد 50 دقيقة، وألباني نحو ساعة ونصف.", da: "الباركينغ فابور لكل بيت وجوج شارجورات ديال الطوموبيلات الكهربائية حدا الكوري. المطار ديال ستيوارت (SWF) على 50 دقيقة، وألباني تقريبا ساعة ونص." })}</p>
        </div>
        <Routes />
        <p className="ah-here-foot">{t({ en: "Arriving after 8pm? Tell us and we will leave a key in an envelope by the door.", fr: "Vous arrivez après 20:00 ? Prévenez-nous et nous laisserons une clé dans une enveloppe près de la porte.", ar: "ستصل بعد الثامنة مساءً؟ أخبرنا وسنترك لك مفتاحًا في ظرف قرب الباب.", da: "غادي توصل من بعد 8 د الليل؟ قول لينا ونخليو ليك الساروت ف جوا حدا الباب." })} <Link className="ah-link" href={`${BASE}/getting-here`}>{t({ en: "Directions in full", fr: "L’itinéraire complet", ar: "الاتجاهات كاملة", da: "الطريق بالتفصيل" })} {arrow}</Link></p>
      </section>

      <Newsletter />
    </>
  );
}
