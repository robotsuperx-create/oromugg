import type { Tx } from "@/kit/i18n/core";

export const BASE = "/sucre-royale";
export const NAME = "Sucré Royale";
export const ADDRESS = "27 rue Cambon, 75001 Paris, France";
export const PHONE = "+33 1 42 60 27 27";
export const PHONE_HREF = "tel:+33142602727";
export const EMAIL = "salon@sucreroyale.example";

/**
 * The photographs and the hero film live in /public/studio/sucre-royale/: s01–s10 at 2400 px
 * (`s01.webp`) and 1200 px (`s01-sm.webp`), and the hero loop `h01.mp4` / `h01.webm`.
 * While `ART_READY` is false every picture is a plain tinted panel, so the page never asks for a file
 * that is not there.
 */
export const ART_READY = true;
/** The hero loop (h01.mp4 / h01.webm). Until it lands the hero shows its first frame, s01. */
export const FILM_READY = true;
export const ART_DIR = "/studio/sucre-royale";
export type ArtId = "s01" | "s02" | "s03" | "s04" | "s05" | "s06" | "s06t" | "s07" | "s08" | "s09" | "s10";
/** File name and the real widths of the two sizes (portraits were not upscaled; s06t is s06 turned upright). */
export const ART_FILES: Record<ArtId, [file: string, sm: number, lg: number]> = {
  s01: ["s01", 1200, 2400], s02: ["s02", 1200, 2400], s03: ["s03", 1200, 1856], s04: ["s04", 1200, 1792], s05: ["s05", 1200, 2048],
  s06: ["s06", 1200, 2400], s06t: ["s06-tall", 670, 1340], s07: ["s07", 1200, 1856], s08: ["s08", 1200, 1792], s09: ["s09", 1200, 2400], s10: ["s10", 1200, 2400],
};

/* ---------- the macarons ---------- */

export type FlavourCode = "pistache" | "rose" | "cassis" | "caramel" | "cacao";
export const FLAVOURS: { code: FlavourCode; name: Tx; medium: Tx; shell: string; fill: string }[] = [
  {
    code: "pistache", shell: "#a9bc8a", fill: "#e9e3c4",
    name: { en: "Pistachio", fr: "Pistache", ar: "الفستق", da: "الفستق" },
    medium: { en: "Sicilian pistachio paste, white chocolate, a pinch of grey salt", fr: "Pâte de pistache de Sicile, chocolat blanc, une pincée de sel gris", ar: "عجينة فستق صقلي، شوكولاتة بيضاء، ورشّة ملح رمادي", da: "عجينة الفستق ديال صقلية، شوكولا بيضا، وشوية ديال الملحة" },
  },
  {
    code: "rose", shell: "#ebb3bf", fill: "#c8475e",
    name: { en: "Rose petal", fr: "Pétale de rose", ar: "بتلة الورد", da: "ورقة الورد" },
    medium: { en: "Rose water ganache, lychee, a raspberry heart", fr: "Ganache à l’eau de rose, litchi, cœur framboise", ar: "غاناش بماء الورد، ليتشي، وقلب من التوت", da: "غاناش بماء الورد، ليتشي، وقلب ديال الفرامبواز" },
  },
  {
    code: "cassis", shell: "#6e3e6e", fill: "#3a1838",
    name: { en: "Violet and cassis", fr: "Violette et cassis", ar: "البنفسج والكشمش الأسود", da: "البنفسج والكاسيس" },
    medium: { en: "Blackcurrant jam, violet buttercream, a few drops of crème de cassis", fr: "Confiture de cassis, crème au beurre à la violette, quelques gouttes de crème de cassis", ar: "مربى الكشمش الأسود، كريمة زبدة بالبنفسج، وقطرات من كريم الكاسيس", da: "كونفيتور ديال الكاسيس، كريمة بالزبدة والبنفسج، وشي قطرات ديال كريم الكاسيس" },
  },
  {
    code: "caramel", shell: "#c99a4e", fill: "#7a4a1c",
    name: { en: "Salted caramel", fr: "Caramel au beurre salé", ar: "الكراميل المملّح", da: "الكراميل بالملحة" },
    medium: { en: "Caramel cooked to 180 °C, cultured butter, fleur de sel", fr: "Caramel cuit à 180 °C, beurre de baratte, fleur de sel", ar: "كراميل مطهوّ على 180 درجة، زبدة مخمّرة، وزهرة الملح", da: "كراميل طايب ف 180 درجة، زبدة بلدية، وفلور دو سيل" },
  },
  {
    code: "cacao", shell: "#2a1c19", fill: "#120a08",
    name: { en: "Black cocoa and gold", fr: "Cacao noir et or", ar: "الكاكاو الأسود والذهب", da: "الكاكاو الكحل والذهب" },
    medium: { en: "70% Peruvian chocolate ganache, black cocoa shell, edible gold dust", fr: "Ganache chocolat du Pérou 70 %, coque au cacao noir, poudre d’or alimentaire", ar: "غاناش شوكولاتة بيروفية 70٪، قشرة كاكاو أسود، وغبار ذهب صالح للأكل", da: "غاناش شوكولا ديال البيرو 70٪، قشرة كاكاو كحلة، وغبرة ديال الذهب كتّاكل" },
  },
];
export const flavour = (c: FlavourCode) => FLAVOURS.find((f) => f.code === c)!;

