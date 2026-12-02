import type { Tx } from "@/kit/i18n/core";

export const BASE = "/novastep";
export const NAME = "Novastep";
export const ADDRESS = "Van Nelleweg 1, Hall 4, 3044 BC Rotterdam, Netherlands";
export const PHONE = "+31 10 555 0174";
export const EMAIL = "help@novastep.example";

/** Images and the hero loop live in /public/studio/novastep: sNN.webp is 2400 px wide, sNN-sm.webp 1200 px. */
export const MEDIA = "/studio/novastep";
export type ShotId = "s01" | "s02" | "s03" | "s04" | "s05" | "s06" | "s07" | "s08" | "s09";

export type ModelId = "halo" | "origin" | "pulse";

export type Model = {
  id: ModelId;
  name: string;
  kind: Tx;
  line: Tx;
  price: number;
  /** Figures shown next to the shoe: value, unit, what it is. */
  figures: { v: string; unit: string; label: Tx }[];
  shot: ShotId;
  custom: boolean;
};

export const MODELS: Model[] = [
  {
    id: "halo", name: "Halo", price: 210, shot: "s07", custom: true,
    kind: { en: "Road running", fr: "Running sur route", ar: "جري على الطريق", da: "الجري فالطريق" },
    line: {
      en: "One knit, no seams, a carbon plate you only see from the side. Built for the last ten kilometres, not the first.",
      fr: "Une seule maille, aucune couture, une plaque carbone visible seulement de profil. Pensée pour les dix derniers kilomètres, pas les premiers.",
      ar: "حياكة واحدة بلا درزات، وصفيحة كربون لا تراها إلا من الجانب. صُمّم للكيلومترات العشرة الأخيرة، لا الأولى.",
      da: "تريكو واحد بلا خياطة، وبلاكة ديال الكاربون ما كتبانش غير من الجنب. مصنوع للعشرة ديال الكيلومترات اللخرين، ماشي اللولين.",
    },
    figures: [
      { v: "198", unit: "g", label: { en: "a size 42", fr: "en taille 42", ar: "بمقاس 42", da: "فالقياس 42" } },
      { v: "39", unit: "mm", label: { en: "heel stack", fr: "hauteur au talon", ar: "ارتفاع الكعب", da: "العلو فالكعب" } },
      { v: "8", unit: "mm", label: { en: "heel-to-toe drop", fr: "drop talon-pointe", ar: "فرق الكعب والمقدمة", da: "الفرق بين الكعب والقدّام" } },
    ],
  },
  {
    id: "origin", name: "Origin 77", price: 165, shot: "s03", custom: true,
    kind: { en: "Court classic", fr: "Classique de court", ar: "كلاسيكي للملاعب", da: "كلاسيك ديال التيران" },
    line: {
      en: "Tumbled leather, suede at the toe and heel, and a cupsole stitched by hand. The 1977 last, cut again without changing a line.",
      fr: "Cuir grainé, daim à la pointe et au talon, et une semelle cousue main. La forme de 1977, recoupée sans changer un trait.",
      ar: "جلد محبّب، وشمواه عند المقدمة والكعب، ونعل مخيط يدويًا. قالب 1977 نفسه، قُصّ من جديد دون تغيير خطّ واحد.",
      da: "جلد محبّب، دّايم فالقدّام وفالكعب، وسميلة مخيّطة باليد. القالب ديال 1977، تقطع من جديد بلا ما يتبدل حتى خط.",
    },
    figures: [
      { v: "11", unit: "/cm", label: { en: "hand stitches", fr: "points main", ar: "غرزة يدوية", da: "غرزة باليد" } },
      { v: "2.1", unit: "mm", label: { en: "full-grain leather", fr: "cuir pleine fleur", ar: "جلد طبيعي كامل", da: "جلد كامل" } },
      { v: "1", unit: "", label: { en: "free resole", fr: "ressemelage offert", ar: "تغيير نعل مجاني", da: "تبديل سميلة فابور" } },
    ],
  },
  {
    id: "pulse", name: "Pulse", price: 190, shot: "s05", custom: false,
    kind: { en: "Basketball", fr: "Basket-ball", ar: "كرة السلة", da: "الباسكيط" },
    line: {
      en: "A molded cage that locks the midfoot, a heel window you can see the foam through, and one colour only: night.",
      fr: "Une cage moulée qui verrouille le médio-pied, une fenêtre au talon qui laisse voir la mousse, et une seule couleur : la nuit.",
      ar: "قفص مقولب يثبّت منتصف القدم، ونافذة في الكعب ترى من خلالها الرغوة، ولون واحد فقط: الليل.",
      da: "قفص مقولب كيشدّ وسط الرجل، شرجم فالكعب كتشوف منو الفوم، ولون واحد بوحدو: الليل.",
    },
    figures: [
      { v: "412", unit: "g", label: { en: "a size 44", fr: "en taille 44", ar: "بمقاس 44", da: "فالقياس 44" } },
      { v: "3", unit: "", label: { en: "lock points", fr: "points de maintien", ar: "نقاط تثبيت", da: "نقط ديال الشدّ" } },
      { v: "1", unit: "", label: { en: "colour", fr: "couleur", ar: "لون", da: "لون" } },
    ],
  },
];

