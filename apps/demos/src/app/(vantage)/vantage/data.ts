import type { MaybeTx, Tx } from "@/kit/i18n/core";

export const BASE = "/vantage";
export const NAME = "Vantage Orbital";
export const ADDRESS = "1860 Blake Street, Suite 400, Denver, CO 80202, United States";
export const ADDRESS_EU = "9 Rue du Laboratoire, L-1911 Luxembourg";
export const PHONE = "+1 303 555 0144";
export const EMAIL = "tasking@vantageorbital.example";

export const OFFICES: { city: Tx; role: Tx; lines: string[]; tz: Tx; hours: Tx }[] = [
  { city: { en: "Denver", fr: "Denver", ar: "دنفر", da: "دنفر" }, role: { en: "Mission operations", fr: "Opérations de mission", ar: "عمليات المهام", da: "العمليات ديال المهام" }, lines: ["1860 Blake Street, Suite 400", "Denver, CO 80202", "United States"], tz: { en: "Mountain Time", fr: "Heure des Rocheuses", ar: "توقيت الجبال", da: "الساعة ديال الجبال" }, hours: { en: "Operations floor staffed around the clock", fr: "Salle des opérations occupée jour et nuit", ar: "قاعة العمليات تعمل على مدار الساعة", da: "قاعة العمليات خدامة الليل والنهار" } },
  { city: { en: "Luxembourg", fr: "Luxembourg", ar: "لوكسمبورغ", da: "لوكسمبورغ" }, role: { en: "European desk", fr: "Bureau européen", ar: "المكتب الأوروبي", da: "البيرو الأوروبي" }, lines: ["9 Rue du Laboratoire", "L-1911 Luxembourg"], tz: { en: "Central European Time", fr: "Heure d’Europe centrale", ar: "توقيت وسط أوروبا", da: "الساعة ديال وسط أوروبا" }, hours: { en: "Licensing and accounts, 08:00 to 18:00", fr: "Licences et comptes, de 08:00 à 18:00", ar: "التراخيص والحسابات، من 08:00 إلى 18:00", da: "الرخص والحسابات، من 08:00 حتى ل 18:00" } },
];

/** What happens after the form is sent. */
export const NEXT: [Tx, Tx, Tx][] = [
  [{ en: "Within the hour", fr: "Dans l’heure", ar: "خلال ساعة", da: "ف ساعة" }, { en: "A planner replies", fr: "Un planificateur répond", ar: "يردّ مخطّط", da: "كيجاوب پلانيفيكاتور" }, { en: "With the next three passes over your area, each with its elevation and expected cloud.", fr: "Avec les trois prochains passages au-dessus de votre zone, chacun avec son élévation et la couverture nuageuse prévue.", ar: "مع المرورات الثلاثة التالية فوق منطقتك، لكلّ منها ارتفاعه والغيوم المتوقّعة.", da: "مع التلاتة ديال الدوزات الجايين فوق المنطقة ديالك، كل وحدة بالعلو ديالها والسحاب المتوقع." }],
  [{ en: "Same day", fr: "Le jour même", ar: "في اليوم نفسه", da: "نفس النهار" }, { en: "A fixed quote", fr: "Un devis ferme", ar: "عرض سعر ثابت", da: "ثمن ثابت" }, { en: "Price per km² at the resolution you chose, the delivery format and the bucket it will be written to.", fr: "Le prix au km² à la résolution choisie, le format de livraison et le bucket où les fichiers seront écrits.", ar: "السعر لكل كم² بالدقّة التي اخترتها، وصيغة التسليم، والحاوية التي ستُكتب فيها الملفات.", da: "الثمن على كل كم² بالدقة اللي ختاريتي، الفورما ديال التسليم، والباكيت اللي غادي يتكتبو فيه الملفات." }],
  [{ en: "On the pass you pick", fr: "Au passage choisi", ar: "في المرور الذي تختاره", da: "ف الدوزة اللي ختاريتي" }, { en: "First capture", fr: "Première capture", ar: "أول التقاط", da: "أول تصويرة" }, { en: "Orthorectified and cloud-masked, in your bucket one orbit after the satellite has gone over.", fr: "Orthorectifiée et masquée des nuages, dans votre bucket une orbite après le passage du satellite.", ar: "مصحّحة هندسيًا ومقنّعة الغيوم، في حاويتك بعد مدار واحد من مرور القمر الصناعي.", da: "مصححة ومنقية من السحاب، ف الباكيت ديالك مدار واحد من بعد ما يدوز الساتل." }],
];

/**
 * Photographs under /public/img/vantage. Each section is complete without them (it draws its own
 * scene); switch a flag on once the file exists and the photograph takes the scene's place.
 *   townBefore + townAfter  the change-detection slider (both are needed)   1:1
 *   delta, fields, port     the band viewer                                 1:1
 *   night, dish             the constellation section                       3:2
 */
export const PHOTOS = { townBefore: true, townAfter: true, delta: true, fields: true, port: true, night: true, dish: true };
export const photo = (name: string) => `/img/vantage/${name}.webp`;

