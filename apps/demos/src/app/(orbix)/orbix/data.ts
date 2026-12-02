// Orbix: products, the phones they are cut for, and the rules that decide what fits.
// Plain data, safe for server pages and client parts alike.
import { pick, type Lang, type Tx } from "@/kit/i18n/core";

export const BASE = "/orbix";
export const NAME = "Orbix";
export const EMAIL = "help@orbix.example";
export const PHONE = "+31 10 555 0182";
export const ADDRESS = "Orbix Lab, Havenkade 14, 3024 AB Rotterdam, Netherlands";

/** Flip to true once the generated photographs and the hero loop are in public/studio/orbix/. */
export const ASSETS = true;
export const STUDIO = "/studio/orbix";

export type Shot = "s01" | "s02" | "s03" | "s04" | "s05" | "s06" | "s07" | "s08" | "s09" | "s10";
/** Width / height of each photograph, as generated. */
export const RATIO: Record<Shot, [number, number]> = {
  s01: [16, 9], s02: [21, 9], s03: [4, 5], s04: [1, 1], s05: [4, 5], s06: [3, 4], s07: [16, 9], s08: [1, 1], s09: [21, 9], s10: [4, 5],
};
/** Width of the large file: portrait and square photographs are kept at their native width, not upscaled. */
export const WIDE: Record<Shot, number> = {
  s01: 2400, s02: 2400, s03: 1856, s04: 2048, s05: 1856, s06: 1792, s07: 2400, s08: 2048, s09: 2400, s10: 1856,
};
export const shot = (id: Shot, size: "lg" | "sm" = "lg") => `${STUDIO}/${id}${size === "sm" ? "-sm" : ""}.webp`;

// ---------- money ----------
export const CURRENCY = "EUR";
export const FREE_SHIP = 60;
export const SHIP_STANDARD = 5.9;
export const SHIP_EXPRESS = 12;
/** Bundle rule: three different products take 10% off the bag, five take 20%. */
export const BUNDLE = [
  { at: 5, off: 0.2 },
  { at: 3, off: 0.1 },
] as const;
export const bundleOff = (distinct: number) => BUNDLE.find((b) => distinct >= b.at)?.off ?? 0;

// ---------- phones ----------
export type Layout = "disc" | "pill" | "square" | "corner";
export type Model = { id: string; maker: string; name: string; screen: number; layout: Layout; magnets: boolean };

export const MAKERS = ["Corvo", "Nilo", "Teral", "Velin"] as const;
export const MODELS: Model[] = [
  { id: "corvo-9", maker: "Corvo", name: "Corvo 9", screen: 6.1, layout: "disc", magnets: true },
  { id: "corvo-9-max", maker: "Corvo", name: "Corvo 9 Max", screen: 6.7, layout: "disc", magnets: true },
  { id: "nilo-air", maker: "Nilo", name: "Nilo Air", screen: 6.4, layout: "pill", magnets: false },
  { id: "nilo-air-plus", maker: "Nilo", name: "Nilo Air Plus", screen: 6.8, layout: "pill", magnets: false },
  { id: "teral-x2", maker: "Teral", name: "Teral X2", screen: 6.6, layout: "square", magnets: false },
  { id: "teral-x2-mini", maker: "Teral", name: "Teral X2 Mini", screen: 5.9, layout: "square", magnets: false },
  { id: "velin-one", maker: "Velin", name: "Velin One", screen: 6.2, layout: "corner", magnets: true },
];
export const modelById = (id?: string | null) => MODELS.find((m) => m.id === id);

export const LAYOUT_NAME: Record<Layout, Tx> = {
  disc: { en: "round camera disc", fr: "disque photo rond", ar: "قرص كاميرا دائري", da: "كاميرا مدوّرة" },
  pill: { en: "tall camera strip", fr: "bande photo verticale", ar: "شريط كاميرا طولي", da: "كاميرا طويلة" },
  square: { en: "square camera island", fr: "îlot photo carré", ar: "جزيرة كاميرا مربعة", da: "كاميرا مربعة" },
  corner: { en: "corner camera trio", fr: "trio photo en coin", ar: "ثلاث كاميرات في الزاوية", da: "تلاتة كاميرات فالقنت" },
};

// ---------- products ----------
export type Cat = "cases" | "power" | "audio" | "mounts" | "camera" | "cables";
export const CATS: { id: Cat; name: Tx }[] = [
  { id: "cases", name: { en: "Cases", fr: "Coques", ar: "الأغطية", da: "الكوكات" } },
  { id: "power", name: { en: "Charging", fr: "Recharge", ar: "الشحن", da: "الشارج" } },
  { id: "audio", name: { en: "Sound", fr: "Son", ar: "الصوت", da: "الصوت" } },
  { id: "mounts", name: { en: "Mounts", fr: "Supports", ar: "الحوامل", da: "الحوامل" } },
  { id: "camera", name: { en: "Camera", fr: "Photo", ar: "التصوير", da: "التصوير" } },
  { id: "cables", name: { en: "Cables", fr: "Câbles", ar: "الكوابل", da: "الكابلات" } },
];