export const modelById = (id: string) => MODELS.find((m) => m.id === id);

/** The Halo's five layers, from the top down. Thickness in millimetres at the heel. */
export const LAYERS: { mm: number; name: Tx; text: Tx; color: string }[] = [
  { mm: 6, color: "#e9eef2", name: { en: "Engineered knit", fr: "Maille ingénierée", ar: "الحياكة المهندسة", da: "التريكو المهندس" },
    text: { en: "Knitted in one piece from a single recycled yarn. Open where your foot heats up, dense where it needs holding. 31 grams.", fr: "Tricotée d’une seule pièce dans un seul fil recyclé. Ouverte là où le pied chauffe, dense là où il faut le tenir. 31 grammes.", ar: "تُحاك قطعة واحدة من خيط مُعاد تدويره واحد. مفتوحة حيث تسخن القدم، وكثيفة حيث تحتاج إلى التثبيت. 31 غرامًا.", da: "متريكي قطعة وحدة من خيط واحد معاود التدوير. محلول فين كتسخن الرجل، ومزيّر فين خاصها تتشدّ. 31 غرام." } },
  { mm: 3, color: "#cfd8de", name: { en: "Heel clip", fr: "Clip de talon", ar: "مشبك الكعب", da: "الكليب ديال الكعب" },
    text: { en: "A frosted shell that holds the heel without a stiff counter, so the shoe still folds flat in a bag.", fr: "Une coque givrée qui tient le talon sans contrefort rigide : la chaussure se plie encore à plat dans un sac.", ar: "غلاف شفاف مطفأ يثبّت الكعب دون دعامة صلبة، فيبقى الحذاء قابلًا للطيّ في الحقيبة.", da: "قشرة مضبّبة كتشدّ الكعب بلا ما تكون قاسحة، والسبرديلة باقا كتطوى فالصاك." } },
  { mm: 26, color: "#efe9df", name: { en: "Foam midsole", fr: "Semelle intermédiaire en mousse", ar: "النعل الأوسط الرغوي", da: "السميلة الوسطانية ديال الفوم" },
    text: { en: "Supercritical foam, blown with nitrogen instead of chemicals. It gives back 84 percent of the energy you put in.", fr: "Mousse supercritique, expansée à l’azote plutôt qu’aux produits chimiques. Elle restitue 84 % de l’énergie reçue.", ar: "رغوة فوق حرجة، تُنفخ بالنيتروجين بدل المواد الكيميائية. تعيد 84 بالمئة من الطاقة التي تضعها فيها.", da: "فوم سوبركريتيك، منفوخ بالأزوط بلاصة الكيماويات. كيرجّع 84 فالمية من الطاقة اللي كتعطيه." } },
  { mm: 1, color: "#ff4a1c", name: { en: "Carbon plate", fr: "Plaque carbone", ar: "صفيحة الكربون", da: "البلاكة ديال الكاربون" },
    text: { en: "One millimetre of carbon, curved like a spoon under the forefoot. It is the orange line you see along the side.", fr: "Un millimètre de carbone, courbé comme une cuillère sous l’avant-pied. C’est la ligne orange visible sur le côté.", ar: "ملّيمتر واحد من الكربون، منحنٍ كالملعقة تحت مقدمة القدم. هو الخط البرتقالي الذي تراه على الجانب.", da: "مليمتر واحد ديال الكاربون، معووج بحال المعلقة تحت قدّام الرجل. هو الخط البرتقالي اللي كيبان فالجنب." } },
  { mm: 3, color: "#bfd6e8", name: { en: "Translucent outsole", fr: "Semelle extérieure translucide", ar: "النعل الخارجي الشفاف", da: "السميلة اللبرانية الشفافة" },
    text: { en: "Rubber only where the road touches, in a hexagon tread you can see the foam through. Rated for 800 kilometres.", fr: "Du caoutchouc seulement là où la route touche, en crampons hexagonaux qui laissent voir la mousse. Prévue pour 800 kilomètres.", ar: "مطاط فقط حيث يلامس الطريق، بنقشة سداسية ترى من خلالها الرغوة. مصمّم لـ 800 كيلومتر.", da: "الكاوتشو غير فين كتقيس الطريق، بنقشة سداسية كتشوف منها الفوم. مصاوب لـ 800 كيلومتر." } },
];

