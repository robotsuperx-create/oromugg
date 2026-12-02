// Hyperforge: gear, PC parts and the rules the builder checks. Safe on the server and the client.
import type { Tx } from "@/kit/i18n/core";

export const BASE = "/hyperforge";
export const NAME = "Hyperforge";
export const EMAIL = "bench@hyperforge.example";
export const PHONE = "+1 503 555 0187";
export const ADDRESS = "2210 NW Front Avenue, Bay 6, Portland, OR 97209, United States";
/** Free shipping from this subtotal (USD). */
export const FREE_SHIPPING = 150;
export const SHIPPING = 14;
/** Assembly, cable work and the 24-hour burn-in on every Monolith. */
export const ASSEMBLY = 149;

/** Studio imagery: `s01` is 2400 px wide, `s01-sm` 1200 px. */
export const img = (id: string, small = false) => `/studio/hyperforge/${id}${small ? "-sm" : ""}.webp`;
/** Native size of each large file (portrait and square images were not upscaled past their source). */
export const SIZE: Record<string, [number, number]> = {
  s01: [2400, 1340], s02: [2400, 1018], s03: [1856, 2304], s04: [1856, 2304], s05: [2048, 2048],
  s07: [2400, 1340], s08: [2048, 2048], s09: [2400, 1018], s10: [1856, 2304],
};
export const srcSet = (id: string) => `${img(id, true)} 1200w, ${img(id)} ${SIZE[id]?.[0] ?? 2400}w`;
export const HERO_VIDEO = { mp4: "/studio/hyperforge/h01.mp4", webm: "/studio/hyperforge/h01.webm", poster: img("s01") };

/* ---------------------------------------------------------------- gear */

export type CategoryId = "pcs" | "keyboards" | "mice" | "audio" | "desk" | "light";
export const CATEGORIES: { id: CategoryId; name: Tx }[] = [
  { id: "pcs", name: { en: "PCs", fr: "PC", ar: "الحواسيب", da: "البيسيات" } },
  { id: "keyboards", name: { en: "Keyboards", fr: "Claviers", ar: "لوحات المفاتيح", da: "الكلافيات" } },
  { id: "mice", name: { en: "Mice", fr: "Souris", ar: "الفئران", da: "الفيران" } },
  { id: "audio", name: { en: "Audio", fr: "Audio", ar: "الصوت", da: "الصوت" } },
  { id: "desk", name: { en: "Desk", fr: "Bureau", ar: "المكتب", da: "البيرو" } },
  { id: "light", name: { en: "Light", fr: "Lumière", ar: "الإضاءة", da: "الضو" } },
];

export type Option = { code: string; label: Tx; delta?: number };
export type Product = {
  slug: string;
  name: string;
  category: CategoryId;
  price: number;
  image: string;
  /** Second image on the product page. */
  alt?: string;
  imageAlt: Tx;
  line: Tx;
  body: Tx;
  /** Measured facts, label then value. */
  specs: [Tx, Tx][];
  inBox: Tx;
  option?: { name: Tx; values: Option[] };
  pairs: string[];
  /** Weight of the hot or cold side in the photo: decides which edge the row glows on. */
  temp: "hot" | "cold";
};

