import type { MaybeTx, Tx } from "@/kit/i18n/core";

export const BASE = "/meridian";
export const NAME = "Meridian Freight";
export const ADDRESS = "Waalhaven Zuidzijde 19, 3089 JH Rotterdam, Netherlands";
export const PHONE = "+31 10 555 0190";
export const PHONE_HREF = "tel:+31105550190";
export const EMAIL = "quotes@meridianfreight.example";
/** The planning desk, in Rotterdam time. */
export const DESK = { opens: 6, closes: 22, tz: "Europe/Amsterdam", label: "06:00 – 22:00 CET" };

/** Place names in every language. Data keeps the English name as its key; screens show these. */
export const CITY: Record<string, Tx> = {
  Rotterdam: { en: "Rotterdam", fr: "Rotterdam", ar: "روتردام" },
  Hamburg: { en: "Hamburg", fr: "Hambourg", ar: "هامبورغ" },
  Lyon: { en: "Lyon", fr: "Lyon", ar: "ليون" },
  Milan: { en: "Milan", fr: "Milan", ar: "ميلانو" },
  Warsaw: { en: "Warsaw", fr: "Varsovie", ar: "وارسو" },
  Madrid: { en: "Madrid", fr: "Madrid", ar: "مدريد" },
  Chicago: { en: "Chicago", fr: "Chicago", ar: "شيكاغو" },
  Singapore: { en: "Singapore", fr: "Singapour", ar: "سنغافورة" },
  Stuttgart: { en: "Stuttgart", fr: "Stuttgart", ar: "شتوتغارت" },
  Basel: { en: "Basel", fr: "Bâle", ar: "بازل" },
  Duisburg: { en: "Duisburg", fr: "Duisbourg", ar: "دويسبورغ" },
  Berlin: { en: "Berlin", fr: "Berlin", ar: "برلين" },
  "Poznań": { en: "Poznań", fr: "Poznań", ar: "بوزنان" },
  Mulhouse: { en: "Mulhouse", fr: "Mulhouse", ar: "ميلوز" },
  Schiphol: { en: "Schiphol", fr: "Schiphol", ar: "سخيبول" },
  Frankfurt: { en: "Frankfurt", fr: "Francfort", ar: "فرانكفورت" },
};
export const city = (name: string): Tx => CITY[name] ?? { en: name, fr: name, ar: name };
/** "Hamburg → Warsaw", with the arrow pointing the way the line reads. */
export const lane = (...names: string[]): Tx => ({
  en: names.map((n) => city(n).en).join(" → "),
  fr: names.map((n) => city(n).fr).join(" → "),
  ar: names.map((n) => city(n).ar).join(" ← "),
});

/**
 * Photography in /public/img/meridian. A flag switches a picture on once its file exists;
 * until then the layout shows the designed departure board on its own.
 */
export const PHOTOS = { truck: true, port: true, warehouse: true, rail: true, control: true, dock: true };
export type PhotoKey = keyof typeof PHOTOS;
export const PHOTO_META: Record<PhotoKey, { w: number; h: number; alt: Tx }> = {
  truck: { w: 1264, h: 848, alt: { en: "An articulated truck with a dark trailer on a motorway at dusk, light trails either side", fr: "Un semi-remorque à la remorque sombre sur une autoroute au crépuscule, des traînées de lumière de chaque côté", ar: "شاحنة بمقطورة داكنة على طريق سريع عند الغسق، وخطوط من الضوء على جانبيها", da: "كاميو بريموك كحل فالأوطوروت مع المغرب، والضو دايز من جوج الجهات" } },
  port: { w: 1264, h: 848, alt: { en: "A container terminal from the air at blue hour, gantry cranes over stacked containers", fr: "Un terminal à conteneurs vu du ciel à l’heure bleue, des portiques au-dessus des conteneurs empilés", ar: "محطة حاويات من الجو في الساعة الزرقاء، ورافعات جسرية فوق حاويات مكدّسة", da: "مرسى ديال الكونتونيرات من الفوق ف الساعة الزرقة، والگرويات فوق الكونتونيرات المصفوفين" } },
  warehouse: { w: 1264, h: 848, alt: { en: "Tall racking in a logistics warehouse with a forklift carrying a pallet down the aisle", fr: "De hauts rayonnages dans un entrepôt logistique, un chariot élévateur portant une palette dans l’allée", ar: "رفوف عالية في مستودع لوجستي، ورافعة شوكية تحمل منصّة في الممرّ", da: "رفوف طوال ف مخزن ديال اللوجيستيك، وكلارك هاز پاليط ف الممر" } },
  rail: { w: 1264, h: 848, alt: { en: "A long intermodal freight train crossing flat country at dawn", fr: "Un long train de fret intermodal traversant une plaine à l’aube", ar: "قطار شحن طويل متعدّد الوسائط يعبر سهلًا منبسطًا عند الفجر", da: "تران ديال السلعة طويل دايز من أرض مسطحة مع الفجر" } },
  control: { w: 1264, h: 848, alt: { en: "A transport planner at a desk of dark screens showing route lines", fr: "Un planificateur transport à un bureau d’écrans sombres affichant des itinéraires", ar: "مخطّط نقل أمام مكتب من الشاشات الداكنة تعرض خطوط المسارات", da: "پلانيفيكاتور ديال النقل قدام بيرو عامر بالشاشات الكحلين فيهم الطرقان" } },
  dock: { w: 928, h: 1152, alt: { en: "A worker in an orange vest scanning a wrapped pallet at a loading dock door", fr: "Un agent en gilet orange scannant une palette filmée à une porte de quai", ar: "عامل بسترة برتقالية يمسح منصّة مغلّفة عند باب رصيف التحميل", da: "خدام لابس جيلي ليموني كيسكاني پاليط ملفوفة عند باب الكاي" } },
};
export const photoSrc = (k: PhotoKey) => `/img/meridian/${k}.webp`;

export type Mode = "road" | "rail" | "air" | "ocean";
export const MODE_LABEL: Record<Mode, Tx> = {
  road: { en: "Road", fr: "Route", ar: "بري", da: "الطريق" },
  rail: { en: "Rail", fr: "Rail", ar: "سككي", da: "التران" },
  air: { en: "Air", fr: "Aérien", ar: "جوي", da: "الطيارة" },
  ocean: { en: "Ocean", fr: "Maritime", ar: "بحري", da: "البحر" },
};

export type Hub = { id: string; name: string; country: string; lon: number; lat: number; tz: string; role: Tx; dock: string; line: string; overseas?: boolean };
export const HUBS: Hub[] = [
  { id: "rtm", name: "Rotterdam", country: "NL", lon: 4.48, lat: 51.92, tz: "Europe/Amsterdam", role: { en: "Head office, port and rail terminal", fr: "Siège, terminal portuaire et ferroviaire", ar: "المقرّ الرئيسي، ومحطة الميناء والقطارات", da: "المقر الرئيسي، والمرسى ومحطة التران" }, dock: "24 hours", line: "+31 10 555 0190" },
  { id: "ham", name: "Hamburg", country: "DE", lon: 9.99, lat: 53.55, tz: "Europe/Berlin", role: { en: "Port and rail terminal for the east", fr: "Terminal portuaire et ferroviaire pour l’Est", ar: "محطة الميناء والقطارات نحو الشرق", da: "المرسى ومحطة التران ديال الشرق" }, dock: "24 hours", line: "+49 40 555 0142" },
  { id: "lys", name: "Lyon", country: "FR", lon: 4.84, lat: 45.76, tz: "Europe/Paris", role: { en: "Cross-dock for France and Iberia", fr: "Plateforme de cross-docking pour la France et la péninsule Ibérique", ar: "منصّة تفريغ وإعادة شحن لفرنسا وشبه الجزيرة الإيبيرية", da: "بلاصة ديال التفريغ والشحن لفرنسا وإسبانيا والبرتغال" }, dock: "05:00 – 23:00", line: "+33 4 55 55 01 37" },
  { id: "mil", name: "Milan", country: "IT", lon: 9.19, lat: 45.46, tz: "Europe/Rome", role: { en: "Rail terminal and Italian distribution", fr: "Terminal ferroviaire et distribution en Italie", ar: "محطة قطارات وتوزيع في إيطاليا", da: "محطة التران والتوزيع ف إيطاليا" }, dock: "05:00 – 23:00", line: "+39 02 5550 0118" },
  { id: "waw", name: "Warsaw", country: "PL", lon: 21.01, lat: 52.23, tz: "Europe/Warsaw", role: { en: "Rail terminal for Central Europe", fr: "Terminal ferroviaire pour l’Europe centrale", ar: "محطة قطارات لأوروبا الوسطى", da: "محطة التران ديال وسط أوروبا" }, dock: "06:00 – 22:00", line: "+48 22 555 01 64" },
  { id: "mad", name: "Madrid", country: "ES", lon: -3.7, lat: 40.42, tz: "Europe/Madrid", role: { en: "Iberian distribution", fr: "Distribution ibérique", ar: "التوزيع في شبه الجزيرة الإيبيرية", da: "التوزيع ف إسبانيا والبرتغال" }, dock: "06:00 – 22:00", line: "+34 91 555 01 29" },
  { id: "chi", name: "Chicago", country: "US", lon: -87.63, lat: 41.88, tz: "America/Chicago", role: { en: "North American gateway", fr: "Porte d’entrée nord-américaine", ar: "البوابة إلى أمريكا الشمالية", da: "الباب ديال أمريكا الشمالية" }, dock: "07:00 – 19:00", line: "+1 312 555 0176", overseas: true },
  { id: "sin", name: "Singapore", country: "SG", lon: 103.82, lat: 1.35, tz: "Asia/Singapore", role: { en: "Asian consolidation", fr: "Groupage pour l’Asie", ar: "تجميع الشحنات في آسيا", da: "تجميع السلعة ف آسيا" }, dock: "08:00 – 20:00", line: "+65 6555 0153", overseas: true },
];
export const HUB_NAMES = HUBS.map((h) => h.name);
export const hub = (id: string) => HUBS.find((h) => id === h.id)!;
/** Dock hours as posted: a time range, or round the clock. */
export const dockLabel = (dock: string): MaybeTx => (dock === "24 hours" ? { en: "24 hours", fr: "24 h sur 24", ar: "24 ساعة", da: "24 ساعة" } : dock);

