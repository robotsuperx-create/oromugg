import type { MaybeTx, Tx } from "@/kit/i18n/core";

export const BASE = "/halden";
export const NAME = "Halden";
export const ADDRESS = "Haldenvegen 2, 2688 Lom, Norway";
export const PHONE = "+47 61 55 01 42";
export const EMAIL = "stay@halden.example";
export const ALTITUDE = 2140;
/** The valley gate in Lom, where the road ends and the lift starts. */
export const GATE_ALTITUDE = 382;

/** The place in a ledger: what a guest would want to know before the first question. */
export const LEDGER: { key: string; label: Tx; value: MaybeTx; note: Tx }[] = [
  { key: "alt", label: { en: "Altitude", fr: "Altitude", ar: "الارتفاع", da: "العلو" }, value: { en: "2,140 m", fr: "2 140 m", ar: "2,140 م", da: "2,140 م" },
    note: { en: "the road ends 1,758 metres below", fr: "la route s’arrête 1 758 mètres plus bas", ar: "تنتهي الطريق على بُعد 1,758 مترًا في الأسفل", da: "الطريق كتسالي 1,758 متر لتحت" } },
  { key: "cabins", label: { en: "Cabins", fr: "Cabanes", ar: "الأكواخ", da: "الكوخات" }, value: "12",
    note: { en: "no two facing the same way", fr: "aucune ne regarde dans la même direction", ar: "لا يتّجه اثنان منها إلى الجهة نفسها", da: "حتى جوج ما كيشوفو لنفس الجيهة" } },
  { key: "guests", label: { en: "Guests", fr: "Hôtes", ar: "الضيوف", da: "الضياف" }, value: "36",
    note: { en: "at most, on a full night", fr: "au plus, un soir complet", ar: "كحدّ أقصى، في ليلة ممتلئة", da: "ماكسيموم، ف ليلة عامرة" } },
  { key: "cars", label: { en: "Cars", fr: "Voitures", ar: "السيارات", da: "الطوموبيلات" }, value: "0",
    note: { en: "beyond the valley gate", fr: "au-delà de la porte de la vallée", ar: "بعد بوابة الوادي", da: "من بعد باب الوادي" } },
  { key: "lake", label: { en: "The lake", fr: "Le lac", ar: "البحيرة", da: "البحيرة" }, value: "2 °C",
    note: { en: "in June, and a glacier until 1890", fr: "en juin, et un glacier jusqu’en 1890", ar: "في يونيو، وكانت نهرًا جليديًا حتى 1890", da: "ف يونيو، وكانت جليد حتى ل 1890" } },
  { key: "open", label: { en: "Open", fr: "Ouvert", ar: "مفتوح", da: "محلول" }, value: "365",
    note: { en: "days a year, storms included", fr: "jours par an, tempêtes comprises", ar: "يومًا في السنة، بما فيها أيام العواصف", da: "يوم ف العام، حتى نهارات العاصفة" } },
];

export const HERE: Tx[] = [
  { en: "A sauna on the water", fr: "Un sauna sur l’eau", ar: "ساونا على الماء", da: "صونا فوق الما" },
  { en: "One long table", fr: "Une seule grande table", ar: "مائدة طويلة واحدة", da: "طبلة طويلة وحدة" },
  { en: "A library with a fire", fr: "Une bibliothèque au coin du feu", ar: "مكتبة بجانب المدفأة", da: "مكتبة حدا العافية" },
  { en: "A stove you light yourself", fr: "Un poêle que l’on allume soi-même", ar: "موقد تشعله بنفسك", da: "فرناتشي كتشعلو بيدك" },
  { en: "Wool, timber and weather", fr: "De la laine, du bois et le temps qu’il fait", ar: "صوف وخشب وطقس", da: "الصوف، الخشب والجو" },
  { en: "Ingrid, and her ridge", fr: "Ingrid, et sa crête", ar: "إنغريد، وقمّتها", da: "إنغريد، والقمة ديالها" },
];
export const NOT_HERE: Tx[] = [
  { en: "Cars", fr: "Des voitures", ar: "السيارات", da: "الطوموبيلات" },
  { en: "Televisions", fr: "La télévision", ar: "التلفاز", da: "التلفازة" },
  { en: "Signal in the cabins", fr: "Du réseau dans les cabanes", ar: "إشارة الهاتف في الأكواخ", da: "الريزو ف الكوخات" },
  { en: "Minibars", fr: "Des minibars", ar: "الثلاجات الصغيرة", da: "المينيبار" },
  { en: "Background music", fr: "La musique d’ambiance", ar: "موسيقى الخلفية", da: "الموسيقى ديال الخلفية" },
  { en: "A reason to hurry", fr: "Une raison de se presser", ar: "سبب للعجلة", da: "شي سبة باش تزرب" },
];

