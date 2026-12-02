// Vantor Motors: the cars, the configurator's options and prices, the showrooms and the night-drive routes.
// Plain data, safe on the server and the client. Labels are translated (Tx); the browser store keeps codes.
import type { Tx } from "@/kit/i18n/core";

export const NAME = "Vantor Motors";
export const BASE = "/vantor";
export const EMAIL = "drive@vantor.example";
export const PHONE = "+41 22 555 0190";
export const ADDRESS = "Quai du Mont-Blanc 7, 1201 Geneva, Switzerland";

/** Photographs and the hero loop, served from public/studio/vantor. `sm` is 1200 px wide, the full file 2400 px. */
export type ShotId = "s01" | "s02" | "s03" | "s04" | "s05" | "s06" | "s07" | "s08" | "s10";
export const ASSET = "/studio/vantor";
export const shot = (id: ShotId, size: "sm" | "lg" = "lg") => `${ASSET}/${id}${size === "sm" ? "-sm" : ""}.webp`;
/** Native size of each photograph's full file; portrait and square ones are not upscaled past their source. */
export const SIZE: Record<ShotId, [number, number]> = {
  s01: [2400, 1340], s02: [2400, 1018], s03: [1856, 2304], s04: [1792, 2400], s05: [2400, 1340],
  s06: [2400, 1340], s07: [2048, 2048], s08: [2400, 1018], s10: [2400, 1340],
};
export const srcSet = (id: ShotId) => `${shot(id, "sm")} 1200w, ${shot(id)} ${SIZE[id][0]}w`;