/** Places a load passes that are not hubs of ours. [lon, lat] */
export const WAYPOINTS: Record<string, [number, number]> = {
  Stuttgart: [9.18, 48.78], Basel: [7.59, 47.56], Duisburg: [6.76, 51.43], Berlin: [13.4, 52.52], Poznań: [16.93, 52.41], Mulhouse: [7.34, 47.75],
};

/** Longitude and latitude of a hub or a waypoint, by name. */
export const place = (name: string): [number, number] => {
  const h = HUBS.find((x) => x.name === name);
  return h ? [h.lon, h.lat] : WAYPOINTS[name];
};

/** The lanes we run every day between European hubs. `via` bends the line through a real waypoint. */
export const LANES: { a: string; b: string; mode: Mode; via?: string[] }[] = [
  { a: "rtm", b: "ham", mode: "road" },
  { a: "rtm", b: "lys", mode: "road" },
  { a: "rtm", b: "mil", mode: "rail", via: ["Duisburg", "Basel"] },
  { a: "ham", b: "waw", mode: "rail", via: ["Berlin", "Poznań"] },
  { a: "ham", b: "mil", mode: "road" },
  { a: "lys", b: "mil", mode: "road" },
  { a: "lys", b: "mad", mode: "road" },
  { a: "mil", b: "waw", mode: "road" },
];
export const RAIL_DEPARTURE = { from: "Rotterdam", to: "Milan", time: "21:40" };

const BLOCK: Tx = { en: "Block train", fr: "Train complet", ar: "قطار كامل", da: "تران كامل" };
const FULL_LOAD: Tx = { en: "Full load", fr: "Complet", ar: "حمولة كاملة", da: "شارجة كاملة" };
/** The board under the headline: what leaves our terminals tonight. Time, lane, what runs, status. */
export type BoardStatus = "loading" | "on-time" | "planned";
export const STATUS_LABEL: Record<BoardStatus, Tx> = {
  loading: { en: "Loading", fr: "Chargement", ar: "قيد التحميل", da: "كيشارجيو" },
  "on-time": { en: "On time", fr: "À l’heure", ar: "في الموعد", da: "فالوقت" },
  planned: { en: "Planned", fr: "Prévu", ar: "مبرمج", da: "مبرمج" },
};
export const HERO_BOARD: { time: string; lane: Tx; what: Tx; status: BoardStatus }[] = [
  { time: "18:30", lane: lane("Hamburg", "Warsaw"), what: BLOCK, status: "loading" },
  { time: "21:40", lane: lane("Rotterdam", "Milan"), what: BLOCK, status: "on-time" },
  { time: "22:15", lane: lane("Milan", "Rotterdam"), what: BLOCK, status: "on-time" },
  { time: "05:10", lane: lane("Rotterdam", "Lyon"), what: { en: "Full load, road", fr: "Complet, route", ar: "حمولة كاملة، بري", da: "شارجة كاملة، فالطريق" }, status: "planned" },
];

/* ---------- numbers ---------- */
export const KM_DRIVEN = 150_000_000;
export const CUSTOMERS = 2300;
/** Month names for the charts. */
export const MONTH: Record<string, Tx> = {
  Jan: { en: "Jan", fr: "janv.", ar: "يناير", da: "يناير" }, Feb: { en: "Feb", fr: "févr.", ar: "فبراير", da: "فبراير" }, Mar: { en: "Mar", fr: "mars", ar: "مارس", da: "مارس" },
  Apr: { en: "Apr", fr: "avr.", ar: "أبريل", da: "أبريل" }, May: { en: "May", fr: "mai", ar: "مايو", da: "ماي" }, Jun: { en: "Jun", fr: "juin", ar: "يونيو", da: "يونيو" },
  Jul: { en: "Jul", fr: "juil.", ar: "يوليو", da: "يوليوز" }, Aug: { en: "Aug", fr: "août", ar: "أغسطس", da: "غشت" }, Sep: { en: "Sep", fr: "sept.", ar: "سبتمبر", da: "شتنبر" },
  Oct: { en: "Oct", fr: "oct.", ar: "أكتوبر", da: "أكتوبر" }, Nov: { en: "Nov", fr: "nov.", ar: "نوفمبر", da: "نونبر" }, Dec: { en: "Dec", fr: "déc.", ar: "ديسمبر", da: "دجنبر" },
};
/** On-time deliveries by month, oldest first. The last three average 98.7. */
export const ON_TIME: [string, number][] = [
  ["Dec", 97.9], ["Jan", 98.2], ["Feb", 98.4], ["Mar", 98.8], ["Apr", 99.1], ["May", 98.9],
  ["Jun", 98.5], ["Jul", 98.3], ["Aug", 98.6], ["Sep", 98.6], ["Oct", 98.9], ["Nov", 98.6],
];
export const ON_TIME_90 = 98.7;
export const FLEET: { key: string; label: Tx; trucks: number }[] = [
  { key: "electric", label: { en: "Battery electric", fr: "Électrique à batterie", ar: "كهربائية بالبطارية", da: "كهربائية بالباتري" }, trucks: 312 },
  { key: "hvo", label: { en: "HVO renewable diesel", fr: "Diesel renouvelable HVO", ar: "ديزل متجدّد HVO", da: "مازوط متجدد HVO" }, trucks: 482 },
  { key: "diesel", label: { en: "Euro VI diesel", fr: "Diesel Euro VI", ar: "ديزل Euro VI", da: "مازوط Euro VI" }, trucks: 446 },
];
export const FLEET_TOTAL = FLEET.reduce((n, f) => n + f.trucks, 0);
export const STATS: { value: number; suffix?: string; label: Tx }[] = [
  { value: 31, label: { en: "countries served by road, rail and sea", fr: "pays desservis par la route, le rail et la mer", ar: "دولة نخدمها برًّا وسككيًا وبحرًا", da: "بلاد كنخدموها فالطريق، فالتران وفالبحر" } },
  { value: CUSTOMERS, label: { en: "customers with at least one load this year", fr: "clients avec au moins un chargement cette année", ar: "عميلًا شحنوا معنا مرة واحدة على الأقل هذه السنة", da: "كليان صيفطو معانا شحنة وحدة على الأقل هاد العام" } },
  { value: 8, label: { en: "hubs, each with its own planners and dock", fr: "plateformes, chacune avec ses planificateurs et son quai", ar: "مراكز، لكلّ منها مخطّطوها ورصيفها", da: "مراكز، كل واحد فيهم عندو الپلانيفيكاتورات ديالو والكاي ديالو" } },
];

