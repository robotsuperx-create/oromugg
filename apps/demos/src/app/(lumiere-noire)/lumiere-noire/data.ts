import type { Tx } from "@/kit/i18n/core";

export const BASE = "/lumiere-noire";
export const NAME = "Lumière Noire";
export const ADDRESS = "23 rue Saint-Gilles, 75003 Paris, France";
export const PHONE = "+33 1 42 71 08 30";
export const EMAIL = "salle@lumierenoire.example";

/**
 * The campaign stills and the hero loop live under /studio/lumiere-noire/. Until they are in place
 * every still renders as a quiet tone block of the same proportions, so the layout never jumps.
 */
export const ASSETS = true;
/** The hero loop (h01.mp4 and h01.webm, 5 s, poster s01). */
export const VIDEO = true;
export const STUDIO = "/studio/lumiere-noire";
export type StillId = "s01" | "s02" | "s03" | "s04" | "s05" | "s06" | "s07" | "s08" | "s09" | "s10";
/** Width and height of each still's large file (at most 2400 px wide), for the aspect ratio, the img attributes and srcset. */
export const STILLS: Record<StillId, { w: number; h: number; tone: "night" | "day"; alt: Tx }> = {
  s01: { w: 2400, h: 1340, tone: "night", alt: { en: "The Sérum Monolithe, a black glass column, cut by a blade of daylight in a dark plaster room", fr: "Le Sérum Monolithe, une colonne de verre noir, traversé par une lame de lumière dans une pièce de plâtre sombre", ar: "سيروم مونوليت، عمود من الزجاج الأسود، يشقّه شعاع ضوء في غرفة جصّية معتمة", da: "سيروم مونوليت، عمود ديال الزاج الكحل، كيقسمو شعاع ديال الضو ف بيت ديال الجبس مظلمة" } },
  s02: { w: 2400, h: 1018, tone: "day", alt: { en: "Pearl-white cream sculpted into dunes, with a black fluted jar small on the far ridge", fr: "Une crème blanc nacré sculptée en dunes, avec un pot noir cannelé minuscule sur la crête lointaine", ar: "كريم أبيض لؤلؤي منحوت على هيئة كثبان، وعلبة سوداء مضلّعة صغيرة على الحافة البعيدة", da: "كريمة بيضا بحال اللولو منحوتة بحال الكثبان، وعلبة كحلة مضلّعة صغيورة فالقنة البعيدة" } },
  s03: { w: 1856, h: 2304, tone: "day", alt: { en: "The Crème Architecte jar open on a plaster plinth, a peak of cream rising from it", fr: "Le pot de Crème Architecte ouvert sur un socle de plâtre, un pic de crème s’en élève", ar: "علبة كريم أركيتكت مفتوحة على قاعدة من الجص، وتعلو منها قمّة من الكريم", da: "العلبة ديال كريم أركيتكت محلولة فوق قاعدة ديال الجبس، وطالعة منها قنّة ديال الكريمة" } },
  s04: { w: 1856, h: 2304, tone: "day", alt: { en: "The Rouge Interdit lipstick raised in its black hexagonal case, a long shadow on a plaster wall", fr: "Le rouge à lèvres Rouge Interdit déployé dans son étui hexagonal noir, une longue ombre sur un mur de plâtre", ar: "أحمر الشفاه روج إنتردي مرفوعًا في علبته السوداء السداسية، وظلّ طويل على جدار جصّي", da: "الروج ديال روج إنتردي طالع ف العلبة الكحلة ديالو بستة الجوانب، وظل طويل فوق حيط ديال الجبس" } },
  s05: { w: 2048, h: 2048, tone: "night", alt: { en: "A single drop of amber serum at the tip of a black glass pipette", fr: "Une seule goutte de sérum ambré au bout d’une pipette de verre noir", ar: "قطرة واحدة من السيروم الكهرماني على طرف قطّارة من الزجاج الأسود", da: "قطرة وحدة ديال السيروم بلون العنبر ف الراس ديال قطّارة ديال الزاج الكحل" } },
  s06: { w: 1792, h: 2400, tone: "night", alt: { en: "A face in profile, lips in deep red, a sheen of serum on the cheekbone in a blade of light", fr: "Un visage de profil, lèvres rouge profond, un voile de sérum sur la pommette dans une lame de lumière", ar: "وجه من الجانب، وشفاه بالأحمر الداكن، ولمعة سيروم على عظمة الخدّ في شعاع ضوء", da: "وجه من الجنب، الشفايف بالحمر الغامق، ولمعة ديال السيروم فوق عظم الخد ف شعاع ديال الضو" } },
  s07: { w: 2400, h: 1340, tone: "night", alt: { en: "The Eau Éclipse glass cube on black water inside a crown of splash", fr: "Le cube de verre Eau Éclipse sur une eau noire, dans une couronne d’éclaboussures", ar: "مكعّب أو إكليبس الزجاجي على ماء أسود وسط تاج من الرذاذ", da: "المكعب ديال أو إكليبس فوق ما كحل وسط تاج ديال الرشّ" } },
  s08: { w: 2048, h: 2048, tone: "night", alt: { en: "Three textures on black marble: a swipe of cream, a circle of serum and a block of red", fr: "Trois textures sur marbre noir : un trait de crème, un cercle de sérum et un bloc de rouge", ar: "ثلاثة قوامات على رخام أسود: مسحة كريم، ودائرة سيروم، ومستطيل أحمر", da: "تلاتة ديال القوامات فوق رخام كحل: مسحة ديال الكريمة، دويرة ديال السيروم، ومربع حمر" } },
  s09: { w: 2400, h: 1018, tone: "day", alt: { en: "A concrete hall with three black plinths, each holding one object in a shaft of daylight", fr: "Une halle de béton avec trois socles noirs, chacun portant un objet dans un rai de lumière", ar: "قاعة من الخرسانة فيها ثلاث قواعد سوداء، تحمل كلّ منها قطعة في عمود من ضوء النهار", da: "قاعة ديال البيطون فيها تلاتة ديال القواعد الكحلين، كل وحدة فوقها حاجة ف عمود ديال الضو" } },
  s10: { w: 1792, h: 2400, tone: "night", alt: { en: "The Sérum Monolithe in silhouette against a disc of white light, its window glowing gold", fr: "Le Sérum Monolithe en silhouette devant un disque de lumière blanche, sa fenêtre dorée allumée", ar: "سيروم مونوليت كظلّ أمام قرص من الضوء الأبيض، ونافذته تتوهّج ذهبًا", da: "سيروم مونوليت بحال خيال قدام قرص ديال الضو البيض، والشرجم ديالو كيشعل ذهبي" } },
};
export const still = (id: StillId, small = false) => (ASSETS ? `${STUDIO}/${id}${small ? "-sm" : ""}.webp` : null);
export const HERO_VIDEO = { mp4: `${STUDIO}/h01.mp4`, webm: `${STUDIO}/h01.webm` };