export type Step = { time: string; title: Tx; text: Tx; detail: Tx<string[]>; day: number };
export const DAY: Step[] = [
  { time: "06:30", title: { en: "Sauna by the lake", fr: "Sauna au bord du lac", ar: "ساونا عند البحيرة", da: "الصونا حدا البحيرة" },
    text: {
      en: "The lake is two degrees. The sauna is ninety. Most guests do three rounds before the first coffee, and nobody talks until the second.",
      fr: "Le lac est à deux degrés. Le sauna, à quatre-vingt-dix. La plupart des hôtes font trois tours avant le premier café, et personne ne parle avant le deuxième.",
      ar: "حرارة البحيرة درجتان، والساونا تسعون. يقوم معظم الضيوف بثلاث جولات قبل القهوة الأولى، ولا أحد يتكلّم قبل الثانية.",
      da: "البحيرة فيها جوج درجات، والصونا فيها تسعين. أغلب الضياف كيديرو تلاتة ديال الدورات قبل القهوة الأولى، وحتى واحد ما كيهضر حتى للتانية.",
    },
    detail: { en: ["Lake sauna", "Cold plunge", "Pour-over on the jetty"], fr: ["Sauna du lac", "Bain froid", "Café filtre sur le ponton"], ar: ["ساونا البحيرة", "غطسة باردة", "قهوة مقطّرة على الرصيف"], da: ["صونا البحيرة", "غطسة فالما البارد", "قهوة مقطرة فوق البونطون"] }, day: 0.05 },
  { time: "12:00", title: { en: "The ridge walk", fr: "La marche sur la crête", ar: "المشي على القمّة", da: "التمشية فوق القمة" },
    text: {
      en: "Four hours on the Halden ridge with Ingrid, who has walked it two thousand times and still stops at the same three places to look.",
      fr: "Quatre heures sur la crête de Halden avec Ingrid, qui l’a parcourue deux mille fois et s’arrête toujours aux trois mêmes endroits pour regarder.",
      ar: "أربع ساعات على قمّة Halden برفقة إنغريد، التي مشتها ألفي مرة وما زالت تتوقّف في الأماكن الثلاثة نفسها لتتأمّل.",
      da: "ربعة ديال السوايع فوق القمة ديال Halden مع إنغريد، اللي مشات فيها جوج آلاف مرة وباقة كتوقف ف نفس التلاتة ديال البلايص باش تشوف.",
    },
    detail: { en: ["Guided", "Packed lunch", "640 m of climbing"], fr: ["Accompagnée", "Déjeuner emballé", "640 m de dénivelé"], ar: ["مع مرشدة", "غداء محمول", "صعود 640 م"], da: ["مع مرافقة", "غدا ف الصاك", "640 م ديال الطلوع"] }, day: 0.5 },
  { time: "21:00", title: { en: "Fire and supper", fr: "Le feu et le dîner", ar: "النار والعشاء", da: "العافية والعشا" },
    text: {
      en: "One long table, one fire, a menu written that morning from what the valley farms sent up on the lift. Supper ends when the last candle does.",
      fr: "Une grande table, un feu, un menu écrit le matin même avec ce que les fermes de la vallée ont fait monter par le téléphérique. Le dîner s’achève avec la dernière bougie.",
      ar: "مائدة طويلة واحدة، ونار واحدة، وقائمة كُتبت ذلك الصباح ممّا أرسلته مزارع الوادي في المصعد. ينتهي العشاء حين تنطفئ آخر شمعة.",
      da: "طبلة طويلة وحدة، عافية وحدة، ومنيو تكتب ديك الصباح من داكشي اللي صيفطو الفيرمات ديال الوادي ف التيليفيريك. العشا كيسالي ملي كتطفى آخر شمعة.",
    },
    detail: { en: ["Shared table", "Valley produce", "Lights out at 23:00"], fr: ["Table partagée", "Produits de la vallée", "Extinction des feux à 23:00"], ar: ["مائدة مشتركة", "منتجات الوادي", "إطفاء الأنوار عند 23:00"], da: ["طبلة مشتركة", "خيرات الوادي", "الضو كيطفى ف 23:00"] }, day: 0.97 },
];