/* ---------- how a load moves ---------- */
export const STEPS: { n: string; tick: Tx; title: Tx; text: Tx; detail: Tx }[] = [
  { n: "01", tick: { en: "Pickup", fr: "Enlèvement", ar: "الاستلام", da: "الهزّان" },
    title: { en: "Pickup within four hours", fr: "Enlèvement sous quatre heures", ar: "الاستلام خلال أربع ساعات", da: "كنهزّوها ف ربعة السوايع" },
    text: { en: "Book before noon and a truck is at the dock the same afternoon. Every pallet is scanned, weighed and photographed before it leaves.", fr: "Réservez avant midi et un camion est à quai l’après-midi même. Chaque palette est scannée, pesée et photographiée avant de partir.", ar: "احجز قبل الظهر تجد شاحنة عند الرصيف بعد الظهر نفسه. تُمسح كل منصّة وتوزن وتُصوَّر قبل أن تغادر.", da: "حجز قبل الطناش والكاميو يكون عند الكاي نفس العشية. كل پاليط كتسكانا، كتوزن وكتصوّر قبل ما تخرج." },
    detail: { en: "Slot booking · Dock scan · Photo proof", fr: "Créneau réservé · Scan à quai · Preuve photo", ar: "حجز موعد · مسح عند الرصيف · إثبات بالصور", da: "حجز الوقت · سكان عند الكاي · التصاور كدليل" } },
  { n: "02", tick: { en: "Linehaul", fr: "Traction", ar: "النقل الرئيسي", da: "الطريق الطويلة" },
    title: { en: "Linehaul, day and night", fr: "Traction, jour et nuit", ar: "النقل الرئيسي، ليلًا ونهارًا", da: "الطريق الطويلة، الليل والنهار" },
    text: { en: "Long legs run on rail where it is faster than 800 km; everything else moves on our own fleet with relay drivers, so the trailer never waits.", fr: "Les longues étapes passent par le rail au-delà de 800 km, là où il est plus rapide ; tout le reste roule sur notre propre flotte avec des chauffeurs en relais, pour que la remorque n’attende jamais.", ar: "تُنقل المراحل الطويلة بالقطار حين يكون أسرع بعد 800 كم؛ وكل ما عدا ذلك يسير على أسطولنا الخاص بسائقين يتناوبون، فلا تنتظر المقطورة أبدًا.", da: "المراحل الطويلة كتمشي فالتران فين كيكون أسرع، من 800 كم لفوق؛ والباقي كيمشي فالكاميوات ديالنا مع شوافرية كيتبدّلو، باش الريموك عمرها ما تتسنى." },
    detail: { en: "Rail over 800 km · Relay drivers · Live ETA", fr: "Rail au-delà de 800 km · Chauffeurs en relais · ETA en direct", ar: "قطار لما فوق 800 كم · سائقون بالتناوب · موعد وصول مباشر", da: "التران من 800 كم لفوق · شوافرية كيتبدلو · وقت الوصول مباشرة" } },
  { n: "03", tick: { en: "Last mile", fr: "Dernier kilomètre", ar: "الميل الأخير", da: "آخر طريق" },
    title: { en: "Last mile, on the minute", fr: "Dernier kilomètre, à la minute", ar: "الميل الأخير، بالدقيقة", da: "آخر طريق، بالدقيقة" },
    text: { en: "A two-hour delivery window chosen by the receiver, a courier who knows the building, and proof of delivery the moment the door closes.", fr: "Un créneau de livraison de deux heures choisi par le destinataire, un livreur qui connaît le bâtiment, et la preuve de livraison dès que la porte se referme.", ar: "نافذة تسليم مدّتها ساعتان يختارها المستلم، وساعٍ يعرف المبنى، وإثبات التسليم لحظة إغلاق الباب.", da: "وقت ديال التسليم ديال جوج سوايع كيختارو اللي غادي يستلم، ليفرور عارف البني، والدليل ديال التسليم غير كيتسد الباب." },
    detail: { en: "2-hour windows · Signed POD · Returns collected", fr: "Créneaux de 2 heures · POD signé · Retours repris", ar: "نوافذ من ساعتين · إثبات تسليم موقّع · استرجاع المرتجعات", da: "أوقات ديال جوج سوايع · تسليم بالسينياتور · كنرجعو الرجوعات" } },
];