export type BoxSize = 6 | 12 | 24;
export const BOX_SIZES: { size: BoxSize; price: number; cols: number }[] = [
  { size: 6, price: 19, cols: 3 },
  { size: 12, price: 36, cols: 4 },
  { size: 24, price: 68, cols: 6 },
];
export const boxPrice = (s: BoxSize) => BOX_SIZES.find((b) => b.size === s)!.price;
export const NOTE_MAX = 140;

/* ---------- the pieces on the plinths ---------- */

export type PieceCode = "couronne" | "strata" | "strata-slice" | "croissant" | "croissants-6" | "sphere";
export type Piece = {
  code: PieceCode; title: string; year: string; price: number; art: ArtId; pos?: string;
  kind: Tx; medium: Tx; size: Tx; alt: Tx;
  /** When the piece is sold two ways: the kind without the format, and the format alone for its button. */
  family?: Tx; variant?: Tx;
};
export const PIECES: Piece[] = [
  {
    code: "couronne", title: "La Couronne", year: "2026", price: 68, art: "s01", pos: "72% 60%",
    kind: { en: "Entremets", fr: "Entremets", ar: "أنتروميه", da: "أنتروميه" },
    medium: { en: "Raspberry and rose mirror glaze, Tahitian vanilla mousse, raspberry insert, pistachio sponge, 23-carat gold leaf", fr: "Glaçage miroir framboise et rose, mousse vanille de Tahiti, insert framboise, biscuit pistache, feuille d’or 23 carats", ar: "تلبيسة مرآة بالتوت والورد، موس فانيليا تاهيتي، حشوة توت، إسفنج الفستق، ورق ذهب عيار 23", da: "گلاساج مراية بالفرامبواز والورد، موس ديال الفانيلا ديال تاهيتي، حشوة فرامبواز، بيسكوي بالفستق، وورقة ذهب 23 قيراط" },
    size: { en: "18 × 7 cm, serves six", fr: "18 × 7 cm, six parts", ar: "18 × 7 سم، يكفي ستة أشخاص", da: "18 × 7 سم، كيكفي ستة د الناس" },
    alt: { en: "A round raspberry-glazed cake on a white marble plinth in an empty red gallery", fr: "Un gâteau rond au glaçage framboise sur un socle de marbre blanc, dans une galerie rouge vide", ar: "كعكة مستديرة بتلبيسة التوت على قاعدة من الرخام الأبيض في قاعة عرض حمراء خالية", da: "گاطو مدوّر بگلاساج الفرامبواز فوق قاعدة ديال الرخام البيض ف صالة عرض حمرا خاوية" },
  },
  {
    code: "strata", title: "Strata", year: "2026", price: 74, art: "s03",
    kind: { en: "Layered gâteau, whole", fr: "Gâteau à étages, entier", ar: "كعكة طبقات، كاملة", da: "گاطو بالطبقات، كامل" },
    family: { en: "Layered gâteau", fr: "Gâteau à étages", ar: "كعكة طبقات", da: "گاطو بالطبقات" },
    variant: { en: "Whole, serves eight", fr: "Entier, huit parts", ar: "كاملة، لثمانية", da: "كامل، لتمنية" },
    medium: { en: "Twelve layers: almond sponge soaked in espresso, coffee buttercream, 70% ganache, one layer of passion fruit, black glaze", fr: "Douze couches : biscuit amande imbibé d’espresso, crème au beurre café, ganache 70 %, une couche de fruit de la passion, glaçage noir", ar: "اثنتا عشرة طبقة: إسفنج لوز مشرّب بالإسبريسو، كريمة زبدة بالقهوة، غاناش 70٪، طبقة من فاكهة الشغف، وتلبيسة سوداء", da: "تناش الطبقة: بيسكوي اللوز مشرّب بالإسبريسو، كريمة بالزبدة والقهوة، غاناش 70٪، طبقة ديال الماراكوجا، وگلاساج كحل" },
    size: { en: "24 × 9 × 6 cm, serves eight", fr: "24 × 9 × 6 cm, huit parts", ar: "24 × 9 × 6 سم، يكفي ثمانية", da: "24 × 9 × 6 سم، كيكفي تمنية" },
    alt: { en: "A layered gâteau cut to show twelve thin layers, inside a glass museum case", fr: "Un gâteau coupé net sur ses douze fines couches, dans une vitrine de musée", ar: "كعكة مقطوعة تكشف اثنتي عشرة طبقة رقيقة داخل واجهة عرض زجاجية", da: "گاطو مقطوع كيبان فيه تناش الطبقة رقاق، وسط ڤيترينة ديال الزاج" },
  },
  {
    code: "strata-slice", title: "Strata", year: "2026", price: 9.5, art: "s03",
    kind: { en: "One slice", fr: "Une part", ar: "شريحة واحدة", da: "طرف واحد" },
    variant: { en: "One slice", fr: "Une part", ar: "شريحة واحدة", da: "طرف واحد" },
    medium: { en: "The same twelve layers, cut to order at the counter", fr: "Les mêmes douze couches, coupées à la demande au comptoir", ar: "الطبقات الاثنتا عشرة نفسها، تُقطع عند الطلب على المنضدة", da: "نفس التناش الطبقة، كتقطع ليك ف الكونطوار" },
    size: { en: "9 × 3 × 6 cm", fr: "9 × 3 × 6 cm", ar: "9 × 3 × 6 سم", da: "9 × 3 × 6 سم" },
    alt: { en: "A slice of layered gâteau", fr: "Une part de gâteau à étages", ar: "شريحة من كعكة الطبقات", da: "طرف ديال گاطو بالطبقات" },
  },
  {
    code: "croissant", title: "Le Croissant Royale", year: "2026", price: 4.2, art: "s04",
    kind: { en: "Viennoiserie, one", fr: "Viennoiserie, à l’unité", ar: "معجنات، قطعة واحدة", da: "ڤيينوازري، حبة وحدة" },
    family: { en: "Viennoiserie", fr: "Viennoiserie", ar: "معجنات", da: "ڤيينوازري" },
    variant: { en: "One", fr: "À l’unité", ar: "قطعة واحدة", da: "حبة وحدة" },
    medium: { en: "Charentes butter, 27 layers, laminated over three days, baked at 6 a.m.", fr: "Beurre des Charentes, 27 feuillets, tourés sur trois jours, cuits à 6 h", ar: "زبدة شارانت، 27 طبقة، تُرقّق على مدى ثلاثة أيام، وتُخبز في السادسة صباحًا", da: "زبدة ديال شارانت، 27 طبقة، كتطوى على تلت إيام، وكتطيب مع الستة د الصباح" },
    size: { en: "16 cm, about 90 g", fr: "16 cm, environ 90 g", ar: "16 سم، حوالي 90 غ", da: "16 سم، تقريبا 90 غرام" },
    alt: { en: "A golden croissant under a glass bell jar on a marble plinth", fr: "Un croissant doré sous une cloche de verre, sur un socle de marbre", ar: "كرواسون ذهبي تحت ناقوس زجاجي على قاعدة رخامية", da: "كرواسون ذهبي تحت قبّة ديال الزاج فوق قاعدة ديال الرخام" },
  },
  {
    code: "croissants-6", title: "Le Croissant Royale", year: "2026", price: 24, art: "s04",
    kind: { en: "Viennoiserie, box of six", fr: "Viennoiserie, boîte de six", ar: "معجنات، علبة من ست قطع", da: "ڤيينوازري، علبة فيها ستة" },
    variant: { en: "Box of six", fr: "Boîte de six", ar: "علبة من ست قطع", da: "علبة فيها ستة" },
    medium: { en: "Six croissants from the first bake, packed warm", fr: "Six croissants de la première fournée, emballés tièdes", ar: "ستّ قطع من الخبزة الأولى، تُعبّأ وهي دافئة", da: "ستة ديال الكرواسون من أول فورنة، كيتعبّاو سخونين" },
    size: { en: "Six pieces", fr: "Six pièces", ar: "ستّ قطع", da: "ستة د الحبات" },
    alt: { en: "A golden croissant under a glass bell jar", fr: "Un croissant doré sous une cloche de verre", ar: "كرواسون ذهبي تحت ناقوس زجاجي", da: "كرواسون ذهبي تحت قبّة ديال الزاج" },
  },
  {
    code: "sphere", title: "Sphère Noire", year: "2026", price: 26, art: "s05",
    kind: { en: "Chocolate sculpture", fr: "Sculpture en chocolat", ar: "منحوتة من الشوكولاتة", da: "منحوتة ديال الشوكولا" },
    medium: { en: "Hollow 70% chocolate tempered to a mirror, gold lustre, filled with cocoa-nib praline and salted caramel, on a sablé base", fr: "Chocolat 70 % tempéré au miroir, creux, lustre or, garni de praliné grué de cacao et de caramel salé, sur un sablé", ar: "شوكولاتة 70٪ مجوّفة ملمّعة كالمرآة، بريق ذهبي، محشوّة ببرالين حبيبات الكاكاو والكراميل المملّح، فوق قاعدة سابليه", da: "شوكولا 70٪ خاوية من الداخل ولامعة بحال المراية، لمعة ذهبية، معمّرة ببرالين ديال الكاكاو والكراميل بالملحة، فوق سابلي" },
    size: { en: "9 cm, for two", fr: "9 cm, pour deux", ar: "9 سم، لشخصين", da: "9 سم، لجوج" },
    alt: { en: "A glossy dark chocolate sphere with a gold band, on a black stone plinth", fr: "Une sphère de chocolat noir brillante cerclée d’or, sur un socle de pierre noire", ar: "كرة شوكولاتة داكنة لامعة بحزام ذهبي على قاعدة من الحجر الأسود", da: "كورة ديال الشوكولا الكحلة لامعة بحزام ذهبي، فوق قاعدة ديال الحجر الكحل" },
  },
];
export const piece = (c: PieceCode) => PIECES.find((p) => p.code === c)!;