export const STEPS: { n: string; title: Tx; text: Tx; detail: Tx; log: [Tx, Tx][] }[] = [
  {
    n: "01", title: { en: "Task", fr: "Programmer", ar: "التكليف", da: "البرمجة" },
    text: { en: "Draw a polygon, pick a resolution and a cadence. The scheduler finds the next satellite whose ground track crosses it and reserves the pass in seconds, not days.", fr: "Tracez un polygone, choisissez une résolution et une cadence. Le planificateur trouve le prochain satellite dont la trace au sol le croise et réserve le passage en quelques secondes, pas en quelques jours.", ar: "ارسم مضلّعًا، واختر الدقّة والتواتر. يجد المجدول القمر الصناعي التالي الذي يعبر مساره الأرضي فوقه، ويحجز المرور في ثوانٍ لا في أيام.", da: "رسم مضلّع، ختار الدقة وشحال من مرة. البرنامج كيلقى الساتل الجاي اللي كيدوز فوقو، وكيحجز الدوزة ف ثواني، ماشي ف أيام." },
    detail: { en: "API or console · Priority queue · 19 min average", fr: "API ou console · File prioritaire · 19 min en moyenne", ar: "API أو لوحة التحكم · طابور الأولوية · 19 دقيقة في المتوسط", da: "API ولا الكونسول · الأولوية · 19 دقيقة ف المعدل" },
    log: [[{ en: "Area of interest", fr: "Zone d’intérêt", ar: "منطقة الاهتمام", da: "المنطقة" }, { en: "25 km², 4 vertices", fr: "25 km², 4 sommets", ar: "25 كم²، 4 رؤوس", da: "25 كم²، 4 ديال الراسات" }], [{ en: "Resolution", fr: "Résolution", ar: "الدقّة", da: "الدقة" }, { en: "30 cm, 8 bands", fr: "30 cm, 8 bandes", ar: "30 سم، 8 نطاقات", da: "30 سم، 8 ديال البوندات" }], [{ en: "Pass reserved", fr: "Passage réservé", ar: "المرور المحجوز", da: "الدوزة المحجوزة" }, { en: "VO-17, in 19 min", fr: "VO-17, dans 19 min", ar: "VO-17، بعد 19 دقيقة", da: "VO-17، من دابا 19 دقيقة" }]],
  },
  {
    n: "02", title: { en: "Capture", fr: "Capturer", ar: "الالتقاط", da: "التصوير" },
    text: { en: "The satellite slews, images the area in eight bands at 30 cm, and downlinks to the nearest of eleven ground stations on the following orbit.", fr: "Le satellite pivote, photographie la zone en huit bandes à 30 cm, puis transmet les données à la plus proche de onze stations au sol à l’orbite suivante.", ar: "يميل القمر الصناعي، ويصوّر المنطقة في ثمانية نطاقات بدقّة 30 سم، ثم يرسل البيانات إلى أقرب محطة من إحدى عشرة محطة أرضية في المدار التالي.", da: "الساتل كيتميّل، كيصوّر المنطقة ف تمنية ديال البوندات ب 30 سم، ومن بعد كيصيفط الداتا لأقرب محطة من الحداش ديال المحطات ف المدار الجاي." },
    detail: { en: "8 bands · 30 cm · 11 ground stations", fr: "8 bandes · 30 cm · 11 stations au sol", ar: "8 نطاقات · 30 سم · 11 محطة أرضية", da: "8 بوندات · 30 سم · 11 محطة أرضية" },
    log: [[{ en: "Slew", fr: "Dépointage", ar: "الميل", da: "الميلان" }, { en: "11.2° off nadir", fr: "11,2° hors nadir", ar: "⁦11.2°⁩ عن السمت", da: "⁦11.2°⁩ على السمت" }], [{ en: "Exposure", fr: "Exposition", ar: "التعريض", da: "التصوير" }, { en: "23 s over target", fr: "23 s sur la cible", ar: "23 ث فوق الهدف", da: "23 ثانية فوق الهدف" }], [{ en: "Downlink", fr: "Transmission", ar: "الإرسال", da: "الإرسال" }, { en: "next station, X-band", fr: "station suivante, bande X", ar: "المحطة التالية، النطاق X", da: "المحطة الجاية، البوند X" }]],
  },
  {
    n: "03", title: { en: "Deliver", fr: "Livrer", ar: "التسليم", da: "التسليم" },
    text: { en: "Orthorectified, cloud-masked and change-flagged imagery lands in your bucket or on the console, with every pixel traceable to its pass.", fr: "Des images orthorectifiées, masquées des nuages et annotées des changements arrivent dans votre bucket ou sur la console, chaque pixel rattaché à son passage.", ar: "تصل الصور مصحّحة هندسيًا ومقنّعة الغيوم ومعلَّمة التغييرات إلى حاويتك أو لوحة التحكم، وكل بكسل فيها يمكن تتبّعه إلى مروره.", da: "التصاور كيوصلو مصححين، منقيين من السحاب، والتغييرات معلّمة، للباكيت ديالك ولا للكونسول، وكل پيكسل كتعرف من أنهي دوزة جا." },
    detail: { en: "Cloud mask · Change flags · S3 / GCS / console", fr: "Masque nuages · Marqueurs de changement · S3 / GCS / console", ar: "قناع الغيوم · علامات التغيير · S3 / GCS / لوحة التحكم", da: "قناع السحاب · علامات التغيير · S3 / GCS / الكونسول" },
    log: [[{ en: "Ortho", fr: "Ortho", ar: "التصحيح", da: "التصحيح" }, { en: "RMSE 1.9 m, no ground control", fr: "RMSE 1,9 m, sans points d’appui", ar: "RMSE 1.9 م، دون نقاط تحكّم أرضية", da: "RMSE 1.9 م، بلا نقط ف الأرض" }], [{ en: "Cloud mask", fr: "Masque nuages", ar: "قناع الغيوم", da: "قناع السحاب" }, { en: "0.4% of the frame", fr: "0,4 % de l’image", ar: "0.4% من الإطار", da: "0.4% من الإطار" }], [{ en: "In your bucket", fr: "Dans votre bucket", ar: "في حاويتك", da: "ف الباكيت ديالك" }, { en: "37 min after capture", fr: "37 min après la capture", ar: "بعد 37 دقيقة من الالتقاط", da: "37 دقيقة من بعد التصويرة" }]],
  },
];

type Stamp = { label: Tx; date: Tx; time: string; sat: string; pass: string };
/**
 * The worked example behind the before/after slider: one valley, three passes, one flood. The night
 * pass sees water in the thermal band; the colour frame on the right is the first daylight pass.
 * Clock times are local to the valley, the same clock the duty officer quotes.
 */
export const EVENT: {
  place: Tx; frame: Tx; before: Stamp; after: Stamp;
  timeline: [string, Tx, Tx][]; report: [Tx, Tx][]; method: [Tx, Tx][]; files: [string, string][];
} = {
  place: { en: "Lower Wendel valley", fr: "Basse vallée de la Wendel", ar: "وادي فيندل الأسفل", da: "الوادي التحتاني ديال فيندل" },
  frame: { en: "6.2 × 6.2 km", fr: "6,2 × 6,2 km", ar: "6.2 × 6.2 كم", da: "6.2 × 6.2 كم" },
  before: { label: { en: "Before", fr: "Avant", ar: "قبل", da: "قبل" }, date: { en: "9 Oct 2026", fr: "9 oct. 2026", ar: "9 أكتوبر 2026", da: "9 أكتوبر 2026" }, time: "10:42", sat: "VO-09", pass: "4391" },
  after: { label: { en: "After", fr: "Après", ar: "بعد", da: "من بعد" }, date: { en: "13 Oct 2026", fr: "13 oct. 2026", ar: "13 أكتوبر 2026", da: "13 أكتوبر 2026" }, time: "08:37", sat: "VO-12", pass: "4420" },
  timeline: [
    ["02:10", { en: "Breach reported", fr: "Brèche signalée", ar: "الإبلاغ عن انهيار الضفّة", da: "تبلّغ على الفيضان" }, { en: "The duty officer opens a priority request for the valley.", fr: "L’officier de permanence ouvre une demande prioritaire pour la vallée.", ar: "يفتح ضابط المناوبة طلبًا ذا أولوية للوادي.", da: "المسؤول ديال النوبة كيحل طلب بالأولوية على الوادي." }],
    ["02:14", { en: "Tasked", fr: "Programmé", ar: "التكليف", da: "تبرمج" }, { en: "VO-31 is the next satellite over. Its pass is reserved four minutes after the call.", fr: "VO-31 est le prochain satellite au-dessus. Son passage est réservé quatre minutes après l’appel.", ar: "VO-31 هو القمر التالي فوق الوادي. حُجز مروره بعد أربع دقائق من الاتصال.", da: "VO-31 هو الساتل الجاي فوق الوادي. الدوزة ديالو تحجزات ربعة دقايق من بعد المكالمة." }],
    ["03:31", { en: "Night pass", fr: "Passage de nuit", ar: "مرور ليلي", da: "دوزة ديال الليل" }, { en: "Thermal band only. Water is warmer than the fields at night, so the mask is clean.", fr: "Bande thermique uniquement. La nuit, l’eau est plus chaude que les champs : le masque est net.", ar: "النطاق الحراري فقط. الماء أدفأ من الحقول ليلًا، فيخرج القناع نظيفًا.", da: "غير البوند الحراري. الما فالليل سخن على الفدادن، داكشي علاش القناع كيخرج نقي." }],
    ["04:08", { en: "Delivered", fr: "Livré", ar: "التسليم", da: "توصّل" }, { en: "Flooded roads flagged on the 30 cm baseline from 9 October. First trucks routed.", fr: "Routes inondées marquées sur la référence à 30 cm du 9 octobre. Premiers camions réorientés.", ar: "عُلّمت الطرق المغمورة على صورة المرجع بدقّة 30 سم من 9 أكتوبر. ووُجّهت أولى الشاحنات.", da: "الطرقان اللي غرقو تعلّمو على التصويرة المرجعية ديال 30 سم من 9 أكتوبر. وأول الكاميوات توجهو." }],
    ["08:37", { en: "First daylight pass", fr: "Premier passage de jour", ar: "أول مرور في النهار", da: "أول دوزة بالنهار" }, { en: "VO-12 confirms it in colour at 30 cm. This is the frame on the right.", fr: "VO-12 le confirme en couleur à 30 cm. C’est l’image de droite.", ar: "يؤكّده VO-12 بالألوان بدقّة 30 سم. وهو الإطار على اليمين.", da: "VO-12 كيأكدو بالألوان ب 30 سم. هادي هي التصويرة اللي على اليمين." }],
  ],
  report: [
    [{ en: "Flooded area", fr: "Surface inondée", ar: "المساحة المغمورة", da: "المساحة اللي غرقات" }, { en: "412 ha", fr: "412 ha", ar: "412 هكتار", da: "412 هكتار" }],
    [{ en: "Road segments cut", fr: "Tronçons de route coupés", ar: "مقاطع طرق مقطوعة", da: "طرقان مقطوعين" }, { en: "9 of 31", fr: "9 sur 31", ar: "9 من 31", da: "9 من 31" }],
    [{ en: "Buildings in water", fr: "Bâtiments dans l’eau", ar: "مبانٍ في الماء", da: "بنايات ف الما" }, { en: "126", fr: "126", ar: "126" }],
    [{ en: "Bridges passable", fr: "Ponts praticables", ar: "جسور صالحة للعبور", da: "قناطر كيتدازو" }, { en: "2 of 3", fr: "2 sur 3", ar: "2 من 3", da: "2 من 3" }],
  ],
  method: [
    [{ en: "Compared against", fr: "Comparé à", ar: "مقارنةً بـ", da: "مقارن مع" }, { en: "Pass 4391, 9 October", fr: "Passage 4391, 9 octobre", ar: "المرور 4391، 9 أكتوبر", da: "الدوزة 4391، 9 أكتوبر" }],
    [{ en: "Smallest change mapped", fr: "Plus petit changement cartographié", ar: "أصغر تغيير مرسوم", da: "أصغر تغيير مرسوم" }, { en: "0.2 ha", fr: "0,2 ha", ar: "0.2 هكتار", da: "0.2 هكتار" }],
    [{ en: "Checked by", fr: "Vérifié par", ar: "تحقّق منه", da: "تشاف من طرف" }, { en: "A planner, before delivery", fr: "Un planificateur, avant livraison", ar: "مخطّط، قبل التسليم", da: "پلانيفيكاتور، قبل التسليم" }],
  ],
  files: [
    ["wendel_4417_water_mask.geojson", "04:08"],
    ["wendel_4391_roads_flagged.tif", "04:08"],
    ["wendel_4420_ortho.tif", "09:14"],
    ["wendel_4391_4420_change.geojson", "09:14"],
  ],
};