/* ---------- services ---------- */
export type Service = {
  slug: string; mode: Mode | null; title: Tx; lead: Tx; text: Tx; facts: Tx<string[]>; photo: PhotoKey | null;
  /** Rows for the departure board shown with the service: time, lane, what runs. */
  board: [MaybeTx, MaybeTx, Tx][];
};
const CUTOFF: Tx = { en: "LCL cut-off 12:00", fr: "Clôture LCL 12:00", ar: "آخر أجل LCL عند 12:00", da: "آخر وقت LCL ف 12:00" };
export const SERVICES: Service[] = [
  { slug: "road", mode: "road", title: { en: "Road freight", fr: "Fret routier", ar: "الشحن البري", da: "الشحن فالطريق" }, lead: { en: "FTL & LTL", fr: "Complet & groupage", ar: "حمولات كاملة وجزئية", da: "شارجة كاملة ولا جزء" }, photo: "truck",
    text: { en: "Full and part loads across Europe with guaranteed departure times and temperature-controlled trailers on request.", fr: "Chargements complets et partiels dans toute l’Europe, avec horaires de départ garantis et remorques à température dirigée sur demande.", ar: "حمولات كاملة وجزئية عبر أوروبا بمواعيد انطلاق مضمونة، ومقطورات مبرّدة عند الطلب.", da: "شارجات كاملة ولا جزء ف أوروبا كاملة، بأوقات الخروج مضمونة، وريموكات بالتبريد إلا طلبتيها." },
    facts: { en: ["1,240 trucks, 64% electric or HVO", "Relay drivers on every leg over 9 hours", "Reefer trailers from −25 to +25 °C"], fr: ["1 240 camions, 64 % électriques ou HVO", "Chauffeurs en relais sur toute étape de plus de 9 heures", "Remorques frigorifiques de −25 à +25 °C"], ar: ["1,240 شاحنة، 64% منها كهربائية أو تعمل بـ HVO", "سائقون بالتناوب في كل مرحلة تتجاوز 9 ساعات", "مقطورات مبرّدة من −25 إلى +25 °C"], da: ["1,240 كاميو، 64% فيهم كهربائيين ولا بـ HVO", "شوافرية كيتبدلو ف كل مرحلة فوق 9 سوايع", "ريموكات باردة من −25 حتى ل +25 °C"] },
    board: [["05:10", lane("Rotterdam", "Lyon"), FULL_LOAD], ["06:30", lane("Hamburg", "Milan"), { en: "Part loads", fr: "Groupage", ar: "حمولات جزئية", da: "شارجات جزئية" }], ["07:45", lane("Lyon", "Madrid"), { en: "Reefer", fr: "Frigo", ar: "مبرّدة", da: "فريگو" }]] },
  { slug: "rail", mode: "rail", title: { en: "Rail", fr: "Rail", ar: "السكك الحديدية", da: "التران" }, lead: { en: "Fixed trains", fr: "Trains réguliers", ar: "قطارات منتظمة", da: "ترانات ثابتين" }, photo: "rail",
    text: { en: "Daily block trains Rotterdam–Milan and Hamburg–Warsaw, cutting emissions by 70% on the long legs.", fr: "Des trains complets chaque jour entre Rotterdam et Milan et entre Hambourg et Varsovie, qui réduisent les émissions de 70 % sur les longues étapes.", ar: "قطارات كاملة يومية بين روتردام وميلانو وبين هامبورغ ووارسو، تخفّض الانبعاثات بنسبة 70% في المراحل الطويلة.", da: "ترانات كاملين كل نهار بين روتردام وميلانو وبين هامبورغ ووارسو، كينقصو التلوث ب 70% ف المراحل الطويلة." },
    facts: { en: ["Two block trains every night", "Trailers, swap bodies and 45 ft containers", "Booked up to 16:00 for the same night"], fr: ["Deux trains complets chaque nuit", "Remorques, caisses mobiles et conteneurs de 45 pieds", "Réservation jusqu’à 16:00 pour la nuit même"], ar: ["قطاران كاملان كل ليلة", "مقطورات وصناديق تبديل وحاويات 45 قدمًا", "الحجز حتى 16:00 لليلة نفسها"], da: ["جوج ترانات كاملين كل ليلة", "ريموكات، كيسان متبدلين وكونتونيرات ديال 45 قدم", "الحجز حتى ل 16:00 لنفس الليلة"] },
    board: [["18:30", lane("Hamburg", "Warsaw"), BLOCK], ["21:40", lane("Rotterdam", "Milan"), BLOCK], ["22:15", lane("Milan", "Rotterdam"), BLOCK]] },
  { slug: "ocean", mode: "ocean", title: { en: "Ocean", fr: "Maritime", ar: "الشحن البحري", da: "البحر" }, lead: { en: "FCL & LCL", fr: "Conteneur complet & groupage", ar: "حاويات كاملة ومجمّعة", da: "كونتونير كامل ولا مجموع" }, photo: "port",
    text: { en: "Weekly consolidations to North America and Asia, with customs cleared before the vessel docks.", fr: "Des groupages hebdomadaires vers l’Amérique du Nord et l’Asie, dédouanés avant l’arrivée du navire.", ar: "شحنات مجمّعة أسبوعيًا إلى أمريكا الشمالية وآسيا، مع إنهاء الجمارك قبل رسوّ السفينة.", da: "سلعة مجموعة كل سيمانة لأمريكا الشمالية وآسيا، والديوانة مقادة قبل ما يرسى البابور." },
    facts: { en: ["Chicago in 16 days, door to door", "Singapore in 31 days", "Our own box at Waalhaven every Thursday"], fr: ["Chicago en 16 jours, de porte à porte", "Singapour en 31 jours", "Notre propre conteneur à Waalhaven chaque jeudi"], ar: ["شيكاغو في 16 يومًا، من الباب إلى الباب", "سنغافورة في 31 يومًا", "حاويتنا الخاصة في Waalhaven كل خميس"], da: ["شيكاغو ف 16 يوم، من الباب للباب", "سنغافورة ف 31 يوم", "الكونتونير ديالنا ف Waalhaven كل خميس"] },
    board: [[{ en: "Thu", fr: "Jeu", ar: "الخميس", da: "الخميس" }, lane("Rotterdam", "Chicago"), CUTOFF], [{ en: "Fri", fr: "Ven", ar: "الجمعة", da: "الجمعة" }, lane("Rotterdam", "Singapore"), CUTOFF], [{ en: "Sat", fr: "Sam", ar: "السبت", da: "السبت" }, lane("Hamburg", "Chicago"), { en: "FCL", fr: "Conteneur complet", ar: "حاوية كاملة", da: "كونتونير كامل" }]] },
  { slug: "air", mode: "air", title: { en: "Air", fr: "Aérien", ar: "الشحن الجوي", da: "الطيارة" }, lead: { en: "Next flight out", fr: "Premier vol disponible", ar: "أول رحلة متاحة", da: "أول طيارة خارجة" }, photo: null,
    text: { en: "For the parts that stop a line: collected within the hour and on the next departure from Schiphol or Frankfurt.", fr: "Pour les pièces qui arrêtent une chaîne : enlevées dans l’heure et chargées sur le prochain départ de Schiphol ou de Francfort.", ar: "للقطع التي تُوقف خطّ إنتاج: تُستلم خلال ساعة وتُشحن على أول رحلة من سخيبول أو فرانكفورت.", da: "للقطعة اللي كتوقف الشين: كنهزوها ف ساعة وكتطلع ف أول طيارة من سخيبول ولا فرانكفورت." },
    facts: { en: ["Collected within 60 minutes of the call", "On board courier for the last 100 km", "Up to 3,000 kg per consignment"], fr: ["Enlevé dans les 60 minutes suivant l’appel", "Coursier à bord pour les 100 derniers km", "Jusqu’à 3 000 kg par envoi"], ar: ["الاستلام خلال 60 دقيقة من الاتصال", "ساعٍ مرافق في آخر 100 كم", "حتى 3,000 كغ للشحنة الواحدة"], da: ["كنهزوها ف 60 دقيقة من بعد التيليفون", "ليفرور معاها ف آخر 100 كم", "حتى ل 3,000 كيلو ف الشحنة"] },
    board: [["09:10", lane("Stuttgart", "Lyon"), { en: "Next flight out", fr: "Premier vol", ar: "أول رحلة", da: "أول طيارة" }], ["11:35", lane("Schiphol", "Chicago"), { en: "Consolidation", fr: "Groupage", ar: "شحن مجمّع", da: "سلعة مجموعة" }], ["14:20", lane("Frankfurt", "Warsaw"), { en: "Next flight out", fr: "Premier vol", ar: "أول رحلة", da: "أول طيارة" }]] },
  { slug: "warehousing", mode: null, title: { en: "Warehousing", fr: "Entreposage", ar: "التخزين", da: "التخزين" }, lead: { en: "2.1M sq ft", fr: "195 000 m²", ar: "195,000 م²", da: "195,000 م²" }, photo: "warehouse",
    text: { en: "Bonded storage, pick and pack, and cross-docking within 30 minutes of the port.", fr: "Stockage sous douane, préparation de commandes et cross-docking à 30 minutes du port.", ar: "تخزين تحت الرقابة الجمركية، وتجهيز الطلبات، وتفريغ وإعادة شحن على بُعد 30 دقيقة من الميناء.", da: "تخزين تحت الديوانة، تحضير الكوموندات، والتفريغ وإعادة الشحن على 30 دقيقة من المرسى." },
    facts: { en: ["Bonded and temperature-mapped halls", "Cross-dock turn in under four hours", "Stock visible in your tracking link"], fr: ["Halls sous douane et cartographiés en température", "Cross-docking en moins de quatre heures", "Stock visible dans votre lien de suivi"], ar: ["قاعات تحت الرقابة الجمركية ومراقَبة الحرارة", "تفريغ وإعادة شحن في أقل من أربع ساعات", "المخزون ظاهر في رابط التتبّع"], da: ["هنگارات تحت الديوانة والحرارة مراقبة", "التفريغ وإعادة الشحن ف أقل من ربعة السوايع", "السطوك باين ف اللينك ديال التتبع"] },
    board: [[{ en: "Dock 07", fr: "Quai 07", ar: "رصيف 07", da: "كاي 07" }, city("Rotterdam"), { en: "Cross-dock, 22 pallets", fr: "Cross-dock, 22 palettes", ar: "تفريغ وإعادة شحن، 22 منصّة", da: "تفريغ وشحن، 22 پاليط" }], [{ en: "Hall C", fr: "Hall C", ar: "القاعة C", da: "الهنگار C" }, city("Lyon"), { en: "Pick and pack", fr: "Préparation", ar: "تجهيز الطلبات", da: "تحضير الكوموندات" }], [{ en: "Bond 2", fr: "Douane 2", ar: "المخزن الجمركي 2", da: "مخزن الديوانة 2" }, city("Hamburg"), { en: "Customs hold released", fr: "Blocage douanier levé", ar: "رُفع الحجز الجمركي", da: "الديوانة طلقات السلعة" }]] },
  { slug: "customs", mode: null, title: { en: "Customs", fr: "Douane", ar: "الجمارك", da: "الديوانة" }, lead: { en: "AEO certified", fr: "Certifié OEA", ar: "معتمد AEO", da: "معتمد AEO" }, photo: "control",
    text: { en: "Our own brokers in six countries file before the goods arrive, so nothing waits at the border.", fr: "Nos propres commissionnaires en douane, dans six pays, déclarent avant l’arrivée des marchandises : rien n’attend à la frontière.", ar: "يقدّم وكلاؤنا الجمركيون في ست دول التصاريح قبل وصول البضائع، فلا شيء ينتظر على الحدود.", da: "الترانزيتيرات ديالنا ف ستة ديال البلدان كيديرو التصريح قبل ما توصل السلعة، باش حتى حاجة ما تتسنى ف الحدود." },
    facts: { en: ["Declarations filed before arrival", "Brokers in NL, DE, FR, IT, PL and ES", "T1 transit and fiscal representation"], fr: ["Déclarations déposées avant l’arrivée", "Commissionnaires aux Pays-Bas, en Allemagne, France, Italie, Pologne et Espagne", "Transit T1 et représentation fiscale"], ar: ["التصاريح تُقدَّم قبل الوصول", "وكلاء في هولندا وألمانيا وفرنسا وإيطاليا وبولندا وإسبانيا", "عبور T1 وتمثيل ضريبي"], da: ["التصريحات كتدار قبل الوصول", "ترانزيتيرات ف هولندا، ألمانيا، فرنسا، إيطاليا، بولونيا وإسبانيا", "الترانزيت T1 والتمثيل الضريبي"] },
    board: [[{ en: "Filed", fr: "Déposée", ar: "مُقدَّم", da: "مقدّم" }, { en: "Import NL", fr: "Import Pays-Bas", ar: "استيراد هولندا", da: "الاستيراد هولندا" }, { en: "Released on arrival", fr: "Mainlevée à l’arrivée", ar: "أُفرج عنها عند الوصول", da: "تطلقات ملي وصلات" }], [{ en: "Filed", fr: "Déposée", ar: "مُقدَّم", da: "مقدّم" }, { en: "Export DE", fr: "Export Allemagne", ar: "تصدير ألمانيا", da: "التصدير ألمانيا" }, { en: "EX-A issued", fr: "EX-A émis", ar: "صدر EX-A", da: "خرج EX-A" }], ["T1", lane("Rotterdam", "Warsaw"), { en: "Sealed", fr: "Scellé", ar: "مختوم", da: "مختوم" }]] },
];

/* ---------- who ships with us ---------- */
export const SECTORS: { key: string; name: Tx; lanes: Tx; how: Tx; volume: Tx }[] = [
  { key: "machinery", name: { en: "Machinery and parts", fr: "Machines et pièces", ar: "الآلات وقطع الغيار", da: "الماكينات والپياسات" },
    lanes: { en: `${lane("Stuttgart", "Lyon").en} · ${lane("Milan", "Hamburg").en}`, fr: `${lane("Stuttgart", "Lyon").fr} · ${lane("Milan", "Hamburg").fr}`, ar: `${lane("Stuttgart", "Lyon").ar} · ${lane("Milan", "Hamburg").ar}` },
    how: { en: "Next flight out and express road for line-stop parts", fr: "Premier vol et route express pour les pièces qui arrêtent une chaîne", ar: "أول رحلة متاحة وطريق سريع للقطع التي توقف خطوط الإنتاج", da: "أول طيارة وطريق إكسپريس للپياسات اللي كيوقفو الشين" },
    volume: { en: "9,400 loads a year", fr: "9 400 chargements par an", ar: "9,400 شحنة في السنة", da: "9,400 شحنة ف العام" } },
  { key: "food", name: { en: "Food and drink", fr: "Alimentation et boissons", ar: "الأغذية والمشروبات", da: "الماكلة والمشروبات" },
    lanes: { en: `${lane("Madrid", "Rotterdam").en} · ${lane("Lyon", "Warsaw").en}`, fr: `${lane("Madrid", "Rotterdam").fr} · ${lane("Lyon", "Warsaw").fr}`, ar: `${lane("Madrid", "Rotterdam").ar} · ${lane("Lyon", "Warsaw").ar}` },
    how: { en: "Reefer trailers held at 2 to 8 °C, logged every minute", fr: "Remorques frigorifiques maintenues entre 2 et 8 °C, relevé chaque minute", ar: "مقطورات مبرّدة بين 2 و⁦8 °C⁩، تُسجَّل حرارتها كل دقيقة", da: "ريموكات باردة بين 2 و ⁦8 °C⁩، الحرارة كتسجل كل دقيقة" },
    volume: { en: "310,000 pallets a year", fr: "310 000 palettes par an", ar: "310,000 منصّة في السنة", da: "310,000 پاليط ف العام" } },
  { key: "bikes", name: { en: "Bikes and sporting goods", fr: "Vélos et articles de sport", ar: "الدراجات والمعدّات الرياضية", da: "البشكليطات وحوايج الرياضة" },
    lanes: { en: `${lane("Singapore", "Rotterdam").en} → six countries`, fr: `${lane("Singapore", "Rotterdam").fr} → six pays`, ar: `${lane("Singapore", "Rotterdam").ar} ← ست دول`, da: `${lane("Singapore", "Rotterdam").ar} ← ستة ديال البلدان` },
    how: { en: "Ocean consolidation, then distribution from our own halls", fr: "Groupage maritime, puis distribution depuis nos propres halls", ar: "شحن بحري مجمّع، ثم التوزيع من قاعاتنا", da: "سلعة مجموعة فالبحر، ومن بعد التوزيع من الهنگارات ديالنا" },
    volume: { en: "1,150 containers a year", fr: "1 150 conteneurs par an", ar: "1,150 حاوية في السنة", da: "1,150 كونتونير ف العام" } },
  { key: "pharma", name: { en: "Pharma", fr: "Pharmacie", ar: "الأدوية", da: "الدوا" },
    lanes: { en: `${lane("Hamburg", "Warsaw").en} · ${lane("Rotterdam", "Chicago").en}`, fr: `${lane("Hamburg", "Warsaw").fr} · ${lane("Rotterdam", "Chicago").fr}`, ar: `${lane("Hamburg", "Warsaw").ar} · ${lane("Rotterdam", "Chicago").ar}` },
    how: { en: "GDP lanes at 15 to 25 °C with sealed, tracked units", fr: "Lignes BPD entre 15 et 25 °C, unités scellées et suivies", ar: "خطوط GDP بين 15 و⁦25 °C⁩ بوحدات مختومة ومتتبَّعة", da: "خطوط GDP بين 15 و ⁦25 °C⁩، والوحدات مختومين ومتبّعين" },
    volume: { en: "42,000 parcels a year", fr: "42 000 colis par an", ar: "42,000 طرد في السنة", da: "42,000 كولي ف العام" } },
];