/* ---------- celebration cakes ---------- */

export type CakeCode = "couronne" | "strata" | "ceremonie";
export const CAKES: { code: CakeCode; title: string; art: ArtId; pos?: string; lead: number; sizes: { serves: number; price: number; detail: Tx }[]; line: Tx }[] = [
  {
    code: "couronne", title: "La Couronne", art: "s06t", pos: "50% 82%", lead: 2,
    line: { en: "The mirror-glazed dome from the first plinth, made to your number.", fr: "Le dôme au glaçage miroir du premier socle, fait pour votre tablée.", ar: "القبّة بتلبيسة المرآة من القاعدة الأولى، تُصنع على عدد ضيوفك.", da: "القبّة بالگلاساج مراية اللي ف أول قاعدة، كتصاوب على قد الضياف ديالك." },
    sizes: [
      { serves: 6, price: 68, detail: { en: "18 cm", fr: "18 cm", ar: "18 سم", da: "18 سم" } },
      { serves: 8, price: 86, detail: { en: "20 cm", fr: "20 cm", ar: "20 سم", da: "20 سم" } },
      { serves: 12, price: 124, detail: { en: "24 cm", fr: "24 cm", ar: "24 سم", da: "24 سم" } },
    ],
  },
  {
    code: "strata", title: "Strata", art: "s03", lead: 2,
    line: { en: "Twelve layers, cut clean at the table so everyone sees them.", fr: "Douze couches, coupées net à table pour que chacun les voie.", ar: "اثنتا عشرة طبقة، تُقطع بدقة على الطاولة ليراها الجميع.", da: "تناش الطبقة، كتقطع نقية على الطبلة باش يشوفوها كاملين." },
    sizes: [
      { serves: 8, price: 74, detail: { en: "24 cm long", fr: "24 cm de long", ar: "بطول 24 سم", da: "طولها 24 سم" } },
      { serves: 12, price: 108, detail: { en: "36 cm long", fr: "36 cm de long", ar: "بطول 36 سم", da: "طولها 36 سم" } },
      { serves: 16, price: 140, detail: { en: "48 cm long", fr: "48 cm de long", ar: "بطول 48 سم", da: "طولها 48 سم" } },
    ],
  },
  {
    code: "ceremonie", title: "Grand Cérémonie", art: "s08", lead: 7,
    line: { en: "Tiers of ivory with oxblood sugar ribbons, for weddings and the birthdays that end in a zero.", fr: "Des étages d’ivoire et des rubans de sucre sang-de-bœuf, pour les mariages et les anniversaires qui finissent par un zéro.", ar: "طبقات عاجية بأشرطة سكّر بلون الدم القاني، للأعراس وأعياد الميلاد التي تنتهي بصفر.", da: "طبقات بلون العاج وشرائط ديال السكر حمرين غامقين، للعراسات وأعياد الميلاد اللي كيساليو بصفر." },
    sizes: [
      { serves: 30, price: 390, detail: { en: "Two tiers", fr: "Deux étages", ar: "طبقتان", da: "جوج طبقات" } },
      { serves: 50, price: 620, detail: { en: "Three tiers", fr: "Trois étages", ar: "ثلاث طبقات", da: "تلت طبقات" } },
      { serves: 80, price: 940, detail: { en: "Four tiers", fr: "Quatre étages", ar: "أربع طبقات", da: "ربع طبقات" } },
    ],
  },
];
export const cake = (c: CakeCode) => CAKES.find((x) => x.code === c)!;

