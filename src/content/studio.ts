import type { Locale } from "@/i18n/config";

/**
 * The studio: ad campaigns made for six invented example brands.
 * Copied from robotsuperx-create/oussamastudio (apps/portfolio/src/content/studio.ts); the original stays there.
 * Files live in public/studio/<slug>/ (see scripts/studio-assets.mjs):
 *   a01.webp … a10.webp  campaign stills, long side 1600 px (optional a01-sm.webp … at long side 960 px, made by the script)
 *   film.mp4             a 30-second story film, with poster film.jpg
 *   r15.mp4, r30.mp4     vertical product reels, 15 s and 30 s, with posters r15.jpg, r30.jpg
 * Until every file of a brand is present, the page draws neutral frames of the same shape instead.
 * Ratios are part of the data so the layout is reserved before anything loads.
 */
export type Ratio = "9:16" | "4:5" | "1:1" | "16:9";
export type L10n = Record<Locale, string>;

export type StudioStill = { id: string; ratio: Ratio; alt: L10n };
export type StudioReel = { id: "film" | "r15" | "r30"; seconds: number; ratio: Ratio; /** A short story film rather than a product reel. */ story?: boolean };
export type StudioBrand = {
  slug: string;
  name: string;
  /** Text-safe accent on the dark page, and the brand's deep tone for frames. */
  accent: string;
  tone: string;
  category: L10n;
  idea: L10n;
  reels: StudioReel[];
  stills: StudioStill[];
};

export const ratioValue = (r: Ratio) => {
  const [w, h] = r.split(":").map(Number);
  return w / h;
};

const REELS: StudioReel[] = [
  { id: "film", seconds: 32, ratio: "9:16", story: true },
  { id: "r15", seconds: 15, ratio: "9:16" },
  { id: "r30", seconds: 30, ratio: "9:16" },
];