// ---------- the studio (customizer) ----------

export type Swatch = { code: string; hex: string; name: Tx };
export type Zone = { id: string; name: Tx; swatches: Swatch[] };

const sw = (code: string, hex: string, en: string, fr: string, ar: string, da?: string): Swatch => ({ code, hex, name: { en, fr, ar, da } });

export const ZONES: Record<"halo" | "origin", Zone[]> = {
  halo: [
    { id: "upper", name: { en: "Knit upper", fr: "Tige en maille", ar: "الجزء العلوي المحاك", da: "الفوق ديال التريكو" }, swatches: [
      sw("chalk", "#eef0f0", "Chalk to ice", "Craie vers glace", "طباشيري إلى جليدي", "جير لثلج"), sw("graphite", "#3a3d42", "Graphite", "Graphite", "غرافيت"), sw("cobalt", "#2a3fd6", "Cobalt", "Cobalt", "كوبالت"), sw("signal", "#ff4a1c", "Signal", "Signal", "برتقالي إشارة", "ليموني فاقع")] },
    { id: "midsole", name: { en: "Midsole", fr: "Semelle intermédiaire", ar: "النعل الأوسط", da: "السميلة الوسطانية" }, swatches: [
      sw("bone", "#efe9df", "Bone", "Os", "عاجي", "عظمي"), sw("ink", "#1d1f23", "Ink", "Encre", "حبري", "مداد"), sw("ice", "#d6e6f2", "Ice", "Glace", "جليدي", "ثلجي")] },
    { id: "plate", name: { en: "Plate edge", fr: "Bord de plaque", ar: "حافة الصفيحة", da: "الطرف ديال البلاكة" }, swatches: [
      sw("signal", "#ff4a1c", "Signal", "Signal", "برتقالي إشارة", "ليموني فاقع"), sw("cobalt", "#2a3fd6", "Cobalt", "Cobalt", "كوبالت"), sw("white", "#ffffff", "White", "Blanc", "أبيض", "بيض")] },
    { id: "clip", name: { en: "Heel clip", fr: "Clip de talon", ar: "مشبك الكعب", da: "الكليب ديال الكعب" }, swatches: [
      sw("frost", "#dfe6ea", "Frost", "Givre", "صقيع", "جليد"), sw("smoke", "#6b7077", "Smoke", "Fumé", "دخاني", "دخاني")] },
    { id: "outsole", name: { en: "Outsole", fr: "Semelle extérieure", ar: "النعل الخارجي", da: "السميلة اللبرانية" }, swatches: [
      sw("ice", "#bfd6e8", "Clear ice", "Glace claire", "جليد شفاف", "ثلج شفاف"), sw("gum", "#c9874a", "Gum", "Gomme", "مطاط طبيعي", "كاوتشو طبيعي"), sw("graphite", "#3a3d42", "Graphite", "Graphite", "غرافيت")] },
    { id: "laces", name: { en: "Laces", fr: "Lacets", ar: "الأربطة", da: "السيور" }, swatches: [
      sw("white", "#f7f7f5", "White", "Blanc", "أبيض", "بيض"), sw("signal", "#ff4a1c", "Signal", "Signal", "برتقالي إشارة", "ليموني فاقع"), sw("ink", "#1d1f23", "Ink", "Encre", "حبري", "مداد")] },
  ],
  origin: [
    { id: "leather", name: { en: "Leather", fr: "Cuir", ar: "الجلد", da: "الجلد" }, swatches: [
      sw("offwhite", "#f1ede4", "Off-white", "Blanc cassé", "أبيض مكسور", "بيض مكسور"), sw("black", "#1b1b1c", "Black", "Noir", "أسود", "كحل"), sw("sand", "#d8c6a6", "Sand", "Sable", "رملي", "رملي")] },
    { id: "suede", name: { en: "Suede overlays", fr: "Empiècements daim", ar: "قطع الشمواه", da: "طراف الدّايم" }, swatches: [
      sw("cream", "#e7dcc6", "Cream", "Crème", "كريمي", "كريمي"), sw("stone", "#a9a49b", "Stone", "Pierre", "حجري", "حجري"), sw("cobalt", "#2a3fd6", "Cobalt", "Cobalt", "كوبالت"), sw("forest", "#2f4a3a", "Forest", "Forêt", "أخضر غابي", "خضر الغابة")] },
    { id: "tab", name: { en: "Heel tab", fr: "Languette de talon", ar: "لسان الكعب", da: "اللسان ديال الكعب" }, swatches: [
      sw("cobalt", "#2a3fd6", "Cobalt", "Cobalt", "كوبالت"), sw("signal", "#ff4a1c", "Signal", "Signal", "برتقالي إشارة", "ليموني فاقع"), sw("cognac", "#9a5a2e", "Cognac", "Cognac", "كونياك"), sw("cream", "#e7dcc6", "Cream", "Crème", "كريمي", "كريمي")] },
    { id: "lining", name: { en: "Collar lining", fr: "Doublure du col", ar: "بطانة الياقة", da: "البطانة ديال الفم" }, swatches: [
      sw("cognac", "#9a5a2e", "Cognac", "Cognac", "كونياك"), sw("cream", "#e7dcc6", "Cream", "Crème", "كريمي", "كريمي")] },
    { id: "sole", name: { en: "Cupsole", fr: "Semelle cupsole", ar: "النعل", da: "السميلة" }, swatches: [
      sw("ivory", "#ece2cf", "Aged ivory", "Ivoire patiné", "عاجي معتّق", "عاجي قديم"), sw("white", "#fbfbf8", "White", "Blanc", "أبيض", "بيض"), sw("gum", "#c9874a", "Gum", "Gomme", "مطاط طبيعي", "كاوتشو طبيعي")] },
    { id: "laces", name: { en: "Laces", fr: "Lacets", ar: "الأربطة", da: "السيور" }, swatches: [
      sw("cream", "#efe6d2", "Waxed cream", "Crème ciré", "كريمي مشمّع", "كريمي مشمّع"), sw("white", "#f7f7f5", "White", "Blanc", "أبيض", "بيض"), sw("black", "#1b1b1c", "Black", "Noir", "أسود", "كحل")] },
  ],
};