export type InsertCode = "framboise" | "passion" | "praline" | "none";
export const INSERTS: { code: InsertCode; name: Tx; price: number }[] = [
  { code: "none", price: 0, name: { en: "As the house makes it", fr: "Comme la maison le fait", ar: "كما تصنعه الدار", da: "بحال ما كتصاوبو الدار" } },
  { code: "framboise", price: 0, name: { en: "Extra raspberry insert", fr: "Insert framboise renforcé", ar: "حشوة توت إضافية", da: "حشوة فرامبواز زايدة" } },
  { code: "passion", price: 0, name: { en: "Passion fruit and mango insert", fr: "Insert passion et mangue", ar: "حشوة فاكهة الشغف والمانغو", da: "حشوة الماراكوجا والمانگا" } },
  { code: "praline", price: 8, name: { en: "Hazelnut praliné layer", fr: "Couche de praliné noisette", ar: "طبقة برالين البندق", da: "طبقة برالين بالبوندق" } },
];
export const insert = (c: InsertCode) => INSERTS.find((x) => x.code === c)!;
export const PLAQUE_MAX = 24;
export const PLAQUE_PRICE = 6;

/* ---------- the bag ---------- */

export type Line =
  | { id: string; kind: "piece"; code: PieceCode; qty: number }
  | { id: string; kind: "box"; size: BoxSize; flavours: FlavourCode[]; note: string; qty: number }
  | { id: string; kind: "cake"; cake: CakeCode; serves: number; insert: InsertCode; plaque: string; qty: number };