export type Option = { id: string; name: Tx; price?: number; swatch?: string };
export type Rule = "model" | "magnet" | "lens" | "ring" | "any";
export type Product = {
  slug: string; name: string; cat: Cat; price: number; shot: Shot | null; rule: Rule;
  /** What it is, in a few words. */
  kind: Tx;
  /** One line for lists and the orbit. */
  line: Tx;
  /** The product page's paragraph. */
  long: Tx;
  /** The one figure that matters, shown large. */
  figure: { value: string; label: Tx };
  specs: [Tx, string | Tx][];
  box: Tx;
  alt: Tx;
  options?: { label: Tx; list: Option[] };
};

export const PRODUCTS: Product[] = [
  {
    slug: "halo-case", name: "Halo", cat: "cases", price: 39, shot: "s03", rule: "model",
    kind: { en: "Magnetic case", fr: "Coque magnétique", ar: "غطاء مغناطيسي", da: "كوك مغناطيسي" },
    line: { en: "A clear shell with a magnet ring and a raised edge round the camera.", fr: "Une coque translucide, un anneau d’aimants et un rebord surélevé autour de l’objectif.", ar: "غلاف شفاف بحلقة مغناطيس وحافة مرتفعة حول الكاميرا.", da: "كوك شفاف فيه حلقة ديال المغناطيس وحاشية عالية دايرة بالكاميرا." },
    long: { en: "Halo is cut for one phone at a time, so the buttons click where your thumb expects them and the camera sits inside a ring that stands 1.2 mm proud of the glass. The magnet ring is moulded into the back: chargers, power banks and mounts find it without looking.", fr: "Halo est taillée pour un seul modèle à la fois : les boutons cliquent là où le pouce les attend, et l’objectif se loge dans un anneau qui dépasse le verre de 1,2 mm. L’anneau d’aimants est moulé dans le dos : chargeurs, batteries et supports le trouvent sans viser.", ar: "يُفصَّل Halo لهاتف واحد في كل مرة، فتنقر الأزرار حيث يتوقعها إبهامك، وتجلس الكاميرا داخل حلقة ترتفع 1.2 مم فوق الزجاج. حلقة المغناطيس مصبوبة في الظهر: الشواحن وبطاريات الطاقة والحوامل تجدها دون عناء.", da: "Halo كيتفصّل لتيليفون واحد فكل مرة، البوطونات كيكليكيو فين كيتسناهم الصبع ديالك، والكاميرا كتجلس وسط حلقة طالعة 1.2 مم على الزاج. حلقة المغناطيس مصبوبة فالظهر: الشارجورات والباور بانك والحوامل كيلقاوها بوحدهم." },
    figure: { value: "1.8 m", label: { en: "drop onto concrete, tested on every batch", fr: "de chute sur béton, testée sur chaque lot", ar: "سقوط على الخرسانة، مُختبر في كل دفعة", da: "طيحة على البيطون، مجرّبة فكل دفعة" } },
    specs: [
      [{ en: "Material", fr: "Matière", ar: "المادة", da: "المادة" }, { en: "Polycarbonate shell, TPU edge", fr: "Coque polycarbonate, bord TPU", ar: "غلاف بولي كربونات، حافة TPU", da: "بولي كاربونات، الحاشية TPU" }],
      [{ en: "Magnets", fr: "Aimants", ar: "المغناطيس", da: "المغناطيس" }, { en: "36 N ring, moulded in", fr: "Anneau 36 N, moulé", ar: "حلقة 36 نيوتن مصبوبة", da: "حلقة 36 N مصبوبة" }],
      [{ en: "Camera ring", fr: "Anneau photo", ar: "حلقة الكاميرا", da: "حلقة الكاميرا" }, "+1.2 mm"],
      [{ en: "Weight", fr: "Poids", ar: "الوزن", da: "الوزن" }, "31 g"],
    ],
    box: { en: "Halo case, cut for your model", fr: "Coque Halo, taillée pour votre modèle", ar: "غطاء Halo مفصّل لطرازك", da: "كوك Halo مفصّل على الموديل ديالك" },
    alt: { en: "Five Halo cases in different colours balanced in a leaning tower on a blue plinth", fr: "Cinq coques Halo de couleurs différentes en équilibre sur un socle bleu", ar: "خمسة أغطية Halo بألوان مختلفة متوازنة في برج مائل فوق قاعدة زرقاء", da: "خمسة ديال الكوكات Halo بألوان مختلفين واقفين فوق بعضياتهم على قاعدة زرقا" },
    options: { label: { en: "Colour", fr: "Couleur", ar: "اللون", da: "اللون" }, list: [
      { id: "cobalt", name: { en: "Smoked cobalt", fr: "Cobalt fumé", ar: "كوبالت مدخّن", da: "كوبالت مدخّن" }, swatch: "#2a3bb8" },
      { id: "ice", name: { en: "Ice clear", fr: "Glace", ar: "شفاف جليدي", da: "شفاف بحال الثلج" }, swatch: "#dfe6ee" },
      { id: "signal", name: { en: "Signal orange", fr: "Orange signal", ar: "برتقالي", da: "ليموني" }, swatch: "#ff5a1f" },
      { id: "graphite", name: { en: "Graphite", fr: "Graphite", ar: "غرافيت", da: "غرافيت" }, swatch: "#3a3d46" },
      { id: "chrome", name: { en: "Chrome", fr: "Chrome", ar: "كروم", da: "كروم" }, swatch: "#c9ced8" },
    ] },
  },
  {
    slug: "puck-charger", name: "Puck", cat: "power", price: 49, shot: "s04", rule: "magnet",
    kind: { en: "Magnetic charger", fr: "Chargeur magnétique", ar: "شاحن مغناطيسي", da: "شارجور مغناطيسي" },
    line: { en: "A 56 mm disc that lines itself up and charges at 15 W.", fr: "Un disque de 56 mm qui s’aligne tout seul et charge à 15 W.", ar: "قرص بقطر 56 مم يضبط نفسه ويشحن بقدرة 15 واط.", da: "بلاكة مدوّرة 56 مم كتصفّ راسها بوحدها وكتشارجي ب 15 W." },
    long: { en: "Bring Puck near the back of the phone and the magnets do the aiming: the coils meet dead centre, so nothing is wasted as heat. The cable is braided and 1.5 m long, the rim is brushed aluminium, and the top is soft enough that it will not mark the case.", fr: "Approchez Puck du dos du téléphone et les aimants visent pour vous : les bobines se rencontrent pile au centre, rien ne part en chaleur. Le câble tressé mesure 1,5 m, le cerclage est en aluminium brossé et le dessus assez doux pour ne pas marquer la coque.", ar: "قرّب Puck من ظهر الهاتف وسيتولى المغناطيس التصويب: تلتقي الملفات في المنتصف تمامًا، فلا يضيع شيء على شكل حرارة. الكابل مضفور بطول 1.5 م، والإطار من الألمنيوم المصقول، والوجه ناعم لا يخدش الغطاء.", da: "قرّب Puck لظهر التيليفون والمغناطيس هو اللي كيصوّب: البوبينات كيتلاقاو فالوسط نيشان، وما كيضيع والو فالسخانة. الكابل مضفور وطولو 1.5 م، الحاشية ألومينيوم، والوجه رطب ما كيخسرش الكوك." },
    figure: { value: "15 W", label: { en: "magnetic wireless charging", fr: "de charge sans fil magnétique", ar: "شحن لاسلكي مغناطيسي", da: "شارج بلا خيط بالمغناطيس" } },
    specs: [
      [{ en: "Output", fr: "Puissance", ar: "القدرة", da: "القوة" }, "15 W"],
      [{ en: "Size", fr: "Taille", ar: "الحجم", da: "القدّ" }, "56 × 8 mm"],
      [{ en: "Cable", fr: "Câble", ar: "الكابل", da: "الكابل" }, { en: "1.5 m braided, USB-C", fr: "1,5 m tressé, USB-C", ar: "1.5 م مضفور، USB-C", da: "1.5 م مضفور، USB-C" }],
      [{ en: "Needs", fr: "Nécessite", ar: "يتطلب", da: "خاصّو" }, { en: "A 20 W USB-C plug", fr: "Un bloc USB-C de 20 W", ar: "محوّل USB-C بقدرة 20 واط", da: "بريز USB-C ديال 20 W" }],
    ],
    box: { en: "Puck with attached cable", fr: "Puck et son câble", ar: "Puck مع الكابل المثبّت", da: "Puck مع الكابل ديالو" },
    alt: { en: "A round blue charger with a brushed silver rim on a mirror surface, its orange cable curling away", fr: "Un chargeur rond bleu au cerclage argenté sur une surface miroir, son câble orange en spirale", ar: "شاحن دائري أزرق بإطار فضي على سطح لامع، وكابله البرتقالي ملتفّ", da: "شارجور مدوّر زرق بحاشية فضية فوق مراية، والكابل الليموني ملوي" },
  },
  {
    slug: "brick-power-bank", name: "Brick", cat: "power", price: 69, shot: "s05", rule: "magnet",
    kind: { en: "Magnetic power bank", fr: "Batterie magnétique", ar: "بطارية مغناطيسية", da: "باور بانك مغناطيسي" },
    line: { en: "10,000 mAh that snaps on the back and rides along.", fr: "10 000 mAh qui se fixent au dos et vous suivent partout.", ar: "10,000 مللي أمبير تلتصق بالظهر وترافقك.", da: "10,000 mAh كيتلصقو فالظهر وكيمشيو معاك." },
    long: { en: "Brick holds two full charges for most phones and is half the phone’s height, so it stays clear of your fingers. The shell is frosted so you can see the board inside; the orange dot tells you it is working. It charges itself and the phone together over one USB-C cable.", fr: "Brick contient deux recharges complètes pour la plupart des téléphones et ne fait que la moitié de leur hauteur : il laisse les doigts tranquilles. La coque givrée laisse voir la carte ; le point orange indique qu’il travaille. Un seul câble USB-C recharge Brick et le téléphone ensemble.", ar: "تكفي Brick لشحنتين كاملتين لمعظم الهواتف، وطولها نصف طول الهاتف فلا تزعج أصابعك. الغلاف مُصنفر يُظهر اللوحة في الداخل، والنقطة البرتقالية تخبرك أنها تعمل. تُشحن هي والهاتف معًا بكابل USB-C واحد.", da: "Brick كيعطي جوج شارجات كاملين لأغلب التيليفونات، وطولو نص التيليفون باش ما يقلقش الصبوعة. الغلاف مضبّب كيبان منو الكارط اللي لداخل، والنقطة الليمونية كتقول ليك راه خدام. كيتشارجا هو والتيليفون بجوج بكابل USB-C واحد." },
    figure: { value: "10,000 mAh", label: { en: "about two full charges", fr: "environ deux recharges complètes", ar: "قرابة شحنتين كاملتين", da: "تقريبًا جوج شارجات كاملين" } },
    specs: [
      [{ en: "Capacity", fr: "Capacité", ar: "السعة", da: "السعة" }, "10,000 mAh"],
      [{ en: "Wireless out", fr: "Sortie sans fil", ar: "خرج لاسلكي", da: "خرج بلا خيط" }, "7.5 W"],
      [{ en: "Cable out / in", fr: "Sortie / entrée câble", ar: "خرج / دخل بالكابل", da: "خرج / دخل بالكابل" }, "USB-C 20 W"],
      [{ en: "Weight", fr: "Poids", ar: "الوزن", da: "الوزن" }, "168 g"],
    ],
    box: { en: "Brick and a 30 cm braided USB-C cable", fr: "Brick et un câble USB-C tressé de 30 cm", ar: "Brick وكابل USB-C مضفور بطول 30 سم", da: "Brick وكابل USB-C مضفور ديال 30 سم" },
    alt: { en: "A phone standing on a concrete ledge at dusk with a frosted white power bank on its back", fr: "Un téléphone posé sur un rebord en béton au crépuscule, une batterie blanche givrée au dos", ar: "هاتف على حافة خرسانية عند الغسق وعلى ظهره بطارية بيضاء مُصنفرة", da: "تيليفون واقف على حاشية ديال البيطون مع المغرب وفظهرو باور بانك بيض مضبّب" },
  },
  {
    slug: "pebble-earbuds", name: "Pebble", cat: "audio", price: 129, shot: "s06", rule: "any",
    kind: { en: "Wireless earbuds", fr: "Écouteurs sans fil", ar: "سماعات لاسلكية", da: "سماعات بلا خيط" },
    line: { en: "Stemless buds in a case shaped like a river stone.", fr: "Des écouteurs sans tige dans un étui en forme de galet.", ar: "سماعات بلا ساق في علبة على شكل حصاة نهر.", da: "سماعات بلا عود فعلبة بحال حجرة ديال الواد." },
    long: { en: "Pebble sits flush in the ear with nothing hanging out, so it stays put on a run and under a hood. Noise cancelling has three levels and a transparency mode on a long press. The case charges on Puck, or on any Qi pad.", fr: "Pebble affleure dans l’oreille, rien ne dépasse : il tient en courant comme sous une capuche. La réduction de bruit a trois niveaux et un mode transparence par appui long. L’étui se recharge sur Puck ou sur n’importe quel socle Qi.", ar: "تستقر Pebble داخل الأذن دون أن يبرز منها شيء، فتثبت أثناء الجري وتحت القبعة. لإلغاء الضوضاء ثلاثة مستويات، ووضع الشفافية بضغطة طويلة. تُشحن العلبة على Puck أو أي قاعدة Qi.", da: "Pebble كتدخل فالودن بلا ما يبان منها والو، كتبقى ثابتة وانت كتجري ولا تحت القبّ. حيد الصداع فيه تلاتة ديال المستويات، ووضع الشفافية بضغطة طويلة. العلبة كتشارجا على Puck ولا على أي قاعدة Qi." },
    figure: { value: "32 h", label: { en: "of listening with the case", fr: "d’écoute avec l’étui", ar: "من الاستماع مع العلبة", da: "ديال السماع مع العلبة" } },
    specs: [
      [{ en: "Battery", fr: "Autonomie", ar: "البطارية", da: "البطارية" }, { en: "8 h buds, 32 h with case", fr: "8 h écouteurs, 32 h avec l’étui", ar: "8 س للسماعات، 32 س مع العلبة", da: "8 س للسماعات، 32 س مع العلبة" }],
      [{ en: "Noise cancelling", fr: "Réduction de bruit", ar: "إلغاء الضوضاء", da: "حيد الصداع" }, { en: "3 levels + transparency", fr: "3 niveaux + transparence", ar: "3 مستويات + الشفافية", da: "3 مستويات + الشفافية" }],
      [{ en: "Water", fr: "Eau", ar: "الماء", da: "الما" }, "IPX5"],
      [{ en: "Connection", fr: "Connexion", ar: "الاتصال", da: "الربط" }, "Bluetooth 5.4"],
    ],
    box: { en: "Pebble buds, case, three sizes of tips", fr: "Écouteurs Pebble, étui, embouts en trois tailles", ar: "سماعات Pebble، العلبة، ثلاثة مقاسات للأطراف", da: "سماعات Pebble، العلبة، تلاتة ديال القياسات ديال الراس" },
    alt: { en: "Two blue earbuds hovering above their open round case on a pale grey background", fr: "Deux écouteurs bleus en lévitation au-dessus de leur étui rond ouvert sur fond gris clair", ar: "سماعتان زرقاوان تطفوان فوق علبتهما الدائرية المفتوحة على خلفية رمادية فاتحة", da: "جوج سماعات زرقين طايرين فوق العلبة المدوّرة ديالهم محلولة، والخلفية رمادية فاتحة" },
  },
  {
    slug: "arm-mount", name: "Arm", cat: "mounts", price: 59, shot: "s07", rule: "magnet",
    kind: { en: "Magnetic mount", fr: "Support magnétique", ar: "حامل مغناطيسي", da: "حامل مغناطيسي" },
    line: { en: "Two joints and a magnet ring, for the desk or the car.", fr: "Deux articulations et un anneau d’aimants, pour le bureau ou la voiture.", ar: "مفصلان وحلقة مغناطيس، للمكتب أو للسيارة.", da: "جوج مفاصل وحلقة مغناطيس، للمكتب ولا للطوموبيل." },
    long: { en: "Arm holds the phone at any angle with one hand: the joints are stiff enough not to droop over cobbles, loose enough to swing round for a call. The desk version clamps up to 40 mm; the vent version grips flat and round vents without tools.", fr: "Arm tient le téléphone à n’importe quel angle, réglable d’une main : des articulations assez fermes pour ne pas plier sur les pavés, assez souples pour pivoter le temps d’un appel. La version bureau se fixe jusqu’à 40 mm ; la version aération serre les grilles plates ou rondes sans outil.", ar: "يثبّت Arm الهاتف بأي زاوية بيد واحدة: المفاصل صلبة لا ترتخي على الطرق الوعرة، ومرنة تكفي لتدويره عند مكالمة. نسخة المكتب تُثبَّت على سطح حتى 40 مم، ونسخة فتحة التهوية تمسك الفتحات المسطحة والدائرية دون أدوات.", da: "Arm كيشد التيليفون فأي زاوية بيد وحدة: المفاصل قاسحين ما كيطيحوش فالطريق الخايبة، ورطبين باش تدوّرو ملي تجيك عيطة. النسخة ديال المكتب كتشد حتى 40 مم، والنسخة ديال البلاصة ديال الهوا كتشد بلا حتى شي أداة." },
    figure: { value: "360°", label: { en: "turn on two joints, one hand", fr: "de rotation sur deux articulations, d’une main", ar: "دوران على مفصلين بيد واحدة", da: "دورة على جوج مفاصل بيد وحدة" } },
    specs: [
      [{ en: "Hold", fr: "Maintien", ar: "قوة التثبيت", da: "الشدّة" }, "36 N"],
      [{ en: "Reach", fr: "Portée", ar: "الامتداد", da: "الطول" }, { en: "Desk 22 cm, vent 9 cm", fr: "Bureau 22 cm, aération 9 cm", ar: "مكتب 22 سم، تهوية 9 سم", da: "مكتب 22 سم، الهوا 9 سم" }],
      [{ en: "Material", fr: "Matière", ar: "المادة", da: "المادة" }, { en: "Aluminium, steel joints", fr: "Aluminium, articulations acier", ar: "ألمنيوم، مفاصل فولاذية", da: "ألومينيوم، مفاصل ديال الحديد" }],
    ],
    box: { en: "Arm head, arm, desk clamp or vent clip", fr: "Tête Arm, bras, pince bureau ou clip d’aération", ar: "رأس Arm، الذراع، ملقط المكتب أو مشبك التهوية", da: "الراس ديال Arm، الدراع، الملقاط ديال المكتب ولا ديال الهوا" },
    alt: { en: "A phone on a silver magnetic mount in a car at night, city lights blurred through the windscreen", fr: "Un téléphone sur un support magnétique argenté dans une voiture la nuit, les lumières de la ville floues derrière le pare-brise", ar: "هاتف على حامل مغناطيسي فضي داخل سيارة ليلًا، وأضواء المدينة ضبابية خلف الزجاج", da: "تيليفون على حامل مغناطيسي فضي فطوموبيل فالليل، والضو ديال المدينة مضبّب ورا الزاج" },
    options: { label: { en: "Fits", fr: "Fixation", ar: "التثبيت", da: "فين" }, list: [
      { id: "desk", name: { en: "Desk clamp", fr: "Pince de bureau", ar: "ملقط مكتب", da: "ملقاط المكتب" }, price: 59 },
      { id: "vent", name: { en: "Car vent", fr: "Grille d’aération", ar: "فتحة تهوية السيارة", da: "الهوا ديال الطوموبيل" }, price: 45 },
    ] },
  },
  {
    slug: "lens-kit", name: "Lens kit", cat: "camera", price: 89, shot: "s08", rule: "lens",
    kind: { en: "Clip-on lenses", fr: "Objectifs à clipser", ar: "عدسات بمشبك", da: "عدسات كيتشبكو" },
    line: { en: "Wide, macro and fisheye, in anodised aluminium.", fr: "Grand-angle, macro et fisheye, en aluminium anodisé.", ar: "واسعة، ماكرو، وعين السمكة، من الألمنيوم المؤكسد.", da: "واسعة، ماكرو، وعين الحوتة، ألومينيوم مأكسد." },
    long: { en: "Three lenses that clip over the main camera in a second: wide fits a whole room into a frame, macro gets to 15 mm from a leaf, fisheye bends the street into a ball. Multi-coated glass, no plastic elements. The clip opens to 40 mm, so it needs a camera that is not taller than that.", fr: "Trois objectifs qui se clipsent en une seconde sur l’appareil principal : le grand-angle fait entrer une pièce entière dans le cadre, la macro descend à 15 mm d’une feuille, le fisheye courbe la rue en boule. Verre multicouche, aucune lentille plastique. La pince s’ouvre à 40 mm : l’objectif ne doit pas être plus haut.", ar: "ثلاث عدسات تُثبَّت فوق الكاميرا الرئيسية في ثانية: الواسعة تُدخل غرفة كاملة في الإطار، والماكرو تقترب حتى 15 مم من ورقة شجر، وعين السمكة تحني الشارع إلى كرة. زجاج متعدد الطبقات بلا أي عناصر بلاستيكية. يتسع المشبك حتى 40 مم، فيجب ألا تكون الكاميرا أطول من ذلك.", da: "تلاتة ديال العدسات كيتشبكو على الكاميرا الكبيرة فثانية: الواسعة كتدخّل بيت كاملة فالتصويرة، الماكرو كتقرّب حتى 15 مم من ورقة، وعين الحوتة كتلوي الزنقة بحال كورة. زاج بزاف ديال الطبقات، والو ديال البلاستيك. الملقاط كيتحل حتى 40 مم، يعني الكاميرا خاصها ما تكونش أطول من هادشي." },
    figure: { value: "3", label: { en: "lenses: wide, macro, fisheye", fr: "objectifs : grand-angle, macro, fisheye", ar: "عدسات: واسعة، ماكرو، عين السمكة", da: "عدسات: واسعة، ماكرو، عين الحوتة" } },
    specs: [
      [{ en: "Wide", fr: "Grand-angle", ar: "واسعة", da: "واسعة" }, "0.6×, 120°"],
      [{ en: "Macro", fr: "Macro", ar: "ماكرو", da: "ماكرو" }, { en: "Focus from 15 mm", fr: "Mise au point dès 15 mm", ar: "تركيز من 15 مم", da: "كتصوّب من 15 مم" }],
      [{ en: "Fisheye", fr: "Fisheye", ar: "عين السمكة", da: "عين الحوتة" }, "195°"],
      [{ en: "Clip", fr: "Pince", ar: "المشبك", da: "الملقاط" }, { en: "Opens to 40 mm", fr: "Ouverture 40 mm", ar: "يتسع حتى 40 مم", da: "كيتحل حتى 40 مم" }],
    ],
    box: { en: "Three lenses, clip, felt pouch", fr: "Trois objectifs, pince, pochette en feutre", ar: "ثلاث عدسات، مشبك، كيس من اللباد", da: "تلاتة عدسات، ملقاط، خنشة ديال الفوتر" },
    alt: { en: "Three small aluminium lenses with blue, orange and silver rings on dark stone", fr: "Trois petits objectifs en aluminium cerclés de bleu, d’orange et d’argent sur une pierre sombre", ar: "ثلاث عدسات ألمنيوم صغيرة بحلقات زرقاء وبرتقالية وفضية على حجر داكن", da: "تلاتة عدسات صغار ديال الألومينيوم بحلقات زرقا وليمونية وفضية فوق حجرة كحلة" },
  },
  {
    slug: "cord", name: "Cord", cat: "cables", price: 19, shot: "s09", rule: "any",
    kind: { en: "Braided USB-C cable", fr: "Câble USB-C tressé", ar: "كابل USB-C مضفور", da: "كابل USB-C مضفور" },
    line: { en: "Braided, 60 W, tested to 30,000 bends.", fr: "Tressé, 60 W, testé à 30 000 flexions.", ar: "مضفور، 60 واط، مُختبر حتى 30,000 انثناءة.", da: "مضفور، 60 W، مجرّب حتى 30,000 تلويّة." },
    long: { en: "Cord is the cable that stops fraying at the plug: the braid runs into an aluminium sleeve instead of ending at a rubber collar. 60 W is enough for a phone, a tablet or a small laptop, and data moves at USB 2.0 speed.", fr: "Cord, c’est le câble qui ne s’effiloche plus à la prise : la tresse entre dans un manchon en aluminium au lieu de s’arrêter sur un collier de caoutchouc. 60 W suffisent pour un téléphone, une tablette ou un petit portable ; les données passent en USB 2.0.", ar: "Cord هو الكابل الذي لا يتمزق عند القابس: يدخل الضفر في غلاف ألمنيوم بدل أن ينتهي عند طوق مطاطي. 60 واط تكفي لهاتف أو جهاز لوحي أو حاسوب صغير، وتنتقل البيانات بسرعة USB 2.0.", da: "Cord هو الكابل اللي ما كيتقطّعش عند الراس: الضفيرة كتدخل فغلاف ديال الألومينيوم ماشي كتوقف عند شي حلقة ديال الكاوتشو. 60 W كافية لتيليفون، طابليط ولا بي سي صغير، والداطا كتدوز بسرعة USB 2.0." },
    figure: { value: "30,000", label: { en: "bends tested at the plug", fr: "flexions testées à la prise", ar: "انثناءة مُختبرة عند القابس", da: "تلويّة مجرّبة عند الراس" } },
    specs: [
      [{ en: "Power", fr: "Puissance", ar: "القدرة", da: "القوة" }, "60 W"],
      [{ en: "Ends", fr: "Embouts", ar: "الطرفان", da: "الراسين" }, "USB-C / USB-C"],
      [{ en: "Data", fr: "Données", ar: "البيانات", da: "الداطا" }, "USB 2.0"],
    ],
    box: { en: "Cord and a leather tie", fr: "Cord et une attache en cuir", ar: "Cord ورباط جلدي", da: "Cord وربّاطة ديال الجلد" },
    alt: { en: "One orange braided cable drawing loops in the air across a blue background", fr: "Un câble tressé orange qui dessine des boucles dans l’air sur fond bleu", ar: "كابل برتقالي مضفور يرسم حلقات في الهواء على خلفية زرقاء", da: "كابل ليموني مضفور كيرسم دواير فالهوا على خلفية زرقا" },
    options: { label: { en: "Length", fr: "Longueur", ar: "الطول", da: "الطول" }, list: [
      { id: "1m", name: { en: "1 m", fr: "1 m", ar: "1 م", da: "1 م" }, price: 19 },
      { id: "2m", name: { en: "2 m", fr: "2 m", ar: "2 م", da: "2 م" }, price: 25 },
    ] },
  },
  {
    slug: "ring", name: "Ring", cat: "mounts", price: 12, shot: null, rule: "ring",
    kind: { en: "Stick-on magnet ring", fr: "Anneau magnétique adhésif", ar: "حلقة مغناطيس لاصقة", da: "حلقة مغناطيس كتلصق" },
    line: { en: "Gives a phone without magnets everything else on this page.", fr: "Donne à un téléphone sans aimants accès à tout le reste de cette page.", ar: "تمنح الهاتف الذي بلا مغناطيس كل ما في هذه الصفحة.", da: "كتعطي للتيليفون اللي ما فيهش المغناطيس كلشي اللي فهاد الصفحة." },
    long: { en: "A thin steel-and-magnet ring that sticks to the phone or to any case, with a paper guide that centres it on the charging coil. It comes off cleanly with dental floss and a little patience, and it is the reason your phone can use Puck, Brick and Arm.", fr: "Un anneau fin, acier et aimants, qui se colle sur le téléphone ou sur n’importe quelle coque, avec un gabarit en papier pour le centrer sur la bobine de charge. Il se retire proprement avec du fil dentaire et un peu de patience, et c’est lui qui ouvre votre téléphone à Puck, Brick et Arm.", ar: "حلقة رقيقة من الفولاذ والمغناطيس تلتصق بالهاتف أو بأي غطاء، مع دليل ورقي يضعها في منتصف ملف الشحن. تُنزع بنظافة بخيط الأسنان وقليل من الصبر، وهي ما يسمح لهاتفك باستعمال Puck وBrick وArm.", da: "حلقة رقيقة ديال الحديد والمغناطيس كتلصق فالتيليفون ولا فأي كوك، ومعاها ورقة كتوريك فين تحطها فالوسط ديال البوبينة. كتحيّد نقية بخيط ديال السنان وشوية ديال الصبر، وهي اللي كتخلي التيليفون ديالك يخدم مع Puck وBrick وArm." },
    figure: { value: "0.6 mm", label: { en: "thin, under any case", fr: "d’épaisseur, sous n’importe quelle coque", ar: "سماكة، تحت أي غطاء", da: "ديال الغلاظ، تحت أي كوك" } },
    specs: [
      [{ en: "Thickness", fr: "Épaisseur", ar: "السماكة", da: "الغلاظ" }, "0.6 mm"],
      [{ en: "Hold", fr: "Maintien", ar: "قوة التثبيت", da: "الشدّة" }, "28 N"],
    ],
    box: { en: "Two rings and a centring guide", fr: "Deux anneaux et un gabarit de centrage", ar: "حلقتان ودليل توسيط", da: "جوج حلقات وورقة ديال التوسيط" },
    alt: { en: "A thin silver magnet ring", fr: "Un fin anneau magnétique argenté", ar: "حلقة مغناطيس فضية رقيقة", da: "حلقة مغناطيس فضية رقيقة" },
  },
];
export const bySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
export const priceOf = (p: Product, opt?: string) => p.options?.list.find((o) => o.id === opt)?.price ?? p.price;