/* ---------- standards ---------- */
export const STANDARDS: [Tx, Tx][] = [
  [{ en: "Customs", fr: "Douane", ar: "الجمارك", da: "الديوانة" }, { en: "Authorised Economic Operator, customs and security (AEO-F), held since 2014.", fr: "Opérateur économique agréé, douane et sûreté (OEA-F), depuis 2014.", ar: "مشغّل اقتصادي معتمد في الجمارك والأمن (AEO-F) منذ 2014.", da: "مشغّل اقتصادي معتمد ف الديوانة والأمن (AEO-F) من 2014." }],
  [{ en: "Pharma", fr: "Pharmacie", ar: "الأدوية", da: "الدوا" }, { en: "Good Distribution Practice on the Hamburg, Warsaw and Chicago lanes, audited every year.", fr: "Bonnes pratiques de distribution sur les lignes de Hambourg, Varsovie et Chicago, auditées chaque année.", ar: "ممارسات التوزيع الجيد على خطوط هامبورغ ووارسو وشيكاغو، مع تدقيق كل سنة.", da: "الممارسات المزيانة ديال التوزيع ف خطوط هامبورغ، وارسو وشيكاغو، كتراقب كل عام." }],
  [{ en: "Dangerous goods", fr: "Marchandises dangereuses", ar: "البضائع الخطرة", da: "السلعة الخطيرة" }, { en: "ADR classes 2, 3, 4.1, 8 and 9 carried. Classes 1 and 7 are not.", fr: "Classes ADR 2, 3, 4.1, 8 et 9 transportées. Les classes 1 et 7, non.", ar: "ننقل فئات ADR 2 و3 و4.1 و8 و9. ولا ننقل الفئتين 1 و7.", da: "كنهزو الأصناف ADR 2، 3، 4.1، 8 و 9. الأصناف 1 و 7 لا." }],
  [{ en: "Emissions", fr: "Émissions", ar: "الانبعاثات", da: "التلوث" }, { en: "CO₂e per tonne-kilometre reported on every invoice, calculated to ISO 14083.", fr: "CO₂e par tonne-kilomètre indiqué sur chaque facture, calculé selon l’ISO 14083.", ar: "انبعاثات CO₂e لكل طن-كيلومتر مذكورة في كل فاتورة، محسوبة وفق ISO 14083.", da: "CO₂e على كل طن-كيلومتر مكتوب ف كل فاكتورة، محسوب على حساب ISO 14083." }],
  [{ en: "Fleet", fr: "Flotte", ar: "الأسطول", da: "الكاميوات" }, { en: "64% of 1,240 trucks run on electricity or HVO today. The plan is 85% by 2028.", fr: "64 % des 1 240 camions roulent aujourd’hui à l’électricité ou au HVO. L’objectif est de 85 % en 2028.", ar: "64% من 1,240 شاحنة تعمل اليوم بالكهرباء أو بـ HVO. والخطة الوصول إلى 85% بحلول 2028.", da: "64% من 1,240 كاميو خدامين اليوم بالضو ولا بـ HVO. والهدف 85% ف 2028." }],
  [{ en: "Cover", fr: "Assurance", ar: "التأمين", da: "التأمين" }, { en: "CMR liability plus €100,000 all-risk on every shipment, as standard.", fr: "Responsabilité CMR plus 100 000 € tous risques sur chaque envoi, en standard.", ar: "مسؤولية CMR إضافةً إلى تأمين شامل بقيمة €100,000 على كل شحنة، بشكل افتراضي.", da: "مسؤولية CMR وزايد تأمين شامل ديال €100,000 على كل شحنة، ديما." }],
  [{ en: "Tracking data", fr: "Données de suivi", ar: "بيانات التتبّع", da: "المعطيات ديال التتبع" }, { en: "Positions every five minutes, kept for 24 months, exportable on request.", fr: "Positions toutes les cinq minutes, conservées 24 mois, exportables sur demande.", ar: "الموقع كل خمس دقائق، يُحفظ 24 شهرًا، ويمكن تصديره عند الطلب.", da: "البلاصة كل خمسة دقايق، كتبقى محفوظة 24 شهر، وتقدر تاخدها إلا طلبتيها." }],
];
/** Grams of CO₂e per tonne-kilometre, well to wheel, as used by the estimator. */
export const EMISSIONS: { key: string; label: Tx; g: number }[] = [
  { key: "air", label: { en: "Air", fr: "Aérien", ar: "جوي", da: "الطيارة" }, g: 602 },
  { key: "diesel", label: { en: "Road, diesel", fr: "Route, diesel", ar: "بري، ديزل", da: "الطريق، مازوط" }, g: 62 },
  { key: "road", label: { en: "Road, our fleet average", fr: "Route, moyenne de notre flotte", ar: "بري، متوسط أسطولنا", da: "الطريق، المعدل ديال الكاميوات ديالنا" }, g: 38 },
  { key: "rail", label: { en: "Rail", fr: "Rail", ar: "سككي", da: "التران" }, g: 18 },
  { key: "ocean", label: { en: "Ocean", fr: "Maritime", ar: "بحري", da: "البحر" }, g: 8 },
];