export const PRODUCTS: Product[] = [
  {
    slug: "anvil-75", name: "Anvil 75", category: "keyboards", price: 189, image: "s01", alt: "s05", temp: "hot",
    imageAlt: { en: "The Anvil 75 keyboard on a steel anvil under falling sparks", fr: "Le clavier Anvil 75 posé sur une enclume, sous une pluie d’étincelles", ar: "لوحة مفاتيح Anvil 75 على سندان فولاذي تحت شرر متساقط", da: "الكلافيي Anvil 75 فوق زبرة ديال الحديد والشرارات طايحين" },
    line: { en: "75% mechanical keyboard in a case milled from one aluminium block.", fr: "Clavier mécanique 75 % dans un boîtier fraisé d’un seul bloc d’aluminium.", ar: "لوحة مفاتيح ميكانيكية بحجم 75% في هيكل مخروط من كتلة ألمنيوم واحدة.", da: "كلافيي ميكانيكي 75% فبواطة مخروطة من بلوك واحد ديال الألومينيوم." },
    body: {
      en: "The case starts as a 2.6 kg block of 6063 aluminium and leaves the mill at 1.9 kg, with a polished chamfer cut in one pass. A gasket-mounted brass plate gives each key a soft, even bottom-out, and the molten band under the keycaps is the only light it needs.",
      fr: "Le boîtier part d’un bloc d’aluminium 6063 de 2,6 kg et sort de la fraiseuse à 1,9 kg, avec un chanfrein poli taillé d’une seule passe. La plaque en laiton montée sur joints donne à chaque touche une frappe souple et régulière, et la bande en fusion sous les touches est la seule lumière dont il a besoin.",
      ar: "يبدأ الهيكل كتلةً من ألمنيوم 6063 وزنها 2.6 كغ ويخرج من آلة التفريز بوزن 1.9 كغ، مع حافة مشطوفة مصقولة تُقطع في مرور واحد. تمنح اللوحة النحاسية المثبتة على حشوات كل مفتاح ضغطة ناعمة ومتساوية، والشريط المتوهّج تحت الأزرار هو الضوء الوحيد الذي يحتاجه.",
      da: "البواطة كتبدا بلوك ديال الألومينيوم 6063 فيه 2.6 كيلو وكتخرج من الماكينة ب 1.9 كيلو، والحاشية المصقولة كتقطع فدوزة وحدة. البلاكة ديال النحاس اللي راكبة على الجوانات كتعطي لكل بوطونة ضغطة رطبة وموحّدة، والشريط اللي كيشعل تحت البوطونات هو الضو الوحيد اللي محتاج.",
    },
    specs: [
      [{ en: "Layout", fr: "Format", ar: "التخطيط", da: "الشكل" }, { en: "75%, 84 keys, hot-swap sockets", fr: "75 %, 84 touches, switchs remplaçables à chaud", ar: "75%، 84 مفتاحًا، مقابس قابلة للتبديل", da: "75%، 84 بوطونة، السويتشات كيتبدلو بلا لحام" }],
      [{ en: "Case", fr: "Boîtier", ar: "الهيكل", da: "البواطة" }, { en: "CNC-milled 6063 aluminium, 1.9 kg", fr: "Aluminium 6063 fraisé CNC, 1,9 kg", ar: "ألمنيوم 6063 مخروط آليًا، 1.9 كغ", da: "ألومينيوم 6063 مخروط ب CNC، 1.9 كيلو" }],
      [{ en: "Mount", fr: "Montage", ar: "التثبيت", da: "التركيب" }, { en: "Gasket-mounted brass plate", fr: "Plaque en laiton montée sur joints", ar: "لوحة نحاسية مثبتة على حشوات", da: "بلاكة نحاس على الجوانات" }],
      [{ en: "Connection", fr: "Connexion", ar: "الاتصال", da: "الكونيكسيون" }, { en: "USB-C at 8,000 Hz, 2.4 GHz, Bluetooth", fr: "USB-C à 8 000 Hz, 2,4 GHz, Bluetooth", ar: "USB-C بتردد 8,000 هرتز، 2.4 غيغاهرتز، بلوتوث", da: "USB-C ب 8,000 هرتز، 2.4 جيگا، بلوتوث" }],
      [{ en: "Battery", fr: "Batterie", ar: "البطارية", da: "البطارية" }, { en: "4,000 mAh, about 200 hours with the band off", fr: "4 000 mAh, environ 200 heures bande éteinte", ar: "4,000 مللي أمبير، نحو 200 ساعة والشريط مطفأ", da: "4,000 mAh، تقريبا 200 ساعة والشريط مطفي" }],
      [{ en: "Typing angle", fr: "Angle de frappe", ar: "زاوية الكتابة", da: "الميلان" }, { en: "6 degrees", fr: "6 degrés", ar: "6 درجات", da: "6 درجات" }],
    ],
    inBox: { en: "Keyboard, braided USB-C cable, 2.4 GHz receiver, keycap and switch puller.", fr: "Clavier, câble USB-C tressé, récepteur 2,4 GHz, extracteur de touches et de switchs.", ar: "لوحة المفاتيح، كابل USB-C مضفور، مستقبل 2.4 غيغاهرتز، أداة لنزع الأزرار والمفاتيح.", da: "الكلافيي، كابل USB-C مضفور، ريسيپتور 2.4 جيگا، وأداة باش تحيد البوطونات والسويتشات." },
    option: {
      name: { en: "Switches", fr: "Switchs", ar: "المفاتيح", da: "السويتشات" },
      values: [
        { code: "linear", label: { en: "Linear, 45 g, smooth", fr: "Linéaires, 45 g, fluides", ar: "خطية، 45 غ، ناعمة", da: "لينيير، 45 غرام، رطبين" } },
        { code: "tactile", label: { en: "Tactile, 55 g, a clear bump", fr: "Tactiles, 55 g, une bosse nette", ar: "لمسية، 55 غ، نتوء واضح", da: "تاكتيل، 55 غرام، كتحس بالضربة" } },
        { code: "silent", label: { en: "Silent, 50 g, damped", fr: "Silencieux, 50 g, amortis", ar: "صامتة، 50 غ، مخمّدة", da: "ساكتين، 50 غرام، مخمّدين" } },
      ],
    },
    pairs: ["shard", "pulse"],
  },
  {
    slug: "shard", name: "Shard", category: "mice", price: 119, image: "s03", temp: "cold",
    imageAlt: { en: "The faceted Shard mouse on brushed steel, its cyan spine lit", fr: "La souris à facettes Shard sur de l’acier brossé, sa crête cyan allumée", ar: "فأرة Shard المضلّعة على فولاذ مصقول وعمودها السماوي مضاء", da: "الفارة Shard بالوجوه ديالها فوق الحديد، والضهر السماوي شاعل" },
    line: { en: "49-gram wireless mouse with a faceted shell and no holes in it.", fr: "Souris sans fil de 49 grammes, coque à facettes, sans un seul trou.", ar: "فأرة لاسلكية بوزن 49 غرامًا بهيكل مضلّع بلا ثقوب.", da: "فارة بلا خيط فيها 49 غرام، بوجوه مقطوعين وبلا حتى تقبة." },
    body: {
      en: "Most light mice get there by drilling holes. Shard gets there with a 0.8 mm magnesium-reinforced shell cut into facets, so it stays sealed against dust and sweat. The spine is a light pipe: it shows the battery and the DPI step without a single screen.",
      fr: "La plupart des souris légères y arrivent en perçant des trous. Shard y arrive avec une coque de 0,8 mm renforcée au magnésium, taillée en facettes, qui reste étanche à la poussière et à la transpiration. La crête est un guide de lumière : elle affiche la batterie et le palier de DPI sans le moindre écran.",
      ar: "تصل معظم الفئران الخفيفة إلى وزنها بثقب هيكلها. أما Shard فتصل إليه بهيكل سماكته 0.8 مم مقوّى بالمغنيسيوم ومقطوع إلى أوجه، فيبقى محكمًا أمام الغبار والعرق. والعمود المضيء دليل ضوئي يبيّن البطارية ودرجة الدقة دون أي شاشة.",
      da: "بزاف ديال الفيران الخفاف كيوصلو للوزن بالتقوب. Shard كتوصل ليه ببواطة ديال 0.8 ملّي مقوّية بالمانيزيوم ومقطوعة بالوجوه، وكتبقى مسدودة على الغبرة والعرق. الضهر ديالها كيدوز الضو: كيبيّن البطارية والـ DPI بلا حتى شاشة.",
    },
    specs: [
      [{ en: "Weight", fr: "Poids", ar: "الوزن", da: "الوزن" }, { en: "49 g", fr: "49 g", ar: "49 غ", da: "49 غرام" }],
      [{ en: "Sensor", fr: "Capteur", ar: "المستشعر", da: "الكابتور" }, { en: "Optical, up to 26,000 DPI", fr: "Optique, jusqu’à 26 000 DPI", ar: "بصري، حتى 26,000 نقطة", da: "أوپتيك، حتى ل 26,000 DPI" }],
      [{ en: "Polling", fr: "Fréquence", ar: "معدل الاستجابة", da: "التردد" }, { en: "8,000 Hz wireless", fr: "8 000 Hz sans fil", ar: "8,000 هرتز لاسلكيًا", da: "8,000 هرتز بلا خيط" }],
      [{ en: "Battery", fr: "Batterie", ar: "البطارية", da: "البطارية" }, { en: "90 hours at 1,000 Hz", fr: "90 heures à 1 000 Hz", ar: "90 ساعة على 1,000 هرتز", da: "90 ساعة ف 1,000 هرتز" }],
      [{ en: "Feet", fr: "Patins", ar: "القواعد", da: "الرجلين" }, { en: "Pure PTFE, two spare sets", fr: "PTFE pur, deux jeux de rechange", ar: "PTFE نقي، مع طقمين احتياطيين", da: "PTFE صافي، وجوج ديال الطقومة زايدين" }],
    ],
    inBox: { en: "Mouse, 2.4 GHz receiver with extender, braided USB-C cable, two sets of spare feet.", fr: "Souris, récepteur 2,4 GHz avec rallonge, câble USB-C tressé, deux jeux de patins.", ar: "الفأرة، مستقبل 2.4 غيغاهرتز مع موصل، كابل USB-C مضفور، طقمان من القواعد الاحتياطية.", da: "الفارة، ريسيپتور 2.4 جيگا مع رالونج، كابل USB-C مضفور، وجوج طقومة ديال الرجلين." },
    option: {
      name: { en: "Shell size", fr: "Taille de coque", ar: "حجم الهيكل", da: "القدّ" },
      values: [
        { code: "m", label: { en: "Medium, hands 17–19 cm", fr: "Moyenne, mains de 17 à 19 cm", ar: "متوسط، لليد 17–19 سم", da: "متوسط، اليد من 17 حتى 19 سانتي" } },
        { code: "l", label: { en: "Large, hands 19–21 cm", fr: "Grande, mains de 19 à 21 cm", ar: "كبير، لليد 19–21 سم", da: "كبير، اليد من 19 حتى 21 سانتي" } },
      ],
    },
    pairs: ["anvil-75", "halo"],
  },
  {
    slug: "halo", name: "Halo", category: "audio", price: 229, image: "s04", temp: "cold",
    imageAlt: { en: "The Halo headset floating in the dark, cyan rings around its carbon cups", fr: "Le casque Halo en suspension dans le noir, des anneaux cyan autour de ses coques en carbone", ar: "سماعة Halo معلّقة في الظلام وحلقات سماوية حول كؤوسها الكربونية", da: "الكاسك Halo معلّق فالظلام، والحلقات السماوية دايرين بالكاسات ديال الكاربون" },
    line: { en: "Wireless headset with forged-carbon cups and 50 mm drivers.", fr: "Casque sans fil, coques en carbone forgé, haut-parleurs de 50 mm.", ar: "سماعة لاسلكية بكؤوس من الكربون المطروق ومشغّلات 50 مم.", da: "كاسك بلا خيط بكاسات ديال الكاربون المطروق وسبيكرات ديال 50 ملّي." },
    body: {
      en: "Forged carbon is pressed, not woven, so every pair of cups carries its own marbling. Inside, 50 mm drivers are tuned flat enough to hear where a footstep comes from, and the ring of light tells you the mic is muted without taking the headset off.",
      fr: "Le carbone forgé est pressé, pas tissé : chaque paire de coques a son propre marbré. À l’intérieur, des haut-parleurs de 50 mm accordés assez neutres pour entendre d’où vient un pas, et l’anneau de lumière vous dit que le micro est coupé sans retirer le casque.",
      ar: "الكربون المطروق يُكبس ولا يُنسج، فلكل زوج من الكؤوس عروقه الخاصة. وفي الداخل مشغّلات 50 مم مضبوطة بحياد يكفي لتسمع من أين تأتي الخطوة، وحلقة الضوء تخبرك أن الميكروفون مكتوم دون أن تنزع السماعة.",
      da: "الكاربون المطروق كيتكبس، ماشي كيتنسج، داكشي علاش كل جوج كاسات عندهم العروق ديالهم. لداخل، سبيكرات ديال 50 ملّي مضبوطين باش تسمع منين جات الخطوة، والحلقة ديال الضو كتقول ليك بلي الميكرو مسكّت بلا ما تحيد الكاسك.",
    },
    specs: [
      [{ en: "Drivers", fr: "Haut-parleurs", ar: "المشغّلات", da: "السبيكرات" }, { en: "50 mm, 20 Hz–40 kHz", fr: "50 mm, 20 Hz–40 kHz", ar: "50 مم، 20 هرتز–40 كيلوهرتز", da: "50 ملّي، 20 هرتز–40 كيلو" }],
      [{ en: "Weight", fr: "Poids", ar: "الوزن", da: "الوزن" }, { en: "298 g", fr: "298 g", ar: "298 غ", da: "298 غرام" }],
      [{ en: "Microphone", fr: "Micro", ar: "الميكروفون", da: "الميكرو" }, { en: "Detachable boom, 16 kHz", fr: "Perche amovible, 16 kHz", ar: "ذراع قابل للفصل، 16 كيلوهرتز", da: "ذراع كيتحيد، 16 كيلو" }],
      [{ en: "Battery", fr: "Batterie", ar: "البطارية", da: "البطارية" }, { en: "60 hours, 15 minutes gives 8", fr: "60 heures, 15 minutes en donnent 8", ar: "60 ساعة، و15 دقيقة شحن تمنح 8", da: "60 ساعة، و15 دقيقة ديال الشارج كتعطي 8" }],
      [{ en: "Connection", fr: "Connexion", ar: "الاتصال", da: "الكونيكسيون" }, { en: "2.4 GHz and Bluetooth at once", fr: "2,4 GHz et Bluetooth en même temps", ar: "2.4 غيغاهرتز وبلوتوث معًا", da: "2.4 جيگا وبلوتوث فنفس الوقت" }],
    ],
    inBox: { en: "Headset, boom microphone, 2.4 GHz dongle, USB-C cable, felt case.", fr: "Casque, micro perche, dongle 2,4 GHz, câble USB-C, étui en feutre.", ar: "السماعة، ميكروفون بذراع، دونغل 2.4 غيغاهرتز، كابل USB-C، حافظة من اللباد.", da: "الكاسك، الميكرو بالذراع، دونگل 2.4 جيگا، كابل USB-C، وحافظة ديال اللباد." },
    pairs: ["shard", "anvil-75"],
  },
  {
    slug: "reach", name: "Reach", category: "desk", price: 149, image: "s08", alt: "s07", temp: "cold",
    imageAlt: { en: "The joint of the Reach monitor arm behind a milled aluminium phone stand", fr: "L’articulation du bras d’écran Reach derrière un support de téléphone en aluminium fraisé", ar: "مفصل ذراع الشاشة Reach خلف حامل هاتف من الألمنيوم المخروط", da: "المفصل ديال الدراع Reach مور الحامل ديال التيليفون ديال الألومينيوم" },
    line: { en: "Gas-spring monitor arm with exposed steel hinge pins.", fr: "Bras d’écran à ressort à gaz, axes en acier apparents.", ar: "ذراع شاشة بنابض غازي ومسامير مفصلية فولاذية ظاهرة.", da: "دراع ديال الشاشة بالريسور ديال الگاز والمسامير ديال الحديد باينين." },
    body: {
      en: "Your screen floats at the height of your eyes and moves with one finger. The hinges are machined aluminium on hardened steel pins, left visible because they are the best part, and the cables run inside the arm so the desk stays clear.",
      fr: "L’écran flotte à hauteur des yeux et se déplace d’un doigt. Les articulations sont en aluminium usiné sur des axes en acier trempé, laissés visibles parce que c’est la plus belle pièce, et les câbles passent dans le bras pour garder le bureau dégagé.",
      ar: "تطفو شاشتك بمستوى عينيك وتتحرك بإصبع واحد. المفاصل من الألمنيوم المخروط على مسامير من الفولاذ المقسّى، تُركت ظاهرة لأنها أجمل ما فيه، والكابلات تمرّ داخل الذراع فيبقى المكتب خاليًا.",
      da: "الشاشة كتبقى طايرة قد العينين وكتحرّكها بصبع واحد. المفاصل ديال الألومينيوم المخروط على مسامير ديال الحديد المسقي، خلّيناهم باينين حيت هوما أحسن حاجة فيه، والكابلات كيدوزو لداخل الدراع والبيرو كيبقى خاوي.",
    },
    specs: [
      [{ en: "Screens", fr: "Écrans", ar: "الشاشات", da: "الشاشات" }, { en: "17 to 49 in, 2 to 15 kg", fr: "17 à 49 pouces, 2 à 15 kg", ar: "من 17 إلى 49 بوصة، من 2 إلى 15 كغ", da: "من 17 حتى 49 پوس، من 2 حتى 15 كيلو" }],
      [{ en: "Reach", fr: "Portée", ar: "المدى", da: "الطول" }, { en: "Up to 640 mm from the clamp", fr: "Jusqu’à 640 mm de la pince", ar: "حتى 640 مم من المشبك", da: "حتى ل 640 ملّي من الپانص" }],
      [{ en: "Mount", fr: "Fixation", ar: "التثبيت", da: "التركيب" }, { en: "Clamp or grommet, VESA 75 and 100", fr: "Pince ou passe-câble, VESA 75 et 100", ar: "مشبك أو فتحة، VESA 75 و100", da: "پانص ولا تقبة، VESA 75 و100" }],
    ],
    inBox: { en: "Arm, clamp and grommet kits, VESA screws, cable covers.", fr: "Bras, kits pince et passe-câble, vis VESA, caches-câbles.", ar: "الذراع، طقم المشبك والفتحة، براغي VESA، أغطية الكابلات.", da: "الدراع، الپانص والتقبة، البراغي ديال VESA، والغطايات ديال الكابلات." },
    option: {
      name: { en: "Arms", fr: "Bras", ar: "الأذرع", da: "الدراعات" },
      values: [
        { code: "single", label: { en: "Single", fr: "Simple", ar: "مفرد", da: "واحد" } },
        { code: "dual", label: { en: "Dual", fr: "Double", ar: "مزدوج", da: "جوج" }, delta: 90 },
      ],
    },
    pairs: ["perch", "pulse"],
  },
  {
    slug: "perch", name: "Perch", category: "desk", price: 49, image: "s08", temp: "hot",
    imageAlt: { en: "The Perch phone stand, one folded slab of milled aluminium, holding a phone", fr: "Le support Perch, une seule plaque d’aluminium fraisé et pliée, qui tient un téléphone", ar: "حامل الهاتف Perch، صفيحة واحدة من الألمنيوم المخروط، يحمل هاتفًا", da: "الحامل Perch، طرف واحد ديال الألومينيوم المخروط، شادّ تيليفون" },
    line: { en: "Phone stand milled from one block of aluminium. 410 grams, it does not slide.", fr: "Support de téléphone fraisé dans un seul bloc d’aluminium. 410 grammes, il ne glisse pas.", ar: "حامل هاتف مخروط من كتلة ألمنيوم واحدة. 410 غرامات، لا ينزلق.", da: "حامل ديال التيليفون مخروط من بلوك واحد ديال الألومينيوم. 410 غرام، ما كيزلقش." },
    body: {
      en: "Perch holds your phone at 62 degrees beside the keyboard, upright or on its side, with or without a case. The tool marks from the mill are left on the inside faces on purpose; the outside is bead-blasted to match the Anvil 75.",
      fr: "Perch tient votre téléphone à 62 degrés à côté du clavier, debout ou couché, avec ou sans coque. Les traces d’outil sont laissées exprès sur les faces intérieures ; l’extérieur est microbillé comme l’Anvil 75.",
      ar: "يحمل Perch هاتفك بزاوية 62 درجة بجانب لوحة المفاتيح، عموديًا أو أفقيًا، بغطاء أو بدونه. تُركت آثار أداة التفريز عمدًا على الأوجه الداخلية، أما الخارج فمسفوع بالحبيبات ليطابق Anvil 75.",
      da: "Perch كيشدّ التيليفون ب 62 درجة حدا الكلافيي، واقف ولا مجلوق، بالكوك ولا بلاش. خلّينا الأثر ديال الماكينة بالقصد فالوجوه الداخلية، والبرّا مرمّل باش يجي بحال Anvil 75.",
    },
    specs: [
      [{ en: "Material", fr: "Matière", ar: "المادة", da: "المادة" }, { en: "6061 aluminium, one piece", fr: "Aluminium 6061, une seule pièce", ar: "ألمنيوم 6061، قطعة واحدة", da: "ألومينيوم 6061، طرف واحد" }],
      [{ en: "Weight", fr: "Poids", ar: "الوزن", da: "الوزن" }, { en: "410 g", fr: "410 g", ar: "410 غ", da: "410 غرام" }],
      [{ en: "Fits", fr: "Compatibilité", ar: "يناسب", da: "كيصلح ل" }, { en: "Phones and tablets up to 8 in", fr: "Téléphones et tablettes jusqu’à 8 pouces", ar: "الهواتف والأجهزة اللوحية حتى 8 بوصات", da: "التيليفونات والطابليط حتى ل 8 پوس" }],
    ],
    inBox: { en: "Stand with silicone pads fitted.", fr: "Support avec patins en silicone posés.", ar: "الحامل مع وسائد سيليكون مركّبة.", da: "الحامل والپاتات ديال السيليكون راكبين." },
    pairs: ["reach", "anvil-75"],
  },
  {
    slug: "pulse", name: "Pulse", category: "light", price: 129, image: "s10", temp: "hot",
    imageAlt: { en: "Two Pulse light bars washing a concrete wall in cyan and orange", fr: "Deux barres Pulse qui baignent un mur de béton de cyan et d’orange", ar: "عمودا Pulse يغمران جدارًا خرسانيًا بالسماوي والبرتقالي", da: "جوج ديال البارات Pulse كيصبغو حيط ديال البيطون بالسماوي والليموني" },
    line: { en: "A pair of frosted light bars that wash the wall behind your screen.", fr: "Une paire de barres lumineuses givrées qui baignent le mur derrière l’écran.", ar: "زوج من أعمدة الضوء المصنفرة تغمر الجدار خلف شاشتك.", da: "جوج ديال البارات ديال الضو كيصبغو الحيط اللي مور الشاشة." },
    body: {
      en: "Lighting the wall behind a screen lowers the contrast your eyes work against at night. Pulse does it in two temperatures, 2,200 K and 7,000 K and anything between, or follows the colours at the edge of your screen when you ask it to.",
      fr: "Éclairer le mur derrière l’écran réduit le contraste contre lequel vos yeux luttent la nuit. Pulse le fait en deux températures, 2 200 K et 7 000 K et tout ce qui est entre les deux, ou suit les couleurs du bord de l’écran quand vous le demandez.",
      ar: "إضاءة الجدار خلف الشاشة تخفّف التباين الذي تجهد عيناك أمامه ليلًا. يفعل Pulse ذلك بدرجتين، 2,200 كلفن و7,000 كلفن وما بينهما، أو يتبع ألوان حافة الشاشة متى طلبت.",
      da: "ملي كتضوّي الحيط اللي مور الشاشة، العينين ديالك كيعياو قل فالليل. Pulse كيدير هادشي بجوج ديال الحرارات، 2,200 و7,000 كلفن وكلشي اللي بيناتهم، ولا كيتبّع الألوان ديال الحاشية ديال الشاشة ملي تبغي.",
    },
    specs: [
      [{ en: "Height", fr: "Hauteur", ar: "الارتفاع", da: "الطول" }, { en: "40 cm each", fr: "40 cm chacune", ar: "40 سم لكل عمود", da: "40 سانتي لكل وحدة" }],
      [{ en: "Light", fr: "Lumière", ar: "الضوء", da: "الضو" }, { en: "2,200–7,000 K white, full colour", fr: "Blanc de 2 200 à 7 000 K, toutes couleurs", ar: "أبيض 2,200–7,000 كلفن، وكل الألوان", da: "بيض من 2,200 حتى 7,000 كلفن، وكاع الألوان" }],
      [{ en: "Power", fr: "Alimentation", ar: "الطاقة", da: "الضو الكهربائي" }, { en: "One USB-C cable for the pair", fr: "Un seul câble USB-C pour la paire", ar: "كابل USB-C واحد للزوج", da: "كابل USB-C واحد للجوج" }],
    ],
    inBox: { en: "Two bars, link cable, USB-C cable and power adapter.", fr: "Deux barres, câble de liaison, câble USB-C et adaptateur secteur.", ar: "عمودان، كابل وصل، كابل USB-C ومحوّل طاقة.", da: "جوج بارات، كابل باش تربطهم، كابل USB-C والشارجور." },
    pairs: ["anvil-75", "reach"],
  },
];