export function unitPrice(l: Line): number {
  if (l.kind === "piece") return piece(l.code).price;
  if (l.kind === "box") return boxPrice(l.size);
  const c = cake(l.cake);
  const size = c.sizes.find((s) => s.serves === l.serves) ?? c.sizes[0];
  return size.price + insert(l.insert).price + (l.plaque.trim() ? PLAQUE_PRICE : 0);
}
/** Days of notice the bag needs: the longest lead time of anything in it (pieces are made every morning). */
export function leadDays(lines: Line[]): number {
  return lines.reduce((d, l) => Math.max(d, l.kind === "cake" ? cake(l.cake).lead : l.kind === "box" ? 0 : 0), 0);
}

export const COURIER = 14;
export const FREE_COURIER_FROM = 150;
export const SLOTS = ["09:00", "10:30", "12:00", "14:00", "15:30", "17:00", "18:30"];

/** Opening hours, Paris time: Tuesday to Sunday, 8:30 to 19:30. Closed on Mondays. */
export const OPEN = { days: [0, 2, 3, 4, 5, 6], opens: 8.5, closes: 19.5 };

/* ---------- the house, in figures that are true of every day ---------- */
export const DAY: { at: string; text: Tx }[] = [
  { at: "05:40", text: { en: "The first croissants go into the oven upstairs.", fr: "Les premiers croissants entrent au four, à l’étage.", ar: "تدخل أولى قطع الكرواسون إلى الفرن في الطابق العلوي.", da: "أول الكرواسونات كيدخلو للفران ف الطبقة اللي الفوق." } },
  { at: "07:15", text: { en: "Glaze is poured at 35 °C, one dome at a time.", fr: "Le glaçage est coulé à 35 °C, un dôme à la fois.", ar: "تُصبّ التلبيسة على 35 درجة، قبّة تلو الأخرى.", da: "الگلاساج كيتكبّ ف 35 درجة، قبّة بقبّة." } },
  { at: "08:30", text: { en: "Every piece is on its plinth and the doors open.", fr: "Chaque pièce est sur son socle et les portes ouvrent.", ar: "كل قطعة على قاعدتها، وتُفتح الأبواب.", da: "كل قطعة فوق القاعدة ديالها، والبيبان كيتحلّو." } },
  { at: "19:30", text: { en: "What is left goes to a shelter on rue de Sèvres. Nothing is kept for tomorrow.", fr: "Ce qui reste part pour un foyer rue de Sèvres. Rien n’est gardé pour le lendemain.", ar: "ما يتبقّى يذهب إلى مأوى في شارع دو سيفر. لا يُحفظ شيء للغد.", da: "اللي بقا كيمشي لدار ديال الإيواء ف زنقة دو سيڤر. والو ما كيتخبّى لغدّا." } },
];