export type ChangeTag = { x: number; y: number; key: string; label: Tx; value: Tx; ok?: boolean };
const UNDER: Tx = { en: "Under water", fr: "Sous l’eau", ar: "تحت الماء", da: "تحت الما" };
const ROAD: Tx = { en: "Valley road cut", fr: "Route de la vallée coupée", ar: "طريق الوادي مقطوع", da: "طريق الوادي مقطوعة" };
const BUILT: Tx = { en: "Buildings in water", fr: "Bâtiments dans l’eau", ar: "مبانٍ في الماء", da: "بنايات ف الما" };
const PASSABLE: Tx = { en: "Passable", fr: "Praticable", ar: "صالح للعبور", da: "كيتداز" };
const HA: Tx = { en: "412 ha", fr: "412 ha", ar: "412 هكتار", da: "412 هكتار" };
const PLACES: Tx = { en: "3 places", fr: "3 endroits", ar: "3 مواضع", da: "3 بلايص" };
const N126: Tx = { en: "126", fr: "126", ar: "126" };
/** Tag positions in percent of the frame. `scene` matches the drawn scene, `photo` the photographs. */
export const CHANGES: { scene: ChangeTag[]; photo: ChangeTag[] } = {
  scene: [
    { x: 20, y: 46, key: "water", label: UNDER, value: HA },
    { x: 57, y: 55, key: "road", label: ROAD, value: PLACES },
    { x: 73, y: 72, key: "built", label: BUILT, value: N126 },
    { x: 49, y: 33, key: "bridge", label: { en: "North bridge", fr: "Pont nord", ar: "الجسر الشمالي", da: "القنطرة الشمالية" }, value: PASSABLE, ok: true },
  ],
  photo: [
    { x: 30, y: 24, key: "water", label: UNDER, value: HA },
    { x: 14, y: 51, key: "road", label: ROAD, value: PLACES },
    { x: 74, y: 66, key: "built", label: BUILT, value: N126 },
    { x: 50, y: 50, key: "bridge", label: { en: "Town bridge", fr: "Pont de la ville", ar: "جسر البلدة", da: "قنطرة المدينة" }, value: PASSABLE, ok: true },
  ],
};

export type BandId = "rgb" | "cir" | "ndvi";
/** `uses` maps a sensor band to the channel it is shown in (or the term it fills in the index). */
export const BANDS: { id: BandId; label: Tx; short: string; formula: string; uses: Record<string, string> }[] = [
  { id: "rgb", label: { en: "True colour", fr: "Couleurs naturelles", ar: "الألوان الحقيقية", da: "الألوان الحقيقية" }, short: "RGB", formula: "B4 · B3 · B2", uses: { B4: "R", B3: "G", B2: "B" } },
  { id: "cir", label: { en: "False-colour infrared", fr: "Infrarouge fausses couleurs", ar: "الأشعة تحت الحمراء بألوان زائفة", da: "تحت الحمر بألوان مزيفة" }, short: "CIR", formula: "B8 · B4 · B3", uses: { B8: "R", B4: "G", B3: "B" } },
  { id: "ndvi", label: { en: "NDVI", fr: "NDVI", ar: "NDVI", da: "NDVI" }, short: "NDVI", formula: "(B8 − B4) / (B8 + B4)", uses: { B8: "NIR", B4: "Red" } },
];
/** The eight multispectral bands, centre wavelength in nanometres. */
export const SPECTRUM: { id: string; name: string; nm: number; tint: string }[] = [
  { id: "B1", name: "Coastal", nm: 443, tint: "#7a6bff" },
  { id: "B2", name: "Blue", nm: 490, tint: "#3f8cff" },
  { id: "B3", name: "Green", nm: 560, tint: "#4ad17c" },
  { id: "B4", name: "Red", nm: 665, tint: "#ff5b4f" },
  { id: "B5", name: "Red edge", nm: 705, tint: "#e2483f" },
  { id: "B6", name: "Red edge", nm: 740, tint: "#c23a37" },
  { id: "B7", name: "Red edge", nm: 783, tint: "#a33036" },
  { id: "B8", name: "Near infrared", nm: 842, tint: "#8a2d4a" },
];