export type Code = "eclipse" | "architecte" | "monolithe" | "interdit";
export type Ritual = "am" | "pm";
export type Size = { id: string; label: Tx; price: number };
export type Product = {
  code: Code; name: string; kind: Tx; line: Tx; text: Tx; use: Tx; texture: Tx; vessel: Tx; dims: string; ritual: Ritual[]; still: StillId; sizes: Size[];
};

export const PRODUCTS: Product[] = [
  {
    code: "eclipse", name: "Eau Éclipse", still: "s07", ritual: ["am", "pm"], dims: "7 × 7 × 9.5 cm",
    kind: { en: "Cleansing gel", fr: "Gel nettoyant", ar: "جل منظّف", da: "جيل منظّف" },
    line: { en: "A clear gel that turns to water on the skin.", fr: "Un gel clair qui devient eau sur la peau.", ar: "جل شفّاف يصير ماءً على البشرة.", da: "جيل شفاف كيولّي ما فوق البشرة." },
    text: {
      en: "One pump on wet hands, forty seconds, then rinse. It lifts the day and the make-up without the tight feeling afterwards, so nothing has to be put back.",
      fr: "Une pression sur les mains mouillées, quarante secondes, puis rincer. Il enlève la journée et le maquillage sans tiraillement, rien n’est à remettre ensuite.",
      ar: "ضغطة واحدة على يدين مبلّلتين، أربعون ثانية، ثم اشطف. يزيل أثر النهار والمكياج دون إحساس بالشدّ بعده، فلا شيء يحتاج أن يُعاد.",
      da: "ضغطة وحدة فيدين فازگين، ربعين ثانية، ومن بعد شلل. كيحيّد النهار والماكياج بلا ما تحس البشرة مزيّرة من بعد، وما خاصك تزيد والو.",
    },
    use: { en: "Morning and night", fr: "Matin et soir", ar: "صباحًا ومساءً", da: "الصباح والعشية" },
    texture: { en: "Clear gel, rinses to nothing", fr: "Gel limpide, se rince sans trace", ar: "جل صافٍ يُشطف دون أثر", da: "جيل صافي، كيتشلل بلا أثر" },
    vessel: { en: "Smoked glass cube, silver sphere pump", fr: "Cube de verre fumé, pompe sphère argent", ar: "مكعّب زجاج مدخّن، ومضخّة كروية فضّية", da: "مكعب ديال الزاج المدخّن، وبومبة بحال الكورة فضية" },
    sizes: [
      { id: "150", label: { en: "150 ml", fr: "150 ml", ar: "150 مل", da: "150 مل" }, price: 68 },
      { id: "refill", label: { en: "150 ml refill", fr: "Recharge 150 ml", ar: "عبوة تعبئة 150 مل", da: "تعبئة 150 مل" }, price: 52 },
    ],
  },
  {
    code: "architecte", name: "Crème Architecte", still: "s03", ritual: ["am", "pm"], dims: "Ø 8 × 6 cm",
    kind: { en: "Day cream", fr: "Crème de jour", ar: "كريم النهار", da: "كريمة النهار" },
    line: { en: "A cream that holds its shape until it touches skin.", fr: "Une crème qui garde sa forme jusqu’à toucher la peau.", ar: "كريم يحافظ على شكله إلى أن يلمس البشرة.", da: "كريمة كتحافظ على الشكل ديالها حتى كتقيس البشرة." },
    text: {
      en: "Whipped slowly and left to set for a night, so it stands in a peak on the spatula and melts only at skin temperature. Ceramides and squalane, for skin that has to face the city.",
      fr: "Fouettée lentement et laissée prendre une nuit : elle tient en pic sur la spatule et ne fond qu’à la température de la peau. Céramides et squalane, pour une peau qui affronte la ville.",
      ar: "يُخفق ببطء ويُترك ليتماسك ليلة كاملة، فيقف قمّةً على الملعقة ولا يذوب إلا بحرارة البشرة. سيراميدات وسكوالان، لبشرة تواجه المدينة.",
      da: "كتتخفق بشوية وكتبات تجمد ليلة كاملة، داكشي علاش كتوقف بحال القنة فالملعقة وما كتدوب غير بالسخانة ديال البشرة. سيراميد وسكوالان، لبشرة كتواجه المدينة.",
    },
    use: { en: "Morning, and at night for dry skin", fr: "Le matin, et le soir pour les peaux sèches", ar: "صباحًا، ومساءً للبشرة الجافة", da: "الصباح، والعشية للبشرة الناشفة" },
    texture: { en: "Whipped balm, satin finish", fr: "Baume fouetté, fini satiné", ar: "بلسم مخفوق بلمسة ساتان", da: "بلسم مخفوق، لمسة ساتان" },
    vessel: { en: "Fluted black ceramic, brushed silver lid", fr: "Céramique noire cannelée, couvercle argent brossé", ar: "خزف أسود مضلّع، وغطاء فضّي مصقول", da: "فخار كحل مضلّع، وغطا فضي مصقول" },
    sizes: [
      { id: "50", label: { en: "50 ml", fr: "50 ml", ar: "50 مل", da: "50 مل" }, price: 210 },
      { id: "refill", label: { en: "50 ml refill pod", fr: "Recharge 50 ml", ar: "كبسولة تعبئة 50 مل", da: "كبسولة تعبئة 50 مل" }, price: 160 },
    ],
  },
  {
    code: "monolithe", name: "Sérum Monolithe", still: "s01", ritual: ["pm"], dims: "4 × 4 × 15 cm",
    kind: { en: "Night serum", fr: "Sérum de nuit", ar: "سيروم الليل", da: "سيروم الليل" },
    line: { en: "Three drops at night, pressed in, never rubbed.", fr: "Trois gouttes le soir, pressées, jamais frottées.", ar: "ثلاث قطرات في الليل، تُضغط ولا تُفرك.", da: "تلاتة ديال القطرات فالليل، كتضغط عليهم، عمرك ما تحكّهم." },
    text: {
      en: "An amber oil-serum with retinal and bakuchiol in balance, for the hours when skin repairs itself. The hairline window in the black glass shows exactly how much is left.",
      fr: "Un sérum-huile ambré qui équilibre rétinal et bakuchiol, pour les heures où la peau se répare. La fenêtre fine dans le verre noir montre exactement ce qu’il reste.",
      ar: "سيروم زيتي كهرماني يوازن بين الريتينال والباكوتشيول، للساعات التي تُصلح فيها البشرة نفسها. والنافذة الرفيعة في الزجاج الأسود تُظهر بالضبط ما تبقّى.",
      da: "سيروم زيتي بلون العنبر، فيه الريتينال والباكوتشيول بالميزان، للسوايع اللي كتصلح فيهم البشرة راسها. والشرجم الرقيق فالزاج الكحل كيبيّن ليك بالضبط شحال بقا.",
    },
    use: { en: "Night only", fr: "Le soir uniquement", ar: "ليلًا فقط", da: "غير فالليل" },
    texture: { en: "Amber oil-serum, absorbs in a minute", fr: "Sérum-huile ambré, absorbé en une minute", ar: "سيروم زيتي كهرماني، يُمتصّ في دقيقة", da: "سيروم زيتي بلون العنبر، كيتشرب ف دقيقة" },
    vessel: { en: "Black glass monolith, stepped cap, pipette", fr: "Monolithe de verre noir, bouchon à gradins, pipette", ar: "عمود من الزجاج الأسود، وغطاء مدرّج، وقطّارة", da: "عمود ديال الزاج الكحل، غطا بالدروج، وقطّارة" },
    sizes: [
      { id: "30", label: { en: "30 ml", fr: "30 ml", ar: "30 مل", da: "30 مل" }, price: 280 },
      { id: "50", label: { en: "50 ml", fr: "50 ml", ar: "50 مل", da: "50 مل" }, price: 420 },
    ],
  },
  {
    code: "interdit", name: "Rouge Interdit", still: "s04", ritual: ["am"], dims: "2.2 × 2.2 × 8 cm",
    kind: { en: "Lipstick", fr: "Rouge à lèvres", ar: "أحمر شفاه", da: "روج" },
    line: { en: "Six reds, carved to a single bevel.", fr: "Six rouges, taillés en un seul biseau.", ar: "ستّة ألوان حمراء، منحوتة بحافّة مائلة واحدة.", da: "ستة ديال الحمورية، منحوتين بحافة مايلة وحدة." },
    text: {
      en: "A satin lacquer that keeps its colour through a dinner and leaves the lips soft. The bullet is cut by hand to one sharp facet, so the first line you draw is already clean.",
      fr: "Une laque satinée qui tient sa couleur tout un dîner et laisse les lèvres souples. Le raisin est taillé à la main en une facette nette : le premier trait est déjà précis.",
      ar: "لكّ ساتاني يحفظ لونه طوال عشاء ويترك الشفاه ناعمة. يُنحت الإصبع يدويًا بحافّة واحدة حادّة، فيكون أول خطّ ترسمينه نظيفًا.",
      da: "لاك ساتان كيبقى اللون ديالو عشا كامل وكيخلّي الشفايف رطبين. الراس ديالو كيتنحت باليد بحافة وحدة حادّة، داكشي علاش أول خط كترسميه كيجي نقي.",
    },
    use: { en: "Whenever you choose", fr: "Quand vous le décidez", ar: "متى شئتِ", da: "وقتما بغيتي" },
    texture: { en: "Satin lacquer, soft wear", fr: "Laque satinée, tenue souple", ar: "لكّ ساتاني، ثبات ناعم", da: "لاك ساتان، ثبات رطب" },
    vessel: { en: "Black lacquer hexagon, silver ring", fr: "Hexagone laqué noir, bague argent", ar: "سداسيّ بلكّ أسود، وحلقة فضّية", da: "ستة الجوانب بلاك كحل، وخاتم فضي" },
    sizes: [
      { id: "case", label: { en: "In its case, 3.5 g", fr: "Dans son étui, 3,5 g", ar: "في علبته، 3.5 غ", da: "ف العلبة ديالو، 3.5 غ" }, price: 62 },
      { id: "refill", label: { en: "Refill bullet, 3.5 g", fr: "Recharge, 3,5 g", ar: "إصبع تعبئة، 3.5 غ", da: "تعبئة، 3.5 غ" }, price: 44 },
    ],
  },
];
export const product = (c: string) => PRODUCTS.find((p) => p.code === c);