export const MONOLITH = {
  slug: "monolith", name: "Monolith", image: "s02",
  imageAlt: { en: "The Monolith tower PC standing alone in a dark concrete hall", fr: "La tour Monolith seule dans une halle de béton sombre", ar: "حاسوب Monolith البرجي واقفًا وحده في قاعة خرسانية مظلمة", da: "البيسي Monolith واقف بوحدو فصالة ديال البيطون مضلمة" } as Tx,
  line: { en: "Built to your parts list, cabled by hand, burned in for 24 hours.", fr: "Monté selon votre liste de pièces, câblé à la main, rodé pendant 24 heures.", ar: "يُجمَّع حسب قائمة قطعك، ويُمدّ بكابلاته يدويًا، ويُختبر 24 ساعة.", da: "كيتركّب على حساب الليستة ديالك، الكابلات باليد، وكيتجرّب 24 ساعة." } as Tx,
};

export const productBySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug);

/* ---------------------------------------------------------------- the builder */

export type Slot = "case" | "cpu" | "board" | "cooling" | "memory" | "gpu" | "storage" | "psu";
export type Part = {
  id: string;
  name: Tx;
  note: Tx;
  price: number;
  /** Peak draw in watts. */
  watts?: number;
  /** cpu: heat to remove; cooling: what it can remove. */
  tdp?: number;
  /** gpu: card length in mm; case: longest card that fits. */
  length?: number;
  /** cooling: radiator size; case: largest radiator that fits. */
  radiator?: number;
  /** board form factor; case: the ones it takes. */
  form?: "atx" | "matx";
  forms?: ("atx" | "matx")[];
  /** psu: rated output. */
  output?: number;
};