export type CaptureId = "delta" | "fields" | "port";
export const CAPTURES: {
  id: CaptureId; title: Tx; frame: string; sat: string; taken: Tx; km: number; east: number; north: number; zone: string; offNadir: string; cloud: string;
  alt: Tx; reads: Record<BandId, Tx>;
}[] = [
  {
    id: "delta", title: { en: "River delta", fr: "Delta fluvial", ar: "دلتا النهر", da: "الدلتا ديال الواد" }, frame: "4402-0118", sat: "VO-22", taken: { en: "2 Nov 2026 · 09:14 UTC", fr: "2 nov. 2026 · 09:14 UTC", ar: "2 نوفمبر 2026 · 09:14 UTC", da: "2 نونبر 2026 · 09:14 UTC" }, km: 9.6, east: 648_200, north: 5_004_800, zone: "35T", offNadir: "6.4°", cloud: "0.0%",
    alt: { en: "A river delta from above: channels fanning out through green marsh into the sea, with a pale sediment plume beyond the mouths", fr: "Un delta vu du ciel : des chenaux qui s’éventaillent dans un marais vert jusqu’à la mer, avec un panache pâle de sédiments au-delà des embouchures", ar: "دلتا نهر من الأعلى: قنوات تتفرّع عبر مستنقع أخضر نحو البحر، وخلف المصبّات سحابة فاتحة من الرواسب", da: "دلتا ديال واد من الفوق: سواقي كيتفرقو وسط مرجة خضرا حتى للبحر، ومن ورا المصبات سحابة فاتحة ديال الغبار" },
    reads: {
      rgb: { en: "The plume carries sediment three kilometres past the mouths. The paler ring beyond it is the older load, already settling.", fr: "Le panache porte les sédiments trois kilomètres au-delà des embouchures. L’anneau plus pâle au-delà est la charge plus ancienne, qui se dépose déjà.", ar: "تحمل السحابة الرواسب ثلاثة كيلومترات بعد المصبّات. والحلقة الأفتح وراءها حمولة أقدم بدأت تترسّب.", da: "السحابة كتهز الغبار تلاتة كيلومتر من بعد المصبات. والحلقة الفاتحة اللي موراها هي الحمولة القديمة اللي بدات كتنزل." },
      cir: { en: "Reed beds turn red and separate cleanly from open water, which goes black. The shoreline is traced to within a pixel.", fr: "Les roselières virent au rouge et se détachent nettement de l’eau libre, qui devient noire. Le trait de côte est tracé au pixel près.", ar: "تتحوّل منابت القصب إلى الأحمر وتنفصل بوضوح عن المياه المكشوفة التي تصير سوداء. ويُرسم خط الشاطئ بدقّة بكسل واحد.", da: "القصب كيولي حمر وكيتفرق مزيان على الما المكشوف اللي كيولي كحل. والشط كيترسم بدقة ديال پيكسل." },
      ndvi: { en: "Marsh vigour peaks along the two northern distributaries. The bare bars at the mouths read near zero.", fr: "La vigueur du marais culmine le long des deux défluents nord. Les bancs nus aux embouchures sont proches de zéro.", ar: "تبلغ حيوية المستنقع ذروتها على طول الفرعين الشماليين. أمّا الكثبان العارية عند المصبّات فقيمتها قريبة من الصفر.", da: "الحيوية ديال المرجة كتوصل للقمة على طول جوج الفروع الشماليين. والرملات العريانين ف المصبات قريبين للصفر." },
    },
  },
  {
    id: "fields", title: { en: "Pivot fields", fr: "Champs à pivot", ar: "حقول الري المحوري", da: "الفدادن ديال السقي الدوار" }, frame: "4409-0733", sat: "VO-05", taken: { en: "6 Nov 2026 · 07:52 UTC", fr: "6 nov. 2026 · 07:52 UTC", ar: "6 نوفمبر 2026 · 07:52 UTC", da: "6 نونبر 2026 · 07:52 UTC" }, km: 6.4, east: 512_600, north: 2_761_300, zone: "38R", offNadir: "14.1°", cloud: "0.0%",
    alt: { en: "Centre-pivot irrigation circles in an arid plain, some green and some fallow, with a straight road cutting across", fr: "Des cercles d’irrigation à pivot central dans une plaine aride, certains verts, d’autres en jachère, traversés par une route droite", ar: "دوائر ري محوري في سهل قاحل، بعضها أخضر وبعضها بور، يقطعها طريق مستقيم", da: "دواير ديال السقي الدوار ف سهل ناشف، شي خضرين وشي بورين، وطريق مستقيمة دايزة وسطهم" },
    reads: {
      rgb: { en: "Green circles are in crop, brown ones were tilled this week and the pale ones lie fallow. The darker wedge in two of them is the strip the pivot arm watered last.", fr: "Les cercles verts sont cultivés, les bruns ont été labourés cette semaine et les pâles sont en jachère. Le quartier plus sombre dans deux d’entre eux est la bande que le bras du pivot a arrosée en dernier.", ar: "الدوائر الخضراء مزروعة، والبنّية حُرثت هذا الأسبوع، والفاتحة بور. والقطاع الأغمق في اثنتين منها هو الشريط الذي سقاه ذراع الري آخر مرة.", da: "الدواير الخضرين مزروعين، والقهويين تحرتو هاد السيمانة، والفاتحين بورين. والجزء الغامق ف جوج منهم هو اللي سقات الدراع ديال السقي آخر مرة." },
      cir: { en: "Irrigated crop glows red against the sand. Where a wedge of a circle has gone pale, a span has stuck or a nozzle has blocked.", fr: "La culture irriguée rougeoie sur le sable. Là où un quartier de cercle a pâli, une travée s’est bloquée ou une buse s’est bouchée.", ar: "يتوهّج المحصول المرويّ بالأحمر على الرمل. وحيث شحب قطاع من دائرة، يكون جزء من الذراع قد علِق أو انسدّت فوهة.", da: "الزرع المسقي كيضوي حمر فوق الرملة. وفين ما شي جزء من الدايرة ولى فاتح، يعني شي دراع تحبس ولا شي فم تسدّ." },
      ndvi: { en: "Field by field, vigour ranges from 0.21 to 0.84. The six lowest are flagged in this week's report to the agronomist.", fr: "Champ par champ, la vigueur va de 0,21 à 0,84. Les six plus faibles sont signalés dans le rapport de la semaine à l’agronome.", ar: "حقلًا حقلًا، تتراوح الحيوية بين 0.21 و0.84. والحقول الستة الأضعف معلَّمة في تقرير هذا الأسبوع إلى المهندس الزراعي.", da: "فدان بفدان، الحيوية كتمشي من 0.21 حتى ل 0.84. والستة اللي ضعاف معلّمين ف التقرير ديال هاد السيمانة للمهندس الفلاحي." },
    },
  },
  {
    id: "port", title: { en: "Container port", fr: "Port à conteneurs", ar: "ميناء الحاويات", da: "مرسى الكونتونيرات" }, frame: "4415-0291", sat: "VO-31", taken: { en: "11 Nov 2026 · 13:06 UTC", fr: "11 nov. 2026 · 13:06 UTC", ar: "11 نوفمبر 2026 · 13:06 UTC", da: "11 نونبر 2026 · 13:06 UTC" }, km: 2, east: 301_450, north: 6_398_900, zone: "32V", offNadir: "9.8°", cloud: "1.2%",
    alt: { en: "A container port from above: ships along the quay under the cranes, coloured container stacks, rail sidings, a breakwater and a ship coming in with two tugs", fr: "Un port à conteneurs vu du ciel : des navires à quai sous les grues, des piles de conteneurs colorés, des voies ferrées, une digue et un navire qui entre avec deux remorqueurs", ar: "ميناء حاويات من الأعلى: سفن على الرصيف تحت الرافعات، وأكوام حاويات ملوّنة، وخطوط سكك، وحاجز أمواج، وسفينة تدخل يرافقها قاطرتان", da: "مرسى ديال الكونتونيرات من الفوق: بابورات حدا الكاي تحت الگرويات، كونتونيرات ملونين مصفوفين، سكة ديال التران، حاجز ديال الموج، وبابور داخل معاه جوج ديال الرومورك" },
    reads: {
      rgb: { en: "Every hull alongside is counted from the picture and matched against AIS. One that is not reporting is flagged the same hour.", fr: "Chaque coque à quai est comptée sur l’image et rapprochée de l’AIS. Celle qui n’émet pas est signalée dans l’heure.", ar: "يُعدّ كل هيكل راسٍ على الرصيف من الصورة ويُطابَق مع نظام AIS. والسفينة التي لا تبثّ موقعها تُعلَّم في الساعة نفسها.", da: "كل بابور حدا الكاي كيتحسب من التصويرة وكيتقارن مع AIS. واللي ما كيصيفطش البلاصة ديالو كيتعلّم ف نفس الساعة." },
      cir: { en: "Steel and concrete go blue-grey, and the wakes of the incoming ship and its two tugs stand out against black water.", fr: "L’acier et le béton virent au gris-bleu, et les sillages du navire entrant et de ses deux remorqueurs se détachent sur l’eau noire.", ar: "يتحوّل الفولاذ والخرسانة إلى رمادي مزرقّ، وتبرز آثار السفينة القادمة وقاطرتيها على الماء الأسود.", da: "الحديد والبيطون كيوليو رمادي زرقاوي، والأثر ديال البابور الداخل وجوج الرومورك ديالو كيبان فوق الما الكحل." },
      ndvi: { en: "Almost nothing here grows, which is the point: the index sits near zero across the whole terminal, so anything that moves it is worth a look.", fr: "Presque rien ne pousse ici, et c’est tout l’intérêt : l’indice reste proche de zéro sur tout le terminal, donc tout ce qui le fait bouger mérite un coup d’œil.", ar: "لا ينمو هنا شيء تقريبًا، وهذا هو المقصود: يبقى المؤشّر قريبًا من الصفر على امتداد المحطة كلها، فكل ما يحرّكه يستحق النظر.", da: "تقريبا حتى حاجة ما كتنبت هنا، وهادا هو المقصود: المؤشر كيبقى قريب للصفر ف المرسى كامل، إذن أي حاجة كتحركو كتستاهل تشوفها." },
    },
  },
];