export type Shade = { id: string; name: string; hex: string; note: Tx };
export const SHADES: Shade[] = [
  { id: "interdit", name: "Interdit", hex: "#B5121B", note: { en: "The house red. Blue enough to make teeth look whiter.", fr: "Le rouge de la maison. Assez bleuté pour blanchir le sourire.", ar: "أحمر الدار. يميل إلى الأزرق بما يكفي ليُظهر الأسنان أكثر بياضًا.", da: "الحمر ديال الدار. فيه شوية ديال الزرقة كتبيّن السنان بيضين كثر." } },
  { id: "fievre", name: "Fièvre", hex: "#D3222E", note: { en: "Brighter, almost orange in daylight.", fr: "Plus vif, presque orangé à la lumière du jour.", ar: "أكثر إشراقًا، يكاد يكون برتقاليًا في ضوء النهار.", da: "ضاوي كثر، قريب للليموني فضو النهار." } },
  { id: "brique", name: "Brique", hex: "#8F2E22", note: { en: "A brick red with brown in it, for every day.", fr: "Un rouge brique teinté de brun, pour tous les jours.", ar: "أحمر آجرّي فيه لمسة بنّية، لكل يوم.", da: "حمر بحال الياجور فيه شوية ديال القهوي، لكل نهار." } },
  { id: "basalte", name: "Basalte", hex: "#5E1518", note: { en: "Deep and quiet, like wine in a dark glass.", fr: "Profond et calme, comme du vin dans un verre sombre.", ar: "عميق وهادئ، كالنبيذ في كأس داكنة.", da: "غامق وهادي، بحال العنب الغامق ف كاس مظلم." } },
  { id: "ombre", name: "Ombre", hex: "#33101A", note: { en: "Nearly black. Red only where the light lands.", fr: "Presque noir. Rouge seulement là où tombe la lumière.", ar: "يكاد يكون أسود. أحمر فقط حيث يسقط الضوء.", da: "قريب للكحل. حمر غير فين كيطيح الضو." } },
  { id: "chair", name: "Chair", hex: "#B37466", note: { en: "The colour of lips, one shade deeper.", fr: "La couleur des lèvres, un ton plus profond.", ar: "لون الشفاه نفسه، بدرجة أعمق.", da: "اللون ديال الشفايف، بدرجة غامقة شوية." } },
];
export const shade = (id?: string) => SHADES.find((s) => s.id === id);