/* ---------- the three days of a Couronne: a real sequence ---------- */
export const MAKING: { day: Tx; title: Tx; text: Tx }[] = [
  {
    day: { en: "Day one", fr: "Premier jour", ar: "اليوم الأول", da: "النهار اللول" },
    title: { en: "Sponge and heart", fr: "Biscuit et cœur", ar: "الإسفنج والقلب", da: "البيسكوي والقلب" },
    text: { en: "Pistachio sponge is baked in sheets and cut to rings. The raspberry heart is set in a mould and frozen overnight.", fr: "Le biscuit pistache cuit en plaques puis se découpe en cercles. Le cœur framboise prend en moule et passe la nuit au froid.", ar: "يُخبز إسفنج الفستق في صفائح ثم يُقطع حلقات. ويُصبّ قلب التوت في قالب ويُجمّد طوال الليل.", da: "البيسكوي بالفستق كيطيب ف صفايح ومن بعد كيتقطع دواير. وقلب الفرامبواز كيتحط ف القالب وكيبات ف الفريزر." },
  },
  {
    day: { en: "Day two", fr: "Deuxième jour", ar: "اليوم الثاني", da: "النهار التاني" },
    title: { en: "Mousse and mould", fr: "Mousse et moule", ar: "الموس والقالب", da: "الموس والقالب" },
    text: { en: "Vanilla mousse is folded by hand, piped into the domes, the heart pressed in, the sponge laid on top. Another night at −30 °C.", fr: "La mousse vanille est montée à la main, pochée dans les dômes, le cœur enfoncé, le biscuit posé dessus. Encore une nuit à −30 °C.", ar: "يُخفق موس الفانيليا يدويًا، ويُصبّ في القباب، ويُغرس القلب، ويوضع الإسفنج فوقه. ثم ليلة أخرى على 30 درجة تحت الصفر.", da: "موس الفانيلا كيتخدم باليد، كيتعمّر ف القباب، كيتغرس فيه القلب، والبيسكوي كيتحط الفوق. وليلة أخرى ف 30 تحت الصفر." },
  },
  {
    day: { en: "Day three", fr: "Troisième jour", ar: "اليوم الثالث", da: "النهار التالت" },
    title: { en: "Glaze and leaf", fr: "Glaçage et feuille d’or", ar: "التلبيسة وورق الذهب", da: "الگلاساج وورقة الذهب" },
    text: { en: "The frozen dome meets the glaze at 35 °C and comes out a mirror. Seven raspberries, seven flecks of gold, laid with tweezers.", fr: "Le dôme gelé rencontre le glaçage à 35 °C et en ressort miroir. Sept framboises, sept éclats d’or, posés à la pince.", ar: "تلتقي القبّة المجمّدة بالتلبيسة على 35 درجة فتخرج كالمرآة. سبع حبّات توت وسبع رقائق ذهب، تُوضع بالملقط.", da: "القبّة المجمّدة كتلاقى مع الگلاساج ف 35 درجة وكتخرج بحال المراية. سبعة ديال الفرامبواز وسبعة د الطرافات ديال الذهب، كيتحطّو بالپانس." },
  },
];