export type Build = Record<string, string>;
export const defaultBuild = (m: "halo" | "origin"): Build => Object.fromEntries(ZONES[m].map((z) => [z.id, z.swatches[0].code]));
export const hexOf = (m: "halo" | "origin", build: Build, zone: string) => {
  const z = ZONES[m].find((x) => x.id === zone);
  return (z?.swatches.find((s) => s.code === build[zone]) ?? z?.swatches[0])?.hex ?? "#ccc";
};

/** A made-to-order pair costs this much on top of the shoe; heel initials add the second figure. */
export const CUSTOM_FEE = 25;
export const INITIALS_FEE = 15;

// ---------- sizes ----------

/** Foot length (heel to longest toe) in millimetres, and the sizes that fit it. Unisex, US men's numbering. */
export const SIZES: { mm: number; eu: string; uk: string; us: string }[] = [
  [220, "36", "3", "4"], [225, "36.5", "3.5", "4.5"], [230, "37.5", "4", "5"], [235, "38", "4.5", "5.5"],
  [240, "38.5", "5", "6"], [245, "39", "5.5", "6.5"], [250, "40", "6", "7"], [255, "40.5", "6.5", "7.5"],
  [260, "41", "7", "8"], [265, "42", "7.5", "8.5"], [270, "42.5", "8", "9"], [275, "43", "8.5", "9.5"],
  [280, "44", "9", "10"], [285, "44.5", "9.5", "10.5"], [290, "45", "10", "11"], [295, "45.5", "10.5", "11.5"],
  [300, "46", "11", "12"], [305, "47", "11.5", "12.5"], [310, "47.5", "12", "13"],
].map(([mm, eu, uk, us]) => ({ mm: mm as number, eu: eu as string, uk: uk as string, us: us as string }));