export const ORBIT_MIN = 90;
export type City = { id: string; name: Tx; country: Tx; tz: string; lat: number; lon: number; offset: number };
/** `offset` is the minute within each ninety-minute cycle at which a satellite culminates over the city. */
export const CITIES: City[] = [
  { id: "rotterdam", name: { en: "Rotterdam", fr: "Rotterdam", ar: "روتردام" }, country: { en: "Netherlands", fr: "Pays-Bas", ar: "هولندا" }, tz: "Europe/Amsterdam", lat: 51.92, lon: 4.48, offset: 7 },
  { id: "denver", name: { en: "Denver", fr: "Denver", ar: "دنفر" }, country: { en: "United States", fr: "États-Unis", ar: "الولايات المتحدة", da: "ميريكان" }, tz: "America/Denver", lat: 39.74, lon: -104.99, offset: 12 },
  { id: "lagos", name: { en: "Lagos", fr: "Lagos", ar: "لاغوس" }, country: { en: "Nigeria", fr: "Nigeria", ar: "نيجيريا" }, tz: "Africa/Lagos", lat: 6.52, lon: 3.38, offset: 31 },
  { id: "sao-paulo", name: { en: "São Paulo", fr: "São Paulo", ar: "ساو باولو" }, country: { en: "Brazil", fr: "Brésil", ar: "البرازيل" }, tz: "America/Sao_Paulo", lat: -23.55, lon: -46.63, offset: 58 },
  { id: "nairobi", name: { en: "Nairobi", fr: "Nairobi", ar: "نيروبي" }, country: { en: "Kenya", fr: "Kenya", ar: "كينيا" }, tz: "Africa/Nairobi", lat: -1.29, lon: 36.82, offset: 23 },
  { id: "dubai", name: { en: "Dubai", fr: "Dubaï", ar: "دبي" }, country: { en: "United Arab Emirates", fr: "Émirats arabes unis", ar: "الإمارات العربية المتحدة", da: "الإمارات" }, tz: "Asia/Dubai", lat: 25.2, lon: 55.27, offset: 66 },
  { id: "singapore", name: { en: "Singapore", fr: "Singapour", ar: "سنغافورة" }, country: { en: "Singapore", fr: "Singapour", ar: "سنغافورة" }, tz: "Asia/Singapore", lat: 1.35, lon: 103.82, offset: 44 },
  { id: "jakarta", name: { en: "Jakarta", fr: "Jakarta", ar: "جاكرتا" }, country: { en: "Indonesia", fr: "Indonésie", ar: "إندونيسيا" }, tz: "Asia/Jakarta", lat: -6.21, lon: 106.85, offset: 79 },
  { id: "sydney", name: { en: "Sydney", fr: "Sydney", ar: "سيدني" }, country: { en: "Australia", fr: "Australie", ar: "أستراليا" }, tz: "Australia/Sydney", lat: -33.87, lon: 151.21, offset: 85 },
  { id: "reykjavik", name: { en: "Reykjavík", fr: "Reykjavik", ar: "ريكيافيك" }, country: { en: "Iceland", fr: "Islande", ar: "آيسلندا", da: "إيسلندا" }, tz: "Atlantic/Reykjavik", lat: 64.15, lon: -21.94, offset: 37 },
];

export const PRODUCTS: { slug: string; title: Tx; question: Tx; lead: Tx; text: Tx }[] = [
  { slug: "imagery", title: { en: "Imagery", fr: "Imagerie", ar: "الصور", da: "التصاور" }, question: { en: "What does it look like right now?", fr: "À quoi ça ressemble en ce moment ?", ar: "كيف يبدو الآن؟", da: "كيفاش داير دابا؟" }, lead: { en: "30 cm · 8 bands", fr: "30 cm · 8 bandes", ar: "30 سم · 8 نطاقات", da: "30 سم · 8 بوندات" }, text: { en: "Fresh captures of any point on Earth, up to sixteen times a day, delivered as analysis-ready rasters.", fr: "Des captures récentes de n’importe quel point du globe, jusqu’à seize fois par jour, livrées en rasters prêts à l’analyse.", ar: "لقطات حديثة لأي نقطة على الأرض، حتى ست عشرة مرة في اليوم، تُسلَّم صورًا نقطية جاهزة للتحليل.", da: "تصاور جداد لأي بلاصة ف الأرض، حتى لستاش مرة ف النهار، كيوصلو واجدين للتحليل." } },
  { slug: "change", title: { en: "Change detection", fr: "Détection des changements", ar: "رصد التغييرات", da: "كشف التغييرات" }, question: { en: "What changed since the last pass?", fr: "Qu’est-ce qui a changé depuis le dernier passage ?", ar: "ما الذي تغيّر منذ المرور الأخير؟", da: "شنو تبدّل من آخر دوزة؟" }, lead: { en: "Pixel-level diffs", fr: "Écarts au pixel", ar: "فروق على مستوى البكسل", da: "الفروقات بالپيكسل" }, text: { en: "Alerts the moment a site changes: new structures, cleared land, moved equipment, flooded roads.", fr: "Des alertes dès qu’un site change : nouvelles constructions, terrains défrichés, matériel déplacé, routes inondées.", ar: "تنبيهات لحظة تغيّر الموقع: منشآت جديدة، أراضٍ جُرّفت، معدّات نُقلت، طرق غمرتها المياه.", da: "تنبيهات غير كيتبدّل الموقع: بنيان جديد، أرض تنقّات، ماكينات تحركو، طرقان غرقو." } },
  { slug: "maritime", title: { en: "Maritime", fr: "Maritime", ar: "الملاحة البحرية", da: "البحر" }, question: { en: "Which vessels are really in port?", fr: "Quels navires sont vraiment au port ?", ar: "أيّ السفن موجودة فعلًا في الميناء؟", da: "شمن بابورات كاينين بصح ف المرسى؟" }, lead: { en: "AIS + optical", fr: "AIS + optique", ar: "AIS + بصري", da: "AIS + بصري" }, text: { en: "Vessels that turn off their transponders are still there in the picture. Daily fleet counts for every port.", fr: "Les navires qui coupent leur transpondeur restent visibles sur l’image. Un comptage quotidien des flottes pour chaque port.", ar: "السفن التي تُطفئ أجهزة إرسالها تبقى ظاهرة في الصورة. وإحصاء يومي للأساطيل في كل ميناء.", da: "البابورات اللي كيطفيو الجهاز ديالهم باقين بايّنين ف التصويرة. وحساب يومي ديال البابورات ف كل مرسى." } },
  { slug: "agriculture", title: { en: "Agriculture", fr: "Agriculture", ar: "الزراعة", da: "الفلاحة" }, question: { en: "Which fields are under stress this week?", fr: "Quels champs souffrent cette semaine ?", ar: "أيّ الحقول تعاني هذا الأسبوع؟", da: "شمن فدادن عيانين هاد السيمانة؟" }, lead: { en: "NDVI weekly", fr: "NDVI hebdomadaire", ar: "NDVI أسبوعيًا", da: "NDVI كل سيمانة" }, text: { en: "Field-level crop health, irrigation stress and yield estimates for 14 million hectares under contract.", fr: "Santé des cultures champ par champ, stress hydrique et estimations de rendement pour 14 millions d’hectares sous contrat.", ar: "صحة المحاصيل حقلًا بحقل، وإجهاد الري، وتقديرات المردود لـ 14 مليون هكتار متعاقد عليها.", da: "الصحة ديال الزرع فدان بفدان، الخصاص ف السقي، وتقديرات المحصول ل 14 مليون هكتار تحت العقد." } },
  { slug: "insurance", title: { en: "Insurance", fr: "Assurance", ar: "التأمين", da: "التأمين" }, question: { en: "What was there before the storm?", fr: "Qu’y avait-il avant la tempête ?", ar: "ماذا كان هناك قبل العاصفة؟", da: "شنو كان تما قبل العاصفة؟" }, lead: { en: "Before and after", fr: "Avant et après", ar: "قبل وبعد", da: "قبل ومن بعد" }, text: { en: "Pre-event baselines and post-event damage grading, so claims close in days instead of months.", fr: "Des références avant sinistre et une évaluation des dégâts après, pour clore les dossiers en jours plutôt qu’en mois.", ar: "صور مرجعية قبل الحدث وتقييم للأضرار بعده، فتُغلق المطالبات في أيام بدل الأشهر.", da: "تصاور مرجعية قبل الكارثة وتقييم ديال الخسائر من بعد، باش الملفات يتسدو ف أيام ماشي ف شهور." } },
  { slug: "disaster", title: { en: "Disaster response", fr: "Réponse aux catastrophes", ar: "الاستجابة للكوارث", da: "التدخل ف الكوارث" }, question: { en: "Which roads are still open?", fr: "Quelles routes sont encore ouvertes ?", ar: "أيّ الطرق ما زالت مفتوحة؟", da: "شمن طرقان باقين محلولين؟" }, lead: { en: "Priority tasking", fr: "Programmation prioritaire", ar: "تكليف بالأولوية", da: "برمجة بالأولوية" }, text: { en: "Free, priority imagery for responders within three hours of a declared emergency, anywhere.", fr: "Des images gratuites et prioritaires pour les secours dans les trois heures suivant une urgence déclarée, partout.", ar: "صور مجانية وذات أولوية لفرق الإغاثة خلال ثلاث ساعات من إعلان حالة طوارئ، في أي مكان.", da: "تصاور فابور وبالأولوية للي كيتدخلو ف تلاتة سوايع من بعد ما تتعلن حالة الطوارئ، ف أي بلاصة." } },
];