/** The skin diagnostic: five questions. Answers are stored as codes; the routine is built from them in routine(). */
export type Answers = { feel?: "tight" | "calm" | "centre" | "shine"; aims: string[]; react?: "rarely" | "sometimes" | "often"; days?: "city" | "sun" | "travel" | "cold"; minutes?: "2" | "5" | "10" };
export const QUESTIONS: { id: keyof Answers; ask: Tx; hint?: Tx; multi?: number; options: { id: string; say: Tx }[] }[] = [
  {
    id: "feel",
    ask: { en: "By midday, how does your skin feel?", fr: "À midi, comment se sent votre peau ?", ar: "عند الظهيرة، كيف تشعر بشرتك؟", da: "مع الطناش، كيفاش كتحس البشرة ديالك؟" },
    options: [
      { id: "tight", say: { en: "Tight, a little rough", fr: "Tiraillée, un peu rêche", ar: "مشدودة، وخشنة قليلًا", da: "مزيّرة، وخشينة شوية" } },
      { id: "calm", say: { en: "Comfortable, nothing to report", fr: "Confortable, rien à signaler", ar: "مريحة، لا شيء يُذكر", da: "مرتاحة، والو" } },
      { id: "centre", say: { en: "Shiny down the centre only", fr: "Brillante au centre seulement", ar: "لامعة في المنتصف فقط", da: "كتلمع غير فالوسط" } },
      { id: "shine", say: { en: "Shiny almost everywhere", fr: "Brillante presque partout", ar: "لامعة في كل مكان تقريبًا", da: "كتلمع تقريبا فكل بلاصة" } },
    ],
  },
  {
    id: "aims", multi: 2,
    ask: { en: "What would you change first?", fr: "Que changeriez-vous d’abord ?", ar: "ما الذي تودّ تغييره أولًا؟", da: "شنو بغيتي تبدّل هو اللول؟" },
    hint: { en: "Choose up to two.", fr: "Deux choix au plus.", ar: "اختر اثنين على الأكثر.", da: "ختار جوج على الأكثر." },
    options: [
      { id: "dull", say: { en: "Dullness", fr: "Le teint terne", ar: "البهتان", da: "البشرة باهتة" } },
      { id: "lines", say: { en: "Fine lines", fr: "Les ridules", ar: "الخطوط الدقيقة", da: "التجاعيد الصغار" } },
      { id: "tone", say: { en: "Uneven tone", fr: "Le teint irrégulier", ar: "تفاوت اللون", da: "اللون ماشي متساوي" } },
      { id: "red", say: { en: "Redness", fr: "Les rougeurs", ar: "الاحمرار", da: "الحمورية" } },
      { id: "pores", say: { en: "Visible pores", fr: "Les pores visibles", ar: "المسام الظاهرة", da: "المسام باينين" } },
      { id: "thirst", say: { en: "Thirst, even when oily", fr: "La soif, même grasse", ar: "العطش، حتى مع الدهون", da: "العطش، واخا تكون دهنية" } },
    ],
  },
  {
    id: "react",
    ask: { en: "When you try something new, your skin…", fr: "Quand vous essayez un nouveau produit, votre peau…", ar: "حين تجرّب منتجًا جديدًا، بشرتك…", da: "ملي كتجرّب شي حاجة جديدة، البشرة ديالك…" },
    options: [
      { id: "rarely", say: { en: "Rarely notices", fr: "Ne remarque presque rien", ar: "نادرًا ما تتأثّر", da: "قليل فين كتتأثّر" } },
      { id: "sometimes", say: { en: "Sometimes stings for a minute", fr: "Picote parfois une minute", ar: "تلسع أحيانًا لدقيقة", da: "مرة مرة كتقرص شي دقيقة" } },
      { id: "often", say: { en: "Often turns red or itches", fr: "Rougit ou démange souvent", ar: "تحمرّ أو تحكّ غالبًا", da: "بزاف ديال المرات كتحمار ولا كتحك" } },
    ],
  },
  {
    id: "days",
    ask: { en: "Where do your days happen?", fr: "Où se passent vos journées ?", ar: "أين تمضي أيامك؟", da: "فين كدوّز النهار ديالك؟" },
    options: [
      { id: "city", say: { en: "Indoors, in a city", fr: "À l’intérieur, en ville", ar: "في الداخل، في مدينة", da: "داخل، ف المدينة" } },
      { id: "sun", say: { en: "Outside, in the sun", fr: "Dehors, au soleil", ar: "في الخارج، تحت الشمس", da: "برّا، تحت الشمس" } },
      { id: "travel", say: { en: "In planes and air conditioning", fr: "En avion et à la climatisation", ar: "في الطائرات والتكييف", da: "ف الطيارات والكليماتيزور" } },
      { id: "cold", say: { en: "In cold, dry air", fr: "Dans un air froid et sec", ar: "في هواء بارد وجافّ", da: "ف البرد والهوا الناشف" } },
    ],
  },
  {
    id: "minutes",
    ask: { en: "How long do you give your skin at night?", fr: "Combien de temps donnez-vous à votre peau le soir ?", ar: "كم من الوقت تمنح بشرتك ليلًا؟", da: "شحال ديال الوقت كتعطي للبشرة ديالك فالليل؟" },
    options: [
      { id: "2", say: { en: "Two minutes", fr: "Deux minutes", ar: "دقيقتان", da: "جوج دقايق" } },
      { id: "5", say: { en: "Five minutes", fr: "Cinq minutes", ar: "خمس دقائق", da: "خمس دقايق" } },
      { id: "10", say: { en: "Ten, it is my time", fr: "Dix, c’est mon moment", ar: "عشر، إنه وقتي", da: "عشرة، هادا هو الوقت ديالي" } },
    ],
  },
];