export type Cabin = {
  slug: "bjork" | "furu" | "einer";
  name: string;
  /** What the name means; every cabin is named for the tree it is built from or beside. */
  meaning: Tx;
  kind: Tx;
  count: number;
  sleeps: number;
  rate: number;
  m2: number;
  text: Tx;
  beds: Tx;
  stove: Tx;
  bath: Tx;
  view: Tx;
  /** Caption under the cabin's drawing: the hour it shows. */
  hour: Tx;
};
export const CABINS: Cabin[] = [
  { slug: "bjork", name: "Bjørk", meaning: { en: "birch", fr: "bouleau", ar: "البتولا", da: "البتولا" }, kind: { en: "Lake cabin", fr: "Cabane du lac", ar: "كوخ البحيرة", da: "كوخ البحيرة" }, count: 7, sleeps: 2, rate: 540, m2: 42,
    text: {
      en: "A single room of silver birch and wool, ten steps from the jetty, with a stove you light yourself and a bath that looks at the water.",
      fr: "Une seule pièce de bouleau argenté et de laine, à dix pas du ponton, avec un poêle que l’on allume soi-même et une baignoire tournée vers l’eau.",
      ar: "غرفة واحدة من خشب البتولا الفضّي والصوف، على بُعد عشر خطوات من الرصيف، فيها موقد تشعله بنفسك وحوض استحمام يطلّ على الماء.",
      da: "بيت وحدة ديال خشب البتولا الفضي والصوف، عشرة ديال الخطوات من البونطون، فيها فرناتشي كتشعلو بيدك وبانيو كيشوف فالما.",
    },
    beds: { en: "One king, made with valley wool", fr: "Un grand lit, fait de laine de la vallée", ar: "سرير كبير، مفروش بصوف الوادي", da: "ناموسية كبيرة، مفروشة بصوف الوادي" },
    stove: { en: "Cast-iron Jøtul, birch logs split daily", fr: "Poêle Jøtul en fonte, bûches de bouleau fendues chaque jour", ar: "موقد Jøtul من الحديد الصبّ، وحطب بتولا يُقطَّع كل يوم", da: "فرناتشي Jøtul ديال الحديد، والحطب ديال البتولا كيتقطع كل نهار" },
    bath: { en: "Soaking tub facing the lake", fr: "Baignoire profonde face au lac", ar: "حوض استحمام عميق مواجه للبحيرة", da: "بانيو غارق قبالة البحيرة" },
    view: { en: "East, across the water", fr: "À l’est, de l’autre côté de l’eau", ar: "شرقًا، عبر الماء", da: "للشرق، من فوق الما" },
    hour: { en: "05:40, first light", fr: "05:40, premières lueurs", ar: "05:40، أول الضوء", da: "05:40، أول ضو" } },
  { slug: "furu", name: "Furu", meaning: { en: "pine", fr: "pin", ar: "الصنوبر", da: "الصنوبر" }, kind: { en: "Ridge cabin", fr: "Cabane de crête", ar: "كوخ القمّة", da: "كوخ القمة" }, count: 4, sleeps: 4, rate: 760, m2: 68,
    text: {
      en: "Two bedrooms under one pine roof, hung off the ridge so the only thing in the windows is weather and the valley a thousand metres down.",
      fr: "Deux chambres sous un même toit de pin, accrochées à la crête : dans les fenêtres, il n’y a que le ciel et la vallée mille mètres plus bas.",
      ar: "غرفتا نوم تحت سقف واحد من الصنوبر، معلّقتان على حافّة القمّة، فلا يُرى من النوافذ إلا الطقس والوادي على عمق ألف متر.",
      da: "جوج بيوت ديال النعاس تحت سقف واحد ديال الصنوبر، معلقين ف طرف القمة، ومن الشراجم ما كتشوف غير الجو والوادي ألف متر لتحت.",
    },
    beds: { en: "Two bedrooms, a king and two singles", fr: "Deux chambres, un grand lit et deux lits simples", ar: "غرفتا نوم، سرير كبير وسريران مفردان", da: "جوج بيوت، ناموسية كبيرة وجوج صغار" },
    stove: { en: "Soapstone stove between the rooms", fr: "Poêle en stéatite entre les chambres", ar: "موقد من حجر الصابون بين الغرفتين", da: "فرناتشي ديال حجر الصابون بين البيوت" },
    bath: { en: "Outdoor hot tub on the deck", fr: "Bain chaud en plein air sur la terrasse", ar: "حوض ماء ساخن في الهواء الطلق على الشرفة", da: "بانيو سخون برا فوق التراس" },
    view: { en: "South-west, down the valley", fr: "Au sud-ouest, vers le bas de la vallée", ar: "جنوبًا غربيًا، نحو أسفل الوادي", da: "للجنوب الغربي، لتحت ف الوادي" },
    hour: { en: "21:10, last light", fr: "21:10, dernières lueurs", ar: "21:10، آخر الضوء", da: "21:10، آخر ضو" } },
  { slug: "einer", name: "Einer", meaning: { en: "juniper", fr: "genévrier", ar: "العرعر", da: "العرعار" }, kind: { en: "The old herder's house", fr: "La maison du vieux berger", ar: "بيت الراعي القديم", da: "الدار القديمة ديال السارح" }, count: 1, sleeps: 6, rate: 1180, m2: 110,
    text: {
      en: "The old herder's house, rebuilt beam by beam, with a kitchen built for long breakfasts and a sauna of its own at the end of the garden.",
      fr: "La maison du vieux berger, reconstruite poutre par poutre, avec une cuisine faite pour les longs petits-déjeuners et un sauna à elle au bout du jardin.",
      ar: "بيت الراعي القديم، أُعيد بناؤه عارضةً عارضة، بمطبخ صُنع لوجبات الفطور الطويلة وساونا خاصة به في آخر الحديقة.",
      da: "الدار القديمة ديال السارح، تعاود بنيانها خشبة بخشبة، فيها كوزينة مصاوبة للفطور الطويل وصونا ديالها بوحدها ف آخر الجردة.",
    },
    beds: { en: "Three bedrooms under the eaves", fr: "Trois chambres sous les combles", ar: "ثلاث غرف نوم تحت السقف المائل", da: "تلاتة ديال البيوت تحت السقف المايل" },
    stove: { en: "Open hearth and a kitchen range", fr: "Une cheminée ouverte et une cuisinière", ar: "موقد مفتوح وفرن للطبخ", da: "كانون محلول وفران ديال الطياب" },
    bath: { en: "Its own sauna, at the end of the garden", fr: "Son propre sauna, au bout du jardin", ar: "ساونا خاصة به، في آخر الحديقة", da: "الصونا ديالها، ف آخر الجردة" },
    view: { en: "North, to the ridge and the lights", fr: "Au nord, vers la crête et les aurores", ar: "شمالًا، نحو القمّة والأضواء", da: "للشمال، على القمة والأضواء" },
    hour: { en: "16:20, the blue hour", fr: "16:20, l’heure bleue", ar: "16:20، الساعة الزرقاء", da: "16:20، الساعة الزرقة" } },
];