export const STUDIO: StudioBrand[] = [
  {
    slug: "sucre-royale",
    name: "Sucré Royale",
    accent: "#ebb3bf",
    tone: "#4a0e17",
    category: { en: "Haute pâtisserie", fr: "Haute pâtisserie", ar: "حلويات راقية", ary: "الحلويات الراقية" },
    idea: {
      en: "The edible museum: every piece shown like sculpture.",
      fr: "Le musée qui se mange : chaque pièce exposée comme une sculpture.",
     
      ar: "المتحف الذي يؤكل: كل قطعة تُعرض كأنها منحوتة.",
      ary: "متحف كيتّاكل: كل قطعة معروضة بحال شي منحوتة.",
    },
    reels: REELS,
    stills: [
      { id: "a01", ratio: "9:16", alt: { en: "Silver cake knife hovering over a mirror-glazed entremets", fr: "Couteau à gâteau en argent suspendu au-dessus d'un entremets glacé miroir", ar: "سكين فضية معلّقة فوق كعكة بطبقة لامعة كالمرآة", ary: "جنوي ديال الفضة معلّق فوق كيكة لامعة بحال المرايا" } },
      { id: "a02", ratio: "9:16", alt: { en: "Macarons in five colours floating in a dark void", fr: "Macarons de cinq couleurs en lévitation dans le noir", ar: "ماكرون بخمسة ألوان يطفو في فراغ مظلم", ary: "ماكرون بخمسة ديال الألوان طايرين فالظلام" } },
      { id: "a03", ratio: "9:16", alt: { en: "A layered gâteau inside a brass museum vitrine", fr: "Un gâteau en couches dans une vitrine de musée en laiton", ar: "كعكة متعددة الطبقات داخل واجهة عرض متحفية نحاسية", ary: "كيكة بالطبقات وسط فيترينة ديال المتحف بالنحاس" } },
      { id: "a04", ratio: "9:16", alt: { en: "Golden croissant under a glass cloche", fr: "Croissant doré sous une cloche de verre", ar: "كرواسون ذهبي تحت قبة زجاجية", ary: "كرواسة مذهّبة تحت قبة ديال الزاج" } },
      { id: "a05", ratio: "9:16", alt: { en: "Glossy dark chocolate sphere in a fall of gold dust", fr: "Sphère de chocolat noir brillante sous une pluie de poudre d'or", ar: "كرة شوكولاتة داكنة لامعة تحت رذاذ من غبار الذهب", ary: "كورة ديال الشوكولا الكحلة لامعة وغبرة ديال الذهب طايحة عليها" } },
      { id: "a06", ratio: "9:16", alt: { en: "Oxblood lacquered gift box with its lid lifting", fr: "Écrin laqué rouge sang dont le couvercle se soulève", ar: "علبة هدايا مطلية بالأحمر الداكن يرتفع غطاؤها", ary: "علبة ديال الهدية حمرا غامقة والغطا ديالها كيتحلّ" } },
      { id: "a07", ratio: "9:16", alt: { en: "The entremets on a plinth in a red silk gallery", fr: "L'entremets sur un socle dans une galerie tendue de soie rouge", ar: "الكعكة على قاعدة عرض في قاعة مكسوّة بالحرير الأحمر", ary: "الكيكة فوق قاعدة وسط قاعة لابسة الحرير الحمر" } },
      { id: "a08", ratio: "4:5", alt: { en: "Macarons hung in a gilded frame like a painting", fr: "Macarons accrochés dans un cadre doré comme un tableau", ar: "ماكرون داخل إطار مذهّب معلّق كلوحة", ary: "ماكرون وسط إطار مذهّب معلّق بحال شي لوحة" } },
      { id: "a09", ratio: "4:5", alt: { en: "A plated slice showing twelve thin layers", fr: "Une part dressée qui montre douze fines couches", ar: "شريحة في طبق تُظهر اثنتي عشرة طبقة رقيقة", ary: "طرف فالطبسيل كيبانو فيه طناش ديال الطبقات رقاق" } },
      { id: "a10", ratio: "1:1", alt: { en: "The gift box seen from above on a colour gradient", fr: "L'écrin vu du dessus sur un dégradé de couleurs", ar: "علبة الهدايا من الأعلى على تدرّج لوني", ary: "علبة الهدية من الفوق على تدرّج ديال الألوان" } },
    ],
  },
  {
    slug: "vantor",
    name: "Vantor Motors",
    accent: "#8fb6ff",
    tone: "#0d1626",
    category: { en: "Car showroom", fr: "Showroom automobile", ar: "معرض سيارات", ary: "معرض ديال الطوموبيلات" },
    idea: {
      en: "Drawn in light: one moving strip of light reveals each car.",
      fr: "Dessinée par la lumière : une seule ligne de lumière révèle chaque voiture.",
     
      ar: "مرسومة بالضوء: خط ضوء واحد متحرك يكشف كل سيارة.",
      ary: "مرسومة بالضو: خيط واحد ديال الضو كيتحرّك وكيكشف كل طوموبيل.",
    },
    reels: REELS,
    stills: [
      { id: "a01", ratio: "9:16", alt: { en: "A single line of light in total darkness", fr: "Une seule ligne de lumière dans le noir total", ar: "خط ضوء واحد في ظلام تام", ary: "خيط واحد ديال الضو فالظلام الكحل" } },
      { id: "a02", ratio: "9:16", alt: { en: "Light sliding over the copper curve of a hypercar", fr: "La lumière glisse sur la courbe cuivrée d'une hypercar", ar: "ضوء ينساب على انحناءة نحاسية لسيارة خارقة", ary: "الضو كيزلق على الكورب النحاسي ديال طوموبيل سبور" } },
      { id: "a03", ratio: "9:16", alt: { en: "Hypercar on a wet mountain road at night", fr: "Hypercar sur une route de montagne mouillée, de nuit", ar: "سيارة خارقة على طريق جبلي مبلل ليلًا", ary: "طوموبيل سبور فطريق ديال الجبل مفزّگة فالليل" } },
      { id: "a04", ratio: "9:16", alt: { en: "Electric saloon cockpit lit by the city at night", fr: "Habitacle d'une berline électrique éclairé par la ville, la nuit", ar: "مقصورة سيدان كهربائية تضيئها المدينة ليلًا", ary: "الداخل ديال طوموبيل كهربائية كيضويه الضو ديال المدينة فالليل" } },
      { id: "a05", ratio: "9:16", alt: { en: "Grand tourer racing through a sodium-lit tunnel", fr: "Une grand tourisme lancée dans un tunnel éclairé au sodium", ar: "سيارة سياحية فاخرة تنطلق في نفق بإضاءة برتقالية", ary: "طوموبيل GT دازة بالزربة فتونيل ضوّه صفر" } },
      { id: "a06", ratio: "9:16", alt: { en: "Electric saloon on a rooftop at first light", fr: "Berline électrique sur un toit au lever du jour", ar: "سيدان كهربائية على سطح مبنى مع أول ضوء للفجر", ary: "طوموبيل كهربائية فوق سطح مع أول ضو ديال الصباح" } },
      { id: "a07", ratio: "9:16", alt: { en: "Three cars in a V on a mirror floor", fr: "Trois voitures en V sur un sol miroir", ar: "ثلاث سيارات على شكل V فوق أرضية عاكسة", ary: "تلاتة ديال الطوموبيلات على شكل V فوق أرض بحال المرايا" } },
      { id: "a08", ratio: "4:5", alt: { en: "Portrait of the hypercar in a dark studio", fr: "Portrait de l'hypercar dans un studio sombre", ar: "صورة للسيارة الخارقة في استوديو مظلم", ary: "تصويرة ديال الطوموبيل السبور فستوديو مظلم" } },
      { id: "a09", ratio: "4:5", alt: { en: "Tail lights of the grand tourer at night", fr: "Les feux arrière de la grand tourisme, de nuit", ar: "الأضواء الخلفية للسيارة السياحية ليلًا", ary: "الضواو اللورانيين ديال الطوموبيل فالليل" } },
      { id: "a10", ratio: "1:1", alt: { en: "The electric saloon seen from directly above", fr: "La berline électrique vue du dessus", ar: "السيدان الكهربائية من الأعلى مباشرة", ary: "الطوموبيل الكهربائية من الفوق نيشان" } },
    ],
  },
  {
    slug: "novastep",
    name: "Novastep",
    accent: "#ff6a45",
    tone: "#2a1410",
    category: { en: "Footwear", fr: "Chaussures", ar: "أحذية", ary: "السبرديلات والصبابط" },
    idea: {
      en: "Leave the ground: every shoe caught at the instant of lift-off.",
      fr: "Quitter le sol : chaque chaussure saisie à l'instant de l'envol.",
     
      ar: "اترك الأرض: كل حذاء ملتقط في لحظة الانطلاق.",
      ary: "خلّي الأرض: كل سبرديلة متصورة فاللحظة اللي كتطير فيها.",
    },
    reels: REELS,
    stills: [
      { id: "a01", ratio: "9:16", alt: { en: "Running shoe hitting chalk in a white burst", fr: "Chaussure de running qui frappe la craie dans une explosion blanche", ar: "حذاء جري يرتطم بالطباشير في انفجار أبيض", ary: "سبرديلة ديال الجري كتضرب فالطباشير وكتنفجر غبرة بيضا" } },
      { id: "a02", ratio: "9:16", alt: { en: "Extreme macro of the engineered knit upper", fr: "Macro extrême de la tige en maille technique", ar: "لقطة مقرّبة جدًا لنسيج الحذاء المحبوك", ary: "تصويرة من قريب بزاف للتريكو ديال السبرديلة" } },
      { id: "a03", ratio: "9:16", alt: { en: "A runner's foot lifting off a salt flat at dawn", fr: "Le pied d'un coureur qui décolle d'un lac salé à l'aube", ar: "قدم عدّاء ترتفع عن سهل ملحي عند الفجر", ary: "رجل ديال واحد كيجري كتطلع من أرض ديال الملحة مع الفجر" } },
      { id: "a04", ratio: "9:16", alt: { en: "Leather court sneaker on a column, like a sculpture", fr: "Sneaker en cuir posée sur une colonne, comme une sculpture", ar: "حذاء جلدي كلاسيكي على عمود كأنه منحوتة", ary: "سبرديلة ديال الجلد فوق عمود بحال شي منحوتة" } },
      { id: "a05", ratio: "9:16", alt: { en: "Hands stitching a sole", fr: "Des mains qui cousent une semelle", ar: "يدان تخيطان نعل الحذاء", ary: "يدّين كيخيّطو السميلة ديال السبرديلة" } },
      { id: "a06", ratio: "9:16", alt: { en: "High-top basketball shoe on a rain-wet court at night", fr: "Chaussure de basket montante sur un terrain mouillé, la nuit", ar: "حذاء كرة سلة عالٍ على ملعب مبلل بالمطر ليلًا", ary: "سبرديلة ديال الباسكيط طويلة فتيران مفزّگ بالشتا فالليل" } },
      { id: "a07", ratio: "9:16", alt: { en: "Running shoe levitating in a vast concrete hall", fr: "Chaussure de running en lévitation dans un vaste hall de béton", ar: "حذاء جري يطفو في قاعة إسمنتية واسعة", ary: "سبرديلة ديال الجري طايرة فقاعة كبيرة ديال البيطون" } },
      { id: "a08", ratio: "4:5", alt: { en: "A pair of leather court sneakers", fr: "Une paire de sneakers en cuir", ar: "زوج من الأحذية الجلدية الكلاسيكية", ary: "جوج سبرديلات ديال الجلد" } },
      { id: "a09", ratio: "4:5", alt: { en: "Exploded view of the running shoe's layers", fr: "Vue éclatée des couches de la chaussure de running", ar: "عرض مفكّك لطبقات حذاء الجري", ary: "السبرديلة مفكوكة طبقة بطبقة" } },
      { id: "a10", ratio: "1:1", alt: { en: "Three shoes stacked into a tower on a concrete cube", fr: "Trois chaussures empilées en tour sur un cube de béton", ar: "ثلاثة أحذية مكدّسة كبرج فوق مكعب إسمنتي", ary: "تلاتة ديال السبرديلات فوق بعضياتهم بحال برج على مكعب ديال البيطون" } },
    ],
  },
  {
    slug: "lumiere-noire",
    name: "Lumière Noire",
    accent: "#d9a441",
    tone: "#16110a",
    category: { en: "Luxury skincare", fr: "Soins de luxe", ar: "عناية فاخرة بالبشرة", ary: "العناية الفاخرة بالبشرة" },
    idea: {
      en: "The house of sculpted light: skincare treated as architecture.",
      fr: "La maison de la lumière sculptée : le soin traité comme une architecture.",
     
      ar: "دار الضوء المنحوت: العناية بالبشرة كأنها عمارة.",
      ary: "دار الضو المنحوت: العناية بالبشرة بحال شي بني معماري.",
    },
    reels: REELS,
    stills: [
      { id: "a01", ratio: "9:16", alt: { en: "A gold line splitting a black glass bottle", fr: "Une ligne d'or qui fend un flacon de verre noir", ar: "خط ذهبي يشقّ زجاجة من الزجاج الأسود", ary: "خيط ذهبي كيقسم قرعة ديال الزاج الكحل" } },
      { id: "a02", ratio: "9:16", alt: { en: "A drop of amber serum at the tip of a pipette", fr: "Une goutte de sérum ambré au bout d'une pipette", ar: "قطرة سيروم كهرمانية على طرف قطّارة", ary: "نقطة ديال السيروم بلون العنبر فراس القطّارة" } },
      { id: "a03", ratio: "9:16", alt: { en: "Fluted black cream jar like a sculpture", fr: "Pot de crème noir cannelé, comme une sculpture", ar: "علبة كريم سوداء مخدّدة كأنها منحوتة", ary: "حكّة ديال الكريم كحلة مخطّطة بحال شي منحوتة" } },
      { id: "a04", ratio: "9:16", alt: { en: "Red lipstick rising from a black lacquer column", fr: "Rouge à lèvres qui sort d'une colonne laquée noire", ar: "أحمر شفاه يرتفع من عمود أسود مطلي", ary: "روج حمر طالع من عمود كحل لامع" } },
      { id: "a05", ratio: "9:16", alt: { en: "A woman's face in a narrow blade of light", fr: "Le visage d'une femme dans une lame de lumière", ar: "وجه امرأة في شريط ضيق من الضوء", ary: "وجه ديال مرا فخيط رقيق ديال الضو" } },
      { id: "a06", ratio: "9:16", alt: { en: "Smoked-glass cleanser cube crowned with water", fr: "Cube de nettoyant en verre fumé couronné d'eau", ar: "مكعب منظّف من الزجاج المدخّن يعلوه الماء", ary: "مكعب ديال المنظّف بالزاج المدخّن والما فوقو" } },
      { id: "a07", ratio: "9:16", alt: { en: "Four products in a row on black mirror", fr: "Quatre produits alignés sur un miroir noir", ar: "أربعة منتجات في صف على مرآة سوداء", ary: "ربعة ديال المنتوجات فصف واحد على مرايا كحلة" } },
      { id: "a08", ratio: "4:5", alt: { en: "A single stroke of red lipstick beside its case", fr: "Un trait de rouge à lèvres à côté de son étui", ar: "خط واحد من أحمر الشفاه بجانب علبته", ary: "خطّة وحدة ديال الروج حدا العلبة ديالو" } },
      { id: "a09", ratio: "4:5", alt: { en: "Day and night split down the middle", fr: "Le jour et la nuit, partagés au milieu", ar: "النهار والليل منقسمان في المنتصف", ary: "النهار والليل مقسومين فالوسط" } },
      { id: "a10", ratio: "1:1", alt: { en: "The cream jar's silver lid from above", fr: "Le couvercle argenté du pot de crème, vu du dessus", ar: "الغطاء الفضي لعلبة الكريم من الأعلى", ary: "الغطا الفضي ديال حكّة الكريم من الفوق" } },
    ],
  },
  {
    slug: "hyperforge",
    name: "Hyperforge",
    accent: "#5fe6ff",
    tone: "#0c1a20",
    category: { en: "Gaming gear", fr: "Matériel gaming", ar: "معدات الألعاب", ary: "معدات الگيمينگ" },
    idea: {
      en: "Cold-forged light: gaming gear made like precision tools.",
      fr: "Lumière forgée à froid : du matériel gaming fait comme des outils de précision.",
     
      ar: "ضوء مطروق على البارد: معدات ألعاب مصنوعة كأدوات دقيقة.",
      ary: "ضو مطروق على البارد: معدات الگيمينگ مصنوعة بحال أدوات ديال الدقة.",
    },
    reels: REELS,
    stills: [
      { id: "a01", ratio: "9:16", alt: { en: "Tongs holding a white-hot keycap in a dark foundry", fr: "Une pince tient une touche chauffée à blanc dans une fonderie sombre", ar: "ملقط يمسك زر لوحة مفاتيح متوهجًا في مسبك مظلم", ary: "كلّاب شادّ بوطونة ديال الكلافيي حامية بزاف فمسبك مظلم" } },
      { id: "a02", ratio: "9:16", alt: { en: "Molten metal poured from a crucible", fr: "Du métal en fusion versé d'un creuset", ar: "معدن منصهر يُسكب من بوتقة", ary: "معدن ذايب كيتكبّ من بوتقة" } },
      { id: "a03", ratio: "9:16", alt: { en: "Keyboard cooling in steam on an anvil", fr: "Un clavier qui refroidit dans la vapeur sur une enclume", ar: "لوحة مفاتيح تبرد وسط البخار فوق سندان", ary: "كلافيي كيبرد وسط البخار فوق الزبرة" } },
      { id: "a04", ratio: "9:16", alt: { en: "Faceted gaming mouse in a beam of light", fr: "Souris gaming à facettes dans un faisceau de lumière", ar: "فأرة ألعاب بأوجه حادة في شعاع ضوء", ary: "سوري ديال الگيمينگ بزوايا حادين وسط شعاع ديال الضو" } },
      { id: "a05", ratio: "9:16", alt: { en: "Carbon headset ringed with light", fr: "Casque en carbone cerclé de lumière", ar: "سماعة رأس من الكربون تحيط بها حلقات ضوء", ary: "كاسك ديال الكاربون دايرين بيه حلقات ديال الضو" } },
      { id: "a06", ratio: "9:16", alt: { en: "Titanium-grey gaming tower seen from below", fr: "Tour gaming gris titane vue en contre-plongée", ar: "صندوق حاسوب ألعاب رمادي تيتانيومي من الأسفل", ary: "PC ديال الگيمينگ رمادي تيتان متصور من التحت" } },
      { id: "a07", ratio: "9:16", alt: { en: "Dark gaming desk at night seen from behind the chair", fr: "Bureau gaming sombre la nuit, vu depuis le fauteuil", ar: "مكتب ألعاب مظلم ليلًا من خلف الكرسي", ary: "بيرو ديال الگيمينگ مظلم فالليل، من مور الكرسي" } },
      { id: "a08", ratio: "4:5", alt: { en: "Keyboard on an anvil in a shower of sparks", fr: "Clavier sur une enclume sous une gerbe d'étincelles", ar: "لوحة مفاتيح على سندان تحت وابل من الشرر", ary: "كلافيي فوق الزبرة والشرار طاير عليه" } },
      { id: "a09", ratio: "4:5", alt: { en: "Coolant and glass inside the tower, close up", fr: "Liquide de refroidissement et verre dans la tour, en gros plan", ar: "سائل التبريد والزجاج داخل الحاسوب عن قرب", ary: "الما ديال التبريد والزاج وسط PC من قريب" } },
      { id: "a10", ratio: "1:1", alt: { en: "Mouse on steel, half in warm light and half in cold", fr: "Souris sur acier, mi-lumière chaude, mi-lumière froide", ar: "فأرة على الفولاذ، نصفها بضوء دافئ ونصفها بضوء بارد", ary: "سوري فوق الحديد، نصها ضو سخون ونصها ضو بارد" } },
    ],
  },
  {
    slug: "orbix",
    name: "Orbix",
    accent: "#8e9bff",
    tone: "#0f1a6b",
    category: { en: "Phone accessories", fr: "Accessoires pour téléphone", ar: "إكسسوارات الهاتف", ary: "أكسسوارات التيليفون" },
    idea: {
      en: "Everything orbits the phone: gravity off, magnetism on.",
      fr: "Tout gravite autour du téléphone : gravité coupée, magnétisme activé.",
     
      ar: "كل شيء يدور حول الهاتف: الجاذبية مطفأة والمغناطيس يعمل.",
      ary: "كلشي كيدور على التيليفون: الجاذبية طافية والمغناطيس شاعل.",
    },
    reels: REELS,
    stills: [
      { id: "a01", ratio: "9:16", alt: { en: "A phone in its case falling toward wet concrete", fr: "Un téléphone dans sa coque qui tombe vers un béton mouillé", ar: "هاتف داخل غطائه يسقط نحو إسمنت مبلل", ary: "تيليفون فالكوك ديالو طايح على بيطون مفزّگ" } },
      { id: "a02", ratio: "9:16", alt: { en: "Charging puck about to snap onto a cobalt case", fr: "Chargeur magnétique sur le point de se clipser sur une coque cobalt", ar: "شاحن مغناطيسي على وشك الالتصاق بغطاء أزرق", ary: "شارجور مغناطيسي غادي يتلصق فكوك زرق" } },
      { id: "a03", ratio: "9:16", alt: { en: "A hand holding up a phone and power bank on a night street", fr: "Une main tient un téléphone et sa batterie dans une rue de nuit", ar: "يد ترفع هاتفًا وبطارية خارجية في شارع ليلًا", ary: "يد هازّة تيليفون وباتري فزنقة فالليل" } },
      { id: "a05", ratio: "9:16", alt: { en: "Phone on a magnetic car mount during a night drive", fr: "Téléphone sur un support magnétique pendant une conduite de nuit", ar: "هاتف على حامل مغناطيسي في السيارة أثناء قيادة ليلية", ary: "تيليفون فوق سطاند مغناطيسي فالطوموبيل وانت سايق فالليل" } },
      { id: "a06", ratio: "9:16", alt: { en: "Three clip-on phone lenses in macro", fr: "Trois objectifs à clipser en macro", ar: "ثلاث عدسات مشبكية للهاتف في لقطة مقرّبة", ary: "تلاتة ديال العدسات ديال التيليفون، متصورين من قريب" } },
      { id: "a08", ratio: "4:5", alt: { en: "A phone and its cases", fr: "Un téléphone et ses coques", ar: "هاتف وأغطيته", ary: "تيليفون والكوكات ديالو" } },
      { id: "a09", ratio: "4:5", alt: { en: "Round magnetic charger on cobalt", fr: "Chargeur magnétique rond sur fond cobalt", ar: "شاحن مغناطيسي دائري على خلفية زرقاء", ary: "شارجور مغناطيسي دايري على خلفية زرقا" } },
      { id: "a10", ratio: "1:1", alt: { en: "The full accessory bundle laid out from above", fr: "Le pack complet d'accessoires, vu du dessus", ar: "حزمة الإكسسوارات كاملة مرتّبة من الأعلى", ary: "الباك كامل ديال الأكسسوارات مرتّب ومتصور من الفوق" } },
    ],
  },
];

/** Every file a brand needs before its campaign is shown instead of the frames. */
export const studioFiles = (slug: string) => [
  ...STUDIO.find((b) => b.slug === slug)!.stills.map((s) => `${s.id}.webp`),
  ...REELS.flatMap((r) => [`${r.id}.mp4`, `${r.id}.jpg`]),
];