// ---------- what fits ----------
export type Fit = { ok: "yes" | "with" | "no"; note: Tx };

/** Whether a product works with a phone, and what to say about it. */
export function fit(p: Product, m: Model): Fit {
  const n = m.name;
  switch (p.rule) {
    case "model":
      return { ok: "yes", note: { en: `Cut for the ${n}.`, fr: `Taillée pour le ${n}.`, ar: `مفصّل لهاتف ${n}.`, da: `مفصّل على ${n}.` } };
    case "magnet":
      return m.magnets
        ? { ok: "yes", note: { en: `The ${n} has magnets built in: it snaps straight on.`, fr: `Le ${n} a des aimants intégrés : ça se fixe directement.`, ar: `في ${n} مغناطيس مدمج: يلتصق مباشرة.`, da: `${n} فيه المغناطيس من الأصل: كيتلصق ديريكت.` } }
        : { ok: "with", note: { en: `The ${n} has no magnets: add a Halo case or a Ring.`, fr: `Le ${n} n’a pas d’aimants : ajoutez une coque Halo ou un Ring.`, ar: `لا مغناطيس في ${n}: أضف غطاء Halo أو Ring.`, da: `${n} ما فيهش المغناطيس: زيد كوك Halo ولا Ring.` } };
    case "lens":
      return m.layout === "pill"
        ? { ok: "no", note: { en: `The ${n}’s camera strip is taller than the 40 mm clip.`, fr: `La bande photo du ${n} dépasse les 40 mm de la pince.`, ar: `شريط كاميرا ${n} أطول من مشبك 40 مم.`, da: `الكاميرا ديال ${n} أطول من الملقاط ديال 40 مم.` } }
        : { ok: "yes", note: { en: `Clips over the ${n}’s main camera.`, fr: `Se clipse sur l’appareil principal du ${n}.`, ar: `يُثبَّت فوق الكاميرا الرئيسية لهاتف ${n}.`, da: `كيتشبك على الكاميرا الكبيرة ديال ${n}.` } };
    case "ring":
      return m.magnets
        ? { ok: "no", note: { en: `Not needed: the ${n} already has magnets.`, fr: `Inutile : le ${n} a déjà des aimants.`, ar: `لا حاجة إليها: في ${n} مغناطيس أصلًا.`, da: `ما محتاجهاش: ${n} فيه المغناطيس من الأصل.` } }
        : { ok: "yes", note: { en: `Adds the magnets the ${n} is missing.`, fr: `Ajoute les aimants qui manquent au ${n}.`, ar: `تضيف المغناطيس الذي ينقص ${n}.`, da: `كتزيد المغناطيس اللي ناقص ${n}.` } };
    default:
      return { ok: "yes", note: { en: "Works with every phone.", fr: "Fonctionne avec tous les téléphones.", ar: "يعمل مع كل الهواتف.", da: "كيخدم مع كاع التيليفونات." } };
  }
}