export type Season = {
  slug: "winter" | "spring" | "summer" | "autumn";
  name: Tx;
  months: Tx;
  line: Tx;
  on: Tx<string[]>;
  light: MaybeTx;
  temp: string;
  lake: Tx;
  /** Shader parameters: time of day, snow cover, autumn colour, night. */
  scene: [number, number, number, number];
};
export const SEASONS: Season[] = [
  { slug: "winter", name: { en: "Winter", fr: "Hiver", ar: "الشتاء", da: "الشتا" }, months: { en: "December to March", fr: "De décembre à mars", ar: "من ديسمبر إلى مارس", da: "من دجنبر حتى لمارس" },
    line: {
      en: "The lake freezes hard enough to walk on, the sauna gets a hole cut beside it, and on clear nights the sky does the rest.",
      fr: "Le lac gèle assez pour qu’on y marche, on creuse un trou dans la glace à côté du sauna, et les nuits claires, le ciel fait le reste.",
      ar: "تتجمّد البحيرة حتى يمكن المشي عليها، ويُفتح ثقب في الجليد بجانب الساونا، وفي الليالي الصافية تتكفّل السماء بالباقي.",
      da: "البحيرة كتجمد حتى تقدر تمشي فوقها، كنحفرو تقبة ف الجليد حدا الصونا، وف الليالي الصافية السما كتكمل الباقي.",
    },
    on: {
      en: ["Ski touring from the door", "Ice bathing by lantern", "Northern lights over the lake", "Silence weeks in January"],
      fr: ["Ski de randonnée depuis la porte", "Bain glacé à la lanterne", "Aurores boréales sur le lac", "Semaines de silence en janvier"],
      ar: ["تزلّج جبلي من باب الكوخ", "سباحة في الجليد على ضوء الفانوس", "الشفق القطبي فوق البحيرة", "أسابيع الصمت في يناير"],
      da: ["السكي ديال الجبل من الباب", "الغطس ف الجليد على ضو الفنار", "الشفق القطبي فوق البحيرة", "سيمانات ديال السكات ف يناير"],
    },
    light: { en: "5 h 10", fr: "5 h 10", ar: "5 س 10 د", da: "5 س 10 د" }, temp: "−12 °C", lake: { en: "60 cm of ice", fr: "60 cm de glace", ar: "60 سم من الجليد", da: "60 سم ديال الجليد" }, scene: [0.1, 1, 0, 0.82] },
  { slug: "spring", name: { en: "Spring", fr: "Printemps", ar: "الربيع", da: "الربيع" }, months: { en: "April and May", fr: "Avril et mai", ar: "أبريل ومايو", da: "أبريل وماي" },
    line: {
      en: "The snow line climbs a little every morning. The streams come back first, then the birds, then the path to the ridge.",
      fr: "La limite de la neige remonte un peu chaque matin. Les ruisseaux reviennent d’abord, puis les oiseaux, puis le sentier de la crête.",
      ar: "يرتفع خطّ الثلج قليلًا كل صباح. تعود الجداول أولًا، ثم الطيور، ثم الدرب المؤدّي إلى القمّة.",
      da: "الحد ديال التلج كيطلع شوية كل صباح. كيرجعو السواقي هما الأولين، من بعد الطيور، من بعد الطريق ديال القمة.",
    },
    on: {
      en: ["Snowshoe mornings, bare-ground afternoons", "The first ridge walk of the year", "Fly fishing when the ice lets go", "The quietest weeks at the long table"],
      fr: ["Matins en raquettes, après-midi sur la terre nue", "La première marche de l’année sur la crête", "Pêche à la mouche quand la glace cède", "Les semaines les plus calmes à la grande table"],
      ar: ["صباحات بأحذية الثلج، وعصريات على الأرض المكشوفة", "أول مشي على القمّة في السنة", "صيد بالذباب حين يذوب الجليد", "أهدأ الأسابيع حول المائدة الطويلة"],
      da: ["الصباح بصبابط التلج، والعشية فوق الأرض", "أول تمشية فوق القمة ف العام", "الحوت بالدبانة ملي كيدوب الجليد", "أهدأ السيمانات ف الطبلة الطويلة"],
    },
    light: { en: "16 h 30", fr: "16 h 30", ar: "16 س 30 د", da: "16 س 30 د" }, temp: "4 °C", lake: { en: "ice out, mid-May", fr: "dégel à la mi-mai", ar: "يذوب جليدها منتصف مايو", da: "الجليد كيدوب ف نص ماي" }, scene: [0.36, 0.5, 0, 0] },
  { slug: "summer", name: { en: "Summer", fr: "Été", ar: "الصيف", da: "الصيف" }, months: { en: "June to August", fr: "De juin à août", ar: "من يونيو إلى أغسطس", da: "من يونيو حتى لغشت" },
    line: {
      en: "It does not get dark. Supper runs late, the sauna runs later, and the ridge is still gold at eleven at night.",
      fr: "Il ne fait jamais nuit. Le dîner s’étire, le sauna plus encore, et la crête est toujours dorée à onze heures du soir.",
      ar: "لا يحلّ الظلام. يطول العشاء، وتطول الساونا أكثر، وتبقى القمّة ذهبية في الحادية عشرة ليلًا.",
      da: "الدنيا ما كتظلامش. العشا كيطوّل، الصونا كتطوّل كثر، والقمة باقة ذهبية مع الحداش ديال الليل.",
    },
    on: {
      en: ["Midnight sun on the ridge", "Swimming, briefly", "Cloudberries in the bog below the lake", "Suppers outside, on the jetty"],
      fr: ["Le soleil de minuit sur la crête", "La baignade, brièvement", "Des plaquebières dans la tourbière sous le lac", "Des dîners dehors, sur le ponton"],
      ar: ["شمس منتصف الليل على القمّة", "سباحة، لوقت قصير", "توت السحاب في المستنقع أسفل البحيرة", "عشاء في الخارج، على الرصيف"],
      da: ["شمس نص الليل فوق القمة", "العومان، شوية برك", "توت السحاب ف المرجة لتحت البحيرة", "العشا برا، فوق البونطون"],
    },
    light: { en: "20 h 40", fr: "20 h 40", ar: "20 س 40 د", da: "20 س 40 د" }, temp: "14 °C", lake: { en: "11 °C, in a good year", fr: "11 °C, les bonnes années", ar: "⁦11 °C⁩، في السنوات الجيدة", da: "⁦11 °C⁩، ف العام المزيان" }, scene: [0.8, 0.06, 0, 0] },
  { slug: "autumn", name: { en: "Autumn", fr: "Automne", ar: "الخريف", da: "الخريف" }, months: { en: "September to November", fr: "De septembre à novembre", ar: "من سبتمبر إلى نوفمبر", da: "من شتنبر حتى لنونبر" },
    line: {
      en: "The birch turns in a week and the whole valley goes the colour of the stove. First snow usually comes on a Tuesday.",
      fr: "Le bouleau change en une semaine et toute la vallée prend la couleur du poêle. La première neige tombe souvent un mardi.",
      ar: "يتبدّل لون البتولا في أسبوع، ويصير الوادي كلّه بلون الموقد. وعادةً ما يأتي أول ثلج يوم ثلاثاء.",
      da: "البتولا كتبدل اللون ف سيمانة، والوادي كامل كيولي بلون الفرناتشي. أول تلج غالبا كيطيح نهار التلات.",
    },
    on: {
      en: ["Birch and rowan in full colour", "Lingonberries and chanterelles", "Reindeer on the far ridge", "The first fire-lit suppers"],
      fr: ["Bouleaux et sorbiers en pleine couleur", "Airelles et girolles", "Des rennes sur la crête d’en face", "Les premiers dîners au coin du feu"],
      ar: ["البتولا والغُبيراء في كامل ألوانها", "عنب الثور والفطر الذهبي", "حيوانات الرنّة على القمّة البعيدة", "أولى وجبات العشاء على ضوء النار"],
      da: ["البتولا والغبيراء بكل الألوان ديالهم", "عنب الثور والفقاع الذهبي", "الرنّة فوق القمة البعيدة", "أول عشا على ضو العافية"],
    },
    light: { en: "9 h 50", fr: "9 h 50", ar: "9 س 50 د", da: "9 س 50 د" }, temp: "1 °C", lake: { en: "4 °C and very still", fr: "4 °C et très calme", ar: "⁦4 °C⁩ وساكنة جدًا", da: "⁦4 °C⁩ وهادية بزاف" }, scene: [0.9, 0.2, 1, 0] },
];