/* ---------- track a load ---------- */
export type StageKey = "booked" | "collected" | "hub" | "linehaul" | "out" | "delivered";
export const STAGES: [StageKey, Tx][] = [
  ["booked", { en: "Booked", fr: "Réservé", ar: "محجوز", da: "محجوز" }],
  ["collected", { en: "Collected", fr: "Enlevé", ar: "تم الاستلام", da: "تهزّات" }],
  ["hub", { en: "At hub", fr: "En plateforme", ar: "في المركز", da: "ف المركز" }],
  ["linehaul", { en: "Linehaul", fr: "Traction", ar: "النقل الرئيسي", da: "فالطريق الطويلة" }],
  ["out", { en: "Out for delivery", fr: "En livraison", ar: "خرج للتسليم", da: "خارج للتسليم" }],
  ["delivered", { en: "Delivered", fr: "Livré", ar: "تم التسليم", da: "توصّلات" }],
];
/** `day` is relative to today: 0 today, -1 yesterday, 1 tomorrow. */
export type When = { day: number; time: string };
export type Stage = { place: Tx; note: Tx; at: When | null };
export type Shipment = {
  ref: string; from: string; to: string; mode: Mode; service: Tx; cargo: Tx; pieces: Tx; weightKg: number; km: number; co2Kg: number;
  status: StageKey; statusNote: Tx; progress: number; eta: When & { until?: string };
  route: string[]; planner: Tx; plannerName: string;
  stages: Record<StageKey, Stage>;
  pod?: { by: Tx; photos: number };
};
const ONLINE: Tx = { en: "Online, contract rate", fr: "En ligne, tarif contrat", ar: "عبر الإنترنت، بسعر العقد", da: "أونلاين، بالثمن ديال العقد" };
export const SHIPMENTS: Shipment[] = [
  {
    ref: "MRD-51977", from: "Rotterdam", to: "Milan", mode: "rail", weightKg: 14600, km: 1042, co2Kg: 274,
    service: { en: "Block train, door to door", fr: "Train complet, de porte à porte", ar: "قطار كامل، من الباب إلى الباب", da: "تران كامل، من الباب للباب" },
    cargo: { en: "Solar inverters, 22 pallets", fr: "Onduleurs solaires, 22 palettes", ar: "عاكسات طاقة شمسية، 22 منصّة", da: "أونديلورات ديال الطاقة الشمسية، 22 پاليط" },
    pieces: { en: "22 pallets", fr: "22 palettes", ar: "22 منصّة", da: "22 پاليط" },
    status: "linehaul", statusNote: { en: "On the night train, south of Basel", fr: "Dans le train de nuit, au sud de Bâle", ar: "في قطار الليل، جنوب بازل", da: "ف تران الليل، جنوب بازل" }, progress: 0.62, eta: { day: 1, time: "08:00", until: "10:00" },
    route: ["Rotterdam", "Duisburg", "Basel", "Milan"], plannerName: "Ilse", planner: { en: "Ilse, Rotterdam desk", fr: "Ilse, bureau de Rotterdam", ar: "إلسه، مكتب روتردام", da: "إلسه، البيرو ديال روتردام" },
    stages: {
      booked: { place: ONLINE, note: { en: "Slot confirmed in 9 minutes", fr: "Créneau confirmé en 9 minutes", ar: "تأكّد الموعد في 9 دقائق", da: "الوقت تأكد ف 9 دقايق" }, at: { day: -1, time: "10:42" } },
      collected: { place: { en: "Rotterdam, Waalhaven dock 7", fr: "Rotterdam, quai 7 de Waalhaven", ar: "روتردام، رصيف 7 في Waalhaven", da: "روتردام، الكاي 7 ف Waalhaven" }, note: { en: "22 pallets scanned, weighed and photographed", fr: "22 palettes scannées, pesées et photographiées", ar: "22 منصّة مُسحت ووُزنت وصُوّرت", da: "22 پاليط تسكانات، توزنات وتصورات" }, at: { day: -1, time: "13:55" } },
      hub: { place: { en: "Rotterdam rail terminal", fr: "Terminal ferroviaire de Rotterdam", ar: "محطة قطارات روتردام", da: "محطة التران ديال روتردام" }, note: { en: "Trailer lifted onto wagon 14", fr: "Remorque hissée sur le wagon 14", ar: "رُفعت المقطورة على العربة 14", da: "الريموك تهزّات فوق الواگون 14" }, at: { day: -1, time: "16:20" } },
      linehaul: { place: { en: "Rotterdam → Milan block train", fr: "Train complet Rotterdam → Milan", ar: "القطار الكامل روتردام ← ميلانو", da: "التران الكامل روتردام ← ميلانو" }, note: { en: "Departed on time, passed Basel 07:12", fr: "Parti à l’heure, passé à Bâle à 07:12", ar: "انطلق في موعده، ومرّ ببازل عند 07:12", da: "خرج فالوقت، ودوز من بازل ف 07:12" }, at: { day: -1, time: "21:40" } },
      out: { place: { en: "Milan Segrate terminal", fr: "Terminal de Milan Segrate", ar: "محطة ميلانو Segrate", da: "محطة ميلانو Segrate" }, note: { en: "Arrives tonight 19:30, on the first truck out", fr: "Arrive ce soir à 19:30, dans le premier camion au départ", ar: "يصل الليلة عند 19:30، على أول شاحنة تغادر", da: "كيوصل الليلة ف 19:30، ف أول كاميو خارج" }, at: null },
      delivered: { place: { en: "Milan, receiver's dock", fr: "Milan, quai du destinataire", ar: "ميلانو، رصيف المستلم", da: "ميلانو، الكاي ديال اللي غادي يستلم" }, note: { en: "Window chosen by the receiver", fr: "Créneau choisi par le destinataire", ar: "النافذة يختارها المستلم", da: "الوقت كيختارو اللي غادي يستلم" }, at: null },
    },
  },
  {
    ref: "MRD-48213", from: "Stuttgart", to: "Lyon", mode: "air", weightKg: 84, km: 512, co2Kg: 26,
    service: { en: "Next flight out", fr: "Premier vol disponible", ar: "أول رحلة متاحة", da: "أول طيارة خارجة" },
    cargo: { en: "Spindle drive, line-stop part", fr: "Entraînement de broche, pièce bloquant la chaîne", ar: "محرّك عمود دوران، قطعة أوقفت خط الإنتاج", da: "موطور ديال البروش، پياسة وقفات الشين" },
    pieces: { en: "1 crate", fr: "1 caisse", ar: "صندوق واحد", da: "صندوق واحد" },
    status: "delivered", statusNote: { en: "Signed for at the receiver's dock", fr: "Signé au quai du destinataire", ar: "وُقّع على الاستلام عند رصيف المستلم", da: "تسنيات عند الكاي ديال اللي استلم" }, progress: 1, eta: { day: 0, time: "11:41" },
    route: ["Stuttgart", "Mulhouse", "Lyon"], plannerName: "Matteo", planner: { en: "Matteo, Milan desk", fr: "Matteo, bureau de Milan", ar: "ماتيو، مكتب ميلانو", da: "ماتيو، البيرو ديال ميلانو" },
    stages: {
      booked: { place: { en: "By phone", fr: "Par téléphone", ar: "بالهاتف", da: "فالتيليفون" }, note: { en: "Line stopped at 06:40, call answered 06:52", fr: "Chaîne arrêtée à 06:40, appel pris à 06:52", ar: "توقّف الخط عند 06:40، ورُدّ على الاتصال عند 06:52", da: "الشين وقف ف 06:40، وجاوبنا على التيليفون ف 06:52" }, at: { day: 0, time: "06:52" } },
      collected: { place: { en: "Stuttgart-Feuerbach", fr: "Stuttgart-Feuerbach", ar: "شتوتغارت-Feuerbach", da: "شتوتغارت-Feuerbach" }, note: { en: "Courier at the gate 38 minutes after the call", fr: "Coursier au portail 38 minutes après l’appel", ar: "الساعي عند البوابة بعد 38 دقيقة من الاتصال", da: "الليفرور عند الباب 38 دقيقة من بعد التيليفون" }, at: { day: 0, time: "07:30" } },
      hub: { place: { en: "Stuttgart airport cargo", fr: "Fret de l’aéroport de Stuttgart", ar: "شحن مطار شتوتغارت", da: "الشحن ديال المطار ديال شتوتغارت" }, note: { en: "Screened and accepted for the 09:10", fr: "Contrôlé et accepté pour le vol de 09:10", ar: "فُحص وقُبل لرحلة 09:10", da: "تفتش وتقبل للطيارة ديال 09:10" }, at: { day: 0, time: "08:05" } },
      linehaul: { place: { en: "Stuttgart → Lyon, 09:10 departure", fr: "Stuttgart → Lyon, départ 09:10", ar: "شتوتغارت ← ليون، إقلاع 09:10", da: "شتوتغارت ← ليون، الطلوع ف 09:10" }, note: { en: "Landed 10:25, released 10:44", fr: "Atterri à 10:25, libéré à 10:44", ar: "هبطت عند 10:25، وأُفرج عنها عند 10:44", da: "نزلات ف 10:25، وتطلقات ف 10:44" }, at: { day: 0, time: "09:10" } },
      out: { place: { en: "Lyon Saint-Exupéry", fr: "Lyon Saint-Exupéry", ar: "ليون Saint-Exupéry", da: "ليون Saint-Exupéry" }, note: { en: "On board courier, 31 km to the plant", fr: "Coursier à bord, 31 km jusqu’à l’usine", ar: "ساعٍ مرافق، 31 كم حتى المصنع", da: "الليفرور معاها، 31 كم حتى للمعمل" }, at: { day: 0, time: "10:58" } },
      delivered: { place: { en: "Lyon-Vénissieux, dock 4", fr: "Lyon-Vénissieux, quai 4", ar: "ليون-Vénissieux، رصيف 4", da: "ليون-Vénissieux، الكاي 4" }, note: { en: "Handed to the maintenance lead", fr: "Remis au responsable maintenance", ar: "سُلّمت لرئيس الصيانة", da: "تسلّمات للمسؤول ديال الصيانة" }, at: { day: 0, time: "11:41" } },
    },
    pod: { by: { en: "Receiving, dock 4", fr: "Réception, quai 4", ar: "الاستلام، رصيف 4", da: "الاستقبال، الكاي 4" }, photos: 2 },
  },
  {
    ref: "MRD-50342", from: "Hamburg", to: "Warsaw", mode: "rail", weightKg: 3180, km: 864, co2Kg: 49,
    service: { en: "GDP lane, 2 to 8 °C", fr: "Ligne BPD, 2 à 8 °C", ar: "خط GDP، من 2 إلى ⁦8 °C⁩", da: "خط GDP، من 2 حتى ل ⁦8 °C⁩" },
    cargo: { en: "Pharmaceuticals, 6 pallets", fr: "Produits pharmaceutiques, 6 palettes", ar: "أدوية، 6 منصّات", da: "الدوا، 6 پاليطات" },
    pieces: { en: "6 pallets", fr: "6 palettes", ar: "6 منصّات", da: "6 پاليطات" },
    status: "out", statusNote: { en: "With the courier, 14 km from the door", fr: "Avec le livreur, à 14 km de la porte", ar: "مع الساعي، على بُعد 14 كم من الباب", da: "مع الليفرور، 14 كم من الباب" }, progress: 0.95, eta: { day: 0, time: "14:00", until: "16:00" },
    route: ["Hamburg", "Berlin", "Poznań", "Warsaw"], plannerName: "Ania", planner: { en: "Ania, Warsaw desk", fr: "Ania, bureau de Varsovie", ar: "آنيا، مكتب وارسو", da: "آنيا، البيرو ديال وارسو" },
    stages: {
      booked: { place: ONLINE, note: { en: "Temperature range 2 to 8 °C confirmed", fr: "Plage de température 2 à 8 °C confirmée", ar: "تأكّد نطاق الحرارة من 2 إلى ⁦8 °C⁩", da: "الحرارة من 2 حتى ل ⁦8 °C⁩ تأكدات" }, at: { day: -2, time: "15:10" } },
      collected: { place: { en: "Hamburg-Altenwerder", fr: "Hambourg-Altenwerder", ar: "هامبورغ-Altenwerder", da: "هامبورغ-Altenwerder" }, note: { en: "6 pallets, loggers started at 4.6 °C", fr: "6 palettes, enregistreurs lancés à 4,6 °C", ar: "6 منصّات، بدأت المسجّلات عند ⁦4.6 °C⁩", da: "6 پاليطات، المسجلات بداو ف ⁦4.6 °C⁩" }, at: { day: -1, time: "08:20" } },
      hub: { place: { en: "Hamburg rail terminal", fr: "Terminal ferroviaire de Hambourg", ar: "محطة قطارات هامبورغ", da: "محطة التران ديال هامبورغ" }, note: { en: "Reefer unit plugged in on wagon 6", fr: "Groupe frigorifique branché sur le wagon 6", ar: "وُصلت وحدة التبريد على العربة 6", da: "الفريگو تبرانشا ف الواگون 6" }, at: { day: -1, time: "11:05" } },
      linehaul: { place: { en: "Hamburg → Warsaw block train", fr: "Train complet Hambourg → Varsovie", ar: "القطار الكامل هامبورغ ← وارسو", da: "التران الكامل هامبورغ ← وارسو" }, note: { en: "Arrived Warsaw 06:10, held at 4.9 °C", fr: "Arrivé à Varsovie à 06:10, maintenu à 4,9 °C", ar: "وصل وارسو عند 06:10، محفوظًا عند ⁦4.9 °C⁩", da: "وصل لوارسو ف 06:10، والحرارة ⁦4.9 °C⁩" }, at: { day: -1, time: "18:30" } },
      out: { place: { en: "Warsaw Praga depot", fr: "Dépôt de Varsovie Praga", ar: "مستودع وارسو Praga", da: "الدّيپو ديال وارسو Praga" }, note: { en: "Receiver chose the 14:00 to 16:00 window", fr: "Le destinataire a choisi le créneau 14:00 – 16:00", ar: "اختار المستلم النافذة من 14:00 إلى 16:00", da: "اللي غادي يستلم ختار الوقت من 14:00 حتى ل 16:00" }, at: { day: 0, time: "09:40" } },
      delivered: { place: { en: "Warsaw, hospital pharmacy", fr: "Varsovie, pharmacie de l’hôpital", ar: "وارسو، صيدلية المستشفى", da: "وارسو، الفارماسي ديال السبيطار" }, note: { en: "Signature and temperature log on handover", fr: "Signature et relevé de température à la remise", ar: "توقيع وسجلّ الحرارة عند التسليم", da: "السينياتور والتسجيل ديال الحرارة ملي كتسلم" }, at: null },
    },
  },
];
export const REF_PATTERN = /^MRD-\d{5}$/;
export const normaliseRef = (s: string) => {
  const t = s.toUpperCase().replace(/[^A-Z0-9]/g, "");
  return t.startsWith("MRD") ? `MRD-${t.slice(3)}` : /^\d+$/.test(t) ? `MRD-${t}` : s.trim().toUpperCase();
};
export const findShipment = (ref: string) => SHIPMENTS.find((s) => s.ref === ref);
export const dayLabel = (d: number): Tx => (
  d === 0 ? { en: "Today", fr: "Aujourd’hui", ar: "اليوم", da: "اليوم" }
  : d === -1 ? { en: "Yesterday", fr: "Hier", ar: "أمس", da: "البارح" }
  : d === 1 ? { en: "Tomorrow", fr: "Demain", ar: "غدًا", da: "غدا" }
  : d < 0 ? { en: `${-d} days ago`, fr: `Il y a ${-d} jours`, ar: `قبل ${-d} أيام`, da: `هادي ${-d} أيام` }
  : { en: `In ${d} days`, fr: `Dans ${d} jours`, ar: `بعد ${d} أيام`, da: `من دابا ${d} أيام` }
);
export const whenLabel = (w: When): Tx => {
  const d = dayLabel(w.day);
  return { en: `${d.en} ${w.time}`, fr: `${d.fr} ${w.time}`, ar: `${d.ar} ${w.time}`, da: `${d.da} ${w.time}` };
};