// ---------- the bag ----------
export type Line = { key: string; slug: string; qty: number; opt?: string; model?: string };
export const lineKey = (slug: string, opt?: string, model?: string) => [slug, opt ?? "", model ?? ""].join("|");

export function totals(lines: Line[], express = false) {
  const items = lines.map((l) => { const p = bySlug(l.slug); return p ? { l, p, each: priceOf(p, l.opt) } : null; }).filter((x): x is NonNullable<typeof x> => !!x);
  const sub = items.reduce((s, x) => s + x.each * x.l.qty, 0);
  const distinct = new Set(items.map((x) => x.p.slug)).size;
  const off = bundleOff(distinct);
  const discount = Math.round(sub * off * 100) / 100;
  const after = sub - discount;
  const shipping = items.length === 0 ? 0 : express ? SHIP_EXPRESS : after >= FREE_SHIP ? 0 : SHIP_STANDARD;
  const count = items.reduce((s, x) => s + x.l.qty, 0);
  return { items, sub, distinct, off, discount, shipping, total: after + shipping, count };
}

export type Order = { ref: string; at: string; lines: Line[]; total: number; name: string; email: string; city: string; express: boolean };

// ---------- shared copy ----------
export const COPY = {
  home: { en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" },
  shop: { en: "Shop", fr: "Boutique", ar: "المتجر", da: "الحانوت" },
  fit: { en: "Find your fit", fr: "Trouver ce qui va", ar: "ما يناسب هاتفك", da: "شنو كيجي مع تيليفونك" },
  bundle: { en: "Bundles", fr: "Lots", ar: "الحزم", da: "الباكات" },
  help: { en: "Help", fr: "Aide", ar: "المساعدة", da: "المساعدة" },
  bag: { en: "Bag", fr: "Panier", ar: "السلة", da: "الباني" },
  add: { en: "Add to bag", fr: "Ajouter au panier", ar: "أضف إلى السلة", da: "زيد للباني" },
  added: { en: "Added to your bag", fr: "Ajouté au panier", ar: "أُضيف إلى سلتك", da: "تزاد للباني ديالك" },
  see: { en: "See it", fr: "Voir", ar: "شاهده", da: "شوفو" },
  yourPhone: { en: "Your phone", fr: "Votre téléphone", ar: "هاتفك", da: "التيليفون ديالك" },
  pickPhone: { en: "Choose your phone", fr: "Choisissez votre téléphone", ar: "اختر هاتفك", da: "ختار التيليفون ديالك" },
  change: { en: "Change", fr: "Changer", ar: "تغيير", da: "بدّل" },
  fits: { en: "Fits", fr: "Compatible", ar: "يناسب", da: "كيجي" },
  with: { en: "Fits with a Halo or Ring", fr: "Compatible avec Halo ou Ring", ar: "يناسب مع Halo أو Ring", da: "كيجي مع Halo ولا Ring" },
  no: { en: "Doesn’t fit", fr: "Incompatible", ar: "لا يناسب", da: "ما كيجيش" },
  freeShip: { en: `Free shipping over €${FREE_SHIP}, 30-day returns, 2-year warranty.`, fr: `Livraison offerte dès ${FREE_SHIP} €, retours 30 jours, garantie 2 ans.`, ar: `شحن مجاني فوق ${"⁦"}€${FREE_SHIP}${"⁩"}، إرجاع خلال 30 يومًا، ضمان سنتين.`, da: `التوصيل فابور فوق ${"⁦"}€${FREE_SHIP}${"⁩"}، الرجوع فـ 30 يوم، والضمانة عامين.` },
} satisfies Record<string, Tx>;

export const plural = (lang: Lang, n: number, one: Tx, many: Tx) => pick(lang, n === 1 ? one : many);