/** Nightly rate for the whole cabin, by season, in euros. Spring is the low season and sets the "from" price. */
export const RATES: Record<Cabin["slug"], Record<Season["slug"], number>> = {
  bjork: { winter: 620, spring: 540, summer: 680, autumn: 580 },
  furu: { winter: 880, spring: 760, summer: 960, autumn: 820 },
  einer: { winter: 1360, spring: 1180, summer: 1480, autumn: 1260 },
};
export const INCLUDED: Tx[] = [
  { en: "Breakfast, and supper at the long table", fr: "Le petit-déjeuner, et le dîner à la grande table", ar: "الفطور، والعشاء على المائدة الطويلة", da: "الفطور، والعشا ف الطبلة الطويلة" },
  { en: "The lake sauna, all day", fr: "Le sauna du lac, toute la journée", ar: "ساونا البحيرة، طوال اليوم", da: "صونا البحيرة، النهار كامل" },
  { en: "Guided ridge walks with Ingrid", fr: "Les marches sur la crête avec Ingrid", ar: "المشي على القمّة برفقة إنغريد", da: "التمشيات فوق القمة مع إنغريد" },
  { en: "The lift, for you and your bags", fr: "Le téléphérique, pour vous et vos bagages", ar: "المصعد، لك ولأمتعتك", da: "التيليفيريك، ليك وللباليزات ديالك" },
  { en: "Firewood, split and stacked", fr: "Le bois de chauffage, fendu et empilé", ar: "حطب التدفئة، مقطّعًا ومرصوصًا", da: "الحطب، مقطّع ومصفوف" },
];
export const EXTRAS: Tx[] = [
  { en: "Wine and aquavit", fr: "Le vin et l’aquavit", ar: "النبيذ والأكوافيت", da: "الشراب والأكوافيت" },
  { en: "Massage in the boathouse", fr: "Massage dans le hangar à bateaux", ar: "التدليك في مرفأ القوارب", da: "الماساج ف دار الفلايك" },
  { en: "Private sauna hours", fr: "Heures de sauna privées", ar: "ساعات ساونا خاصة", da: "سوايع ديال الصونا بوحدكم" },
];