export const FAQ: [Tx, Tx][] = [
  [
    { en: "How long do macarons keep?", fr: "Combien de temps se gardent les macarons ?", ar: "كم تدوم الماكرون؟", da: "شحال كيقدّو يتخبّاو الماكرون؟" },
    { en: "Four days in the fridge, in their box. Take them out twenty minutes before eating; cold ganache tastes of nothing.", fr: "Quatre jours au réfrigérateur, dans leur boîte. Sortez-les vingt minutes avant de les manger : une ganache froide n’a pas de goût.", ar: "أربعة أيام في الثلاجة داخل علبتها. أخرجها قبل الأكل بعشرين دقيقة، فالغاناش البارد بلا طعم.", da: "ربعة إيام ف الفريجيدير ف العلبة ديالهم. خرّجهم عشرين دقيقة قبل ما تاكلهم، حيت الغاناش البارد ما فيه حتى بنة." },
  ],
  [
    { en: "Do you deliver?", fr: "Livrez-vous ?", ar: "هل توصلون الطلبات؟", da: "واش كتوصلو؟" },
    { en: `By courier within Paris and the first ring of suburbs, in a chilled case, €${COURIER}, free from €${FREE_COURIER_FROM}. Celebration cakes over 30 servings are delivered and set up by two of us.`, fr: `Par coursier dans Paris et la petite couronne, en caisse réfrigérée, ${COURIER} €, offert dès ${FREE_COURIER_FROM} €. Les gâteaux de plus de 30 parts sont livrés et dressés par deux d’entre nous.`, ar: `بواسطة ساعٍ داخل باريس والضواحي القريبة، في صندوق مبرّد، مقابل ${COURIER} يورو، ومجانًا ابتداءً من ${FREE_COURIER_FROM} يورو. كعكات الاحتفال التي تزيد على 30 حصة يوصلها ويركّبها اثنان منّا.`, da: `بالكورسيي داخل باريس والضواحي القريبة، ف صندوق بارد، ب ${COURIER} أورو، وفابور من ${FREE_COURIER_FROM} أورو. الگاطوات ديال الحفلات اللي فوق 30 طرف كيوصلوهم ويركبوهم جوج منّا.` },
  ],
  [
    { en: "What about allergies?", fr: "Et les allergies ?", ar: "ماذا عن الحساسية؟", da: "والحساسية؟" },
    { en: "Almonds, pistachios and hazelnuts are in the air of the kitchen every day, along with eggs, milk and gluten. We cannot promise any piece is free of them. Every label in the salon lists what is inside.", fr: "Amandes, pistaches et noisettes sont dans l’air de la cuisine chaque jour, avec les œufs, le lait et le gluten. Nous ne pouvons garantir aucune pièce exempte. Chaque étiquette du salon indique la composition.", ar: "اللوز والفستق والبندق حاضرة في هواء المطبخ كل يوم، مع البيض والحليب والغلوتين. لا يمكننا أن نضمن خلوّ أي قطعة منها. كل بطاقة في الصالون تذكر المكوّنات.", da: "اللوز والفستق والبوندق كاينين ف الهوا ديال الكوزينة كل نهار، مع البيض والحليب والگلوتين. ما نقدروش نضمنو حتى قطعة خاوية منهم. كل بطاقة ف الصالون فيها شنو داخلها." },
  ],
  [
    { en: "Can I change a cake order?", fr: "Puis-je modifier une commande de gâteau ?", ar: "هل يمكنني تعديل طلب كعكة؟", da: "واش نقدر نبدّل طلبية ديال گاطو؟" },
    { en: "Until the day before the mousse is made: two days ahead for La Couronne and Strata, five days for Grand Cérémonie. Ring the salon with your reference.", fr: "Jusqu’à la veille du montage de la mousse : deux jours avant pour La Couronne et Strata, cinq jours pour Grand Cérémonie. Appelez le salon avec votre référence.", ar: "حتى اليوم السابق لتحضير الموس: قبل يومين لـ La Couronne وStrata، وقبل خمسة أيام لـ Grand Cérémonie. اتصل بالصالون ومعك رقم المرجع.", da: "حتى للنهار اللي قبل ما يتصاوب الموس: يومين قبل ل La Couronne و Strata، وخمسة إيام ل Grand Cérémonie. عيّط للصالون ومعاك المرجع." },
  ],
];

/** The first day an order with this much notice can be collected: never a Monday, the salon is closed. */
export function earliest(lead: number, from = new Date()): string {
  const d = new Date(Date.UTC(from.getUTCFullYear(), from.getUTCMonth(), from.getUTCDate()));
  d.setUTCDate(d.getUTCDate() + Math.max(1, lead));
  while (d.getUTCDay() === 1) d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}
export const isMonday = (iso: string) => new Date(`${iso}T12:00:00Z`).getUTCDay() === 1;

/** Names used in the header, footer and page heads. */
export const COPY = {
  home: { en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" },
  collection: { en: "The collection", fr: "La collection", ar: "المجموعة", da: "المجموعة" },
  box: { en: "Build a box", fr: "Composer un écrin", ar: "ركّب علبتك", da: "ركّب العلبة ديالك" },
  cakes: { en: "Celebration cakes", fr: "Gâteaux de fête", ar: "كعكات الاحتفال", da: "گاطوات الحفلات" },
  salon: { en: "The salon", fr: "Le salon", ar: "الصالون", da: "الصالون" },
  bag: { en: "Bag", fr: "Panier", ar: "السلة", da: "القفة" },
} satisfies Record<string, Tx>;