export type Step = { code: Code; size: string; how: Tx };
export type Routine = { profile: Tx[]; am: Step[]; pm: Step[]; notes: Tx[] };

/** Turns the five answers into a morning and an evening, each step with a dose. Plain rules, written down so a person could check them. */
export function routine(a: Answers): Routine {
  const dry = a.feel === "tight" || a.days === "cold" || a.days === "travel";
  const oily = a.feel === "shine";
  const sensitive = a.react === "often";
  const long = a.minutes === "10";
  const profile: Tx[] = [
    ({
      tight: { en: "Dry", fr: "Sèche", ar: "جافّة", da: "ناشفة" },
      calm: { en: "Balanced", fr: "Équilibrée", ar: "متوازنة", da: "متوازنة" },
      centre: { en: "Combination", fr: "Mixte", ar: "مختلطة", da: "مختلطة" },
      shine: { en: "Oily", fr: "Grasse", ar: "دهنية", da: "دهنية" },
    } as const)[a.feel ?? "calm"],
    ({
      rarely: { en: "resilient", fr: "résistante", ar: "متحمّلة", da: "صحيحة" },
      sometimes: { en: "reactive at times", fr: "parfois réactive", ar: "متحسّسة أحيانًا", da: "مرة مرة كتحساس" },
      often: { en: "sensitive", fr: "sensible", ar: "حسّاسة", da: "حساسة" },
    } as const)[a.react ?? "rarely"],
    ({
      city: { en: "city days", fr: "journées en ville", ar: "أيام المدينة", da: "نهارات المدينة" },
      sun: { en: "sun days", fr: "journées au soleil", ar: "أيام الشمس", da: "نهارات الشمس" },
      travel: { en: "travel days", fr: "journées en voyage", ar: "أيام السفر", da: "نهارات السفر" },
      cold: { en: "cold days", fr: "journées froides", ar: "أيام البرد", da: "نهارات البرد" },
    } as const)[a.days ?? "city"],
  ];
  const am: Step[] = [
    { code: "eclipse", size: "150", how: { en: "One pump on wet hands, forty seconds, rinse cool.", fr: "Une pression sur mains mouillées, quarante secondes, rincer à l’eau fraîche.", ar: "ضغطة على يدين مبلّلتين، أربعون ثانية، ثم اشطف بماء بارد.", da: "ضغطة فيدين فازگين، ربعين ثانية، وشلل بالما البارد." } },
    oily
      ? { code: "architecte", size: "50", how: { en: "Half a pea, pressed onto the cheeks only.", fr: "Une demi-noisette, pressée sur les joues seulement.", ar: "نصف حبّة بازلاء، تُضغط على الخدّين فقط.", da: "نص حبة ديال الجلبانة، فوق الخدود بوحدهم." } }
      : { code: "architecte", size: "50", how: { en: "A pea, warmed between the fingers, pressed outward from the nose.", fr: "Une noisette, réchauffée entre les doigts, pressée du nez vers l’extérieur.", ar: "حبّة بازلاء، تُدفّأ بين الأصابع وتُضغط من الأنف إلى الخارج.", da: "حبة ديال الجلبانة، سخّنها بين الصبوعة وضغطها من النيف لبرّا." } },
  ];
  const pm: Step[] = [
    long
      ? { code: "eclipse", size: "150", how: { en: "Twice: the first to lift make-up, the second for the skin.", fr: "Deux fois : la première pour le maquillage, la seconde pour la peau.", ar: "مرّتان: الأولى لإزالة المكياج، والثانية للبشرة.", da: "جوج مرات: اللولة للماكياج، والتانية للبشرة." } }
      : { code: "eclipse", size: "150", how: { en: "One pump, forty seconds, rinse.", fr: "Une pression, quarante secondes, rincer.", ar: "ضغطة واحدة، أربعون ثانية، ثم اشطف.", da: "ضغطة وحدة، ربعين ثانية، وشلل." } },
    sensitive
      ? { code: "monolithe", size: "30", how: { en: "Two drops, every other night for the first two weeks, then three.", fr: "Deux gouttes, un soir sur deux pendant deux semaines, puis trois.", ar: "قطرتان، ليلة بعد ليلة في الأسبوعين الأوّلين، ثم ثلاث.", da: "جوج قطرات، ليلة إيه وليلة لا ف أول سيمانتين، ومن بعد تلاتة." } }
      : { code: "monolithe", size: long ? "50" : "30", how: { en: "Three drops, pressed in with flat palms, never rubbed.", fr: "Trois gouttes, pressées à plat avec les paumes, jamais frottées.", ar: "ثلاث قطرات، تُضغط براحتي اليدين، دون فرك.", da: "تلاتة ديال القطرات، ضغطهم بكف اليد، بلا حكّان." } },
  ];
  if (dry) pm.push({ code: "architecte", size: "50", how: { en: "A thin veil over the serum, only where skin feels tight.", fr: "Un voile fin sur le sérum, seulement là où la peau tire.", ar: "طبقة رقيقة فوق السيروم، حيث تشعر البشرة بالشدّ فقط.", da: "طبقة رقيقة فوق السيروم، غير فين كتحس البشرة مزيّرة." } });

  const notes: Tx[] = [];
  if (a.days === "sun") notes.push({ en: "Your days are in the sun: finish every morning with a mineral sunscreen of SPF 50. We do not make one; any good pharmacy does.", fr: "Vos journées sont au soleil : terminez chaque matin par un écran minéral SPF 50. Nous n’en fabriquons pas ; une bonne pharmacie en a.", ar: "أيامك تحت الشمس: أنهِ كل صباح بواقٍ معدني من الشمس بعامل 50. لا نصنعه نحن، وتجده في أي صيدلية جيدة.", da: "النهار ديالك تحت الشمس: سالي كل صباح بكريمة واقية معدنية SPF 50. حنا ما كنصاوبوهاش، كاينة ف أي فرماصيان مزيانة." });
  if (sensitive) notes.push({ en: "Your skin reacts often: try the serum on the inside of the arm for two nights before the face.", fr: "Votre peau réagit souvent : essayez le sérum deux soirs à l’intérieur du bras avant le visage.", ar: "بشرتك تتفاعل كثيرًا: جرّب السيروم على باطن الذراع ليلتين قبل الوجه.", da: "البشرة ديالك كتتفاعل بزاف: جرّب السيروم فالداخل ديال الدراع جوج ليالي قبل الوجه." });
  if (a.aims.includes("red")) notes.push({ en: "Redness that lasts, burns or spreads is worth showing to a dermatologist; a routine cannot judge that.", fr: "Des rougeurs qui durent, brûlent ou s’étendent méritent l’avis d’un dermatologue ; une routine ne peut pas en juger.", ar: "الاحمرار الذي يدوم أو يحرق أو ينتشر يستحقّ أن يراه طبيب جلدية؛ فالروتين لا يستطيع الحكم عليه.", da: "الحمورية اللي كتطوّل، كتحرق ولا كتنتاشر خاصها طبيب ديال الجلد؛ الروتين ما يقدرش يحكم عليها." });
  if (a.aims.includes("lines") || a.aims.includes("tone")) notes.push({ en: "Lines and tone answer to the serum slowly: give it eight weeks before you judge it.", fr: "Ridules et teint répondent lentement au sérum : laissez-lui huit semaines avant de juger.", ar: "الخطوط ولون البشرة يستجيبان للسيروم ببطء: امنحه ثمانية أسابيع قبل أن تحكم عليه.", da: "التجاعيد واللون كيتجاوبو مع السيروم بشوية: عطيه تمنية ديال السيمانات قبل ما تحكم." });
  if (a.aims.includes("pores") || oily) notes.push({ en: "For pores and shine, less cream is more: the half-pea dose is enough.", fr: "Pour les pores et la brillance, moins de crème vaut mieux : la demi-noisette suffit.", ar: "للمسام واللمعان، القليل من الكريم أفضل: نصف حبّة البازلاء يكفي.", da: "للمسام واللمعان، شوية ديال الكريمة حسن: نص حبة كافية." });
  if (a.aims.includes("thirst") || a.aims.includes("dull")) notes.push({ en: "Thirsty, dull skin often comes from over-cleansing: one cleanse in the morning, never two.", fr: "Une peau assoiffée et terne vient souvent d’un nettoyage excessif : un seul nettoyage le matin, jamais deux.", ar: "البشرة العطشى الباهتة تأتي غالبًا من الإفراط في التنظيف: تنظيف واحد في الصباح، لا اثنان أبدًا.", da: "البشرة العطشانة والباهتة كتجي غالبا من التنقية الزايدة: تنقية وحدة فالصباح، ماشي جوج." });
  return { profile, am, pm, notes };
}