export type Leg = { place: Tx; alt: number; time: string; how: Tx; note: Tx };
/** The way up, as one itinerary. Altitudes in metres. */
export const JOURNEY: Leg[] = [
  { place: { en: "Oslo S", fr: "Oslo S", ar: "Oslo S", da: "Oslo S" }, alt: 4, time: "08:02",
    how: { en: "Dovre line, towards Trondheim", fr: "Ligne de Dovre, direction Trondheim", ar: "خط Dovre، باتجاه Trondheim", da: "خط Dovre، فاتجاه Trondheim" },
    note: { en: "Three and a half hours of valley, with a dining car.", fr: "Trois heures et demie de vallée, avec voiture-restaurant.", ar: "ثلاث ساعات ونصف عبر الوادي، مع عربة مطعم.", da: "تلاتة السوايع ونص ديال الوادي، والتران فيه عربة ديال الماكلة." } },
  { place: { en: "Otta", fr: "Otta", ar: "Otta", da: "Otta" }, alt: 288, time: "11:28",
    how: { en: "Bus 420, from the station door", fr: "Bus 420, devant la gare", ar: "الحافلة 420، من باب المحطة", da: "الطوبيس 420، من باب لاكار" },
    note: { en: "Fifty-five minutes along the river Otta.", fr: "Cinquante-cinq minutes le long de la rivière Otta.", ar: "خمس وخمسون دقيقة على امتداد نهر Otta.", da: "خمسة وخمسين دقيقة على طول الواد ديال Otta." } },
  { place: { en: "Lom, the valley gate", fr: "Lom, la porte de la vallée", ar: "Lom، بوابة الوادي", da: "Lom، باب الوادي" }, alt: GATE_ALTITUDE, time: "12:35",
    how: { en: "The Halden lift", fr: "Le téléphérique de Halden", ar: "مصعد Halden", da: "التيليفيريك ديال Halden" },
    note: { en: "The road ends here. Leave the car in the covered lot.", fr: "La route s’arrête ici. Laissez la voiture au parking couvert.", ar: "تنتهي الطريق هنا. اترك سيارتك في الموقف المغطّى.", da: "الطريق كتسالي هنا. خلّي الطوموبيل ف الباركينگ المغطي." } },
  { place: { en: "Halden", fr: "Halden", ar: "Halden", da: "Halden" }, alt: ALTITUDE, time: "13:11",
    how: { en: "On foot from here", fr: "À pied à partir d’ici", ar: "سيرًا على الأقدام من هنا", da: "على رجليك من هنا" },
    note: { en: "Eleven minutes on the lift. Lunch is on the table.", fr: "Onze minutes de téléphérique. Le déjeuner est servi.", ar: "إحدى عشرة دقيقة في المصعد. والغداء على المائدة.", da: "حداش دقيقة ف التيليفيريك. والغدا فوق الطبلة." } },
];