/* ---------- lane estimator ---------- */
const R = 6371;
const rad = (d: number) => (d * Math.PI) / 180;
export function greatCircleKm(a: { lon: number; lat: number }, b: { lon: number; lat: number }) {
  const dLat = rad(b.lat - a.lat), dLon = rad(b.lon - a.lon);
  const s = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}
export const WEIGHT_MIN = 100;
export const WEIGHT_MAX = 24000;
export type Estimate = { mode: Mode; available: boolean; why: Tx | null; low: number; high: number; hours: number; transit: Tx; km: number; co2Kg: number; basis: Tx };
const round10 = (n: number) => Math.round(n / 10) * 10;
const hoursLabel = (h: number): Tx => {
  if (h < 48) { const n = Math.round(h); return { en: `${n} hours`, fr: `${n} heures`, ar: `${n} ساعة`, da: `${n} ساعة` }; }
  const n = Math.round(h / 24);
  return { en: `${n} days`, fr: `${n} jours`, ar: `${n} ${n <= 10 ? "أيام" : "يومًا"}`, da: `${n} ${n <= 10 ? "أيام" : "يوم"}` };
};
const hasRail = (a: Hub, b: Hub) => LANES.some((l) => l.mode === "rail" && ((l.a === a.id && l.b === b.id) || (l.a === b.id && l.b === a.id)));

/**
 * A rate range and a transit time for one lane and one weight, the way a planner would first size it:
 * road by the kilometre scaled to how much of a 24-tonne trailer the load fills, rail a little under
 * road on the lanes our trains run, air by the kilogram, ocean as a share of our weekly box.
 * A range, not a quote: the firm rate comes from the desk.
 */