/** Form choices, stored as codes and shown in the page's language. */
export const RESOLUTIONS: [string, Tx][] = [
  ["30cm", { en: "30 cm (native)", fr: "30 cm (native)", ar: "30 سم (أصلية)", da: "30 سم (الأصلية)" }],
  ["50cm", { en: "50 cm", fr: "50 cm", ar: "50 سم", da: "50 سم" }],
  ["1m", { en: "1 m", fr: "1 m", ar: "1 م", da: "1 م" }],
  ["3m", { en: "3 m (wide area)", fr: "3 m (grande zone)", ar: "3 م (مساحة واسعة)", da: "3 م (مساحة كبيرة)" }],
];
export const CADENCES: [string, Tx][] = [
  ["once", { en: "One-off capture", fr: "Capture unique", ar: "التقاط لمرة واحدة", da: "تصويرة وحدة" }],
  ["daily", { en: "Daily", fr: "Quotidienne", ar: "يوميًا", da: "كل نهار" }],
  ["weekly", { en: "Weekly", fr: "Hebdomadaire", ar: "أسبوعيًا", da: "كل سيمانة" }],
  ["monthly", { en: "Monthly", fr: "Mensuelle", ar: "شهريًا", da: "كل شهر" }],
  ["change", { en: "On change only", fr: "Uniquement en cas de changement", ar: "عند التغيير فقط", da: "غير ملي يتبدّل شي حاجة" }],
];

/** USD per km² of area of interest. `null` means the tier is not sold at that resolution. */
export const PRICE_COLS: Tx[] = [
  { en: "30 cm", fr: "30 cm", ar: "30 سم" }, { en: "50 cm", fr: "50 cm", ar: "50 سم" }, { en: "1 m", fr: "1 m", ar: "1 م" }, { en: "3 m", fr: "3 m", ar: "3 م" },
];
const NONE: Tx = { en: "None", fr: "Aucun", ar: "لا يوجد", da: "والو" };
const TWO_MIN: Tx = { en: "Under 2 minutes", fr: "Moins de 2 minutes", ar: "أقل من دقيقتين", da: "أقل من جوج دقايق" };
export const PRICING: { tier: Tx; note: Tx; prices: (number | null)[]; minimum: Tx; delivery: Tx }[] = [
  { tier: { en: "Archive, older than 90 days", fr: "Archive, plus de 90 jours", ar: "الأرشيف، أقدم من 90 يومًا", da: "الأرشيف، أقدم من 90 يوم" }, note: { en: "Everything since first light in 2021", fr: "Tout depuis la première image en 2021", ar: "كل شيء منذ الصورة الأولى في 2021", da: "كلشي من أول تصويرة ف 2021" }, prices: [6, 4, 2.5, 0.6], minimum: NONE, delivery: TWO_MIN },
  { tier: { en: "Archive, last 90 days", fr: "Archive, 90 derniers jours", ar: "الأرشيف، آخر 90 يومًا", da: "الأرشيف، آخر 90 يوم" }, note: { en: "Fresh frames someone else tasked", fr: "Des images récentes commandées par d’autres", ar: "صور حديثة طلبها غيرك", da: "تصاور جداد طلبهم شي حد آخر" }, prices: [11, 8, 4.5, 1.1], minimum: NONE, delivery: TWO_MIN },
  { tier: { en: "New tasking", fr: "Nouvelle programmation", ar: "تكليف جديد", da: "برمجة جديدة" }, note: { en: "The next clear pass over your area", fr: "Le prochain passage dégagé au-dessus de votre zone", ar: "المرور الصافي التالي فوق منطقتك", da: "الدوزة الصافية الجاية فوق المنطقة ديالك" }, prices: [18, 12, 7, 1.6], minimum: NONE, delivery: { en: "One orbit after capture", fr: "Une orbite après la capture", ar: "بعد مدار واحد من الالتقاط", da: "مدار واحد من بعد التصويرة" } },
  { tier: { en: "Priority tasking", fr: "Programmation prioritaire", ar: "تكليف بالأولوية", da: "برمجة بالأولوية" }, note: { en: "First pass, ahead of the queue", fr: "Premier passage, avant la file d’attente", ar: "أول مرور، متقدّمًا على الطابور", da: "أول دوزة، قبل الصف" }, prices: [32, 22, 13, null], minimum: { en: "25 km²", fr: "25 km²", ar: "25 كم²", da: "25 كم²" }, delivery: { en: "37 minutes, median", fr: "37 minutes, en médiane", ar: "37 دقيقة، الوسيط", da: "37 دقيقة، ف الوسط" } },
  { tier: { en: "Monitoring, per capture", fr: "Surveillance, par capture", ar: "المراقبة، لكل التقاط", da: "المراقبة، على كل تصويرة" }, note: { en: "Daily, weekly, monthly or on change", fr: "Quotidienne, hebdomadaire, mensuelle ou sur changement", ar: "يوميًا أو أسبوعيًا أو شهريًا أو عند التغيير", da: "كل نهار، كل سيمانة، كل شهر ولا ملي يتبدل شي حاجة" }, prices: [9, 6, 3.5, 0.8], minimum: { en: "12 captures", fr: "12 captures", ar: "12 التقاطًا", da: "12 تصويرة" }, delivery: { en: "After every pass", fr: "Après chaque passage", ar: "بعد كل مرور", da: "من بعد كل دوزة" } },
];