const W = (en: string, fr: string, ar: string, da?: string): Tx => ({ en, fr, ar, da });

export const SLOTS: { id: Slot; name: Tx; parts: Part[] }[] = [
  { id: "case", name: W("Case", "Boîtier", "الهيكل", "البواطة"), parts: [
    { id: "monolith", name: W("Monolith", "Monolith", "Monolith"), note: W("Full tower, cards to 420 mm, 360 mm radiator", "Grande tour, cartes jusqu’à 420 mm, radiateur 360 mm", "برج كامل، بطاقات حتى 420 مم، مشعّ 360 مم", "طور كامل، الكارطات حتى 420 ملّي، رادياتور 360 ملّي"), price: 249, length: 420, radiator: 360, forms: ["atx", "matx"] },
    { id: "monolith-mini", name: W("Monolith Mini", "Monolith Mini", "Monolith Mini"), note: W("Compact, mATX only, cards to 335 mm, 240 mm radiator", "Compact, mATX seulement, cartes jusqu’à 335 mm, radiateur 240 mm", "مدمج، mATX فقط، بطاقات حتى 335 مم، مشعّ 240 مم", "صغير، mATX بوحدها، الكارطات حتى 335 ملّي، رادياتور 240 ملّي"), price: 219, length: 335, radiator: 240, forms: ["matx"] },
  ] },
  { id: "cpu", name: W("Processor", "Processeur", "المعالج", "البروسيسور"), parts: [
    { id: "c6", name: W("6 cores, 4.8 GHz", "6 cœurs, 4,8 GHz", "6 أنوية، 4.8 غيغاهرتز", "6 ديال النوايات، 4.8 جيگا"), note: W("65 W, quiet and cool", "65 W, discret et froid", "65 واط، هادئ وبارد", "65 واط، ساكت وبارد"), price: 199, watts: 65, tdp: 65 },
    { id: "c8", name: W("8 cores, 5.2 GHz", "8 cœurs, 5,2 GHz", "8 أنوية، 5.2 غيغاهرتز", "8 ديال النوايات، 5.2 جيگا"), note: W("105 W, the gaming sweet spot", "105 W, l’équilibre pour jouer", "105 واط، الأنسب للألعاب", "105 واط، المزيان للّعب"), price: 329, watts: 105, tdp: 105 },
    { id: "c12", name: W("12 cores, 5.4 GHz", "12 cœurs, 5,4 GHz", "12 نواة، 5.4 غيغاهرتز", "12 ديال النوايات، 5.4 جيگا"), note: W("170 W, games while it streams", "170 W, joue et diffuse en même temps", "170 واط، يلعب ويبثّ معًا", "170 واط، كيلعب وكيبث فنفس الوقت"), price: 479, watts: 170, tdp: 170 },
    { id: "c16", name: W("16 cores, 5.7 GHz", "16 cœurs, 5,7 GHz", "16 نواة، 5.7 غيغاهرتز", "16 ديال النوايات، 5.7 جيگا"), note: W("230 W, renders and compiles", "230 W, rendu 3D et compilation", "230 واط، للتصيير والترجمة البرمجية", "230 واط، للرّوندو والكومپيلاسيون"), price: 649, watts: 230, tdp: 230 },
  ] },
  { id: "board", name: W("Motherboard", "Carte mère", "اللوحة الأم", "لاكارط ميغ"), parts: [
    { id: "b-matx", name: W("mATX, Wi-Fi 7", "mATX, Wi-Fi 7", "mATX، Wi-Fi 7"), note: W("Two M.2 slots, fits both cases", "Deux emplacements M.2, entre dans les deux boîtiers", "منفذا M.2، يناسب الهيكلين", "جوج بلايص M.2، كتدخل فجوج البواطات"), price: 199, watts: 45, form: "matx" },
    { id: "b-atx", name: W("ATX, Wi-Fi 7", "ATX, Wi-Fi 7", "ATX، Wi-Fi 7"), note: W("Four M.2 slots, 10 Gb Ethernet", "Quatre emplacements M.2, Ethernet 10 Gb", "أربعة منافذ M.2، إيثرنت 10 غيغابت", "ربعة بلايص M.2، إيثرنت 10 جيگا"), price: 289, watts: 55, form: "atx" },
  ] },
  { id: "cooling", name: W("Cooling", "Refroidissement", "التبريد", "التبريد"), parts: [
    { id: "air", name: W("Tower air cooler", "Ventirad tour", "مبرّد هوائي برجي", "مبرّد بالهوا"), note: W("Removes up to 150 W", "Évacue jusqu’à 150 W", "يزيل حتى 150 واط", "كيحيّد حتى 150 واط"), price: 89, watts: 6, tdp: 150, radiator: 0 },
    { id: "l240", name: W("240 mm liquid loop", "Boucle liquide 240 mm", "تبريد سائل 240 مم", "تبريد بالما 240 ملّي"), note: W("Removes up to 220 W", "Évacue jusqu’à 220 W", "يزيل حتى 220 واط", "كيحيّد حتى 220 واط"), price: 159, watts: 12, tdp: 220, radiator: 240 },
    { id: "l360", name: W("360 mm liquid loop", "Boucle liquide 360 mm", "تبريد سائل 360 مم", "تبريد بالما 360 ملّي"), note: W("Removes up to 300 W, clear cyan coolant", "Évacue jusqu’à 300 W, liquide cyan", "يزيل حتى 300 واط، بسائل سماوي شفاف", "كيحيّد حتى 300 واط، بالما السماوي"), price: 219, watts: 16, tdp: 300, radiator: 360 },
  ] },
  { id: "memory", name: W("Memory", "Mémoire", "الذاكرة", "الرام"), parts: [
    { id: "m32", name: W("32 GB DDR5-6000", "32 Go DDR5-6000", "32 غيغابايت DDR5-6000", "32 جيگا DDR5-6000"), note: W("Two sticks, plenty for games", "Deux barrettes, largement assez pour jouer", "شريحتان، تكفي الألعاب بسهولة", "جوج بارطات، كافيين للّعب"), price: 119, watts: 6 },
    { id: "m64", name: W("64 GB DDR5-6000", "64 Go DDR5-6000", "64 غيغابايت DDR5-6000", "64 جيگا DDR5-6000"), note: W("For editing and streaming", "Pour le montage et le streaming", "للمونتاج والبثّ", "للمونطاج والبث"), price: 219, watts: 8 },
    { id: "m96", name: W("96 GB DDR5-6000", "96 Go DDR5-6000", "96 غيغابايت DDR5-6000", "96 جيگا DDR5-6000"), note: W("For 3D scenes and big projects", "Pour les scènes 3D et les gros projets", "للمشاهد ثلاثية الأبعاد والمشاريع الكبيرة", "للمشاهد 3D والمشاريع الكبار"), price: 339, watts: 10 },
  ] },
  { id: "gpu", name: W("Graphics", "Carte graphique", "بطاقة الرسوميات", "الكارط گرافيك"), parts: [
    { id: "g8", name: W("8 GB graphics", "Graphique 8 Go", "رسوميات 8 غيغابايت", "گرافيك 8 جيگا"), note: W("1080p at high settings, 240 mm long", "1080p en réglages élevés, 240 mm", "1080p بإعدادات عالية، طولها 240 مم", "1080p فالإعدادات العالية، الطول 240 ملّي"), price: 299, watts: 160, length: 240 },
    { id: "g12", name: W("12 GB graphics", "Graphique 12 Go", "رسوميات 12 غيغابايت", "گرافيك 12 جيگا"), note: W("1440p at high settings, 285 mm long", "1440p en réglages élevés, 285 mm", "1440p بإعدادات عالية، طولها 285 مم", "1440p فالإعدادات العالية، الطول 285 ملّي"), price: 549, watts: 220, length: 285 },
    { id: "g16", name: W("16 GB graphics", "Graphique 16 Go", "رسوميات 16 غيغابايت", "گرافيك 16 جيگا"), note: W("1440p ultra or 4K high, 320 mm long", "1440p ultra ou 4K élevé, 320 mm", "1440p فائقة أو 4K عالية، طولها 320 مم", "1440p ألترا ولا 4K عالي، الطول 320 ملّي"), price: 899, watts: 300, length: 320 },
    { id: "g24", name: W("24 GB graphics", "Graphique 24 Go", "رسوميات 24 غيغابايت", "گرافيك 24 جيگا"), note: W("4K at ultra settings, 358 mm long", "4K en ultra, 358 mm", "4K بإعدادات فائقة، طولها 358 مم", "4K فالألترا، الطول 358 ملّي"), price: 1599, watts: 450, length: 358 },
  ] },
  { id: "storage", name: W("Storage", "Stockage", "التخزين", "التخزين"), parts: [
    { id: "s1", name: W("1 TB NVMe", "1 To NVMe", "1 تيرابايت NVMe", "1 تيرا NVMe"), note: W("About 12 big games", "Environ 12 gros jeux", "نحو 12 لعبة كبيرة", "شي 12 لعبة كبيرة"), price: 79, watts: 6 },
    { id: "s2", name: W("2 TB NVMe", "2 To NVMe", "2 تيرابايت NVMe", "2 تيرا NVMe"), note: W("About 25 big games", "Environ 25 gros jeux", "نحو 25 لعبة كبيرة", "شي 25 لعبة كبيرة"), price: 139, watts: 6 },
    { id: "s4", name: W("4 TB NVMe", "4 To NVMe", "4 تيرابايت NVMe", "4 تيرا NVMe"), note: W("A whole library plus footage", "Toute une bibliothèque, plus vos rushes", "مكتبة كاملة مع المقاطع", "المكتبة كاملة والفيديوهات معاها"), price: 279, watts: 7 },
  ] },
  { id: "psu", name: W("Power supply", "Alimentation", "مزوّد الطاقة", "الآليمونطاسيون"), parts: [
    { id: "p650", name: W("650 W", "650 W", "650 واط"), note: W("Gold efficiency, fully modular", "Rendement Gold, entièrement modulaire", "كفاءة ذهبية، معياري بالكامل", "كفاءة Gold، الكابلات كيتحيدو كاملين"), price: 99, output: 650 },
    { id: "p850", name: W("850 W", "850 W", "850 واط"), note: W("Gold efficiency, fully modular", "Rendement Gold, entièrement modulaire", "كفاءة ذهبية، معياري بالكامل", "كفاءة Gold، الكابلات كيتحيدو كاملين"), price: 139, output: 850 },
    { id: "p1000", name: W("1000 W", "1000 W", "1000 واط"), note: W("Platinum efficiency, fan stops at idle", "Rendement Platinum, ventilateur à l’arrêt au repos", "كفاءة بلاتينية، تتوقف المروحة في الخمول", "كفاءة Platinum، الفان كيوقف ملي يكون مرتاح"), price: 189, output: 1000 },
    { id: "p1200", name: W("1200 W", "1200 W", "1200 واط"), note: W("Platinum efficiency, fan stops at idle", "Rendement Platinum, ventilateur à l’arrêt au repos", "كفاءة بلاتينية، تتوقف المروحة في الخمول", "كفاءة Platinum، الفان كيوقف ملي يكون مرتاح"), price: 249, output: 1200 },
  ] },
];

