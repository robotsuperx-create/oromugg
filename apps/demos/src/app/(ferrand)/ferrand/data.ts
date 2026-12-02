import { ltr, type MaybeTx, type Tx } from "@/kit/i18n/core";

export const BASE = "/ferrand";
export const NAME = "Ferrand & Co.";
export const ADDRESS = "Rue de la Golisse 14, 1347 Le Sentier, Switzerland";
export const BOUTIQUE = "Rue du Rhône 31, 1204 Geneva, Switzerland";
export const PHONE = "+41 21 555 01 84";
export const EMAIL = "atelier@ferrand.example";

/** Labels used by both the header and the pages. */
export const L = {
  home: { en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" },
  collection: { en: "Collection", fr: "Collection", ar: "المجموعة", da: "المجموعة" },
  theCollection: { en: "The collection", fr: "La collection", ar: "المجموعة", da: "المجموعة" },
  movement: { en: "The movement", fr: "Le mouvement", ar: "الحركة", da: "الحركة" },
  finishing: { en: "Finishing", fr: "Finitions", ar: "التشطيب", da: "التشطيب" },
  house: { en: "The house", fr: "La maison", ar: "الدار", da: "الدار" },
  commission: { en: "Commission", fr: "Commande", ar: "الطلب", da: "الطلبية" },
  contact: { en: "Contact", fr: "Contact", ar: "اتصل بنا", da: "تواصل معانا" },
  viewing: { en: "Private viewing", fr: "Présentation privée", ar: "عرض خاص", da: "عرض خاص" },
  requestViewing: { en: "Request a private viewing", fr: "Demander une présentation privée", ar: "اطلب عرضًا خاصًا", da: "طلب عرض خاص" },
} satisfies Record<string, Tx>;

const SWITZERLAND: Tx = { en: "Switzerland", fr: "Suisse", ar: "سويسرا", da: "سويسرا" };

/** Millimetres, written the way each language writes them. */
export const mm = (n: string): Tx => ({ en: `${n} mm`, fr: `${n.replace(".", ",")} mm`, ar: `${n} مم`, da: `${n} ملم` });

/**
 * Photographs replace the drawn plates one by one. Set a flag to true once its file exists at
 * /public/img/ferrand/<name>.webp; until then the page shows the drawing made for that place.
 * Watches are 4:5, the other three 3:2.
 */
export const PHOTOS = {
  meridienne: false,
  aube: false,
  nuit: false,
  tourbiere: false,
  movement: true,
  bench: true,
  atelier: true,
} as const;
export type PhotoKey = keyof typeof PHOTOS;
export const photoSrc = (k: PhotoKey) => `/img/ferrand/${k}.webp`;

export const STEPS: { n: string; key: "balance" | "barrel" | "bridge"; title: Tx; text: Tx; specs: [Tx, Tx][] }[] = [
  {
    n: "01", key: "balance",
    title: { en: "The balance", fr: "Le balancier", ar: "عجلة التوازن", da: "الرقّاص" },
    text: {
      en: "A free-sprung balance with four gold regulating weights, poised by hand until it keeps time in six positions to within two seconds a day.",
      fr: "Un balancier à spiral libre muni de quatre masselottes de réglage en or, équilibré à la main jusqu’à tenir l’heure dans six positions à deux secondes près par jour.",
      ar: "عجلة توازن بنابض حرّ وأربعة أثقال ضبط من الذهب، تُوازَن باليد حتى تحفظ الوقت في ست وضعيات بفارق لا يتجاوز ثانيتين في اليوم.",
      da: "رقّاص بنابض حرّ وربعة د الوزينات ديال الذهب باش يتضبط، كنوازنوه باليد حتى كيبقى مضبوط ف ستة د الوضعيات، ما كيزيدش على جوج ثواني ف النهار.",
    },
    specs: [
      [{ en: "Frequency", fr: "Fréquence", ar: "التردد", da: "التردد" }, { en: "4 Hz · 28,800 beats an hour", fr: "4 Hz · 28 800 alternances par heure", ar: "4 هرتز · 28,800 نبضة في الساعة", da: "4 هرتز · 28,800 نبضة ف الساعة" }],
      [{ en: "Hairspring", fr: "Spiral", ar: "النابض الشعري", da: "النابض الشعري" }, { en: "Silicon, Breguet overcoil", fr: "Silicium, courbe Breguet", ar: "سيليكون، بمنحنى بريغيه", da: "سيليكون، بلفّة بريغيه" }],
      [{ en: "Rate", fr: "Marche", ar: "الدقة", da: "الدقة" }, { en: "±2 s a day, six positions", fr: "±2 s par jour, six positions", ar: "±2 ثانية يوميًا، في ست وضعيات", da: "±2 ثانية ف النهار، ف ستة د الوضعيات" }],
    ],
  },
  {
    n: "02", key: "barrel",
    title: { en: "The mainspring", fr: "Le ressort de barillet", ar: "النابض الرئيسي", da: "الزمبرك" },
    text: {
      en: "One slow-wound barrel stores three days of energy. A Maltese-cross stopwork flattens its torque curve, so the last hour runs as true as the first.",
      fr: "Un seul barillet à remontage lent emmagasine trois jours d’énergie. Un arrêtage à croix de Malte aplanit sa courbe de couple : la dernière heure est aussi juste que la première.",
      ar: "برميل واحد بطيء التعبئة يخزّن طاقة ثلاثة أيام. ويُسطّح نظامُ الإيقاف بصليب مالطا منحنى عزمه، فتجري الساعة الأخيرة بدقة الساعة الأولى.",
      da: "برميل واحد كيتعمّر بشوية كيخزّن الطاقة ديال تلت تيام. والتوقيف بصليب مالطا كيخلي القوة ديالو مستوية، داكشي علاش الساعة اللخرة كتمشي مضبوطة بحال اللولة.",
    },
    specs: [
      [{ en: "Reserve", fr: "Réserve", ar: "الاحتياطي", da: "الاحتياط" }, { en: "72 hours, single barrel", fr: "72 heures, un seul barillet", ar: "72 ساعة، برميل واحد", da: "72 ساعة، برميل واحد" }],
      [{ en: "Winding", fr: "Remontage", ar: "التعبئة", da: "التعمار" }, { en: "By hand, 38 turns of the crown", fr: "Manuel, 38 tours de couronne", ar: "يدويًا، 38 دورة للتاج", da: "باليد، 38 دورة ديال التاج" }],
      [{ en: "Stopwork", fr: "Arrêtage", ar: "نظام الإيقاف", da: "التوقيف" }, { en: "Maltese cross", fr: "Croix de Malte", ar: "صليب مالطا", da: "صليب مالطا" }],
    ],
  },
  {
    n: "03", key: "bridge",
    title: { en: "The finishing", fr: "Les finitions", ar: "التشطيب", da: "التشطيب" },
    text: {
      en: "Forty hours of bevelling, mirror-polishing and perlage on parts that are mostly hidden. The bridges are chamfered with a file, not a wheel; the screws are blued over a flame.",
      fr: "Quarante heures d’anglage, de poli miroir et de perlage sur des pièces que l’on ne voit presque jamais. Les ponts sont chanfreinés à la lime, pas à la meule ; les vis sont bleuies à la flamme.",
      ar: "أربعون ساعة من شطف الحواف والصقل المرآتي والتنقيط الدائري على قطع معظمها مخفيّ. تُشطف الجسور بالمبرد لا بالعجلة، وتُزرَّق البراغي فوق اللهب.",
      da: "ربعين ساعة ديال الشطيف والتلميع بحال المرايا والتنقيط على قطع جلّها ما كيبانوش. القناطر كيتشطفو بالليمة ماشي بالرويدة، ولفيس كيتزرّقو فوق العافية.",
    },
    specs: [
      [{ en: "By hand", fr: "À la main", ar: "باليد", da: "باليد" }, { en: "40 hours a movement", fr: "40 heures par mouvement", ar: "40 ساعة لكل حركة", da: "40 ساعة لكل حركة" }],
      [{ en: "Bridges", fr: "Ponts", ar: "الجسور", da: "القناطر" }, { en: "German silver, untreated", fr: "Maillechort, non traité", ar: "فضة ألمانية غير معالَجة", da: "فضة ألمانية بلا معالجة" }],
      [{ en: "Screws", fr: "Vis", ar: "البراغي", da: "لفيس" }, { en: "Blued at 290 °C", fr: "Bleuies à 290 °C", ar: "مزرّقة عند 290 درجة مئوية", da: "مزرّقين ف 290 درجة" }],
    ],
  },
];

export type WatchKind = "time" | "calendar" | "tourbillon" | "chrono";
export type Watch = {
  slug: string; photo: PhotoKey; kind: WatchKind; name: string; line: Tx; size: string; metal: Tx; price: number; months: number;
  /** Drawing colours: dial centre and edge, case light and dark, hand light and dark facets. */
  dial: string; dialEdge: string; caseA: string; caseB: string; handA: string; handB: string; strap: string; ink: string;
  text: Tx; note: Tx;
  specs: [Tx, MaybeTx][];
};

const S = {
  calibre: { en: "Calibre", fr: "Calibre", ar: "العيار", da: "العيار" },
  diameter: { en: "Diameter", fr: "Diamètre", ar: "القطر", da: "القطر" },
  thickness: { en: "Thickness", fr: "Épaisseur", ar: "السماكة", da: "الغلاظ" },
  reserve: { en: "Power reserve", fr: "Réserve de marche", ar: "احتياطي الطاقة", da: "احتياط الطاقة" },
  frequency: { en: "Frequency", fr: "Fréquence", ar: "التردد", da: "التردد" },
  jewels: { en: "Jewels", fr: "Rubis", ar: "الأحجار", da: "الياقوت" },
  water: { en: "Water resistance", fr: "Étanchéité", ar: "مقاومة الماء", da: "ضد الما" },
  strap: { en: "Strap", fr: "Bracelet", ar: "السوار", da: "الصمطة" },
} satisfies Record<string, Tx>;
const hours = (n: number): Tx => ({ en: `${n} hours`, fr: `${n} heures`, ar: `${n} ساعة`, da: `${n} ساعة` });
const bar = (n: number): Tx => ({ en: `${n} bar`, fr: `${n} bar`, ar: `${n} بار`, da: `${n} بار` });
const HZ4: Tx = { en: "4 Hz", fr: "4 Hz", ar: "4 هرتز", da: "4 هرتز" };
const wound = (cal: string): Tx => ({ en: `${cal}, hand-wound`, fr: `${cal}, remontage manuel`, ar: `${ltr(cal)}، تعبئة يدوية`, da: `${ltr(cal)}، كيتعمّر باليد` });

export const WATCHES: Watch[] = [
  {
    slug: "meridienne-38", photo: "meridienne", kind: "time", name: "Méridienne 38", size: "38",
    line: { en: "Time only", fr: "Heures et minutes", ar: "الوقت فقط", da: "غير الوقت" },
    metal: { en: "Steel", fr: "Acier", ar: "فولاذ", da: "ستيل" }, price: 18400, months: 4,
    dial: "#1b2740", dialEdge: "#0a0f1a", caseA: "#f6f7f8", caseB: "#7b838c", handA: "#f6f3ec", handB: "#aeb1b3", strap: "#15110d", ink: "#e8e2d4",
    text: {
      en: "The house watch: hours, minutes and a small seconds on a midnight sunburst dial, 8.9 mm thin.",
      fr: "La montre de la maison : heures, minutes et petite seconde sur un cadran soleillé bleu nuit, 8,9 mm d’épaisseur.",
      ar: "ساعة الدار: ساعات ودقائق وعقرب ثوانٍ صغير على ميناء بأشعة شمسية بلون أزرق ليلي، بسماكة 8.9 مم فقط.",
      da: "الساعة ديال الدار: الساعات، الدقايق والثواني الصغار على كادران مشمّس زرق بحال نص الليل، رقيقة غير 8.9 ملم.",
    },
    note: {
      en: "The one most people leave with. It is the calibre with nothing added, which is why the watchmakers wear it.",
      fr: "Celle avec laquelle la plupart repartent. C’est le calibre sans rien de plus, et c’est pourquoi les horlogers la portent.",
      ar: "هي التي يغادر بها معظم الزوار. إنها العيار دون أي إضافة، ولهذا يرتديها صانعو الساعات أنفسهم.",
      da: "هادي اللي كيخرجو بيها أغلب الناس. هي العيار بلا حتى زيادة، وداكشي علاش الصنايعية ديالنا لابسينها.",
    },
    specs: [[S.calibre, wound("F-312")], [S.diameter, mm("38.0")], [S.thickness, mm("8.9")], [S.reserve, hours(72)], [S.frequency, HZ4], [S.jewels, "27"], [S.water, bar(3)],
      [S.strap, { en: "Black calf, steel pin buckle", fr: "Veau noir, boucle ardillon acier", ar: "جلد عجل أسود، إبزيم فولاذي", da: "جلد العجل كحل، بوكلة ستيل" }]],
  },
  {
    slug: "aube-calendar", photo: "aube", kind: "calendar", name: "Aube Calendar", size: "40",
    line: { en: "Annual calendar", fr: "Quantième annuel", ar: "تقويم سنوي", da: "كاليندري سنوي" },
    metal: { en: "Rose gold", fr: "Or rose", ar: "ذهب وردي", da: "ذهب وردي" }, price: 32900, months: 7,
    dial: "#f3ead9", dialEdge: "#d9c9ae", caseA: "#fbe3c8", caseB: "#a9774c", handA: "#e3b58a", handB: "#8c5d38", strap: "#3a2416", ink: "#3a2a1c",
    text: {
      en: "Day, date and month that only need correcting once a year, on a silvered dial with a rose-gold case.",
      fr: "Jour, date et mois à corriger une seule fois par an, sur un cadran argenté dans un boîtier en or rose.",
      ar: "اليوم والتاريخ والشهر، ولا تحتاج إلى تصحيح إلا مرة واحدة في السنة، على ميناء فضّي في علبة من الذهب الوردي.",
      da: "النهار والتاريخ والشهر، وما خصك تصححهم غير مرة وحدة ف العام، على كادران فضي ف بواطة ديال الذهب الوردي.",
    },
    note: {
      en: "It knows the thirty-day months from the thirty-one. You set it on the first of March and forget it until the next.",
      fr: "Elle distingue les mois de trente jours de ceux de trente et un. On la règle le premier mars et on l’oublie jusqu’au suivant.",
      ar: "تميّز الأشهر ذات الثلاثين يومًا من ذات الواحد والثلاثين. تضبطها في الأول من مارس وتنساها حتى مارس التالي.",
      da: "كتعرف الشهور ديال تلاتين يوم من ديال واحد وتلاتين. كتضبطها نهار واحد مارس وكتنساها حتى لمارس الجاي.",
    },
    specs: [[S.calibre, wound("F-312 QA")], [S.diameter, mm("40.0")], [S.thickness, mm("10.4")], [S.reserve, hours(72)], [S.frequency, HZ4], [S.jewels, "34"], [S.water, bar(3)],
      [S.strap, { en: "Brown alligator, rose-gold buckle", fr: "Alligator brun, boucle or rose", ar: "جلد تمساح بني، إبزيم من الذهب الوردي", da: "جلد التمساح قهوي، بوكلة ذهب وردي" }]],
  },
  {
    slug: "nuit-tourbillon", photo: "nuit", kind: "tourbillon", name: "Nuit Tourbillon", size: "41",
    line: { en: "Tourbillon", fr: "Tourbillon", ar: "توربيون", da: "توربيون" },
    metal: { en: "Platinum", fr: "Platine", ar: "بلاتين", da: "بلاتين" }, price: 118000, months: 9,
    dial: "#17171b", dialEdge: "#050506", caseA: "#ffffff", caseB: "#878e96", handA: "#f4efe2", handB: "#b3b0a6", strap: "#0c0c0d", ink: "#e8dcc4",
    text: {
      en: "A one-minute tourbillon at six o'clock, framed by a black enamel dial, in a platinum case made for us in Geneva.",
      fr: "Un tourbillon une minute à six heures, encadré par un cadran en émail noir, dans un boîtier en platine réalisé pour nous à Genève.",
      ar: "توربيون بدورة دقيقة واحدة عند موضع الساعة السادسة، يحيط به ميناء من المينا السوداء، في علبة من البلاتين تُصنع لنا في جنيف.",
      da: "توربيون كيدور دورة ف الدقيقة ف بلاصة الستة، داير بيه كادران ديال الإيمايل الكحل، ف بواطة ديال البلاتين كيصنعوها لينا ف جنيف.",
    },
    note: {
      en: "Twelve are made each year. The cage weighs 0.31 grams and takes one watchmaker eleven days to assemble.",
      fr: "Douze sont réalisés chaque année. La cage pèse 0,31 gramme et demande onze jours d’assemblage à un seul horloger.",
      ar: "تُصنع اثنتا عشرة قطعة فقط كل عام. يزن القفص 0.31 غرام، ويستغرق تجميعه أحد عشر يومًا على يد صانع واحد.",
      da: "كنصنعو غير طناش وحدة ف العام. القفص كيوزن 0.31 غرام، وكيبقى الصانع حداش يوم وهو كيركّبو بوحدو.",
    },
    specs: [[S.calibre, wound("F-312 T")], [S.diameter, mm("41.0")], [S.thickness, mm("11.2")], [S.reserve, hours(72)], [S.frequency, HZ4], [S.jewels, "31"], [S.water, bar(3)],
      [S.strap, { en: "Black alligator, platinum buckle", fr: "Alligator noir, boucle platine", ar: "جلد تمساح أسود، إبزيم من البلاتين", da: "جلد التمساح كحل، بوكلة بلاتين" }]],
  },
  {
    slug: "tourbiere-chrono", photo: "tourbiere", kind: "chrono", name: "Tourbière Chrono", size: "42",
    line: { en: "Chronograph", fr: "Chronographe", ar: "كرونوغراف", da: "كرونوغراف" },
    metal: { en: "Steel", fr: "Acier", ar: "فولاذ", da: "ستيل" }, price: 24500, months: 6,
    dial: "#4a4334", dialEdge: "#1c1a14", caseA: "#f4f5f6", caseB: "#757c84", handA: "#f1eadb", handB: "#a8a294", strap: "#2a1c12", ink: "#e6dcc6",
    text: {
      en: "A column-wheel chronograph with a vertical clutch, on a peat-brown dial named after the marsh above the valley.",
      fr: "Un chronographe à roue à colonnes et embrayage vertical, sur un cadran brun tourbe qui doit son nom au marais au-dessus de la vallée.",
      ar: "كرونوغراف بعجلة أعمدة وقابض عمودي، على ميناء بلون الخُثّ البني سُمّي باسم المستنقع المطلّ على الوادي.",
      da: "كرونوغراف بروضة الأعمدة وأمبرياج عمودي، على كادران قهوي بلون التربة ديال المرجة، وسميتو جاية من المرجة اللي فوق الوادي.",
    },
    note: {
      en: "The pushers are tuned by ear. Start, stop and reset each need the same 780 grams under the thumb.",
      fr: "Les poussoirs sont réglés à l’oreille. Départ, arrêt et remise à zéro demandent chacun les mêmes 780 grammes sous le pouce.",
      ar: "تُضبط الأزرار بالأذن. فالتشغيل والإيقاف والتصفير يحتاج كلٌّ منها إلى الضغط نفسه: 780 غرامًا تحت الإبهام.",
      da: "البوطونات كنضبطوهم بالودن. التشغيل والتوقيف والرجوع للصفر، كل واحد فيهم خاصو نفس الضغطة: 780 غرام تحت الصبع الكبير.",
    },
    specs: [[S.calibre, wound("F-312 C")], [S.diameter, mm("42.0")], [S.thickness, mm("12.6")], [S.reserve, hours(60)], [S.frequency, HZ4], [S.jewels, "37"], [S.water, bar(5)],
      [S.strap, { en: "Tobacco calf, steel pin buckle", fr: "Veau tabac, boucle ardillon acier", ar: "جلد عجل بلون التبغ، إبزيم فولاذي", da: "جلد العجل بلون الدخان، بوكلة ستيل" }]],
  },
];

/** The accessible name of a watch drawing or photograph. */
export const watchLabel = (w: Watch): Tx => ({
  en: `${w.name}: ${w.size} mm ${w.metal.en.toLowerCase()} case, ${w.line.en.toLowerCase()}`,
  fr: `${w.name} : boîtier ${w.metal.fr.toLowerCase()} de ${w.size} mm, ${w.line.fr.toLowerCase()}`,
  ar: `${w.name}: علبة ${w.metal.ar} بقطر ${w.size} مم، ${w.line.ar}`,
  da: `${w.name}: بواطة ديال ${w.metal.da ?? w.metal.ar}، ${w.size} ملم، ${w.line.da ?? w.line.ar}`,
});

/** Codes the viewing form stores: a watch's slug, or "unsure". */
export const UNSURE: Tx = { en: "Not sure yet", fr: "Je ne sais pas encore", ar: "لم أقرر بعد", da: "مازال ما عرفتش" };
export const MODELS = [...WATCHES.map((w) => w.slug), "unsure"];

/** The parts of the bench dial a visitor can point at. `x`/`y` are the anchor on the 400 × 480 drawing. */
export type DialPart = { key: string; name: Tx; text: Tx; x: number; y: number };
export const DIAL_PARTS: DialPart[] = [
  { key: "hands", x: 200, y: 240,
    name: { en: "Dauphine hands", fr: "Aiguilles dauphine", ar: "عقارب دوفين", da: "عقارب دوفين" },
    text: { en: "Two facets filed at thirty degrees and polished on a zinc block, so one side always catches the light and the other stays dark.", fr: "Deux facettes limées à trente degrés et polies sur un bloc de zinc : un côté accroche toujours la lumière, l’autre reste sombre.", ar: "وجهان مبرودان بزاوية ثلاثين درجة ومصقولان على كتلة من الزنك، فيلتقط أحدهما الضوء دائمًا ويبقى الآخر داكنًا.", da: "جوج وجوه مبرودين ب تلاتين درجة ومصقولين على بلوك ديال الزنك، واحد ديما كيشد الضو والآخر كيبقى مضلّم." } },
  { key: "seconds", x: 254, y: 292,
    name: { en: "Small seconds", fr: "Petite seconde", ar: "الثواني الصغيرة", da: "الثواني الصغار" },
    text: { en: "It moves eight times a second because the balance does. Hold the page still and you can count the beats.", fr: "Elle avance huit fois par seconde, parce que le balancier le fait. Gardez la page immobile et vous pourrez compter les battements.", ar: "يتقدّم ثماني مرات في الثانية لأن عجلة التوازن تفعل ذلك. أبقِ الصفحة ثابتة وستتمكن من عدّ النبضات.", da: "كيتحرك تمن مرات ف الثانية حيت الرقّاص كيدير هكا. خلّي الصفحة واقفة وتقدر تحسب النبضات." } },
  { key: "reserve", x: 146, y: 292,
    name: { en: "Power reserve", fr: "Réserve de marche", ar: "احتياطي الطاقة", da: "احتياط الطاقة" },
    text: { en: "Seventy-two hours from one barrel. Press the crown to wind it; the caption tells you when it would stop.", fr: "Soixante-douze heures avec un seul barillet. Appuyez sur la couronne pour la remonter ; la légende vous dit quand elle s’arrêterait.", ar: "اثنتان وسبعون ساعة من برميل واحد. اضغط على التاج لتعبئتها، وسيخبرك النص متى كانت ستتوقف.", da: "تنين وسبعين ساعة من برميل واحد. ضغط على التاج باش تعمّرها، والكتيبة غادي تقولك فوقاش كانت غادي توقف." } },
  { key: "indices", x: 296, y: 184.5,
    name: { en: "Applied indices", fr: "Index appliqués", ar: "مؤشرات مثبّتة", da: "المؤشرات المركّبة" },
    text: { en: "Twelve white-gold batons, each with two feet riveted through the dial from behind. Nothing is printed that can be made.", fr: "Douze bâtons en or blanc, chacun fixé par deux pieds rivés à travers le cadran par l’arrière. Rien n’est imprimé de ce qui peut être fabriqué.", ar: "اثنا عشر مؤشرًا من الذهب الأبيض، لكلٍّ منها قدمان مثبّتتان بالبرشام عبر الميناء من الخلف. لا نطبع شيئًا يمكن صنعه.", da: "طناش ديال لعصيات ديال الذهب البيض، كل وحدة عندها جوج رجلين مسمّرين من ور الكادران. ما كنطبعو حتى حاجة نقدرو نصنعوها." } },
  { key: "dial", x: 150, y: 214,
    name: { en: "Sunburst dial", fr: "Cadran soleillé", ar: "ميناء بأشعة شمسية", da: "كادران مشمّس" },
    text: { en: "Brushed from the centre on a turning lap, then lacquered nine times in midnight blue. The rays shift as your wrist moves.", fr: "Brossé depuis le centre sur un disque tournant, puis laqué neuf fois en bleu nuit. Les rayons bougent avec votre poignet.", ar: "يُفرَش من المركز على قرص دوّار، ثم يُطلى بالورنيش تسع مرات بالأزرق الليلي. تتبدّل الأشعة كلما تحرّك معصمك.", da: "كيتمسح من الوسط على طبسيل كيدور، ومن بعد كيتصبغ تسع مرات بالزرق ديال الليل. الشعاع كيتبدل كلما حركتي يدك." } },
  { key: "crown", x: 364, y: 240,
    name: { en: "Crown", fr: "Couronne", ar: "التاج", da: "التاج" },
    text: { en: "Thirty-eight turns from empty to full. The click you feel on each one is a steel spring the size of an eyelash.", fr: "Trente-huit tours du vide au plein. Le cliquet que vous sentez à chaque tour est un ressort d’acier de la taille d’un cil.", ar: "ثمانٍ وثلاثون دورة من الفراغ إلى الامتلاء. والنقرة التي تشعر بها مع كل دورة نابضٌ فولاذي بحجم رمش العين.", da: "تمنية وتلاتين دورة من الخاوي حتى للعامر. والتكة اللي كتحس بيها ف كل دورة هي نابض ديال الستيل قد شفر العين." } },
  { key: "case", x: 97, y: 137,
    name: { en: "Case and bezel", fr: "Boîtier et lunette", ar: "العلبة والإطار", da: "البواطة والإطار" },
    text: { en: "Three pieces of 316L steel, polished on the bezel and brushed along the flanks, 8.9 mm from crystal to case back.", fr: "Trois pièces d’acier 316L, polies sur la lunette et satinées sur les flancs, 8,9 mm de la glace au fond.", ar: "ثلاث قطع من فولاذ 316L، مصقولة على الإطار ومفرّشة على الجانبين، وسماكتها 8.9 مم من الزجاج إلى الغطاء الخلفي.", da: "تلت قطع ديال ستيل 316L، مصقولين ف الإطار ومحكوكين على الجناب، 8.9 ملم من الجاج حتى للغطا اللور." } },
];

export const HISTORY: { year: MaybeTx; title: Tx; text: Tx }[] = [
  { year: "1884",
    title: { en: "A bench above the farm", fr: "Un établi au-dessus de la ferme", ar: "طاولة عمل فوق المزرعة", da: "طبلة ديال الخدمة فوق الفيرمة" },
    text: { en: "Auguste Ferrand spends his first winter cutting repeater racks for the Geneva houses, in a room over the cowshed on the Rue de la Golisse.", fr: "Auguste Ferrand passe son premier hiver à tailler des râteaux de répétition pour les maisons genevoises, dans une pièce au-dessus de l’étable, rue de la Golisse.", ar: "يقضي أوغست فيران شتاءه الأول في قطع أمشاط آليات الرنين لدور الساعات في جنيف، في غرفة فوق حظيرة الأبقار في شارع لا غوليس.", da: "أوغست فيران كيدوز أول شتوة ليه كيقطع المشطات ديال آلية الرنين للديور ديال جنيف، ف بيت فوق الكوري ديال البگر ف زنقة لا غوليس." } },
  { year: "1921",
    title: { en: "The first signed watch", fr: "La première montre signée", ar: "أول ساعة موقّعة", da: "أول ساعة بالتوقيع" },
    text: { en: "His son Émile finishes a pocket chronometer with a hand-turned guilloché dial. It is the first piece to leave the valley with the family name on it.", fr: "Son fils Émile achève un chronomètre de poche au cadran guilloché à la main. C’est la première pièce à quitter la vallée avec le nom de la famille.", ar: "يُنهي ابنه إميل كرونومترًا للجيب بميناء منقوش يدويًا بنقش الغيوشيه. إنها أول قطعة تغادر الوادي وعليها اسم العائلة.", da: "ولدو إميل كيكمّل كرونومتر ديال الجيب بكادران منقوش باليد. هي أول قطعة خرجات من الوادي وعليها سمية العائلة." } },
  { year: "1976",
    title: { en: "Eleven benches kept", fr: "Onze établis gardés", ar: "الإبقاء على أحد عشر مقعد عمل", da: "حداش ديال الطبلات بقاو" },
    text: { en: "Quartz closes half the workshops around the lake. The family sells nothing, keeps eleven benches and every drawing, and repairs what others have stopped repairing.", fr: "Le quartz ferme la moitié des ateliers autour du lac. La famille ne vend rien, garde onze établis et tous les plans, et répare ce que les autres ont cessé de réparer.", ar: "يُغلق الكوارتز نصف الورش حول البحيرة. لا تبيع العائلة شيئًا، وتحتفظ بأحد عشر مقعد عمل وبكل الرسومات، وتصلح ما توقّف الآخرون عن إصلاحه.", da: "الكوارتز سدّ نص الأتليات اللي دايرين بالبحيرة. العائلة ما باعت والو، خلات حداش ديال الطبلات وكاع الرسومات، وبقات كتصلح داكشي اللي الناس وقفو ما بقاوش كيصلحوه." } },
  { year: "2004",
    title: { en: "Calibre F-312", fr: "Calibre F-312", ar: "العيار F-312", da: "العيار F-312" },
    text: { en: "The fourth generation draws one movement meant to carry every watch the house will make: 312 parts, three days of reserve, a balance beating at four hertz.", fr: "La quatrième génération dessine un mouvement unique destiné à animer toutes les montres de la maison : 312 composants, trois jours de réserve, un balancier battant à quatre hertz.", ar: "يرسم الجيل الرابع حركة واحدة لتحمل كل ساعة ستصنعها الدار: 312 قطعة، واحتياطي ثلاثة أيام، وعجلة توازن تنبض بأربعة هرتز.", da: "الجيل الرابع رسم حركة وحدة باش تكون ف كاع الساعات اللي غادي تصنع الدار: 312 قطعة، احتياط ديال تلت تيام، ورقّاص كيضرب ب ربعة هرتز." } },
  { year: { en: "Today", fr: "Aujourd’hui", ar: "اليوم", da: "اليوم" },
    title: { en: "Four hundred a year", fr: "Quatre cents par an", ar: "أربعمئة في السنة", da: "ربعمية ف العام" },
    text: { en: "Eleven watchmakers, one per watch from first screw to signature. The drawings since 1884 are still in the cabinet by the north window.", fr: "Onze horlogers, un par montre, de la première vis à la signature. Les plans depuis 1884 sont toujours dans l’armoire près de la fenêtre nord.", ar: "أحد عشر صانع ساعات، واحد لكل ساعة من أول برغي إلى التوقيع. ولا تزال الرسومات منذ 1884 في الخزانة قرب النافذة الشمالية.", da: "حداش ديال الصنايعية، واحد لكل ساعة من أول فيسة حتى للتوقيع. والرسومات من 1884 مازال ف الخزانة حدا الشرجم ديال الشمال." } },
];

export const REGISTER: [Tx, MaybeTx, Tx][] = [
  [{ en: "Watches a year", fr: "Montres par an", ar: "ساعة في السنة", da: "ساعة ف العام" }, "400", { en: "never more", fr: "jamais plus", ar: "لا أكثر أبدًا", da: "عمرها ما تزيد" }],
  [{ en: "Watchmakers", fr: "Horlogers", ar: "صانعو الساعات", da: "الصنايعية" }, "11", { en: "one per watch", fr: "un par montre", ar: "واحد لكل ساعة", da: "واحد لكل ساعة" }],
  [{ en: "Parts in the calibre", fr: "Composants du calibre", ar: "قطع العيار", da: "القطع ف العيار" }, "312", { en: "made in Le Sentier", fr: "fabriqués au Sentier", ar: "مصنوعة في لو سانتييه", da: "مصنوعين ف لو سانتييه" }],
  [{ en: "Longest wait", fr: "Attente la plus longue", ar: "أطول انتظار", da: "أطول تسناية" }, { en: "9 months", fr: "9 mois", ar: "9 أشهر", da: "9 شهور" }, { en: "for the tourbillon", fr: "pour le tourbillon", ar: "للتوربيون", da: "ديال التوربيون" }],
  [{ en: "Warranty", fr: "Garantie", ar: "الضمان", da: "الضمانة" }, { en: "8 years", fr: "8 ans", ar: "8 سنوات", da: "8 سنين" }, { en: "service at year four", fr: "révision la quatrième année", ar: "صيانة في السنة الرابعة", da: "ريفيزيون ف العام الرابع" }],
];

export const COMMISSION: { when: Tx; title: Tx; text: Tx; receive: Tx }[] = [
  { when: { en: "Day one", fr: "Premier jour", ar: "اليوم الأول", da: "النهار اللول" },
    title: { en: "The viewing and the order", fr: "La présentation et la commande", ar: "المعاينة والطلب", da: "الشوفة والطلبية" },
    text: { en: "You try the four watches at the bench, choose a strap and any engraving, and meet the watchmaker who will build yours. A deposit of one fifth reserves the bench.", fr: "Vous essayez les quatre montres à l’établi, choisissez un bracelet et une éventuelle gravure, et rencontrez l’horloger qui construira la vôtre. Un acompte d’un cinquième réserve l’établi.", ar: "تجرّب الساعات الأربع عند طاولة العمل، وتختار السوار وأي نقش تريده، وتلتقي صانع الساعات الذي سيصنع ساعتك. ويحجز عربونٌ قدره الخُمس مقعد العمل.", da: "كتجرب الربعة د الساعات ف الطبلة، كتختار الصمطة وشي نقشة إلا بغيتي، وكتعرف الصانع اللي غادي يصاوب ديالك. عربون ديال الخُمس كيحجز ليك الطبلة." },
    receive: { en: "Your entry in the order book: the watch's number and your watchmaker's name.", fr: "Votre inscription au registre des commandes : le numéro de la montre et le nom de votre horloger.", ar: "قيدك في سجل الطلبات: رقم الساعة واسم صانعها.", da: "السمية ديالك ف كناش الطلبيات: النمرة ديال الساعة والسمية ديال الصانع ديالك." } },
  { when: { en: "Months 1 to 2", fr: "Mois 1 à 2", ar: "الشهران 1 و2", da: "الشهر 1 حتى 2" },
    title: { en: "Plates and bridges", fr: "Platine et ponts", ar: "الصفيحة والجسور", da: "البلاطينة والقناطر" },
    text: { en: "The mainplate and bridges are cut from German silver, drilled and jewelled. Every part is engraved with the number of your watch before it is touched again.", fr: "La platine et les ponts sont taillés dans le maillechort, percés et sertis de rubis. Chaque pièce est gravée au numéro de votre montre avant d’être retouchée.", ar: "تُقطع الصفيحة الرئيسية والجسور من الفضة الألمانية، وتُثقب وتُرصّع بالأحجار. وتُنقش كل قطعة برقم ساعتك قبل أن تُلمس من جديد.", da: "البلاطينة والقناطر كيتقطعو من الفضة الألمانية، كيتثقبو وكيتركب فيهم الياقوت. وكل قطعة كتتنقش عليها النمرة ديال الساعة ديالك قبل ما يتقاس فيها شي حاجة أخرى." },
    receive: { en: "A photograph of your mainplate, numbered, before any finishing.", fr: "Une photographie de votre platine numérotée, avant toute finition.", ar: "صورة لصفيحتك الرئيسية مرقّمةً، قبل أي تشطيب.", da: "تصويرة ديال البلاطينة ديالك بالنمرة، قبل أي تشطيب." } },
  { when: { en: "Months 2 to 4", fr: "Mois 2 à 4", ar: "الأشهر 2 إلى 4", da: "الشهر 2 حتى 4" },
    title: { en: "Finishing", fr: "Finitions", ar: "التشطيب", da: "التشطيب" },
    text: { en: "Forty hours with files, pegwood and tin. Bevels are drawn by hand, flanks are straight-grained, screw heads are black-polished and blued over a flame.", fr: "Quarante heures de limes, de bois de cheville et d’étain. Les anglages sont tirés à la main, les flancs étirés, les têtes de vis polies noir et bleuies à la flamme.", ar: "أربعون ساعة بالمبارد وأعواد الخشب والقصدير. تُرسم الحواف المشطوفة باليد، وتُخطّط الجوانب بخطوط مستقيمة، وتُصقل رؤوس البراغي صقلًا أسود ثم تُزرّق فوق اللهب.", da: "ربعين ساعة بالليمات وعواد الخشب والقزدير. الشطيف كيترسم باليد، الجناب كيتخططو مستقيمين، وريوس لفيس كيتصقلو كحلين وكيتزرّقو فوق العافية." },
    receive: { en: "An invitation to see your bridges on the bench before they disappear into the movement.", fr: "Une invitation à venir voir vos ponts à l’établi avant qu’ils ne disparaissent dans le mouvement.", ar: "دعوة لرؤية جسورك على طاولة العمل قبل أن تختفي داخل الحركة.", da: "عراضة باش تجي تشوف القناطر ديالك ف الطبلة قبل ما يغبرو وسط الحركة." } },
  { when: { en: "Months 4 to 6", fr: "Mois 4 à 6", ar: "الأشهر 4 إلى 6", da: "الشهر 4 حتى 6" },
    title: { en: "Assembly", fr: "Assemblage", ar: "التجميع", da: "التركيب" },
    text: { en: "One watchmaker assembles the calibre alone, takes it apart, cleans it, and assembles it a second time for good.", fr: "Un seul horloger assemble le calibre, le démonte, le nettoie, puis l’assemble une seconde fois, pour de bon.", ar: "يجمّع صانع واحد العيار وحده، ثم يفكّه وينظّفه، ويجمّعه مرة ثانية بشكل نهائي.", da: "صانع واحد كيركّب العيار بوحدو، كيفكّو، كينقّيه، ومن بعد كيركّبو مرة تانية وصافي." },
    receive: { en: "A note from the bench on the day the balance first beats.", fr: "Un mot de l’établi le jour où le balancier bat pour la première fois.", ar: "رسالة من طاولة العمل في اليوم الذي تنبض فيه عجلة التوازن لأول مرة.", da: "كلمة من الطبلة النهار اللي كيبدا فيه الرقّاص يضرب لأول مرة." } },
  { when: { en: "Months 6 to 8", fr: "Mois 6 à 8", ar: "الأشهر 6 إلى 8", da: "الشهر 6 حتى 8" },
    title: { en: "Regulation in six positions", fr: "Réglage en six positions", ar: "الضبط في ست وضعيات", da: "الضبط ف ستة د الوضعيات" },
    text: { en: "Three weeks under the bench dial: dial up, dial down and four crown positions, at full wind and after forty-eight hours, until the rate holds within two seconds a day.", fr: "Trois semaines sous le cadran de l’établi : cadran en haut, cadran en bas et quatre positions de couronne, remontée à plein puis après quarante-huit heures, jusqu’à ce que la marche tienne à deux secondes par jour.", ar: "ثلاثة أسابيع تحت ساعة طاولة العمل: الميناء إلى الأعلى، والميناء إلى الأسفل، وأربع وضعيات للتاج، عند التعبئة الكاملة وبعد ثمانٍ وأربعين ساعة، حتى تثبت الدقة في حدود ثانيتين في اليوم.", da: "تلت سيمانات تحت الساعة ديال الطبلة: الكادران لفوق، الكادران لتحت، وربعة د الوضعيات ديال التاج، وهي معمّرة مزيان ومن بعد تمنية وربعين ساعة، حتى كتبقى مضبوطة ف جوج ثواني ف النهار." },
    receive: { en: "The timing sheet for your movement, signed and dated.", fr: "Le bulletin de marche de votre mouvement, signé et daté.", ar: "ورقة ضبط حركتك، موقّعة ومؤرّخة.", da: "الورقة ديال الضبط ديال الحركة ديالك، موقّعة وفيها التاريخ." } },
  { when: { en: "Month 8", fr: "Mois 8", ar: "الشهر 8", da: "الشهر 8" },
    title: { en: "Casing", fr: "Emboîtage", ar: "التعليب", da: "الدخول للبواطة" },
    text: { en: "The dial and hands are fitted, the movement is cased, pressure-tested and then worn on the wrist of its watchmaker for ten days.", fr: "Le cadran et les aiguilles sont posés, le mouvement est emboîté, testé en pression, puis porté dix jours au poignet de son horloger.", ar: "يُركّب الميناء والعقارب، وتُوضع الحركة في علبتها، وتُختبر تحت الضغط، ثم يرتديها صانعها على معصمه عشرة أيام.", da: "كيتركّب الكادران ولعقارب، كتدخل الحركة للبواطة، كتجرّب تحت الضغط، ومن بعد كيلبسها الصانع ديالها ف يدو عشرة د الأيام." },
    receive: { en: "The date of your delivery, and a choice of where.", fr: "La date de votre livraison, et le choix du lieu.", ar: "موعد التسليم، مع حرية اختيار المكان.", da: "التاريخ ديال التسليم، ونتا اللي كتختار فين." } },
  { when: { en: "Month 9", fr: "Mois 9", ar: "الشهر 9", da: "الشهر 9" },
    title: { en: "Delivery", fr: "Livraison", ar: "التسليم", da: "التسليم" },
    text: { en: "Your watchmaker brings the watch to Le Sentier, to Geneva or to your home, sets it with you and shows you how it likes to be wound.", fr: "Votre horloger apporte la montre au Sentier, à Genève ou chez vous, la règle avec vous et vous montre comment elle aime être remontée.", ar: "يُحضر صانع ساعتك الساعة إلى لو سانتييه أو جنيف أو إلى منزلك، ويضبطها معك ويريك الطريقة التي تحبّ أن تُعبّأ بها.", da: "الصانع ديالك كيجيب الساعة للو سانتييه ولا لجنيف ولا لدارك، كيضبطها معاك وكيوريك كيفاش كتبغي تتعمّر." },
    receive: { en: "The watch, its drawings, and eight years of warranty with a service at year four.", fr: "La montre, ses plans, et huit ans de garantie avec une révision la quatrième année.", ar: "الساعة ورسوماتها، وضمان لثماني سنوات مع صيانة في السنة الرابعة.", da: "الساعة، الرسومات ديالها، وتمن سنين ديال الضمانة مع ريفيزيون ف العام الرابع." } },
];

export type CraftKey = "anglage" | "poli" | "cotes" | "blued" | "enamel";
/** The terms stay in French, as they are said at the bench; `say` is how to pronounce them. */
export const GLOSSARY: { key: CraftKey; term: string; say: Tx; fact: Tx; text: Tx }[] = [
  { key: "anglage", term: "Anglage",
    say: { en: "ahn-glahzh", fr: "[ɑ̃.ɡlaʒ]", ar: "أَنْغْلاج", da: "أَنْغْلاج" },
    fact: { en: "File, then pegwood · 14 hours", fr: "Lime, puis bois de cheville · 14 heures", ar: "المبرد ثم عود الخشب · 14 ساعة", da: "الليمة ومن بعد عود الخشب · 14 ساعة" },
    text: { en: "The forty-five degree bevel along the edge of every bridge. Ours is drawn with a file and polished with gentian wood, which is the only way to make an inward corner sharp.", fr: "Le chanfrein à quarante-cinq degrés le long de l’arête de chaque pont. Le nôtre est tiré à la lime et poli au bois de gentiane, seul moyen d’obtenir un angle rentrant vif.", ar: "الحافة المشطوفة بزاوية خمس وأربعين درجة على طرف كل جسر. نرسمها بالمبرد ونصقلها بخشب الجنطيانا، وهي الطريقة الوحيدة لجعل الزاوية الداخلية حادّة.", da: "الشطفة ديال خمسة وربعين درجة على الطرف ديال كل قنطرة. حنا كنرسموها بالليمة وكنصقلوها بعود الجنطيانا، وهادي هي الطريقة الوحيدة باش تجي الزاوية اللداخل حادة." } },
  { key: "poli", term: "Poli noir",
    say: { en: "po-lee nwar", fr: "[pɔ.li nwaʁ]", ar: "بولي نْوار", da: "بولي نْوار" },
    fact: { en: "Tin plate, diamond paste · 0.25 µm", fr: "Plaque d’étain, pâte diamantée · 0,25 µm", ar: "لوح قصدير، معجون ماسي · 0.25 ميكرون", da: "بلاكة ديال القزدير، معجون الماس · 0.25 ميكرون" },
    text: { en: "Black polish. Steel rubbed flat on a tin plate until it reflects in one direction only: mirror-white from one angle, jet black from every other.", fr: "Le poli noir. L’acier est frotté à plat sur une plaque d’étain jusqu’à ne refléter que dans une seule direction : blanc miroir sous un angle, noir de jais sous tous les autres.", ar: "الصقل الأسود. يُفرك الفولاذ مستويًا على لوح من القصدير حتى لا يعكس الضوء إلا في اتجاه واحد: أبيض كالمرآة من زاوية، وأسود فاحم من كل الزوايا الأخرى.", da: "التلميع الكحل. الستيل كيتحك مستوي على بلاكة ديال القزدير حتى ما بقاش كيعكس الضو غير من جيهة وحدة: بيض بحال المراية من زاوية، وكحل بحال الفحم من كاع الزوايا الأخرى." } },
  { key: "cotes", term: "Côtes de Genève",
    say: { en: "coat duh zhuh-nev", fr: "[kot də ʒə.nɛv]", ar: "كوت دو جُنيف", da: "كوت دو جُنيف" },
    fact: { en: "Boxwood lap · 12 stripes a bridge", fr: "Meule en buis · 12 côtes par pont", ar: "قرص من خشب البقس · 12 خطًا لكل جسر", da: "رويدة ديال البقس · 12 خط ف كل قنطرة" },
    text: { en: "Parallel waves ground across the bridges so that light travels over the movement in bands. They were first cut to trap dust; now they show a steady hand.", fr: "Des ondes parallèles meulées en travers des ponts, pour que la lumière parcoure le mouvement par bandes. On les taillait d’abord pour piéger la poussière ; elles montrent aujourd’hui une main sûre.", ar: "موجات متوازية تُحفّ عبر الجسور ليسري الضوء فوق الحركة في أشرطة. نُقشت أول الأمر لحبس الغبار، وهي اليوم دليل على يد ثابتة.", da: "موجات متوازيين كيتحكّو على القناطر باش الضو يدوز فوق الحركة بحال الخطوط. ف اللول كانو كيديروهم باش يشدّو الغبرة، ودابا كيبيّنو بلي اليد ثابتة." } },
  { key: "blued", term: "Vis bleuies",
    say: { en: "vees bluh-ee", fr: "[vi blø.i]", ar: "في بْلُوِي", da: "في بْلُوِي" },
    fact: { en: "Brass filings, open flame · 290 °C", fr: "Limaille de laiton, flamme nue · 290 °C", ar: "برادة نحاس أصفر، لهب مكشوف · 290 درجة مئوية", da: "برادة ديال النحاس الصفر، عافية مكشوفة · 290 درجة" },
    text: { en: "Screws heated on a bed of brass filings. They pass through straw and purple, and are lifted off at cornflower blue, three seconds before it is too late.", fr: "Les vis chauffées sur un lit de limaille de laiton. Elles passent par la paille et le pourpre, et sont retirées au bleu bleuet, trois secondes avant qu’il ne soit trop tard.", ar: "براغٍ تُسخّن على فراش من برادة النحاس الأصفر. تمرّ بلون القش ثم الأرجواني، وتُرفع عند الأزرق القنطريوني، قبل فوات الأوان بثلاث ثوانٍ.", da: "لفيس كيتسخنو فوق فراش ديال برادة النحاس الصفر. كيدوزو من لون التبن للبنفسجي، وكنهزّوهم ف الزرق ديال الورد البري، تلت ثواني قبل ما يفوت الحال." } },
  { key: "enamel", term: "Émail grand feu",
    say: { en: "ay-my grahn fuh", fr: "[e.maj ɡʁɑ̃ fø]", ar: "إيماي غْرون فو", da: "إيماي غْرون فو" },
    fact: { en: "Five firings · 820 °C", fr: "Cinq cuissons · 820 °C", ar: "خمس عمليات حرق · 820 درجة مئوية", da: "خمس مرات ف الفران · 820 درجة" },
    text: { en: "Ground glass sifted onto copper and fired until it flows. One dial in three cracks in the kiln. The black of the Nuit never fades, because it is not a colour but a depth.", fr: "Du verre broyé tamisé sur du cuivre et cuit jusqu’à ce qu’il coule. Un cadran sur trois se fend au four. Le noir de la Nuit ne passe jamais, car ce n’est pas une couleur mais une profondeur.", ar: "زجاج مطحون يُنخل فوق النحاس ويُحرق حتى يسيل. ميناء من كل ثلاثة يتشقق في الفرن. ولا يبهت سواد Nuit أبدًا، لأنه ليس لونًا بل عمق.", da: "جاج مطحون كيتغربل فوق النحاس وكيدخل للفران حتى كيسيل. كادران من كل تلاتة كيتشقق ف الفران. والكحل ديال Nuit عمرو ما كيطفى، حيت ماشي لون، هو عمق." } },
];

export type Place = { key: string; name: Tx; lines: [string, string, Tx]; hours: [Tx, Tx][]; open: Tx; note: Tx };
const BY_APPOINTMENT: Tx = { en: "By appointment", fr: "Sur rendez-vous", ar: "بموعد مسبق", da: "غير بالموعد" };
const CLOSED: Tx = { en: "Closed", fr: "Fermé", ar: "مغلق", da: "مسدود" };
export const PLACES: Place[] = [
  { key: "atelier", lines: ["Rue de la Golisse 14", "1347 Le Sentier", SWITZERLAND],
    name: { en: "The atelier", fr: "L’atelier", ar: "الورشة", da: "الأتلي" },
    hours: [
      [{ en: "Monday to Friday", fr: "Du lundi au vendredi", ar: "من الاثنين إلى الجمعة", da: "من الثنين حتى للجمعة" }, BY_APPOINTMENT],
      [{ en: "Viewings", fr: "Présentations", ar: "العروض", da: "العروض" }, { en: "10:00 and 14:00", fr: "10:00 et 14:00", ar: "10:00 و14:00", da: "10:00 و14:00" }],
      [{ en: "Saturday, Sunday", fr: "Samedi, dimanche", ar: "السبت والأحد", da: "السبت والحد" }, CLOSED],
    ],
    open: { en: "By appointment, Monday to Friday", fr: "Sur rendez-vous, du lundi au vendredi", ar: "بموعد مسبق، من الاثنين إلى الجمعة", da: "بالموعد، من الثنين حتى للجمعة" },
    note: { en: "1 h 10 from Geneva by car, 1 h 45 by train through Le Day.", fr: "1 h 10 de Genève en voiture, 1 h 45 en train via Le Day.", ar: "ساعة و10 دقائق من جنيف بالسيارة، وساعة و45 دقيقة بالقطار عبر لو داي.", da: "ساعة و10 دقايق من جنيف بالطوموبيل، وساعة و45 دقيقة بالتران على طريق لو داي." } },
  { key: "boutique", lines: ["Rue du Rhône 31", "1204 Geneva", SWITZERLAND],
    name: { en: "The boutique", fr: "La boutique", ar: "المتجر", da: "البوتيك" },
    hours: [
      [{ en: "Tuesday to Friday", fr: "Du mardi au vendredi", ar: "من الثلاثاء إلى الجمعة", da: "من التلات حتى للجمعة" }, { en: "10:00 to 18:30", fr: "10:00 à 18:30", ar: "10:00 إلى 18:30", da: "10:00 حتى 18:30" }],
      [{ en: "Saturday", fr: "Samedi", ar: "السبت", da: "السبت" }, { en: "10:00 to 17:00", fr: "10:00 à 17:00", ar: "10:00 إلى 17:00", da: "10:00 حتى 17:00" }],
      [{ en: "Sunday, Monday", fr: "Dimanche, lundi", ar: "الأحد والاثنين", da: "الحد والثنين" }, CLOSED],
    ],
    open: { en: "Tuesday to Saturday, from 10:00", fr: "Du mardi au samedi, dès 10:00", ar: "من الثلاثاء إلى السبت، ابتداءً من 10:00", da: "من التلات حتى للسبت، من 10:00" },
    note: { en: "The four watches are always in the drawer. Servicing is taken in here and done in Le Sentier.", fr: "Les quatre montres sont toujours dans le tiroir. Les révisions sont reçues ici et réalisées au Sentier.", ar: "الساعات الأربع موجودة دائمًا في الدرج. نستلم هنا الساعات للصيانة، وتُجرى الصيانة في لو سانتييه.", da: "الربعة د الساعات ديما كاينين ف المجر. الريفيزيون كنستقبلوه هنا وكيتدار ف لو سانتييه." } },
];

export const FAQ: [Tx, Tx][] = [
  [{ en: "How long is the wait for a watch?", fr: "Combien de temps faut-il attendre une montre ?", ar: "كم يستغرق انتظار الساعة؟", da: "شحال خاصني نتسنى باش توصلني الساعة؟" },
    { en: "Between four and nine months, depending on the model. We make about four hundred watches a year and never build stock.", fr: "Entre quatre et neuf mois, selon le modèle. Nous fabriquons environ quatre cents montres par an et ne faisons jamais de stock.", ar: "بين أربعة وتسعة أشهر حسب الطراز. نصنع نحو أربعمئة ساعة في السنة ولا نصنع للمخزون أبدًا.", da: "بين ربعة وتسعة د الشهور، على حساب الموديل. كنصنعو تقريبا ربعمية ساعة ف العام وعمرنا ما كنخزنو." }],
  [{ en: "Can I visit the atelier?", fr: "Puis-je visiter l’atelier ?", ar: "هل يمكنني زيارة الورشة؟", da: "واش نقدر نزور الأتلي؟" },
    { en: "Yes, by appointment. Viewings in Le Sentier last around two hours and include the finishing bench; the Geneva boutique is open Tuesday to Saturday.", fr: "Oui, sur rendez-vous. Les présentations au Sentier durent environ deux heures et comprennent l’établi de finition ; la boutique de Genève est ouverte du mardi au samedi.", ar: "نعم، بموعد مسبق. تستغرق العروض في لو سانتييه نحو ساعتين وتشمل طاولة التشطيب، ومتجر جنيف مفتوح من الثلاثاء إلى السبت.", da: "إيه، بالموعد. العروض ف لو سانتييه كيطولو تقريبا جوج سوايع وفيهم الطبلة ديال التشطيب؛ والبوتيك ديال جنيف محلول من التلات حتى للسبت." }],
  [{ en: "What does the warranty cover?", fr: "Que couvre la garantie ?", ar: "ماذا يشمل الضمان؟", da: "شنو كتغطي الضمانة؟" },
    { en: "Eight years on the movement, with a full service included at year four. Water resistance and crystals are covered for two years.", fr: "Huit ans sur le mouvement, avec une révision complète incluse la quatrième année. L’étanchéité et les glaces sont couvertes deux ans.", ar: "ثماني سنوات على الحركة، مع صيانة كاملة مشمولة في السنة الرابعة. وتُغطّى مقاومة الماء والزجاج لمدة سنتين.", da: "تمن سنين على الحركة، مع ريفيزيون كامل داخل ف العام الرابع. والمقاومة ديال الما والجاج مغطيين عامين." }],
  [{ en: "Do you service older Ferrand watches?", fr: "Révisez-vous les anciennes montres Ferrand ?", ar: "هل تصونون ساعات Ferrand القديمة؟", da: "واش كتصلحو الساعات القدام ديال Ferrand؟" },
    { en: "Every watch we have made since 1884 can be serviced in Le Sentier. We keep the original drawings and make the parts we no longer stock.", fr: "Toute montre fabriquée depuis 1884 peut être révisée au Sentier. Nous conservons les plans d’origine et fabriquons les pièces que nous n’avons plus en stock.", ar: "يمكن صيانة كل ساعة صنعناها منذ 1884 في لو سانتييه. نحتفظ بالرسومات الأصلية ونصنع القطع التي لم تعد في مخزوننا.", da: "كل ساعة صنعناها من 1884 تقدر تتصلح ف لو سانتييه. كنحتافظو بالرسومات الأصلية وكنصنعو القطع اللي ما بقاتش عندنا." }],
  [{ en: "Can a watch be engraved?", fr: "Peut-on graver une montre ?", ar: "هل يمكن نقش الساعة؟", da: "واش نقدر ننقش شي حاجة على الساعة؟" },
    { en: "The case back can carry up to forty characters, cut by hand before the final polish. We will show you the lettering at the viewing.", fr: "Le fond peut recevoir jusqu’à quarante caractères, gravés à la main avant le poli final. Nous vous montrerons le lettrage lors de la présentation.", ar: "يمكن أن يحمل الغطاء الخلفي ما يصل إلى أربعين حرفًا، تُنقش باليد قبل الصقل النهائي. وسنريك نمط الحروف أثناء العرض.", da: "الغطا اللور يقدر ياخد حتى لربعين حرف، كيتنقشو باليد قبل التلميع اللخر. وغادي نوريوك شكل الحروف ف العرض." }],
  [{ en: "How do I send a watch for service?", fr: "Comment envoyer une montre en révision ?", ar: "كيف أرسل ساعة للصيانة؟", da: "كيفاش نصيفط الساعة للريفيزيون؟" },
    { en: "Write with the number engraved on the case back. We reply with what it needs and send an insured box; a full service takes eight to ten weeks.", fr: "Écrivez-nous en indiquant le numéro gravé sur le fond. Nous vous répondons avec ce dont elle a besoin et vous envoyons une boîte assurée ; une révision complète prend huit à dix semaines.", ar: "راسلنا مع الرقم المنقوش على الغطاء الخلفي. نردّ عليك بما تحتاجه ونرسل علبة مؤمَّنة، وتستغرق الصيانة الكاملة من ثمانية إلى عشرة أسابيع.", da: "كتب لينا بالنمرة اللي منقوشة على الغطا اللور. كنجاوبوك بشنو محتاجة وكنصيفطو ليك بواطة مأمّنة؛ والريفيزيون الكامل كياخد من تمنية حتى لعشرة د السيمانات." }],
];