export function estimate(fromId: string, toId: string, weightKg: number): Estimate[] {
  const a = hub(fromId), b = hub(toId);
  const w = Math.min(WEIGHT_MAX, Math.max(WEIGHT_MIN, weightKg || WEIGHT_MIN));
  const tonnes = w / 1000;
  const crow = greatCircleKm(a, b);
  const overseas = !!a.overseas || !!b.overseas;
  const roadKm = Math.round((crow * 1.24) / 5) * 5;
  const same = a.id === b.id;
  const range = (mid: number): [number, number] => [round10(mid * 0.94), round10(mid * 1.07)];
  const out: Estimate[] = [];

  // road
  {
    const full = 180 + roadKm * 1.32;
    const share = Math.min(1, Math.pow(w / WEIGHT_MAX, 0.62));
    const [low, high] = range(Math.max(160, full * share));
    const hours = roadKm / 62 + 6;
    const pct = Math.round(share * 100);
    out.push({ mode: "road", available: !overseas && !same, why: overseas ? { en: "No road across an ocean", fr: "Pas de route à travers l’océan", ar: "لا طريق برّية عبر المحيط", da: "ما كاينش طريق فوق البحر" } : null, low, high, hours, transit: hoursLabel(hours), km: roadKm, co2Kg: Math.round((tonnes * roadKm * 38) / 1000),
      basis: w >= 12000 ? { en: "Full trailer", fr: "Remorque complète", ar: "مقطورة كاملة", da: "ريموك كاملة" } : { en: `${pct}% of a trailer`, fr: `${pct} % d’une remorque`, ar: `${pct}% من مقطورة`, da: `${pct}% من ريموك` } });
  }
  // rail
  {
    const road = out[0];
    const mid = ((road.low + road.high) / 2) * 0.86;
    const [low, high] = range(mid);
    const ok = !overseas && !same && hasRail(a, b);
    const hours = roadKm / 55 + 12;
    out.push({ mode: "rail", available: ok, why: ok ? null : { en: "Our trains run Rotterdam–Milan and Hamburg–Warsaw", fr: "Nos trains relient Rotterdam–Milan et Hambourg–Varsovie", ar: "قطاراتنا تسير بين روتردام وميلانو وبين هامبورغ ووارسو", da: "الترانات ديالنا كيمشيو بين روتردام وميلانو وبين هامبورغ ووارسو" }, low, high, hours, transit: hoursLabel(hours), km: roadKm, co2Kg: Math.round((tonnes * roadKm * 18) / 1000),
      basis: { en: "Block train, first and last mile by truck", fr: "Train complet, premier et dernier kilomètre en camion", ar: "قطار كامل، والميل الأول والأخير بالشاحنة", da: "تران كامل، وأول وآخر طريق بالكاميو" } });
  }
  // air
  {
    const mid = Math.max(480, w * (2.1 + crow * 0.0011));
    const [low, high] = range(mid);
    const ok = !same && w <= 3000;
    const hours = overseas ? 26 + crow / 800 : 5 + crow / 420;
    out.push({ mode: "air", available: ok, why: w > 3000 ? { en: "Next flight out carries up to 3,000 kg", fr: "Le premier vol disponible emporte jusqu’à 3 000 kg", ar: "أول رحلة متاحة تحمل حتى 3,000 كغ", da: "أول طيارة كتهز حتى ل 3,000 كيلو" } : null, low, high, hours, transit: hoursLabel(hours), km: Math.round(crow / 5) * 5, co2Kg: Math.round((tonnes * crow * 602) / 1000),
      basis: { en: "Per kilogram, courier at both ends", fr: "Au kilo, coursier aux deux bouts", ar: "بالكيلوغرام، مع ساعٍ عند الطرفين", da: "بالكيلو، وليفرور ف جوج الجهات" } });
  }
  // ocean
  {
    const far = [a, b].find((h) => h.overseas);
    const days = far?.id === "sin" ? 31 : 16;
    const seaKm = far?.id === "sin" ? 15300 : 7900;
    const mid = 420 + w * (far?.id === "sin" ? 0.24 : 0.19);
    const [low, high] = range(mid);
    const ok = overseas && !(a.overseas && b.overseas);
    out.push({ mode: "ocean", available: ok, why: ok ? null : a.overseas && b.overseas ? { en: "We do not sail between Chicago and Singapore", fr: "Nous ne naviguons pas entre Chicago et Singapour", ar: "لا نُبحر بين شيكاغو وسنغافورة", da: "ما كنبحروش بين شيكاغو وسنغافورة" } : { en: "Ocean runs to Chicago and Singapore", fr: "Le maritime dessert Chicago et Singapour", ar: "الشحن البحري يصل إلى شيكاغو وسنغافورة", da: "البحر كيمشي لشيكاغو وسنغافورة" }, low, high, hours: days * 24,
      transit: { en: `${days} days`, fr: `${days} jours`, ar: `${days} يومًا`, da: `${days} يوم` }, km: seaKm, co2Kg: Math.round((tonnes * seaKm * 8) / 1000),
      basis: { en: "Share of our weekly consolidated box", fr: "Part de notre conteneur de groupage hebdomadaire", ar: "حصة من حاويتنا المجمّعة الأسبوعية", da: "جزء من الكونتونير المجموع ديالنا ديال كل سيمانة" } });
  }
  return out;
}

/* ---------- forms ---------- */
export const CARGO: Tx[] = [
  { en: "Pallets", fr: "Palettes", ar: "منصّات", da: "پاليطات" },
  { en: "Containers", fr: "Conteneurs", ar: "حاويات", da: "كونتونيرات" },
  { en: "Temperature-controlled", fr: "Température dirigée", ar: "بحرارة مضبوطة", da: "بالحرارة مضبوطة" },
  { en: "Dangerous goods", fr: "Marchandises dangereuses", ar: "بضائع خطرة", da: "سلعة خطيرة" },
  { en: "Oversized", fr: "Hors gabarit", ar: "أحجام كبيرة", da: "قياس كبير" },
  { en: "Parcels", fr: "Colis", ar: "طرود", da: "كوليات" },
];
export type Prefill = Partial<{ from: string; to: string; weight: string; mode: string; cargo: string; notes: string }>;

export const FAQ: [Tx, Tx][] = [
  [{ en: "How fast can you quote?", fr: "En combien de temps recevez-vous un prix ?", ar: "ما سرعة حصولي على عرض سعر؟", da: "شحال كتاخدو باش تعطيوني الثمن؟" },
    { en: "Spot quotes come back within two working hours; contract rates within three days after a short call about volumes and lanes.", fr: "Les prix spot arrivent en deux heures ouvrées ; les tarifs contrat en trois jours, après un court appel sur les volumes et les lignes.", ar: "تصلك عروض الأسعار الفورية خلال ساعتي عمل، وأسعار العقود خلال ثلاثة أيام بعد مكالمة قصيرة حول الكميات والخطوط.", da: "الثمن ديال المرة وحدة كيجيك ف جوج سوايع ديال الخدمة؛ والثمن ديال العقد ف تلاتة أيام من بعد مكالمة صغيرة على الكميات والخطوط." }],
  [{ en: "Do you handle customs?", fr: "Gérez-vous la douane ?", ar: "هل تتولّون الإجراءات الجمركية؟", da: "واش كتقاضيو الديوانة؟" },
    { en: "Yes. Our own licensed brokers in the Netherlands, Germany, France, Italy, Poland and Spain clear goods before arrival.", fr: "Oui. Nos propres commissionnaires agréés aux Pays-Bas, en Allemagne, en France, en Italie, en Pologne et en Espagne dédouanent les marchandises avant leur arrivée.", ar: "نعم. وكلاؤنا الجمركيون المرخَّصون في هولندا وألمانيا وفرنسا وإيطاليا وبولندا وإسبانيا يُنهون إجراءات البضائع قبل وصولها.", da: "إيه. الترانزيتيرات ديالنا المرخصين ف هولندا، ألمانيا، فرنسا، إيطاليا، بولونيا وإسبانيا كيقاضيو السلعة قبل ما توصل." }],
  [{ en: "Can I track a shipment live?", fr: "Puis-je suivre un envoi en direct ?", ar: "هل يمكنني تتبّع الشحنة مباشرة؟", da: "واش نقدر نتبّع الشحنة مباشرة؟" },
    { en: "Every truck and container reports its position every five minutes. You get a link, no login needed.", fr: "Chaque camion et chaque conteneur transmet sa position toutes les cinq minutes. Vous recevez un lien, sans identifiant.", ar: "كل شاحنة وحاوية ترسل موقعها كل خمس دقائق. تحصل على رابط، دون حاجة إلى تسجيل الدخول.", da: "كل كاميو وكونتونير كيصيفط البلاصة ديالو كل خمسة دقايق. كيوصلك لينك، بلا ما تكونيكطا." }],
  [{ en: "What about damaged goods?", fr: "Et en cas de marchandise endommagée ?", ar: "ماذا عن البضائع المتضرّرة؟", da: "وإلا تخسرات السلعة؟" },
    { en: "Each shipment is covered up to €100,000 as standard. Claims are settled within 14 days with the dock photos as evidence.", fr: "Chaque envoi est assuré jusqu’à 100 000 € en standard. Les sinistres sont réglés sous 14 jours, avec les photos prises à quai comme preuve.", ar: "كل شحنة مؤمَّنة حتى €100,000 بشكل افتراضي. وتُسوّى المطالبات خلال 14 يومًا، وصور الرصيف دليلًا.", da: "كل شحنة مأمنة حتى ل €100,000 ديما. والشكايات كتتسوّى ف 14 يوم، والتصاور ديال الكاي هما الدليل." }],
  [{ en: "Which dangerous goods do you carry?", fr: "Quelles marchandises dangereuses transportez-vous ?", ar: "ما البضائع الخطرة التي تنقلونها؟", da: "شنو هي السلعة الخطيرة اللي كتهزّو؟" },
    { en: "ADR classes 2, 3, 4.1, 8 and 9, with trained drivers and the paperwork prepared by our own safety adviser. We do not carry explosives or radioactive material.", fr: "Les classes ADR 2, 3, 4.1, 8 et 9, avec des chauffeurs formés et les documents préparés par notre propre conseiller sécurité. Nous ne transportons ni explosifs ni matières radioactives.", ar: "فئات ADR 2 و3 و4.1 و8 و9، بسائقين مدرَّبين ووثائق يُعدّها مستشار السلامة لدينا. ولا ننقل المتفجّرات ولا المواد المشعّة.", da: "الأصناف ADR 2، 3، 4.1، 8 و 9، مع شوافرية مكوّنين والوراق كيوجدهم المستشار ديال السلامة ديالنا. ما كنهزوش المتفجرات ولا المواد المشعة." }],
  [{ en: "Can the receiver choose the delivery time?", fr: "Le destinataire peut-il choisir l’heure de livraison ?", ar: "هل يمكن للمستلم اختيار وقت التسليم؟", da: "واش اللي غادي يستلم يقدر يختار الوقت؟" },
    { en: "Yes. The receiver gets a link the evening before and picks a two-hour window. The courier calls when 15 minutes away.", fr: "Oui. Le destinataire reçoit un lien la veille au soir et choisit un créneau de deux heures. Le livreur appelle quand il est à 15 minutes.", ar: "نعم. يصل المستلمَ رابطٌ في مساء اليوم السابق فيختار نافذة من ساعتين، ويتصل الساعي حين يكون على بُعد 15 دقيقة.", da: "إيه. اللي غادي يستلم كيوصلو لينك العشية اللي قبل، وكيختار جوج سوايع. والليفرور كيعيّط ملي يبقى ليه 15 دقيقة." }],
];