export type Build = Record<Slot, string>;

export const PRESETS: { id: string; name: string; for: Tx; build: Build }[] = [
  { id: "ember", name: "Ember", for: W("1440p gaming", "Jeu en 1440p", "ألعاب 1440p", "اللعب ف 1440p"), build: { case: "monolith", cpu: "c8", board: "b-atx", cooling: "l240", memory: "m32", gpu: "g12", storage: "s2", psu: "p850" } },
  { id: "frost", name: "Frost", for: W("Small and quiet", "Petit et silencieux", "صغير وهادئ", "صغير وساكت"), build: { case: "monolith-mini", cpu: "c8", board: "b-matx", cooling: "l240", memory: "m32", gpu: "g16", storage: "s2", psu: "p850" } },
  { id: "inferno", name: "Inferno", for: W("4K and streaming", "4K et streaming", "4K والبثّ", "4K والبث"), build: { case: "monolith", cpu: "c16", board: "b-atx", cooling: "l360", memory: "m64", gpu: "g24", storage: "s4", psu: "p1200" } },
];

export const part = (slot: Slot, id: string): Part => {
  const s = SLOTS.find((x) => x.id === slot)!;
  return s.parts.find((p) => p.id === id) ?? s.parts[0];
};

/** Fans, pump headroom and USB devices on top of the parts' own draw. */
const OVERHEAD = 30;