export const W = {
  home: { en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" },
  models: { en: "Models", fr: "Modèles", ar: "الطرازات", da: "الموديلات" },
  configure: { en: "Configure", fr: "Configurer", ar: "التهيئة", da: "ركّب" },
  configureCar: { en: "Configure your car", fr: "Configurer votre voiture", ar: "هيّئ سيارتك", da: "ركّب الطوموبيل ديالك" },
  drive: { en: "Night drive", fr: "Essai de nuit", ar: "قيادة ليلية", da: "تجربة ف الليل" },
  bookDrive: { en: "Book a night drive", fr: "Réserver un essai de nuit", ar: "احجز قيادة ليلية", da: "حجز تجربة ف الليل" },
  garage: { en: "Garage", fr: "Garage", ar: "المرآب", da: "الگاراج" },
  showrooms: { en: "Showrooms", fr: "Showrooms", ar: "صالات العرض", da: "الصالات" },
  contact: { en: "Contact", fr: "Contact", ar: "اتصل بنا", da: "تواصل معانا" },
  privacy: { en: "Privacy", fr: "Confidentialité", ar: "الخصوصية", da: "الخصوصية" },
  terms: { en: "Terms", fr: "Conditions", ar: "الشروط", da: "الشروط" },
  from: { en: "From", fr: "À partir de", ar: "ابتداءً من", da: "من" },
} satisfies Record<string, Tx>;

// ---------- the cars ----------

export type ModelId = "kestrel" | "strata" | "nocturne";
export type Model = {
  id: ModelId;
  name: string;
  /** Short name used in the wordmark position and the configurator tabs. */
  short: string;
  kind: Tx;
  line: Tx;
  intro: Tx;
  price: number;
  /** Figures shown on cards: value and unit stay Latin, the label is translated. */
  figures: { v: string; unit: string; label: Tx }[];
  specs: [Tx, Tx | string][];
  notes: [Tx, Tx][];
  hero: ShotId;
  gallery: { id: ShotId; alt: Tx }[];
  heroAlt: Tx;
  paint: PaintId;
  wheel: WheelId;
  interior: InteriorId;
  wheels: WheelId[];
  /** Packs that come fitted, at no extra cost. */
  standard: PackId[];
  packs: PackId[];
};

const acc = { en: "0–100 km/h", fr: "0 à 100 km/h", ar: "0–100 كم/س", da: "0–100 كم/س" };
const power = { en: "System power", fr: "Puissance cumulée", ar: "القوة الإجمالية", da: "القوة كاملة" };
const top = { en: "Top speed", fr: "Vitesse maximale", ar: "السرعة القصوى", da: "السرعة القصوى" };

export const MODELS: Model[] = [
  {
    id: "kestrel", name: "Kestrel GT", short: "Kestrel",
    kind: { en: "Front-engine grand tourer, 2+2", fr: "Grand tourisme à moteur avant, 2+2", ar: "سيارة سياحية كبرى بمحرك أمامي، 2+2", da: "گران توريسم بالموطور القدام، 2+2" },
    line: { en: "One crease, from the front wheel to the tail.", fr: "Une seule arête, de la roue avant jusqu’à la poupe.", ar: "خطّ واحد، من العجلة الأمامية حتى المؤخرة.", da: "خط واحد، من الرويضة القدامية حتى اللور." },
    intro: {
      en: "A long bonnet, a cabin set far back and a naturally aspirated V12 that pulls to 8,900 rpm. Built to cross a continent overnight and still feel light on the last mountain road.",
      fr: "Un long capot, un habitacle reculé et un V12 atmosphérique qui monte à 8 900 tr/min. Conçue pour traverser un continent en une nuit et rester légère sur la dernière route de montagne.",
      ar: "غطاء محرّك طويل، ومقصورة مرجعة إلى الخلف، ومحرك V12 بالسحب الطبيعي يصل إلى 8,900 دورة في الدقيقة. صُنعت لتعبر قارة في ليلة واحدة وتبقى خفيفة على آخر طريق جبلي.",
      da: "كابو طويل، الكابينة لور، وموطور V12 أتموسفيريك كيطلع حتى 8,900 دورة ف الدقيقة. مصاوبة باش تقطع قارة ف ليلة وحدة وتبقى خفيفة حتى ف آخر طريق ديال الجبل.",
    },
    price: 298000,
    figures: [
      { v: "830", unit: "PS", label: power },
      { v: "3.2", unit: "s", label: acc },
      { v: "330", unit: "km/h", label: top },
    ],
    specs: [
      [{ en: "Engine", fr: "Moteur", ar: "المحرك", da: "الموطور" }, { en: "6.5 L V12, naturally aspirated, front-mid mounted", fr: "V12 6,5 L atmosphérique, en position centrale avant", ar: "V12 سعة 6.5 لتر بالسحب الطبيعي، في موقع أمامي وسطي", da: "V12 ديال 6.5 لتر أتموسفيريك، قدام ف الوسط" }],
      [{ en: "Gearbox", fr: "Boîte", ar: "ناقل الحركة", da: "البواط" }, { en: "8-speed dual-clutch transaxle", fr: "Transaxle à double embrayage, 8 rapports", ar: "ناقل خلفي مزدوج القابض بثماني سرعات", da: "بواط دوبل أومبرياج ب 8 فيتيسات لور" }],
      [{ en: "Weight", fr: "Poids", ar: "الوزن", da: "الوزن" }, "1,640 kg"],
      [{ en: "Weight split", fr: "Répartition", ar: "توزيع الوزن", da: "توزيع الوزن" }, "48 / 52"],
      [{ en: "Seats", fr: "Places", ar: "المقاعد", da: "البلايص" }, { en: "2 + 2", fr: "2 + 2", ar: "2 + 2", da: "2 + 2" }],
      [{ en: "Luggage", fr: "Coffre", ar: "الأمتعة", da: "الصندوق" }, "310 L"],
    ],
    notes: [
      [{ en: "The crease", fr: "L’arête", ar: "الخطّ", da: "الخط" }, {
        en: "The shoulder line is pressed in one pass from a single aluminium sheet, 4.1 metres long. There is no seam to hide, so there is nothing to hide it under.",
        fr: "La ligne d’épaule est emboutie d’un seul tenant dans une feuille d’aluminium de 4,1 mètres. Il n’y a aucun raccord à cacher, donc rien pour le cacher.",
        ar: "يُكبس خطّ الكتف دفعة واحدة من لوح ألومنيوم واحد بطول 4.1 متر. لا توجد وصلة لإخفائها، فلا شيء يغطيها.",
        da: "خط الكتف كيتكبس مرة وحدة من ورقة ألومنيوم وحدة طولها 4.1 متر. ما كاين حتى لحمة نخبيوها، إذن ما كاين والو فوقها.",
      }],
      [{ en: "The engine", fr: "Le moteur", ar: "المحرك", da: "الموطور" }, {
        en: "Twelve cylinders, no turbochargers. Throttle response is measured in milliseconds and the sound is tuned with valves in the exhaust, not speakers.",
        fr: "Douze cylindres, aucun turbo. La réponse à l’accélérateur se mesure en millisecondes, et le son est réglé par des valves d’échappement, pas par des haut-parleurs.",
        ar: "اثنتا عشرة أسطوانة، بلا شواحن توربينية. تُقاس الاستجابة بالمللي ثانية، ويُضبط الصوت بصمامات في العادم، لا بمكبّرات صوت.",
        da: "ثناش سيليندر، بلا توربو. الرد ديال الفيتيس كيتقاس بالميليسيكوند، والصوت كيتضبط بالصوپاپات ف الشابمو، ماشي بالباف.",
      }],
      [{ en: "The long way", fr: "Le long cours", ar: "المسافات الطويلة", da: "الطريق الطويلة" }, {
        en: "A 96-litre tank and a cruise mode that shuts six cylinders give 900 km between stops at motorway speeds.",
        fr: "Un réservoir de 96 litres et un mode croisière qui coupe six cylindres donnent 900 km entre deux arrêts sur autoroute.",
        ar: "خزان سعته 96 لترًا ووضع تجوال يوقف ست أسطوانات يمنحان 900 كم بين توقّفين على الطريق السريع.",
        da: "ريزيرفوار ديال 96 لتر ومود ديال الكروازيير كيطفي ستة سيليندرات، كيعطيو 900 كم بين وقفة ووقفة ف الأوطوروت.",
      }],
    ],
    hero: "s10",
    heroAlt: { en: "Kestrel GT in deep blue-black driving through a night tunnel, amber lights streaking past", fr: "Kestrel GT bleu nuit traversant un tunnel de nuit, les lumières ambrées filant autour", ar: "كيستريل GT بلون أزرق داكن تعبر نفقًا ليلًا والأضواء الكهرمانية تنساب حولها", da: "Kestrel GT زرقا كحلة دايزة ف تونيل بالليل، والضو الصفر كيجري حداها" },
    gallery: [
      { id: "s01", alt: { en: "Kestrel GT in profile in a dark showroom, one strip of light along its shoulder", fr: "Kestrel GT de profil dans un showroom sombre, une bande de lumière le long de l’épaule", ar: "كيستريل GT جانبيًا في صالة عرض مظلمة، وشريط ضوء واحد على طول كتفها", da: "Kestrel GT من الجنب ف صالة مضلمة، خيط ديال الضو على طول الكتف ديالها" } },
      { id: "s08", alt: { en: "The Kestrel GT beside the Strata and the Nocturne, each under its own light bar", fr: "La Kestrel GT à côté de la Strata et de la Nocturne, chacune sous sa barre de lumière", ar: "كيستريل GT بجانب ستراتا ونوكتورن، كل منها تحت قضيب ضوء خاص بها", da: "Kestrel GT حدا Strata وNocturne، كل وحدة تحت البارة ديال الضو ديالها" } },
    ],
    paint: "obsidian", wheel: "turbine", interior: "cognac",
    wheels: ["turbine", "blade"],
    standard: [],
    packs: ["night", "track", "touring", "acoustic"],
  },
  {
    id: "strata", name: "Strata", short: "Strata",
    kind: { en: "Mid-engine hybrid hypercar, 2 seats", fr: "Hypercar hybride à moteur central, 2 places", ar: "سيارة خارقة هجينة بمحرك وسطي، مقعدان", da: "هايپركار هيبريد بالموطور ف الوسط، جوج بلايص" },
    line: { en: "A blade of light at each end, and air carved through the middle.", fr: "Une lame de lumière à chaque extrémité, et l’air taillé au milieu.", ar: "شفرة ضوء عند كل طرف، وهواء منحوت في الوسط.", da: "شفرة ديال الضو ف كل جيهة، والهوا منحوت ف الوسط." },
    intro: {
      en: "A twin-turbo V8 behind the seats and three electric motors, one on each front wheel and one in the gearbox. 199 cars, each built to order in eleven weeks.",
      fr: "Un V8 biturbo derrière les sièges et trois moteurs électriques, un sur chaque roue avant et un dans la boîte. 199 voitures, chacune construite sur commande en onze semaines.",
      ar: "محرك V8 بشاحنين توربينيين خلف المقعدين وثلاثة محركات كهربائية، واحد على كل عجلة أمامية وواحد في ناقل الحركة. 199 سيارة، تُصنع كل واحدة حسب الطلب في أحد عشر أسبوعًا.",
      da: "V8 بجوج توربو لور الكراسا وتلاتة ديال الموطورات الكهربائية، واحد ف كل رويضة قدامية وواحد ف البواط. 199 طوموبيل، كل وحدة كتتصاوب على حساب الطلب ف حداش سيمانة.",
    },
    price: 1240000,
    figures: [
      { v: "1,020", unit: "PS", label: power },
      { v: "2.4", unit: "s", label: acc },
      { v: "350", unit: "km/h", label: top },
    ],
    specs: [
      [{ en: "Powertrain", fr: "Motorisation", ar: "منظومة الدفع", da: "الموطورات" }, { en: "4.0 L twin-turbo V8 + three electric motors", fr: "V8 4,0 L biturbo + trois moteurs électriques", ar: "V8 سعة 4.0 لتر بشاحنين + ثلاثة محركات كهربائية", da: "V8 ديال 4.0 لتر بجوج توربو + تلاتة موطورات كهربائية" }],
      [{ en: "Electric range", fr: "Autonomie électrique", ar: "المدى الكهربائي", da: "المسافة بالكهرباء" }, "22 km"],
      [{ en: "Downforce", fr: "Appui", ar: "قوة الضغط", da: "الضغط" }, { en: "740 kg at 250 km/h", fr: "740 kg à 250 km/h", ar: "740 كغ عند 250 كم/س", da: "740 كيلو ف 250 كم/س" }],
      [{ en: "Weight", fr: "Poids", ar: "الوزن", da: "الوزن" }, "1,490 kg"],
      [{ en: "Seats", fr: "Places", ar: "المقاعد", da: "البلايص" }, "2"],
      [{ en: "Build", fr: "Fabrication", ar: "التصنيع", da: "الصنعة" }, { en: "199 cars, eleven weeks each", fr: "199 voitures, onze semaines chacune", ar: "199 سيارة، أحد عشر أسبوعًا لكل منها", da: "199 طوموبيل، حداش سيمانة لكل وحدة" }],
    ],
    notes: [
      [{ en: "The blades", fr: "Les lames", ar: "الشفرتان", da: "الشفرات" }, {
        en: "Front and rear lamps are one strip each, 6 mm tall. Indicators, daytime lights and brake lights all run inside the same line.",
        fr: "À l’avant comme à l’arrière, l’éclairage tient dans une bande de 6 mm de haut. Clignotants, feux de jour et feux stop vivent dans la même ligne.",
        ar: "المصابيح الأمامية والخلفية شريط واحد لكل منهما، بارتفاع 6 ملم. الإشارات وأضواء النهار وأضواء الكبح كلها داخل الخط نفسه.",
        da: "الضو القدامي واللوراني شريط واحد ف كل جيهة، طولو 6 ملم. الكليڭنوطات، ضو النهار وضو الفران كلهم ف نفس الخط.",
      }],
      [{ en: "The channels", fr: "Les canaux", ar: "القنوات", da: "القنوات" }, {
        en: "Air enters behind the doors, cools the engine and leaves under the wing. The body is shaped around that path, not the other way round.",
        fr: "L’air entre derrière les portes, refroidit le moteur et ressort sous l’aileron. La carrosserie est dessinée autour de ce trajet, et non l’inverse.",
        ar: "يدخل الهواء خلف الأبواب، ويبرّد المحرك، ويخرج تحت الجناح. صُمّم الهيكل حول هذا المسار، لا العكس.",
        da: "الهوا كيدخل من لور البيبان، كيبرّد الموطور وكيخرج من تحت الجناح. الكاروسري مرسومة على حساب هاد الطريق، ماشي العكس.",
      }],
      [{ en: "Silent start", fr: "Départ silencieux", ar: "انطلاق صامت", da: "خروج بلا صوت" }, {
        en: "It leaves the garage on electric power alone, so a 6 a.m. departure wakes no one. The V8 starts when you ask for it.",
        fr: "Elle quitte le garage en mode électrique seul : un départ à 6 h ne réveille personne. Le V8 démarre quand vous le demandez.",
        ar: "تغادر المرآب بالكهرباء وحدها، فلا يوقظ خروجك في السادسة صباحًا أحدًا. يعمل محرك V8 عندما تطلبه.",
        da: "كتخرج من الگاراج بالكهرباء بوحدها، إذن الخروج ف الستة د الصباح ما كيفيق حتى واحد. الـV8 كيشعل ملي تطلبو.",
      }],
    ],
    hero: "s05",
    heroAlt: { en: "Strata in liquid copper under three ceiling light bars in a black showroom", fr: "Strata cuivre liquide sous trois barres lumineuses dans un showroom noir", ar: "ستراتا بلون النحاس السائل تحت ثلاثة قضبان ضوء في صالة عرض سوداء", da: "Strata بلون النحاس تحت تلاتة ديال البارات ديال الضو ف صالة كحلة" },
    gallery: [
      { id: "s03", alt: { en: "The Strata’s nose, a single white light blade across copper bodywork", fr: "Le nez de la Strata, une seule lame de lumière blanche sur la carrosserie cuivre", ar: "مقدّمة ستراتا، شفرة ضوء بيضاء واحدة على هيكل نحاسي", da: "القدام ديال Strata، شفرة ديال الضو البيض على كاروسري نحاسية" } },
      { id: "s02", alt: { en: "Strata on a wet coastal mountain road at blue hour", fr: "Strata sur une route de montagne côtière mouillée à l’heure bleue", ar: "ستراتا على طريق جبلي ساحلي مبتلّ في الساعة الزرقاء", da: "Strata ف طريق ديال الجبل حدا البحر، مفزگة، ف الوقت الزرق" } },
    ],
    paint: "copper", wheel: "blade", interior: "graphite",
    wheels: ["blade", "turbine"],
    standard: ["track"],
    packs: ["night", "track", "acoustic"],
  },
  {
    id: "nocturne", name: "Nocturne", short: "Nocturne",
    kind: { en: "All-electric grand saloon, 4 seats", fr: "Grande berline 100 % électrique, 4 places", ar: "سيدان كبرى كهربائية بالكامل، 4 مقاعد", da: "صالون كبيرة كهربائية مية ف المية، 4 بلايص" },
    line: { en: "One roofline, from the windscreen to a clean cut at the tail.", fr: "Un seul pavillon, du pare-brise jusqu’à une coupe nette à l’arrière.", ar: "خطّ سقف واحد، من الزجاج الأمامي حتى قطع نظيف عند المؤخرة.", da: "خط واحد ديال السقف، من الپاربريز حتى قطعة نقية ف اللور." },
    intro: {
      en: "Four seats, two motors and a cabin quieter than most libraries. The Nocturne is the Vantor you drive every day, and the one you take when the night is long.",
      fr: "Quatre places, deux moteurs et un habitacle plus calme que la plupart des bibliothèques. La Nocturne est la Vantor de tous les jours, et celle des longues nuits.",
      ar: "أربعة مقاعد ومحركان ومقصورة أهدأ من معظم المكتبات. نوكتورن هي سيارة فانتور التي تقودها كل يوم، والتي تأخذها حين يطول الليل.",
      da: "ربعة البلايص، جوج موطورات، وكابينة ساكتة كثر من جل المكتبات. Nocturne هي الـVantor ديال كل نهار، واللي كتاخدها ملي كيطول الليل.",
    },
    price: 184000,
    figures: [
      { v: "640", unit: "km", label: { en: "Range (WLTP)", fr: "Autonomie (WLTP)", ar: "المدى (WLTP)", da: "المسافة (WLTP)" } },
      { v: "2.9", unit: "s", label: acc },
      { v: "18", unit: "min", label: { en: "Charge 10–80 %", fr: "Recharge 10–80 %", ar: "شحن 10–80 %", da: "شارج 10–80 %" } },
    ],
    specs: [
      [{ en: "Motors", fr: "Moteurs", ar: "المحركات", da: "الموطورات" }, { en: "Two, one per axle, 760 kW peak", fr: "Deux, un par essieu, 760 kW en pointe", ar: "اثنان، واحد لكل محور، 760 كيلوواط كحدّ أقصى", da: "جوج، واحد ف كل أكسل، 760 كيلوواط ف الذروة" }],
      [{ en: "Battery", fr: "Batterie", ar: "البطارية", da: "الباتري" }, "112 kWh"],
      [{ en: "Charging", fr: "Recharge", ar: "الشحن", da: "الشارج" }, { en: "800 V, up to 350 kW", fr: "800 V, jusqu’à 350 kW", ar: "800 فولت، حتى 350 كيلوواط", da: "800 فولت، حتى 350 كيلوواط" }],
      [{ en: "Cabin noise at 120 km/h", fr: "Bruit à 120 km/h", ar: "الضجيج داخل المقصورة عند 120 كم/س", da: "الصوت لداخل ف 120 كم/س" }, "58 dB(A)"],
      [{ en: "Seats", fr: "Places", ar: "المقاعد", da: "البلايص" }, "4"],
      [{ en: "Luggage", fr: "Coffre", ar: "الأمتعة", da: "الصندوق" }, { en: "520 L + 90 L front", fr: "520 L + 90 L à l’avant", ar: "520 لترًا + 90 لترًا في الأمام", da: "520 لتر + 90 لتر قدام" }],
    ],
    notes: [
      [{ en: "The nose", fr: "Le nez", ar: "المقدّمة", da: "القدام" }, {
        en: "No grille, because nothing behind it needs air at city speeds. Shutters open below the light line only when the battery asks for cooling.",
        fr: "Pas de calandre : rien derrière n’a besoin d’air en ville. Des volets s’ouvrent sous la ligne de lumière seulement quand la batterie demande à être refroidie.",
        ar: "بلا شبكة أمامية، لأن لا شيء خلفها يحتاج إلى هواء بسرعات المدينة. تنفتح فتحات تحت خطّ الضوء فقط حين تطلب البطارية التبريد.",
        da: "بلا گريّاج، حيت حتى حاجة لورها ما محتاجة الهوا ف السرعة ديال المدينة. الفتحات كيتحلو تحت خط الضو غير ملي الباتري كتطلب التبريد.",
      }],
      [{ en: "The quiet", fr: "Le silence", ar: "الهدوء", da: "السكات" }, {
        en: "Double laminated glass all round, foam inside the tyres and a roof lined with felt. At 120 km/h you can hear the indicator.",
        fr: "Double vitrage feuilleté tout autour, mousse dans les pneus et pavillon doublé de feutre. À 120 km/h, on entend le clignotant.",
        ar: "زجاج مزدوج مصفّح من كل الجهات، ورغوة داخل الإطارات، وسقف مبطّن باللباد. عند 120 كم/س تسمع صوت الإشارة.",
        da: "زاج دوبل من كل جيهة، الموس لداخل الپنوات، والسقف مبطّن بالفوتر. ف 120 كم/س كتسمع الكليڭنوطا.",
      }],
      [{ en: "The rear seats", fr: "Les places arrière", ar: "المقاعد الخلفية", da: "الكراسا اللورانيين" }, {
        en: "Two full seats, not a bench: 1,010 mm of legroom, their own climate zone and a glass roof that dims in four steps.",
        fr: "Deux vrais sièges, pas une banquette : 1 010 mm d’espace aux jambes, leur propre zone de climatisation et un toit vitré qui s’assombrit en quatre niveaux.",
        ar: "مقعدان كاملان لا أريكة: 1,010 ملم لمساحة الساقين، ومنطقة تكييف خاصة، وسقف زجاجي يعتم على أربع درجات.",
        da: "جوج كراسا كاملين، ماشي بانكة: 1,010 ملم للرجلين، الكليماتيزاسيون ديالهم بوحدهم، وسقف ديال الزاج كيضلام على ربعة الدرجات.",
      }],
    ],
    hero: "s06",
    heroAlt: { en: "Nocturne in pearl graphite in exact profile on a white studio floor", fr: "Nocturne gris graphite nacré, de profil, sur le sol blanc d’un studio", ar: "نوكتورن بلون الغرافيت اللؤلؤي من الجانب على أرضية استوديو بيضاء", da: "Nocturne بلون الگرافيت اللؤلؤي من الجنب ف ستوديو بيض" },
    gallery: [
      { id: "s04", alt: { en: "The Nocturne’s cabin at night, cognac leather and a long slim display", fr: "L’habitacle de la Nocturne la nuit, cuir cognac et un long écran fin", ar: "مقصورة نوكتورن ليلًا، جلد بلون الكونياك وشاشة طويلة رفيعة", da: "الكابينة ديال Nocturne بالليل، جلد كونياك وشاشة طويلة رقيقة" } },
    ],
    paint: "pearl", wheel: "aero", interior: "knit",
    wheels: ["aero", "turbine"],
    standard: ["acoustic"],
    packs: ["night", "touring", "acoustic"],
  },
];
export const modelById = (id: string) => MODELS.find((m) => m.id === id);

// ---------- configurator options ----------

export type PaintId = "obsidian" | "copper" | "pearl" | "white" | "garnet";
/** `base`, `hi` and `lo` drive the code-drawn car: body colour, the strip of light on it, and the shadow side. */
export const PAINTS: { id: PaintId; name: Tx; note: Tx; price: number; base: string; hi: string; lo: string }[] = [
  { id: "obsidian", name: { en: "Obsidian Blue", fr: "Bleu Obsidienne", ar: "أزرق أوبسيديان", da: "زرق أوبسيديان" }, note: { en: "Blue-black lacquer, silver flake", fr: "Laque bleu-noir, paillettes argent", ar: "ورنيش أزرق داكن برقائق فضية", da: "لاك زرق كحل، فيه لمعة فضية" }, price: 0, base: "#141c2e", hi: "#9fb0d4", lo: "#04060b" },
  { id: "copper", name: { en: "Solar Copper", fr: "Cuivre Solaire", ar: "نحاس شمسي", da: "نحاس شمسي" }, note: { en: "Liquid metal, eleven coats", fr: "Métal liquide, onze couches", ar: "معدن سائل، إحدى عشرة طبقة", da: "معدن سايل، حداش الطبقة" }, price: 7200, base: "#9a5530", hi: "#f3b27f", lo: "#2a1208" },
  { id: "pearl", name: { en: "Pearl Graphite", fr: "Graphite Nacré", ar: "غرافيت لؤلؤي", da: "گرافيت لؤلؤي" }, note: { en: "Soft grey, warm pearl", fr: "Gris doux, nacre chaude", ar: "رمادي ناعم بلمعة لؤلؤية دافئة", da: "رمادي رطب، لمعة لؤلؤية سخونة" }, price: 0, base: "#6b6d70", hi: "#e2ddd3", lo: "#1d1e20" },
  { id: "white", name: { en: "Studio White", fr: "Blanc Studio", ar: "أبيض الاستوديو", da: "بيض الستوديو" }, note: { en: "Solid, no metallic", fr: "Uni, non métallisé", ar: "سادة، غير معدني", da: "سادة، بلا ميطاليزي" }, price: 0, base: "#dcdcd6", hi: "#ffffff", lo: "#7c7d7b" },
  { id: "garnet", name: { en: "Night Garnet", fr: "Grenat Nuit", ar: "عقيق الليل", da: "ياقوت الليل" }, note: { en: "Deep red over black base", fr: "Rouge profond sur base noire", ar: "أحمر عميق فوق قاعدة سوداء", da: "حمر غامق فوق قاعدة كحلة" }, price: 4800, base: "#5a1020", hi: "#e07a8a", lo: "#16030a" },
];

export type WheelId = "turbine" | "blade" | "aero";
export const WHEELS: { id: WheelId; name: Tx; size: string; price: number }[] = [
  { id: "turbine", name: { en: "Turbine, dark titanium", fr: "Turbine, titane sombre", ar: "توربين، تيتانيوم داكن", da: "توربين، تيتان غامق" }, size: "21″", price: 0 },
  { id: "blade", name: { en: "Blade, forged, centre-lock", fr: "Blade, forgée, écrou central", ar: "بليد، مطروقة، بقفل مركزي", da: "بليد، مطروقة، بصامولة وحدة" }, size: "21″", price: 6400 },
  { id: "aero", name: { en: "Aero disc", fr: "Disque aéro", ar: "قرص انسيابي", da: "ديسك أيرو" }, size: "22″", price: 0 },
];

export type InteriorId = "cognac" | "graphite" | "ivory" | "knit";
export const INTERIORS: { id: InteriorId; name: Tx; note: Tx; price: number; swatch: [string, string] }[] = [
  { id: "cognac", name: { en: "Cognac leather", fr: "Cuir cognac", ar: "جلد كونياك", da: "جلد كونياك" }, note: { en: "Semi-aniline, brushed titanium", fr: "Semi-aniline, titane brossé", ar: "شبه أنيلين، تيتانيوم مصقول", da: "سيمي أنيلين، تيتان مبروس" }, price: 0, swatch: ["#8a4a24", "#b9bcc0"] },
  { id: "graphite", name: { en: "Graphite and carbon", fr: "Graphite et carbone", ar: "غرافيت وكربون", da: "گرافيت وكاربون" }, note: { en: "Alcantara, exposed carbon", fr: "Alcantara, carbone apparent", ar: "ألكانتارا، كربون ظاهر", da: "ألكانتارا، كاربون باين" }, price: 0, swatch: ["#2b2d31", "#0e0f11"] },
  { id: "ivory", name: { en: "Ivory and night blue", fr: "Ivoire et bleu nuit", ar: "عاجي وأزرق ليلي", da: "عاجي وزرق ليلي" }, note: { en: "Two-tone leather, wool headliner", fr: "Cuir bicolore, ciel de toit en laine", ar: "جلد بلونين، وسقف داخلي من الصوف", da: "جلد بجوج ألوان، السقف لداخل من الصوف" }, price: 3900, swatch: ["#e6dfcf", "#1c2740"] },
  { id: "knit", name: { en: "Recycled knit and cork", fr: "Maille recyclée et liège", ar: "نسيج معاد تدويره وفلّين", da: "تريكو مرسكلي وفلّين" }, note: { en: "No animal materials", fr: "Aucune matière animale", ar: "بلا مواد حيوانية", da: "بلا حتى مادة ديال الحيوان" }, price: 0, swatch: ["#5c5e60", "#a9825a"] },
];

export type PackId = "night" | "track" | "touring" | "acoustic";
export const PACKS: { id: PackId; name: Tx; note: Tx; price: number; requires?: WheelId }[] = [
  { id: "night", name: { en: "Night drive", fr: "Conduite de nuit", ar: "القيادة الليلية", da: "السياقة ف الليل" }, note: { en: "Matrix lamps, thermal night view, lit sills", fr: "Phares matriciels, vision nocturne thermique, seuils éclairés", ar: "مصابيح مصفوفية، ورؤية ليلية حرارية، وعتبات مضيئة", da: "ضو ماتريكس، رؤية ف الليل بالحرارة، والعتبات مضوية" }, price: 5200 },
  { id: "track", name: { en: "Track", fr: "Circuit", ar: "الحلبة", da: "البيست" }, note: { en: "Carbon-ceramic brakes, telemetry, six-point harnesses. Needs Blade wheels.", fr: "Freins carbone-céramique, télémétrie, harnais six points. Exige les jantes Blade.", ar: "مكابح كربون-سيراميك، وقياس عن بُعد، وأحزمة بست نقاط. يتطلّب عجلات بليد.", da: "فرانات كاربون سيراميك، تيليميتري، وسمطة ب ستة النقط. خاصو الروايض بليد." }, price: 18000, requires: "blade" },
  { id: "touring", name: { en: "Grand touring", fr: "Grand tourisme", ar: "السفر الطويل", da: "السفر الطويل" }, note: { en: "Fitted luggage, massage seats, heated armrests", fr: "Bagages sur mesure, sièges massants, accoudoirs chauffants", ar: "حقائب مفصّلة، ومقاعد بالتدليك، ومساند ذراع مدفّأة", da: "باليزات على القياس، كراسا بالماساج، ومساند سخونين" }, price: 6900 },
  { id: "acoustic", name: { en: "Acoustic glass", fr: "Vitrage acoustique", ar: "زجاج عازل للصوت", da: "زاج عازل للصوت" }, note: { en: "Double laminated side glass", fr: "Vitres latérales feuilletées doubles", ar: "زجاج جانبي مصفّح مزدوج", da: "زاج ديال الجناب دوبل" }, price: 2400 },
];

export type Build = { id: string; model: ModelId; paint: PaintId; wheel: WheelId; interior: InteriorId; packs: PackId[]; at: string };

export const defaultBuild = (m: Model): Omit<Build, "id" | "at"> => ({ model: m.id, paint: m.paint, wheel: m.wheel, interior: m.interior, packs: [...m.standard] });

/** Price lines of a build. The model's own paint, wheel and standard packs come at no extra cost. */
export function priceLines(b: Omit<Build, "id" | "at">) {
  const m = modelById(b.model) ?? MODELS[0];
  const paint = PAINTS.find((p) => p.id === b.paint) ?? PAINTS[0];
  const wheel = WHEELS.find((w) => w.id === b.wheel) ?? WHEELS[0];
  const interior = INTERIORS.find((i) => i.id === b.interior) ?? INTERIORS[0];
  const lines: { label: Tx | string; price: number }[] = [
    { label: `Vantor ${m.name}`, price: m.price },
    { label: paint.name, price: b.paint === m.paint ? 0 : paint.price },
    { label: { en: `${wheel.size} ${wheel.name.en}`, fr: `${wheel.size} ${wheel.name.fr}`, ar: `${wheel.name.ar} ${wheel.size}`, da: `${wheel.name.da ?? wheel.name.ar} ${wheel.size}` }, price: b.wheel === m.wheel ? 0 : wheel.price },
    { label: interior.name, price: interior.price },
    ...b.packs.map((p) => { const k = PACKS.find((x) => x.id === p)!; return { label: k.name, price: m.standard.includes(p) ? 0 : k.price }; }),
  ];
  return { lines, total: lines.reduce((s, l) => s + l.price, 0) };
}

// ---------- showrooms and night drives ----------

export type ShowroomId = "geneva" | "munich" | "milan";
export const SHOWROOMS: { id: ShowroomId; city: Tx; lines: string[]; phone: string; hours: Tx; routes: RouteId[] }[] = [
  { id: "geneva", city: { en: "Geneva", fr: "Genève", ar: "جنيف", da: "جنيف" }, lines: ["Quai du Mont-Blanc 7", "1201 Geneva"], phone: "+41 22 555 0190", hours: { en: "Tue–Sat 10:00–23:00", fr: "Mar–sam 10 h–23 h", ar: "الثلاثاء–السبت 10:00–23:00", da: "التلات–السبت 10:00–23:00" }, routes: ["city", "pass", "motorway"] },
  { id: "munich", city: { en: "Munich", fr: "Munich", ar: "ميونخ", da: "ميونيخ" }, lines: ["Maximilianstraße 31", "80539 Munich"], phone: "+49 89 5550 2240", hours: { en: "Tue–Sat 10:00–23:00", fr: "Mar–sam 10 h–23 h", ar: "الثلاثاء–السبت 10:00–23:00", da: "التلات–السبت 10:00–23:00" }, routes: ["city", "motorway"] },
  { id: "milan", city: { en: "Milan", fr: "Milan", ar: "ميلانو", da: "ميلانو" }, lines: ["Via Manzoni 18", "20121 Milan"], phone: "+39 02 5550 7781", hours: { en: "Tue–Sun 11:00–23:30", fr: "Mar–dim 11 h–23 h 30", ar: "الثلاثاء–الأحد 11:00–23:30", da: "التلات–الحد 11:00–23:30" }, routes: ["city", "pass", "motorway"] },
];

export type RouteId = "city" | "pass" | "motorway";
export const ROUTES: { id: RouteId; name: Tx; mins: number; note: Tx }[] = [
  { id: "city", name: { en: "City at night", fr: "La ville de nuit", ar: "المدينة ليلًا", da: "المدينة ف الليل" }, mins: 45, note: { en: "Quiet streets after 21:00, a stop on the lake or the ring road.", fr: "Rues calmes après 21 h, un arrêt au bord du lac ou sur le périphérique.", ar: "شوارع هادئة بعد 21:00، ووقفة عند البحيرة أو الطريق الدائري.", da: "زناقي هادية من بعد 21:00، ووقفة حدا البحيرة ولا الرّوكاد." } },
  { id: "pass", name: { en: "Mountain pass", fr: "Col de montagne", ar: "ممرّ جبلي", da: "ممر ف الجبل" }, mins: 110, note: { en: "Closed-season roads above the city, with a Vantor driver beside you.", fr: "Routes de col au-dessus de la ville, avec un pilote Vantor à vos côtés.", ar: "طرق جبلية فوق المدينة، وبجانبك سائق من فانتور.", da: "طرقان ديال الجبل فوق المدينة، وحداك سايق من Vantor." } },
  { id: "motorway", name: { en: "Motorway and tunnels", fr: "Autoroute et tunnels", ar: "طريق سريع وأنفاق", da: "أوطوروت وتونيلات" }, mins: 70, note: { en: "Long, lit, empty. The best place to hear the cabin.", fr: "Longue, éclairée, vide. Le meilleur endroit pour écouter l’habitacle.", ar: "طويلة ومضاءة وخالية. أفضل مكان لتسمع المقصورة.", da: "طويلة، مضوية وخاوية. أحسن بلاصة باش تسمع الكابينة." } },
];

/** Drives start after dark. */
export const SLOTS = ["19:30", "21:00", "22:30"] as const;
export type Booking = { id: string; model: ModelId; build?: string; showroom: ShowroomId; route: RouteId; date: string; slot: string; name: string; email: string; phone: string; at: string };

/** A few slots are already taken. Deterministic per date, slot and showroom, so every visitor sees the same diary. */
export function taken(date: string, slot: string, showroom: string) {
  let h = 0;
  for (const c of `${date}${slot}${showroom}`) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h % 5 === 0;
}

export const FAQ: [Tx, Tx][] = [
  [{ en: "Why do drives happen at night?", fr: "Pourquoi les essais ont-ils lieu la nuit ?", ar: "لماذا تجري التجارب ليلًا؟", da: "علاش التجارب كيكونو ف الليل؟" }, {
    en: "Empty roads let you feel the car instead of the traffic, and the lamps, cabin light and quiet are half of what you are choosing. Daytime drives are possible on request.",
    fr: "Des routes vides permettent de sentir la voiture plutôt que la circulation, et l’éclairage, la lumière d’habitacle et le silence comptent pour moitié dans votre choix. Un essai de jour reste possible sur demande.",
    ar: "الطرق الخالية تتيح لك أن تشعر بالسيارة لا بالزحام، والمصابيح وإضاءة المقصورة والهدوء نصف ما تختاره. القيادة نهارًا ممكنة عند الطلب.",
    da: "الطرقان الخاويين كيخليوك تحس بالطوموبيل ماشي بالزحام، والضو، ضو الكابينة والسكات هوما نص داكشي اللي كتختار. التجربة بالنهار ممكنة إلا طلبتيها.",
  }],
  [{ en: "Who drives?", fr: "Qui conduit ?", ar: "من يقود؟", da: "شكون اللي كيسوق؟" }, {
    en: "You do, with a Vantor driver in the passenger seat. On the mountain pass they take the first climb so you can learn the road.",
    fr: "Vous, avec un pilote Vantor sur le siège passager. Sur le col, il prend la première montée pour vous montrer la route.",
    ar: "أنت، ومعك سائق من فانتور في مقعد الراكب. في الممر الجبلي يقود الصعود الأول لتتعرّف على الطريق.",
    da: "نتا، ومعاك سايق من Vantor ف الكرسي ديال الجنب. ف الجبل هو اللي كيطلع أول طلعة باش تعرف الطريق.",
  }],
  [{ en: "What do I need to bring?", fr: "Que dois-je apporter ?", ar: "ماذا أحتاج أن أحضر؟", da: "شنو خاصني نجيب؟" }, {
    en: "A driving licence held for at least three years and the email confirmation. Nothing to pay: drives are free.",
    fr: "Un permis de conduire obtenu depuis au moins trois ans et l’e-mail de confirmation. Rien à payer : les essais sont gratuits.",
    ar: "رخصة قيادة مضى عليها ثلاث سنوات على الأقل، ورسالة التأكيد. لا شيء للدفع: التجارب مجانية.",
    da: "پيرمي عندو على الأقل تلت سنين، والإيميل ديال التأكيد. ما كتخلص والو: التجارب فابور.",
  }],
  [{ en: "Can I drive the car I configured?", fr: "Puis-je conduire la voiture que j’ai configurée ?", ar: "هل يمكنني قيادة السيارة التي هيّأتها؟", da: "واش نقدر نسوق الطوموبيل اللي ركّبت؟" }, {
    en: "The showroom brings the closest car in its fleet, and has your paint and interior samples on the table when you arrive.",
    fr: "Le showroom prépare la voiture la plus proche de sa flotte, et pose vos échantillons de peinture et d’intérieur sur la table à votre arrivée.",
    ar: "تجهّز صالة العرض أقرب سيارة في أسطولها، وتضع عينات الطلاء والمقصورة التي اخترتها على الطاولة عند وصولك.",
    da: "الصالة كتوجد أقرب طوموبيل عندها، وكتحط ليك العينات ديال الصباغة والداخل اللي ختاريتي فوق الطبلة ملي توصل.",
  }],
];