export const EU_SIZES = SIZES.map((s) => s.eu);

export type Width = "narrow" | "regular" | "wide";
export type Sock = "thin" | "thick";

/** The size row that fits a foot: the first whose length is at least the foot's. */
export const sizeIndex = (mm: number) => {
  const i = SIZES.findIndex((s) => s.mm >= mm);
  return i < 0 ? SIZES.length - 1 : i;
};

/**
 * How each shoe fits, in half-size steps from the true-to-length size.
 * Halo: true to size, half up for thick socks. Origin 77: leather gives, so half down unless the foot is wide.
 * Pulse: true to size, half up for wide feet or thick socks.
 */
export function fitFor(model: ModelId, mm: number, width: Width, sock: Sock) {
  const base = sizeIndex(mm);
  let step = 0;
  if (model === "halo") step = sock === "thick" ? 1 : 0;
  if (model === "origin") step = width === "wide" ? 0 : -1;
  if (model === "pulse") step = (width === "wide" ? 1 : 0) + (sock === "thick" ? 1 : 0);
  const i = Math.min(SIZES.length - 1, Math.max(0, base + Math.min(step, 1)));
  return { ...SIZES[i], step: Math.min(step, 1) };
}

export const FIT_NOTE: Record<ModelId, Tx> = {
  halo: { en: "True to size. The knit stretches across the width, so wide feet stay in their size.", fr: "Taille normalement. La maille s’étire en largeur : les pieds larges gardent leur taille.", ar: "مقاسه مطابق. الحياكة تتمدّد عرضيًا، فتبقى القدم العريضة على مقاسها.", da: "القياس ديالو مضبوط. التريكو كيتمدّ فالعرض، والرجل العريضة كتبقى فالقياس ديالها." },
  origin: { en: "Leather gives with wear. Take half a size down unless your foot is wide.", fr: "Le cuir se fait au pied. Prenez une demi-taille en dessous, sauf pied large.", ar: "الجلد يلين مع الاستعمال. اختر نصف مقاس أصغر إلا إذا كانت قدمك عريضة.", da: "الجلد كيرطاب مع اللبس. خود نص نمرة صغر إلا إلا كانت رجلك عريضة." },
  pulse: { en: "The cage holds tight on purpose. Wide feet and thick socks take half a size up.", fr: "La cage serre volontairement. Pied large ou chaussettes épaisses : une demi-taille au-dessus.", ar: "القفص يشدّ عمدًا. القدم العريضة والجوارب السميكة تحتاج نصف مقاس أكبر.", da: "القفص كيشدّ بالعاني. الرجل العريضة والتقاشر الغليظين خاصهم نص نمرة كبر." },
};

// ---------- the bag ----------

export type BagItem = { id: string; model: ModelId; build?: Build; initials?: string; size: string; qty: number; price: number };
export const BAG_KEY = "novastep-bag";
export const FIT_KEY = "novastep-fit";
export const FREE_SHIPPING = 150;
export const SHIPPING = 12;

// ---------- help ----------