export type Check = { slot: Slot; level: "ok" | "warn" | "stop"; text: Tx };

/** Everything the builder shows: price, draw, and every compatibility rule, checked live. */
export function evaluate(b: Build) {
  const p = Object.fromEntries((Object.keys(b) as Slot[]).map((k) => [k, part(k, b[k])])) as Record<Slot, Part>;
  const parts = (Object.keys(p) as Slot[]).reduce((a, k) => a + p[k].price, 0);
  const price = parts + ASSEMBLY;
  const load = (["cpu", "board", "cooling", "memory", "gpu", "storage"] as Slot[]).reduce((a, k) => a + (p[k].watts ?? 0), 0) + OVERHEAD;
  const output = p.psu.output ?? 0;
  const checks: Check[] = [];
  const caseName = p.case.name.en;

  if (!p.case.forms?.includes(p.board.form ?? "atx")) {
    checks.push({ slot: "board", level: "stop", text: W(`${caseName} takes mATX boards only.`, `${caseName} n’accepte que des cartes mATX.`, `يقبل ${caseName} لوحات mATX فقط.`, `${caseName} كيقبل غير لاكارط mATX.`) });
  } else {
    checks.push({ slot: "board", level: "ok", text: W(`The board fits the ${caseName}.`, `La carte entre dans le ${caseName}.`, `اللوحة تناسب ${caseName}.`, `لاكارط كتدخل ف ${caseName}.`) });
  }
  const gl = p.gpu.length ?? 0, gm = p.case.length ?? 0;
  if (gl > gm) checks.push({ slot: "gpu", level: "stop", text: W(`The card is ${gl} mm; the ${caseName} takes ${gm} mm.`, `La carte mesure ${gl} mm ; le ${caseName} en accepte ${gm}.`, `طول البطاقة ${gl} مم، و${caseName} يتسع لـ ${gm} مم.`, `الكارط فيها ${gl} ملّي، و${caseName} كيدّي غير ${gm} ملّي.`) });
  else checks.push({ slot: "gpu", level: "ok", text: W(`${gm - gl} mm to spare around the graphics card.`, `${gm - gl} mm de marge autour de la carte graphique.`, `يتبقى ${gm - gl} مم حول بطاقة الرسوميات.`, `باقي ${gm - gl} ملّي ديال البلاصة حدا الكارط.`) });
  const rad = p.cooling.radiator ?? 0, rm = p.case.radiator ?? 0;
  if (rad > rm) checks.push({ slot: "cooling", level: "stop", text: W(`A ${rad} mm radiator does not fit the ${caseName}.`, `Un radiateur de ${rad} mm n’entre pas dans le ${caseName}.`, `المشعّ ${rad} مم لا يدخل في ${caseName}.`, `رادياتور ديال ${rad} ملّي ما كيدخلش ف ${caseName}.`) });
  const heat = p.cpu.tdp ?? 0, cap = p.cooling.tdp ?? 0;
  if (cap < heat) checks.push({ slot: "cooling", level: "stop", text: W(`The processor makes ${heat} W of heat; this cooler removes ${cap} W.`, `Le processeur produit ${heat} W de chaleur ; ce refroidissement en évacue ${cap}.`, `يولّد المعالج ${heat} واط من الحرارة، وهذا المبرّد يزيل ${cap} واط.`, `البروسيسور كيخرج ${heat} واط ديال السخانة، وهاد المبرّد كيحيّد غير ${cap}.`) });
  else if (rad <= rm) checks.push({ slot: "cooling", level: "ok", text: W(`Cooling has ${cap - heat} W in hand.`, `Le refroidissement garde ${cap - heat} W de réserve.`, `لدى التبريد فائض ${cap - heat} واط.`, `التبريد باقي عندو ${cap - heat} واط.`) });
  const head = output ? Math.round((1 - load / output) * 100) : 0;
  if (load > output) checks.push({ slot: "psu", level: "stop", text: W(`Peak draw is ${load} W, more than the ${output} W supply.`, `La pointe atteint ${load} W, plus que l’alimentation de ${output} W.`, `ذروة الاستهلاك ${load} واط، أكثر من مزوّد ${output} واط.`, `الذروة ديال الاستهلاك ${load} واط، كتر من ${output} واط ديال الآليمونطاسيون.`) });
  else if (head < 20) checks.push({ slot: "psu", level: "warn", text: W(`Only ${head}% headroom. We fit at least 20%.`, `Seulement ${head} % de marge. Nous en gardons au moins 20 %.`, `هامش ${head}% فقط. نحن نترك 20% على الأقل.`, `غير ${head}% ديال الهامش. حنا كنخليو 20% على الأقل.`) });
  else checks.push({ slot: "psu", level: "ok", text: W(`${head}% headroom on the power supply.`, `${head} % de marge sur l’alimentation.`, `هامش ${head}% في مزوّد الطاقة.`, `${head}% ديال الهامش فالآليمونطاسيون.`) });

  const blocked = checks.some((c) => c.level === "stop");
  return { parts: p, price, load, output, ratio: output ? load / output : 1, checks, blocked };
}