export const SPECS: [Tx, MaybeTx, Tx][] = [
  [{ en: "Satellites", fr: "Satellites", ar: "الأقمار الصناعية", da: "الساتلات" }, "48", { en: "three planes of sixteen", fr: "trois plans de seize", ar: "ثلاثة مستويات في كلّ منها ستة عشر", da: "تلاتة ديال المستويات، ف كل واحد ستاش" }],
  [{ en: "Orbit", fr: "Orbite", ar: "المدار", da: "المدار" }, { en: "512 km", fr: "512 km", ar: "512 كم" }, { en: "sun-synchronous, 97.4°", fr: "héliosynchrone, 97,4°", ar: "متزامن مع الشمس، ⁦97.4°⁩", da: "متزامن مع الشمس، ⁦97.4°⁩" }],
  [{ en: "Revisit", fr: "Revisite", ar: "إعادة الزيارة", da: "الرجوع" }, { en: "90 min", fr: "90 min", ar: "90 دقيقة", da: "90 دقيقة" }, { en: "worst case, anywhere", fr: "au pire, n’importe où", ar: "في أسوأ الأحوال، في أي مكان", da: "ف أسوأ الحالات، ف أي بلاصة" }],
  [{ en: "Panchromatic", fr: "Panchromatique", ar: "بانكروماتي", da: "پانكروماتيك" }, { en: "30 cm", fr: "30 cm", ar: "30 سم" }, { en: "at nadir", fr: "au nadir", ar: "عند السمت", da: "ف السمت" }],
  [{ en: "Multispectral", fr: "Multispectral", ar: "متعدّد الأطياف", da: "متعدد الأطياف" }, { en: "8 bands", fr: "8 bandes", ar: "8 نطاقات", da: "8 بوندات" }, { en: "1.2 m, coastal blue to near infrared", fr: "1,2 m, du bleu côtier au proche infrarouge", ar: "1.2 م، من الأزرق الساحلي إلى الأشعة تحت الحمراء القريبة", da: "1.2 م، من الزرق ديال الشط حتى لتحت الحمر القريب" }],
  [{ en: "Swath", fr: "Fauchée", ar: "عرض المسح", da: "العرض" }, { en: "14 km", fr: "14 km", ar: "14 كم" }, { en: "strips up to 220 km", fr: "bandes jusqu’à 220 km", ar: "أشرطة حتى 220 كم", da: "شرائط حتى ل 220 كم" }],
  [{ en: "Geolocation", fr: "Géolocalisation", ar: "تحديد الموقع", da: "تحديد البلاصة" }, { en: "under 3 m", fr: "moins de 3 m", ar: "أقل من 3 م", da: "أقل من 3 م" }, { en: "CE90, no ground control", fr: "CE90, sans points d’appui", ar: "CE90، دون نقاط تحكّم أرضية", da: "CE90، بلا نقط ف الأرض" }],
  [{ en: "Thermal", fr: "Thermique", ar: "حراري", da: "حراري" }, { en: "4 m", fr: "4 m", ar: "4 م" }, { en: "long-wave infrared, day and night", fr: "infrarouge à ondes longues, jour et nuit", ar: "أشعة تحت حمراء طويلة الموجة، ليلًا ونهارًا", da: "تحت الحمر ديال الموجة الطويلة، الليل والنهار" }],
];

export const STATIONS: [string, string][] = [
  ["Svalbard", "78° N"], ["Inuvik", "68° N"], ["Fairbanks", "65° N"], ["Luxembourg", "50° N"], ["Denver", "40° N"], ["Dubai", "25° N"],
  ["Singapore", "1° N"], ["Mauritius", "20° S"], ["Hartebeesthoek", "26° S"], ["Awarua", "47° S"], ["Punta Arenas", "53° S"],
];
/** Ground-station names in every language. */
export const STATION_NAME: Record<string, Tx> = {
  Svalbard: { en: "Svalbard", fr: "Svalbard", ar: "سفالبارد" }, Inuvik: { en: "Inuvik", fr: "Inuvik", ar: "إينوفيك" }, Fairbanks: { en: "Fairbanks", fr: "Fairbanks", ar: "فيربانكس" },
  Luxembourg: { en: "Luxembourg", fr: "Luxembourg", ar: "لوكسمبورغ" }, Denver: { en: "Denver", fr: "Denver", ar: "دنفر" }, Dubai: { en: "Dubai", fr: "Dubaï", ar: "دبي" },
  Singapore: { en: "Singapore", fr: "Singapour", ar: "سنغافورة" }, Mauritius: { en: "Mauritius", fr: "Maurice", ar: "موريشيوس" }, Hartebeesthoek: { en: "Hartebeesthoek", fr: "Hartebeesthoek", ar: "هارتبيستهوك" },
  Awarua: { en: "Awarua", fr: "Awarua", ar: "أواروا" }, "Punta Arenas": { en: "Punta Arenas", fr: "Punta Arenas", ar: "بونتا أريناس" },
};
/** "78° N" in every language: Arabic uses ش / ج for north and south. */
export const latLabel = (lat: string): Tx => ({ en: lat, fr: lat, ar: lat.replace(" N", " ش").replace(" S", " ج") });

export const FORMATS: [Tx, Tx][] = [
  [{ en: "Raster", fr: "Raster", ar: "الصور النقطية", da: "الراستر" }, { en: "Cloud-optimised GeoTIFF, 16-bit, 8 bands plus pan", fr: "GeoTIFF optimisé pour le cloud, 16 bits, 8 bandes plus le panchromatique", ar: "GeoTIFF محسّن للسحابة، 16 بت، 8 نطاقات إضافةً إلى البانكروماتي", da: "GeoTIFF محسّن للكلاود، 16 بيت، 8 بوندات زايد الپان" }],
  [{ en: "Catalogue", fr: "Catalogue", ar: "الفهرس", da: "الكاتالوگ" }, { en: "STAC 1.0 item for every frame, searchable by area and date", fr: "Un item STAC 1.0 par image, consultable par zone et par date", ar: "عنصر STAC 1.0 لكل إطار، يمكن البحث فيه حسب المنطقة والتاريخ", da: "عنصر STAC 1.0 لكل تصويرة، تقدر تقلب عليه بالمنطقة والتاريخ" }],
  [{ en: "Masks", fr: "Masques", ar: "الأقنعة", da: "الأقنعة" }, { en: "Cloud, water and change as GeoJSON or GeoParquet", fr: "Nuages, eau et changements en GeoJSON ou GeoParquet", ar: "الغيوم والمياه والتغييرات بصيغة GeoJSON أو GeoParquet", da: "السحاب، الما والتغييرات ب GeoJSON ولا GeoParquet" }],
  [{ en: "Delivery", fr: "Livraison", ar: "التسليم", da: "التسليم" }, { en: "Your S3 or GCS bucket, or the console", fr: "Votre bucket S3 ou GCS, ou la console", ar: "حاويتك على S3 أو GCS، أو لوحة التحكم", da: "الباكيت ديالك ف S3 ولا GCS، ولا الكونسول" }],
  [{ en: "Events", fr: "Événements", ar: "الأحداث", da: "الأحداث" }, { en: "Webhooks on scheduled, captured and delivered", fr: "Webhooks à la programmation, à la capture et à la livraison", ar: "Webhooks عند الجدولة والالتقاط والتسليم", da: "Webhooks ملي كتبرمج، كتصوّر وكتوصل" }],
];