export const HOURS: [Tx, string][] = [
  [{ en: "Tuesday to Saturday", fr: "Du mardi au samedi", ar: "من الثلاثاء إلى السبت", da: "من الثلاثاء للسبت" }, "11:00–19:00"],
  [{ en: "Sunday", fr: "Dimanche", ar: "الأحد", da: "الحد" }, "13:00–18:00"],
  [{ en: "Monday", fr: "Lundi", ar: "الاثنين", da: "التنين" }, "—"],
];

export const READINGS: { id: string; name: Tx; mins: number; text: Tx }[] = [
  { id: "reading", mins: 45, name: { en: "Skin reading", fr: "Lecture de peau", ar: "قراءة البشرة", da: "قراية البشرة" }, text: { en: "Your skin under raking light, a routine written down for you, samples of everything in it.", fr: "Votre peau sous une lumière rasante, une routine écrite pour vous, des échantillons de chaque produit.", ar: "بشرتك تحت ضوء مائل، وروتين مكتوب لك، وعيّنات من كل ما فيه.", da: "البشرة ديالك تحت ضو مايل، روتين مكتوب ليك، وعينات من كلشي فيه." } },
  { id: "rouge", mins: 20, name: { en: "Rouge fitting", fr: "Essayage du rouge", ar: "تجربة الأحمر", da: "تجربة الروج" }, text: { en: "The six reds on your lips, in daylight and in the dark room, and the one that is yours.", fr: "Les six rouges sur vos lèvres, à la lumière du jour et dans la salle noire, et celui qui est le vôtre.", ar: "الألوان الحمراء الستّة على شفتيك، في ضوء النهار وفي الغرفة المعتمة، واللون الذي يناسبك.", da: "الستة ديال الحمورية فوق الشفايف ديالك، فضو النهار وفالبيت المظلمة، واللي ديالك." } },
  { id: "refill", mins: 10, name: { en: "Refill at the counter", fr: "Recharge au comptoir", ar: "التعبئة عند الكاونتر", da: "التعبئة فالكونطوار" }, text: { en: "Bring the cube, the jar or the case; we refill and polish it while you wait.", fr: "Apportez le cube, le pot ou l’étui ; nous le rechargeons et le polissons pendant que vous attendez.", ar: "أحضر المكعّب أو العلبة أو الغلاف؛ نعيد تعبئته ونلمّعه وأنت تنتظر.", da: "جيب المكعب، العلبة ولا الغلاف؛ كنعمّروه وكنلمعوه وانت كتسنّى." } },
];