export const cheapestPreset = () => Math.min(...PRESETS.map((x) => evaluate(x.build).price));
export const DEFAULT_BUILD = PRESETS[0].build;
export const isBuild = (v: unknown): v is Build => !!v && typeof v === "object" && SLOTS.every((s) => typeof (v as Record<string, unknown>)[s.id] === "string");

/* ---------------------------------------------------------------- cart */

export type Line =
  | { key: string; kind: "gear"; slug: string; option?: string; qty: number }
  | { key: string; kind: "build"; build: Build; qty: number };

export type Order = { ref: string; at: string; total: number; count: number; name: string; email: string; city: string; country: string; ship: "standard" | "express" };

export function linePrice(l: Line): number {
  if (l.kind === "build") return evaluate(l.build).price;
  const p = productBySlug(l.slug);
  if (!p) return 0;
  const o = p.option?.values.find((v) => v.code === l.option);
  return p.price + (o?.delta ?? 0);
}

export const EXPRESS = 29;

export const COUNTRIES: { code: string; name: Tx }[] = [
  { code: "US", name: W("United States", "États-Unis", "الولايات المتحدة", "ميريكان") },
  { code: "CA", name: W("Canada", "Canada", "كندا", "كندا") },
  { code: "GB", name: W("United Kingdom", "Royaume-Uni", "المملكة المتحدة", "النگليز") },
  { code: "FR", name: W("France", "France", "فرنسا", "فرانسا") },
  { code: "DE", name: W("Germany", "Allemagne", "ألمانيا", "ألمانيا") },
  { code: "NL", name: W("Netherlands", "Pays-Bas", "هولندا", "هولندا") },
  { code: "ES", name: W("Spain", "Espagne", "إسبانيا", "صبانيا") },
  { code: "AE", name: W("United Arab Emirates", "Émirats arabes unis", "الإمارات العربية المتحدة", "الإمارات") },
];

/** Whole dollars, for list prices. */
export const USD0 = { minimumFractionDigits: 0, maximumFractionDigits: 0 } as const;