export const FAQ: [Tx, Tx][] = [
  [{ en: "Can I return shoes I have run in?", fr: "Puis-je retourner des chaussures dans lesquelles j’ai couru ?", ar: "هل يمكنني إرجاع حذاء جريت به؟", da: "واش نقدر نرجّع سبرديلة جريت بيها؟" },
   { en: "Yes, the Halo and the Pulse. Run or play in them for 30 days; if they are wrong, send them back and we refund you. Worn pairs are cleaned and given to running clubs.", fr: "Oui, la Halo et la Pulse. Courez ou jouez avec pendant 30 jours ; si elles ne vous vont pas, renvoyez-les et nous vous remboursons. Les paires portées sont nettoyées et données à des clubs de course.", ar: "نعم، Halo وPulse. اجرِ أو العب بهما 30 يومًا؛ وإن لم يناسباك فأعدهما ونردّ لك المال. تُنظَّف الأزواج المستعملة وتُهدى إلى نوادي الجري.", da: "إيه، Halo وPulse. جري ولا لعب بيهم 30 يوم؛ إلا ما جاوكش رجّعهم ونردّو ليك الفلوس. الصبابط المستعملين كيتنقاو وكيتعطاو لكلوبات الجري." }],
  [{ en: "How long does a custom pair take?", fr: "Combien de temps pour une paire personnalisée ?", ar: "كم يستغرق تجهيز زوج مخصّص؟", da: "شحال كتاخد الصبّاطة المخصّصة؟" },
   { en: "Three weeks. Each pair is knitted or cut to order, and we email you the day it leaves the hall in Rotterdam.", fr: "Trois semaines. Chaque paire est tricotée ou coupée à la commande, et nous vous écrivons le jour où elle quitte l’atelier de Rotterdam.", ar: "ثلاثة أسابيع. يُحاك كل زوج أو يُقصّ عند الطلب، ونراسلك يوم خروجه من المشغل في روتردام.", da: "تلاتة د السيمانات. كل جوج كيتريكاو ولا كيتقطعو على الطلب، وكنصيفطو ليك إيميل النهار اللي كيخرج من الأتولييه ف روتردام." }],
  [{ en: "Can I return a custom pair?", fr: "Puis-je retourner une paire personnalisée ?", ar: "هل يمكن إرجاع زوج مخصّص؟", da: "واش نقدر نرجّع صبّاطة مخصّصة؟" },
   { en: "If it does not fit, yes: we remake it once in the right size at no cost. Colours you chose cannot be swapped after the pair is made.", fr: "Si elle ne vous va pas, oui : nous la refaisons une fois à la bonne taille, sans frais. Les couleurs choisies ne s’échangent plus une fois la paire fabriquée.", ar: "إن لم يناسب المقاس، نعم: نعيد صنعه مرة واحدة بالمقاس الصحيح مجانًا. لا يمكن تغيير الألوان التي اخترتها بعد صنع الزوج.", da: "إلا ما جاتش فالقياس، إيه: كنعاودو نصاوبوها مرة وحدة فالقياس الصحيح فابور. الألوان اللي ختاريتي ما كيتبدلوش من بعد ما تصاوب." }],
  [{ en: "What is the free resole on the Origin 77?", fr: "Qu’est-ce que le ressemelage offert de l’Origin 77 ?", ar: "ما هو تغيير النعل المجاني في Origin 77؟", da: "شنو هو تبديل السميلة فابور ف Origin 77؟" },
   { en: "When the cupsole wears through, send the pair back. We unpick the stitches, fit a new sole by hand and return them. Once, free; after that, at cost.", fr: "Quand la semelle est usée, renvoyez la paire. Nous décousons, posons une semelle neuve à la main et vous la renvoyons. Une fois gratuitement, ensuite à prix coûtant.", ar: "عندما يهترئ النعل، أرسل الزوج إلينا. نفكّ الغرز ونركّب نعلًا جديدًا يدويًا ونعيده إليك. مرة واحدة مجانًا، وبعدها بسعر الكلفة.", da: "ملي تتقطع السميلة، صيفط لينا الجوج. كنفكّو الخياطة، كنركبو سميلة جديدة باليد وكنرجعوهم ليك. مرة وحدة فابور، ومن بعد بثمن الكلفة." }],
  [{ en: "Where do you ship?", fr: "Où livrez-vous ?", ar: "إلى أين تشحنون؟", da: "فين كتصيفطو؟" },
   { en: "Europe, the UK and North America. Shipping is free over $150, otherwise $12, and every order is tracked.", fr: "En Europe, au Royaume-Uni et en Amérique du Nord. Livraison offerte dès 150 $, sinon 12 $, et chaque commande est suivie.", ar: "إلى أوروبا والمملكة المتحدة وأمريكا الشمالية. الشحن مجاني فوق 150 دولارًا، وإلا فـ 12 دولارًا، وكل طلب يمكن تتبّعه.", da: "لأوروبا، بريطانيا وأمريكا الشمالية. التوصيل فابور فوق 150 دولار، ولا 12 دولار، وكل كوموند كتتبّع." }],
];