export const API_BASE = "https://api.vantageorbital.example/v1";
export const API_SAMPLES: { id: "curl" | "js"; label: string; code: string }[] = [
  {
    id: "curl", label: "curl",
    code: `curl ${API_BASE}/tasks \\
  -H "Authorization: Bearer $VANTAGE_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "aoi": {
      "type": "Polygon",
      "coordinates": [[[4.41, 51.88], [4.56, 51.88], [4.56, 51.96], [4.41, 51.96], [4.41, 51.88]]]
    },
    "resolution_cm": 30,
    "cadence": "once",
    "priority": "standard",
    "deliver_to": "s3://your-bucket/vantage/"
  }'`,
  },
  {
    id: "js", label: "JavaScript",
    code: `const aoi = {
  type: "Polygon",
  coordinates: [[[4.41, 51.88], [4.56, 51.88], [4.56, 51.96], [4.41, 51.96], [4.41, 51.88]]],
};

const res = await fetch("${API_BASE}/tasks", {
  method: "POST",
  headers: {
    Authorization: \`Bearer \${process.env.VANTAGE_KEY}\`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    aoi,
    resolution_cm: 30,
    cadence: "once",
    priority: "standard",
    deliver_to: "s3://your-bucket/vantage/",
  }),
});

const task = await res.json(); // task.capture_window.opens`,
  },
];
export const API_RESPONSE = `{
  "id": "tsk_4417_0312",
  "status": "scheduled",
  "satellite": "VO-17",
  "pass": 4417,
  "capture_window": {
    "opens": "2026-11-14T10:42:08Z",
    "closes": "2026-11-14T10:42:31Z"
  },
  "area_km2": 91.6,
  "price": { "amount": 1648.80, "currency": "USD", "per_km2": 18.00 },
  "delivery": {
    "eta": "2026-11-14T11:19:00Z",
    "format": "COG",
    "stac": "${API_BASE}/stac/items/tsk_4417_0312"
  }
}`;

export const FAQ: [Tx, Tx][] = [
  [{ en: "How quickly can you image a location?", fr: "En combien de temps pouvez-vous photographier un lieu ?", ar: "ما سرعة تصويركم لموقع ما؟", da: "شحال كتاخدو باش تصوّرو شي بلاصة؟" }, { en: "Average time from tasking to capture is 19 minutes; the worst case anywhere on Earth is 90 minutes, which is one orbit of the busiest plane.", fr: "Le délai moyen entre programmation et capture est de 19 minutes ; au pire, n’importe où sur Terre, c’est 90 minutes, soit une orbite du plan le plus chargé.", ar: "متوسط الوقت من التكليف إلى الالتقاط 19 دقيقة؛ وفي أسوأ الأحوال، في أي مكان على الأرض، 90 دقيقة، أي مدار واحد للمستوى الأكثر ازدحامًا.", da: "المعدل من البرمجة حتى للتصويرة هو 19 دقيقة؛ وف أسوأ الحالات، ف أي بلاصة ف الأرض، 90 دقيقة، يعني مدار واحد ديال المستوى اللي عامر كثر." }],
  [{ en: "What resolution do you deliver?", fr: "Quelle résolution livrez-vous ?", ar: "ما الدقّة التي تسلّمونها؟", da: "شمن دقة كتسلّمو؟" }, { en: "30 cm native in panchromatic, 1.2 m in the eight multispectral bands, pan-sharpened on delivery. We also sell 50 cm, 1 m and 3 m products at lower prices.", fr: "30 cm natifs en panchromatique, 1,2 m dans les huit bandes multispectrales, fusionnées à la livraison. Nous vendons aussi des produits à 50 cm, 1 m et 3 m, moins chers.", ar: "30 سم أصلية في البانكروماتي، و1.2 م في النطاقات الثمانية متعدّدة الأطياف، مع دمجها عند التسليم. ونبيع أيضًا منتجات بدقّة 50 سم و1 م و3 م بأسعار أقل.", da: "30 سم الأصلية ف الپانكروماتيك، و 1.2 م ف التمنية ديال البوندات، مدموجين ملي كيتسلمو. وكنبيعو حتى 50 سم، 1 م و 3 م بأثمنة أرخص." }],
  [{ en: "Do you handle cloud cover?", fr: "Gérez-vous la couverture nuageuse ?", ar: "هل تتعاملون مع الغطاء السحابي؟", da: "واش كتقاضيو مع السحاب؟" }, { en: "Every frame ships with a cloud mask. If more than 20% of your area is obscured we automatically retask on the next pass at no charge.", fr: "Chaque image est livrée avec un masque de nuages. Si plus de 20 % de votre zone est masquée, nous reprogrammons automatiquement au passage suivant, sans frais.", ar: "كل إطار يُسلَّم مع قناع للغيوم. وإذا حُجب أكثر من 20% من منطقتك نعيد التكليف تلقائيًا في المرور التالي دون مقابل.", da: "كل تصويرة كتجي مع قناع ديال السحاب. وإلا تغطّى كثر من 20% من المنطقة ديالك كنعاودو البرمجة بوحدنا ف الدوزة الجاية فابور." }],
  [{ en: "Can I get a free trial?", fr: "Puis-je avoir un essai gratuit ?", ar: "هل يمكنني الحصول على تجربة مجانية؟", da: "واش كاينة شي تجربة فابور؟" }, { en: "Yes. New accounts get three captures of any area up to 25 km² on us, delivered to the console.", fr: "Oui. Les nouveaux comptes reçoivent trois captures offertes de n’importe quelle zone jusqu’à 25 km², livrées sur la console.", ar: "نعم. تحصل الحسابات الجديدة على ثلاثة التقاطات مجانية لأي منطقة حتى 25 كم²، تُسلَّم إلى لوحة التحكم.", da: "إيه. الحسابات الجداد كياخدو تلاتة ديال التصاور فابور لأي منطقة حتى ل 25 كم²، كيوصلو للكونسول." }],
  [{ en: "Who owns the imagery?", fr: "À qui appartiennent les images ?", ar: "لمن تعود ملكية الصور؟", da: "ديال شكون التصاور؟" }, { en: "You get a perpetual licence to use, publish and derive products from what you order. Tasked frames join the archive after 90 days unless you buy exclusivity.", fr: "Vous obtenez une licence perpétuelle pour utiliser, publier et dériver des produits de ce que vous commandez. Les images programmées rejoignent l’archive après 90 jours, sauf achat d’une exclusivité.", ar: "تحصل على ترخيص دائم لاستخدام ما تطلبه ونشره واشتقاق منتجات منه. وتنضم الإطارات المطلوبة إلى الأرشيف بعد 90 يومًا ما لم تشترِ الحصرية.", da: "كتاخد رخصة دايمة باش تستعمل، تنشر وتصاوب منتوجات من داكشي اللي طلبتي. والتصاور كيدخلو للأرشيف من بعد 90 يوم إلا ما شريتيش الحصرية." }],
  [{ en: "What does delivery look like?", fr: "À quoi ressemble la livraison ?", ar: "كيف يبدو التسليم؟", da: "كيفاش كيكون التسليم؟" }, { en: "Cloud-optimised GeoTIFFs with a STAC item per frame, written to your S3 or GCS bucket or downloaded from the console. A webhook fires when the files land.", fr: "Des GeoTIFF optimisés pour le cloud avec un item STAC par image, écrits dans votre bucket S3 ou GCS ou téléchargés depuis la console. Un webhook se déclenche à l’arrivée des fichiers.", ar: "ملفات GeoTIFF محسّنة للسحابة مع عنصر STAC لكل إطار، تُكتب في حاويتك على S3 أو GCS أو تُنزَّل من لوحة التحكم. ويُطلَق webhook عند وصول الملفات.", da: "GeoTIFF محسّنين للكلاود مع عنصر STAC لكل تصويرة، كيتكتبو ف الباكيت ديالك ف S3 ولا GCS ولا كتنزّلهم من الكونسول. والـ webhook كيتطلق ملي يوصلو الملفات." }],
];