export const NIGHTS: Tx[] = [2, 3, 4, 5, 7].map((n) => ({
  en: `${n} nights`, fr: `${n} nuits`,
  ar: n === 2 ? "ليلتان" : `${n} ليالٍ`,
  da: n === 2 ? "جوج ليالي" : `${n} ليالي`,
}));

export const FAQ: [Tx, Tx][] = [
  [{ en: "How do we get there without a car?", fr: "Comment venir sans voiture ?", ar: "كيف نصل من دون سيارة؟", da: "كيفاش نوصلو بلا طوموبيل؟" },
    { en: "Take the train to Otta and the bus to the valley gate in Lom, or drive and leave the car in the covered lot. The cable lift brings you and your bags up in eleven minutes. It runs on the hour from 08:00 to 22:00, and on request after that.",
      fr: "Prenez le train jusqu’à Otta puis le bus jusqu’à la porte de la vallée à Lom, ou venez en voiture et laissez-la au parking couvert. Le téléphérique vous monte, vous et vos bagages, en onze minutes. Il part toutes les heures de 08:00 à 22:00, et sur demande ensuite.",
      ar: "استقلّ القطار إلى Otta ثم الحافلة إلى بوابة الوادي في Lom، أو تعال بسيارتك واتركها في الموقف المغطّى. يحملك المصعد المعلّق مع أمتعتك إلى الأعلى في إحدى عشرة دقيقة. ينطلق كل ساعة من 08:00 إلى 22:00، وبعد ذلك عند الطلب.",
      da: "شد التران حتى ل Otta ومن بعد الطوبيس حتى لباب الوادي ف Lom، ولا جي بالطوموبيل وخليها ف الباركينگ المغطي. التيليفيريك كيطلعك نتا والباليزات ديالك ف حداش دقيقة. كيخرج كل ساعة من 08:00 حتى ل 22:00، ومن بعد على حساب الطلب." }],
  [{ en: "Is Halden open in winter?", fr: "Halden est-il ouvert en hiver ?", ar: "هل يفتح Halden في الشتاء؟", da: "واش Halden محلول ف الشتا؟" },
    { en: "All year. Winter brings ski touring from the door, the sauna at minus twenty and, on clear nights, the aurora over the lake. The lift runs in all but storm conditions.",
      fr: "Toute l’année. L’hiver, c’est le ski de randonnée depuis la porte, le sauna à moins vingt et, les nuits claires, l’aurore boréale au-dessus du lac. Le téléphérique fonctionne sauf en cas de tempête.",
      ar: "طوال السنة. يجلب الشتاء التزلّج الجبلي من باب الكوخ، والساونا في عشرين تحت الصفر، وفي الليالي الصافية الشفق القطبي فوق البحيرة. يعمل المصعد في كل الأحوال إلا العواصف.",
      da: "العام كامل. الشتا فيه السكي من الباب، الصونا والبرد ناقص عشرين، وف الليالي الصافية الشفق القطبي فوق البحيرة. التيليفيريك خدام ديما من غير ملي كتكون العاصفة." }],
  [{ en: "Are children welcome?", fr: "Les enfants sont-ils les bienvenus ?", ar: "هل الأطفال مرحَّب بهم؟", da: "واش الدراري مرحبا بيهم؟" },
    { en: "Yes, in Furu and Einer, which have separate bedrooms. Bjørk is for two. We keep the lake sauna adults-only after 20:00.",
      fr: "Oui, dans Furu et Einer, qui ont des chambres séparées. Bjørk est pour deux. Le sauna du lac est réservé aux adultes après 20:00.",
      ar: "نعم، في Furu وEiner لأن فيهما غرف نوم منفصلة. أما Bjørk فلشخصين. وساونا البحيرة للبالغين فقط بعد 20:00.",
      da: "إيه، ف Furu وEiner حيت فيهم بيوت ديال النعاس بوحدهم. Bjørk غير لجوج. والصونا ديال البحيرة غير للكبار من بعد 20:00." }],
  [{ en: "What is included in the rate?", fr: "Qu’est-ce qui est compris dans le tarif ?", ar: "ماذا يشمل السعر؟", da: "شنو داخل ف الثمن؟" },
    { en: "Breakfast, the shared supper, the lake sauna, guided walks and the lift. Wine, massages and private sauna hours are extra and settled when you leave.",
      fr: "Le petit-déjeuner, le dîner partagé, le sauna du lac, les marches accompagnées et le téléphérique. Le vin, les massages et les heures de sauna privées sont en supplément et réglés au départ.",
      ar: "الفطور، والعشاء المشترك، وساونا البحيرة، والمشي مع مرشدة، والمصعد. أما النبيذ والتدليك وساعات الساونا الخاصة فهي إضافية وتُدفع عند المغادرة.",
      da: "الفطور، العشا المشترك، صونا البحيرة، التمشيات مع المرافقة والتيليفيريك. الشراب والماساج والسوايع ديال الصونا بوحدكم كيتخلصو بوحدهم ملي كتمشيو." }],
  [{ en: "What if we need to cancel?", fr: "Et si nous devons annuler ?", ar: "ماذا لو اضطررنا إلى الإلغاء؟", da: "وإلا بغينا نلغيو؟" },
    { en: "Free cancellation until 14 days before arrival. After that we keep the first night, unless we can re-let the cabin, in which case we refund everything.",
      fr: "Annulation gratuite jusqu’à 14 jours avant l’arrivée. Ensuite, nous gardons la première nuit, sauf si nous pouvons relouer la cabane : dans ce cas, nous remboursons tout.",
      ar: "الإلغاء مجاني حتى 14 يومًا قبل الوصول. بعد ذلك نحتفظ بثمن الليلة الأولى، إلا إذا تمكّنّا من تأجير الكوخ من جديد، فنعيد لك المبلغ كاملًا.",
      da: "الإلغاء فابور حتى ل 14 يوم قبل ما توصل. من بعد كنخليو الليلة الأولى، إلا إلا قدرنا نكريو الكوخ لشي حد آخر، ديك الساعة كنرجعو ليك كلشي." }],
];