export const FAQ: [Tx, Tx][] = [
  [{ en: "Is the skin reading really free?", fr: "La lecture de peau est-elle vraiment gratuite ?", ar: "هل قراءة البشرة مجانية فعلًا؟", da: "واش قراية البشرة فابور بصح؟" }, { en: "Yes. Forty-five minutes, samples included, and nothing to buy at the end.", fr: "Oui. Quarante-cinq minutes, échantillons compris, et rien à acheter à la fin.", ar: "نعم. خمس وأربعون دقيقة، مع العيّنات، ولا شيء عليك شراؤه في النهاية.", da: "إيه. خمسة وربعين دقيقة، العينات داخلين، وما خاصك تشري والو فاللخر." }],
  [{ en: "How do refills work?", fr: "Comment fonctionnent les recharges ?", ar: "كيف تعمل عبوات التعبئة؟", da: "كيفاش خدامة التعبئة؟" }, { en: "Every object opens. The cream takes a pod, the lipstick a new bullet, the cleanser and serum are refilled at the counter or from a pouch at home.", fr: "Chaque objet s’ouvre. La crème reçoit une capsule, le rouge un nouveau raisin ; nettoyant et sérum se rechargent au comptoir ou avec une poche à la maison.", ar: "كل قطعة تُفتح. الكريم يأخذ كبسولة، وأحمر الشفاه إصبعًا جديدًا، والمنظّف والسيروم يُعاد ملؤهما عند الكاونتر أو من كيس في البيت.", da: "كل حاجة كتتحل. الكريمة كتاخد كبسولة، الروج راس جديد، والمنظف والسيروم كيتعمّرو فالكونطوار ولا من ساشي فالدار." }],
  [{ en: "Do you test on animals?", fr: "Testez-vous sur les animaux ?", ar: "هل تجرّبون على الحيوانات؟", da: "واش كتجرّبو على الحيوانات؟" }, { en: "No, and nor does anyone who supplies us. Formulas are tested on volunteers' skin, under a dermatologist.", fr: "Non, ni aucun de nos fournisseurs. Les formules sont testées sur la peau de volontaires, sous contrôle dermatologique.", ar: "لا، ولا أيّ من مورّدينا. تُختبر التركيبات على بشرة متطوّعين بإشراف طبيب جلدية.", da: "لا، وحتى واحد من الموردين ديالنا. التركيبات كتجرّب على البشرة ديال متطوعين، تحت عين طبيب الجلد." }],
  [{ en: "How long does delivery take?", fr: "Quels sont les délais de livraison ?", ar: "كم يستغرق التوصيل؟", da: "شحال كتاخد التوصيلة؟" }, { en: "Two working days in France, four in the rest of Europe. Paris orders placed before noon can be collected the same evening.", fr: "Deux jours ouvrés en France, quatre dans le reste de l’Europe. Les commandes parisiennes passées avant midi peuvent être retirées le soir même.", ar: "يومَا عمل في فرنسا، وأربعة في بقية أوروبا. ويمكن استلام طلبات باريس قبل الظهر في المساء نفسه.", da: "جوج أيام ديال الخدمة ف فرنسا، وربعة ف باقي أوروبا. الطلبات ديال باريس قبل الطناش تقدر تجمعها نفس العشية." }],
];

/** Copy shared by the server page and its client parts. */
export const ADD = { en: "Add to bag", fr: "Ajouter au panier", ar: "أضف إلى السلة", da: "زيد للسلة" };
export const ADDED = { en: "Added to your bag", fr: "Ajouté au panier", ar: "أُضيف إلى سلّتك", da: "تزاد للسلة ديالك" };
export const DIAG = { en: "Take the skin diagnostic", fr: "Faire le diagnostic de peau", ar: "ابدأ تشخيص البشرة", da: "دير التشخيص ديال البشرة" };
export const BOOK = { en: "Book a skin reading", fr: "Réserver une lecture de peau", ar: "احجز قراءة للبشرة", da: "حجز قراية البشرة" };
