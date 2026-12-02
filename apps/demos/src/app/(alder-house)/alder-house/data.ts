import type { Tx } from "@/kit/i18n/core";

export const BASE = "/alder-house";
export const ADDRESS = "41 Old Mill Road, Accord, NY 12404";
export const PHONE = "(845) 555-0148";
export const EMAIL = "stay@alderhouse.example";
export const TAX = 0.12;
export const WEEKEND_UPLIFT = 0.2;
export const CANCEL_DAYS = 7;

/* ---------- counted words, in every language ---------- */

/** "3 nights", "3 nuits", "3 ليالٍ", "3 ليالي". */
export const nightsTx = (n: number): Tx => ({
  en: `${n} night${n === 1 ? "" : "s"}`, fr: `${n} nuit${n > 1 ? "s" : ""}`,
  ar: n === 1 ? "ليلة واحدة" : n === 2 ? "ليلتان" : n <= 10 ? `${n} ليالٍ` : `${n} ليلة`,
  da: n === 1 ? "ليلة وحدة" : n === 2 ? "جوج ليالي" : n <= 10 ? `${n} ليالي` : `${n} ليلة`,
});
export const guestsTx = (n: number): Tx => ({
  en: `${n} guest${n === 1 ? "" : "s"}`, fr: `${n} personne${n > 1 ? "s" : ""}`,
  ar: n === 1 ? "ضيف واحد" : n === 2 ? "ضيفان" : n <= 10 ? `${n} ضيوف` : `${n} ضيفًا`,
  da: n === 1 ? "ضيف واحد" : n === 2 ? "جوج ضياف" : `${n} ضياف`,
});
export const adultsTx = (n: number): Tx => ({
  en: `${n} adult${n === 1 ? "" : "s"}`, fr: `${n} adulte${n > 1 ? "s" : ""}`,
  ar: n === 1 ? "بالغ واحد" : n === 2 ? "بالغان" : `${n} بالغين`,
  da: n === 1 ? "كبير واحد" : n === 2 ? "جوج كبار" : `${n} كبار`,
});
export const childrenTx = (n: number): Tx => ({
  en: `${n} child${n === 1 ? "" : "ren"}`, fr: `${n} enfant${n > 1 ? "s" : ""}`,
  ar: n === 1 ? "طفل واحد" : n === 2 ? "طفلان" : `${n} أطفال`,
  da: n === 1 ? "دري واحد" : n === 2 ? "جوج دراري" : `${n} دراري`,
});
export const minsTx = (n: number): Tx => ({ en: `${n} min`, fr: `${n} min`, ar: `${n} د`, da: `${n} د` });

/* ---------- photography ---------- */

/**
 * Photographs still to come for /public/img/alder-house. A flag switches a picture on once its file
 * exists; until then the layout shows a drawing in the same hand as the grounds map.
 */
export const PHOTOS = { sauna: true, parlour: true, supper: true, porch: true, trail: true, barn: true };
export type PhotoKey = keyof typeof PHOTOS;
export const PHOTO_META: Record<PhotoKey, { w: number; h: number; alt: Tx; caption: Tx }> = {
  sauna: { w: 1264, h: 848,
    alt: { en: "The cedar sauna hut on the rocks beside the creek, smoke rising from its chimney, autumn woods all round", fr: "La cabane de sauna en cèdre sur les rochers au bord du ruisseau, de la fumée s’élevant de la cheminée, les bois d’automne tout autour", ar: "كوخ الساونا المصنوع من خشب الأرز على الصخور بجانب الجدول، والدخان يتصاعد من مدخنته، وغابات الخريف من حوله", da: "البراكة ديال الساونا ديال خشب الأرز فوق الحجر حدا الساقية، الدخان طالع من الشمينة، والغابة ديال الخريف دايرة بيها" },
    caption: { en: "The cedar sauna, six minutes from the front door", fr: "Le sauna en cèdre, à six minutes de la porte d’entrée", ar: "ساونا خشب الأرز، على بُعد ست دقائق من الباب الأمامي", da: "الساونا ديال الأرز، ست دقايق من باب الدار" } },
  parlour: { w: 1264, h: 848,
    alt: { en: "The parlour with its stone fireplace lit, two leather armchairs and shelves of books against dark green walls", fr: "Le salon et sa cheminée en pierre allumée, deux fauteuils en cuir et des étagères de livres contre des murs vert sombre", ar: "الصالون بموقده الحجري المشتعل، وكرسيين جلديين، ورفوف كتب على جدران خضراء داكنة", da: "الصالون والمدفأة ديال الحجر شاعلة، جوج فوطاي ديال الجلد، ورفوف عامرين بالكتب على حيوط خضرين غامقين" },
    caption: { en: "The parlour, where the fire is lit every evening", fr: "Le salon, où le feu est allumé chaque soir", ar: "الصالون، حيث تُشعل النار كل مساء", da: "الصالون، فين كتشعل العافية كل عشية" } },
  supper: { w: 1264, h: 848,
    alt: { en: "A long farmhouse table laid for supper with candles and autumn dishes, in a dark green dining room", fr: "Une longue table de ferme dressée pour le souper, avec des bougies et des plats d’automne, dans une salle à manger vert sombre", ar: "طاولة ريفية طويلة مُعدّة للعشاء بالشموع وأطباق الخريف، في غرفة طعام خضراء داكنة", da: "طبلة طويلة ديال العروبية موجدة للعشا بالشمع والطباسل ديال الخريف، ف بيت الماكلة الخضرا الغامقة" },
    caption: { en: "Supper, Thursday to Sunday, seatings at 19:00 and 20:30", fr: "Le souper, du jeudi au dimanche, services à 19:00 et 20:30", ar: "العشاء من الخميس إلى الأحد، بموعدين: 19:00 و20:30", da: "العشا من الخميس حتى للحد، فوقتين: 19:00 و20:30" } },
  porch: { w: 1264, h: 848,
    alt: { en: "The wraparound porch at dusk, rocking chairs and blankets under strings of lights, the valley beyond", fr: "La véranda qui fait le tour de la maison au crépuscule, fauteuils à bascule et plaids sous des guirlandes lumineuses, la vallée au-delà", ar: "الشرفة الملتفة حول البيت عند الغسق، كراسٍ هزّازة وبطانيات تحت سلاسل الأضواء، والوادي في الأفق", da: "البورش اللي دايرة بالدار مع المغرب، كراسا كيتهزّو ومانطات تحت الضواو المعلقين، والوادي من مورها" },
    caption: { en: "The Porch Suite's corner of the porch", fr: "Le coin de véranda de la Porch Suite", ar: "ركن جناح Porch Suite من الشرفة", da: "الركن ديال Porch Suite ف البورش" } },
  trail: { w: 928, h: 1152,
    alt: { en: "The creek trail climbing through birch and maple towards the Shawangunk Ridge, past a plain wooden marker post", fr: "Le sentier du ruisseau qui monte à travers les bouleaux et les érables vers la crête des Shawangunk, devant un simple poteau de balisage en bois", ar: "درب الجدول يصعد بين أشجار البتولا والقيقب نحو سلسلة شاوانغانك، مارًّا بعمود خشبي بسيط للإرشاد", da: "الثنية ديال الساقية طالعة بين البتولا والقيقب للجبل ديال شاوانغانك، دايزة حدا عمود ديال الخشب بسيط" },
    caption: { en: "The creek trail, towards the ridge", fr: "Le sentier du ruisseau, vers la crête", ar: "درب الجدول، نحو السلسلة الجبلية", da: "الثنية ديال الساقية، طالعة للجبل" } },
  barn: { w: 1264, h: 848,
    alt: { en: "The restored timber barn with long tables laid for supper under strings of lights", fr: "La grange en bois restaurée, ses longues tables dressées pour le souper sous des guirlandes lumineuses", ar: "الحظيرة الخشبية المرمّمة بطاولات طويلة مُعدّة للعشاء تحت سلاسل الأضواء", da: "الكوري ديال الخشب المرمّم، بطبلات طوال موجدين للعشا تحت الضواو المعلقين" },
    caption: { en: "The barn, laid for sixty", fr: "La grange, dressée pour soixante", ar: "الحظيرة، مُعدّة لستين ضيفًا", da: "الكوري، موجد لستين واحد" } },
};
export const photoSrc = (k: PhotoKey) => `/img/alder-house/${k}.webp`;

/** Pixel sizes of the photographs in /public/img/alder-house, so every <img> reserves its space. */
export const IMG_SIZE: Record<string, [number, number]> = {
  room: [1200, 897], suite: [1200, 897], "attic-room": [1200, 897], breakfast: [1200, 800], hero: [1680, 944], porch: [1264, 848],
};

export type Room = {
  id: string; slug: string; name: string; kind: Tx; img: string; alt: Tx; sleeps: number; units: number; rate: number; sqft: number;
  bed: Tx; view: Tx; floor: Tx; short: Tx; long: Tx; features: Tx[]; dogs?: boolean; accessible?: boolean;
  crops: string[];
  /** The one thing guests remember about the room. */
  detail: Tx;
  /** Default framing of the main photo: object-position, and a zoom for frames that clip their image. */
  pos?: string; zoom?: number;
};

export const ROOMS: Room[] = [
  {
    id: "fern", slug: "fern-garden-rooms", name: "Fern", img: "room",
    kind: { en: "Garden room", fr: "Chambre jardin", ar: "غرفة الحديقة", da: "بيت الجردة" },
    alt: { en: "A garden room with a queen bed facing a tall window and the trees outside", fr: "Une chambre jardin avec un grand lit face à une haute fenêtre et aux arbres dehors", ar: "غرفة حديقة بسرير كبير مقابل نافذة طويلة والأشجار في الخارج", da: "بيت الجردة فيه ناموسية كبيرة قبالة شرجم طويل والشجر برا" },
    sleeps: 2, units: 4, rate: 245, sqft: 300,
    bed: { en: "Queen bed", fr: "Grand lit (queen)", ar: "سرير كبير (كوين)", da: "ناموسية كبيرة (كوين)" },
    view: { en: "Garden and orchard", fr: "Jardin et verger", ar: "الحديقة والبستان", da: "الجردة والبستان" },
    floor: { en: "Ground floor, own terrace", fr: "Rez-de-chaussée, terrasse privée", ar: "الطابق الأرضي، بشرفة خاصة", da: "الطابق الأرضي، بتيراس ديالو" },
    short: { en: "Ground-floor rooms that open onto the garden. Linen, oak floors and a window you can see the orchard from in bed.", fr: "Des chambres de plain-pied qui s’ouvrent sur le jardin. Du lin, des parquets de chêne et une fenêtre d’où l’on voit le verger depuis son lit.", ar: "غرف في الطابق الأرضي تنفتح على الحديقة. كتان وأرضيات من خشب البلوط ونافذة ترى منها البستان وأنت في سريرك.", da: "بيوت ف الطابق الأرضي كيتحلّو على الجردة. الكتان، الأرض ديال خشب البلوط، وشرجم كتشوف منو البستان وانت ناعس ف الناموسية." },
    long: { en: "The four Fern rooms were the farmhouse's old summer kitchen and dairy. Each has its own stone terrace onto the garden, a rain shower and a writing desk under the window. Dogs are welcome here, and one Fern room is fully accessible with a roll-in shower.", fr: "Les quatre chambres Fern étaient l’ancienne cuisine d’été et la laiterie de la ferme. Chacune a sa terrasse en pierre sur le jardin, une douche à effet pluie et un bureau sous la fenêtre. Les chiens y sont les bienvenus, et une chambre Fern est entièrement accessible, avec douche de plain-pied.", ar: "كانت غرف Fern الأربع مطبخ المزرعة الصيفي القديم ومعمل ألبانها. لكل غرفة شرفة حجرية خاصة على الحديقة، ودُش مطري، ومكتب للكتابة تحت النافذة. الكلاب مرحّب بها هنا، وإحدى غرف Fern مهيّأة بالكامل لذوي الإعاقة مع دُش بلا عتبة.", da: "الربعة د البيوت ديال Fern كانو هوما الكوزينة ديال الصيف والبيت ديال الحليب ف الفيرمة القديمة. كل بيت عندو تيراس ديال الحجر على الجردة، دوش بحال الشتا، ومكتب للكتابة تحت الشرجم. الكلاب مرحبا بيهم هنا، وبيت وحدة ديال Fern مجهزة كاملة لذوي الإعاقة بدوش بلا عتبة." },
    features: [
      { en: "Queen bed with linen sheets", fr: "Grand lit aux draps de lin", ar: "سرير كبير بأغطية من الكتان", da: "ناموسية كبيرة بلحفة ديال الكتان" },
      { en: "Private stone terrace", fr: "Terrasse privée en pierre", ar: "شرفة حجرية خاصة", da: "تيراس ديال الحجر خاص" },
      { en: "Rain shower", fr: "Douche à effet pluie", ar: "دُش مطري", da: "دوش بحال الشتا" },
      { en: "Writing desk", fr: "Bureau", ar: "مكتب للكتابة", da: "مكتب للكتابة" },
      { en: "Dog-friendly", fr: "Chiens acceptés", ar: "يُسمح بالكلاب", da: "الكلاب مقبولين" },
      { en: "One fully accessible room", fr: "Une chambre entièrement accessible", ar: "غرفة واحدة مهيّأة بالكامل لذوي الإعاقة", da: "بيت وحدة مجهزة كاملة لذوي الإعاقة" },
    ],
    dogs: true, accessible: true, crops: ["50% 60%", "20% 40%", "80% 30%"],
    detail: { en: "Each one has its own stone terrace, and the orchard is in view from the pillow.", fr: "Chacune a sa terrasse en pierre, et l’on voit le verger depuis l’oreiller.", ar: "لكل غرفة شرفتها الحجرية، والبستان أمام عينيك من على الوسادة.", da: "كل بيت عندو التيراس ديالو ديال الحجر، والبستان كتشوفو من فوق المخدة." },
  },
  {
    id: "birch", slug: "birch-fireside-suites", name: "Birch", img: "suite",
    kind: { en: "Fireside suite", fr: "Suite avec cheminée", ar: "جناح بمدفأة", da: "جناح بالمدفأة" },
    alt: { en: "A suite with a lit stone fireplace, a leather armchair and a clawfoot tub in the next room", fr: "Une suite avec une cheminée en pierre allumée, un fauteuil en cuir et une baignoire sur pieds dans la pièce voisine", ar: "جناح بمدفأة حجرية مشتعلة، وكرسي جلدي، وحوض استحمام على أرجل في الغرفة المجاورة", da: "جناح فيه مدفأة ديال الحجر شاعلة، فوطاي ديال الجلد، وبانيو على رجلين ف البيت اللي حداه" },
    sleeps: 3, units: 3, rate: 365, sqft: 480,
    bed: { en: "King bed and a daybed", fr: "Lit king et lit de repos", ar: "سرير كينغ وأريكة سرير", da: "ناموسية كينغ وفوطاي ناموسية" },
    view: { en: "Woodland", fr: "Les bois", ar: "الغابة", da: "الغابة" },
    floor: { en: "First floor", fr: "Premier étage", ar: "الطابق الأول", da: "الطابق اللول" },
    short: { en: "Suites with a wood-burning fireplace, a reading chair and a clawfoot tub. The ones people book a year ahead.", fr: "Des suites avec cheminée à bois, un fauteuil de lecture et une baignoire sur pieds. Celles que l’on réserve un an à l’avance.", ar: "أجنحة بمدفأة حطب، وكرسي للقراءة، وحوض استحمام على أرجل. هي التي يحجزها الناس قبل عام.", da: "أجنحة فيهم مدفأة ديال الحطب، كرسي للقراية، وبانيو على رجلين. هادو اللي كيحجزوهم الناس عام قبل." },
    long: { en: "The Birch suites take up the front of the first floor. We lay the fire before you arrive; you only need a match. The bathroom has a clawfoot tub by the window and a separate shower. The daybed sleeps a third guest, or a child.", fr: "Les suites Birch occupent l’avant du premier étage. Nous préparons le feu avant votre arrivée : il ne vous reste qu’à craquer une allumette. La salle de bains a une baignoire sur pieds près de la fenêtre et une douche séparée. Le lit de repos accueille un troisième voyageur, ou un enfant.", ar: "تشغل أجنحة Birch واجهة الطابق الأول. نُعدّ النار قبل وصولك، ولا تحتاج إلا إلى عود ثقاب. في الحمّام حوض على أرجل قرب النافذة ودُش منفصل. وتتسع أريكة السرير لضيف ثالث أو لطفل.", da: "الأجنحة ديال Birch واخدين القدام ديال الطابق اللول. كنوجدو العافية قبل ما توصل؛ ما خاصك غير وقيدة. الحمّام فيه بانيو على رجلين حدا الشرجم ودوش بوحدو. والفوطاي الناموسية كيكفي لضيف تالت، ولا لدري." },
    features: [
      { en: "King bed and daybed", fr: "Lit king et lit de repos", ar: "سرير كينغ وأريكة سرير", da: "ناموسية كينغ وفوطاي ناموسية" },
      { en: "Wood-burning fireplace", fr: "Cheminée à bois", ar: "مدفأة حطب", da: "مدفأة ديال الحطب" },
      { en: "Clawfoot soaking tub", fr: "Baignoire sur pieds", ar: "حوض استحمام على أرجل", da: "بانيو على رجلين" },
      { en: "Separate shower", fr: "Douche séparée", ar: "دُش منفصل", da: "دوش بوحدو" },
      { en: "Reading corner", fr: "Coin lecture", ar: "ركن للقراءة", da: "ركن للقراية" },
      { en: "Woodland view", fr: "Vue sur les bois", ar: "إطلالة على الغابة", da: "كتشوف على الغابة" },
    ],
    crops: ["30% 60%", "90% 70%", "60% 30%"],
    detail: { en: "The fire is laid before you arrive. You only need to strike the match.", fr: "Le feu est préparé avant votre arrivée. Il ne reste qu’à craquer l’allumette.", ar: "تُعدّ النار قبل وصولك. لا يبقى إلا أن تُشعل عود الثقاب.", da: "العافية كتكون موجدة قبل ما توصل. ما بقا ليك غير تشعل الوقيدة." },
  },
  {
    id: "moss", slug: "moss-attic-rooms", name: "Moss", img: "attic-room",
    kind: { en: "Attic room", fr: "Chambre mansardée", ar: "غرفة العلّية", da: "بيت السطح" },
    alt: { en: "An attic room with two single beds under a skylight and white beams", fr: "Une chambre mansardée avec deux lits simples sous un vasistas et des poutres blanches", ar: "غرفة علّية بسريرين مفردين تحت نافذة سقفية وعوارض بيضاء", da: "بيت ف السطح فيه جوج نماسي صغار تحت شرجم ف السقف وخشبات بيضين" },
    sleeps: 2, units: 4, rate: 195, sqft: 260,
    bed: { en: "Two singles that zip into a king", fr: "Deux lits simples qui se joignent en un king", ar: "سريران مفردان يُضمّان في سرير كينغ", da: "جوج نماسي صغار كيتلصقو ويوليو كينغ" },
    view: { en: "Sky and treetops", fr: "Le ciel et la cime des arbres", ar: "السماء وقمم الأشجار", da: "السما وريوس الشجر" },
    floor: { en: "Top floor, stairs only", fr: "Dernier étage, escalier uniquement", ar: "الطابق العلوي، بالدرج فقط", da: "الطابق اللخر، غير بالدروج" },
    short: { en: "Bright rooms under the eaves with a skylight over the beds. Our most affordable rooms, and the quietest.", fr: "Des chambres lumineuses sous les combles, avec un vasistas au-dessus des lits. Nos chambres les plus abordables, et les plus calmes.", ar: "غرف مضيئة تحت الأفاريز بنافذة سقفية فوق الأسرّة. أرخص غرفنا وأهدؤها.", da: "بيوت ضاويين تحت السقف، فيهم شرجم فوق النماسي. أرخص البيوت عندنا، وأهدأهم." },
    long: { en: "The Moss rooms are tucked under the roof beams on the top floor. Two single beds zip together into a king, and the skylight sits right above them, so on clear nights you fall asleep under the stars. The top-floor lounge has books, games and a kettle.", fr: "Les chambres Moss sont nichées sous les poutres du toit, au dernier étage. Deux lits simples se joignent en un king, et le vasistas se trouve juste au-dessus : par nuit claire, on s’endort sous les étoiles. Le salon du dernier étage a des livres, des jeux et une bouilloire.", ar: "غرف Moss مخبّأة تحت عوارض السقف في الطابق العلوي. يُضمّ السريران المفردان في سرير كينغ، والنافذة السقفية فوقهما مباشرة، فتنام في الليالي الصافية تحت النجوم. وفي صالة الطابق العلوي كتب وألعاب وغلاية ماء.", da: "البيوت ديال Moss مخبيين تحت الخشب ديال السقف ف الطابق اللخر. الجوج نماسي كيتلصقو ويوليو كينغ، والشرجم ديال السقف فوقهم نيشان، داكشي علاش ف الليالي الصافية كتنعس تحت النجوم. والصالون ديال الطابق اللخر فيه الكتب، الألعاب ومقراج." },
    features: [
      { en: "Twin beds or zip-and-link king", fr: "Lits jumeaux ou king assemblé", ar: "سريران مفردان أو سرير كينغ مضموم", da: "جوج نماسي ولا كينغ ملصوقين" },
      { en: "Skylight over the bed", fr: "Vasistas au-dessus du lit", ar: "نافذة سقفية فوق السرير", da: "شرجم ف السقف فوق الناموسية" },
      { en: "Shared top-floor lounge", fr: "Salon partagé au dernier étage", ar: "صالة مشتركة في الطابق العلوي", da: "صالون مشترك ف الطابق اللخر" },
      { en: "Walk-in shower", fr: "Douche à l’italienne", ar: "دُش مفتوح", da: "دوش مفتوح" },
      { en: "Stairs only", fr: "Escalier uniquement", ar: "بالدرج فقط", da: "غير بالدروج" },
      { en: "Best for stargazing", fr: "Idéal pour regarder les étoiles", ar: "الأفضل لتأمّل النجوم", da: "أحسن بلاصة باش تشوف النجوم" },
    ],
    crops: ["50% 70%", "70% 20%", "15% 50%"],
    detail: { en: "The skylight sits right over the bed. On clear nights, the stars do too.", fr: "Le vasistas est juste au-dessus du lit. Par nuit claire, les étoiles aussi.", ar: "النافذة السقفية فوق السرير مباشرة. وفي الليالي الصافية، النجوم أيضًا.", da: "الشرجم ديال السقف فوق الناموسية نيشان. وف الليالي الصافية، حتى النجوم." },
  },
  {
    id: "porch", slug: "the-porch-suite", name: "The Porch Suite",
    kind: { en: "Corner suite", fr: "Suite d’angle", ar: "جناح الزاوية", da: "جناح الكوان" },
    // Until its own photograph lands, the suite is shown by its corner of the wraparound porch in the house photograph.
    img: PHOTOS.porch ? "porch" : "hero",
    alt: PHOTOS.porch ? PHOTO_META.porch.alt : { en: "The corner of the farmhouse's wraparound porch at dusk, rocking chairs under lit lanterns", fr: "L’angle de la véranda de la ferme au crépuscule, des fauteuils à bascule sous des lanternes allumées", ar: "ركن شرفة البيت الريفي عند الغسق، كراسٍ هزّازة تحت فوانيس مضاءة", da: "الكوان ديال البورش ديال الدار مع المغرب، كراسا كيتهزّو تحت فنارات شاعلين" },
    pos: PHOTOS.porch ? undefined : "86% 80%", zoom: PHOTOS.porch ? undefined : 1.75,
    sleeps: 4, units: 1, rate: 520, sqft: 650,
    bed: { en: "King bed and a sofa bed", fr: "Lit king et canapé-lit", ar: "سرير كينغ وأريكة تتحول إلى سرير", da: "ناموسية كينغ وصالون كيولي ناموسية" },
    view: { en: "The whole valley", fr: "Toute la vallée", ar: "الوادي كله", da: "الوادي كامل" },
    floor: { en: "Ground floor corner", fr: "Angle du rez-de-chaussée", ar: "زاوية الطابق الأرضي", da: "الكوان ديال الطابق الأرضي" },
    short: { en: "One suite with its own corner of the wraparound porch, a sitting room and breakfast served outside.", fr: "Une seule suite, avec son propre coin de véranda, un salon et le petit-déjeuner servi dehors.", ar: "جناح واحد له ركنه الخاص من الشرفة الملتفة، وغرفة جلوس، وفطور يُقدَّم في الخارج.", da: "جناح واحد عندو الركن ديالو ف البورش، صالون، والفطور كيتقدّم برا." },
    long: { en: "The Porch Suite has the best view in the house: the corner of the wraparound porch, looking down the valley to the Shawangunk Ridge. There is a bedroom with a king bed, a sitting room with a sofa bed for two, and we bring breakfast out to your table on the porch.", fr: "La Porch Suite a la plus belle vue de la maison : l’angle de la véranda, qui regarde la vallée jusqu’à la crête des Shawangunk. Une chambre avec lit king, un salon avec un canapé-lit pour deux, et nous vous servons le petit-déjeuner à votre table sur la véranda.", ar: "يتمتع جناح Porch Suite بأجمل إطلالة في البيت: ركن الشرفة الملتفة المطلّ على الوادي حتى سلسلة شاوانغانك. فيه غرفة نوم بسرير كينغ، وغرفة جلوس بأريكة تتسع لشخصين، ونُحضر الفطور إلى طاولتك على الشرفة.", da: "Porch Suite عندو أحسن منظر ف الدار: الكوان ديال البورش، كيشوف على الوادي حتى للجبل ديال شاوانغانك. فيه بيت النعاس بناموسية كينغ، صالون فيه فوطاي كيولي ناموسية لجوج، وكنجيبو ليك الفطور للطبلة ديالك ف البورش." },
    features: [
      { en: "King bed and sofa bed", fr: "Lit king et canapé-lit", ar: "سرير كينغ وأريكة سرير", da: "ناموسية كينغ وفوطاي ناموسية" },
      { en: "Private corner of the porch", fr: "Coin de véranda privé", ar: "ركن خاص من الشرفة", da: "ركن خاص ف البورش" },
      { en: "Separate sitting room", fr: "Salon séparé", ar: "غرفة جلوس منفصلة", da: "صالون بوحدو" },
      { en: "Breakfast served on the porch", fr: "Petit-déjeuner servi sur la véranda", ar: "الفطور يُقدَّم على الشرفة", da: "الفطور كيتقدّم ف البورش" },
      { en: "Valley view", fr: "Vue sur la vallée", ar: "إطلالة على الوادي", da: "كتشوف على الوادي" },
      { en: "Sleeps four", fr: "Pour quatre personnes", ar: "يتسع لأربعة", da: "كيكفي ربعة" },
    ],
    crops: PHOTOS.porch ? ["50% 50%", "20% 70%", "75% 25%"] : ["80% 76%", "62% 74%", "54% 40%"],
    detail: { en: "Breakfast comes out to your own table on the porch, whatever the weather allows.", fr: "Le petit-déjeuner vous est servi à votre table sur la véranda, tant que le temps le permet.", ar: "يُقدَّم الفطور إلى طاولتك الخاصة على الشرفة، كلما سمح الطقس.", da: "الفطور كيوصلك للطبلة ديالك ف البورش، على قد ما سمح الجو." },
  },
];

export const roomById = (id: string) => ROOMS.find((r) => r.id === id);
export const roomBySlug = (slug: string) => ROOMS.find((r) => r.slug === slug);

export type ExtraKey = "supper" | "sauna" | "picnic" | "bike" | "late" | "flowers" | "dog";
export type Extras = { supper: string[]; sauna: number; picnic: number; bike: number; late: boolean; flowers: boolean; dog: boolean };
export const NO_EXTRAS: Extras = { supper: [], sauna: 0, picnic: 0, bike: 0, late: false, flowers: false, dog: false };

export const EXTRA_INFO: Record<ExtraKey, { name: Tx; price: number; unit: Tx; blurb: Tx }> = {
  supper: { price: 85,
    name: { en: "Supper by the fire", fr: "Souper au coin du feu", ar: "عشاء بجانب النار", da: "العشا حدا العافية" },
    unit: { en: "per person, per evening", fr: "par personne et par soir", ar: "للشخص في الأمسية", da: "للواحد ف العشية" },
    blurb: { en: "A set menu from what the valley gave us this week. Thursday to Sunday, guests only.", fr: "Un menu unique, avec ce que la vallée nous a donné cette semaine. Du jeudi au dimanche, réservé aux hôtes.", ar: "قائمة ثابتة مما جاد به الوادي هذا الأسبوع. من الخميس إلى الأحد، للنزلاء فقط.", da: "منيو واحد من داكشي اللي عطانا الوادي هاد السيمانة. من الخميس حتى للحد، غير للضياف ديالنا." } },
  sauna: { price: 40,
    name: { en: "Cedar sauna by the creek", fr: "Sauna en cèdre au bord du ruisseau", ar: "ساونا خشب الأرز بجانب الجدول", da: "الساونا ديال الأرز حدا الساقية" },
    unit: { en: "per hour, up to four people", fr: "de l’heure, jusqu’à quatre personnes", ar: "للساعة، حتى أربعة أشخاص", da: "للساعة، حتى لربعة د الناس" },
    blurb: { en: "Towels, robes and a cold plunge in the creek if you're brave.", fr: "Serviettes, peignoirs, et un bain froid dans le ruisseau pour les courageux.", ar: "مناشف وأرواب، وغطسة باردة في الجدول إن كنت شجاعًا.", da: "الفوطات، البرنوصات، وغطسة باردة ف الساقية إلا كنتي شجاع." } },
  picnic: { price: 45,
    name: { en: "Picnic basket for the trail", fr: "Panier pique-nique pour le sentier", ar: "سلة نزهة للدرب", da: "قفة ديال البيكنيك للثنية" },
    unit: { en: "per basket, for two", fr: "le panier, pour deux", ar: "للسلة، لشخصين", da: "للقفة، لجوج" },
    blurb: { en: "Sandwiches on our sourdough, fruit, cheese from Kingston and a flask of tea.", fr: "Des sandwichs sur notre pain au levain, des fruits, du fromage de Kingston et un thermos de thé.", ar: "شطائر بخبزنا المخمّر، وفاكهة، وجبن من كينغستون، وترمس شاي.", da: "صندويتشات بالخبز ديالنا بالخميرة البلدية، الفاكية، فرماج من كينغستون، وطرموس ديال أتاي." } },
  bike: { price: 35,
    name: { en: "E-bikes for a half day", fr: "Vélos électriques pour une demi-journée", ar: "دراجات كهربائية لنصف يوم", da: "بيكالات كهربائية لنص نهار" },
    unit: { en: "per bike", fr: "par vélo", ar: "للدراجة", da: "للبيكالة" },
    blurb: { en: "The rail trail to Kerhonkson starts at the end of the drive.", fr: "La voie verte vers Kerhonkson commence au bout de l’allée.", ar: "يبدأ درب السكة القديمة نحو كيرهونكسون عند نهاية الممر.", da: "الثنية ديال التران القديم لكيرهونكسون كتبدا ف اللخر ديال الممر." } },
  late: { price: 50,
    name: { en: "Late check-out at 2pm", fr: "Départ tardif à 14:00", ar: "مغادرة متأخرة الساعة 2 ظهرًا", da: "الخروج معطّل مع 2 د العشية" },
    unit: { en: "per stay", fr: "par séjour", ar: "للإقامة", da: "للإقامة" },
    blurb: { en: "Linger over breakfast. We confirm the day before.", fr: "Prenez votre temps au petit-déjeuner. Nous confirmons la veille.", ar: "تمهّل في فطورك. نؤكد لك في اليوم السابق.", da: "خود وقتك ف الفطور. كنأكدو ليك النهار اللي قبل." } },
  flowers: { price: 55,
    name: { en: "Flowers and cider on arrival", fr: "Fleurs et cidre à l’arrivée", ar: "زهور وعصير تفاح عند الوصول", da: "الورد والسيدر ملي توصل" },
    unit: { en: "per stay", fr: "par séjour", ar: "للإقامة", da: "للإقامة" },
    blurb: { en: "A bunch from the garden and a bottle of Hudson Valley cider, waiting in the room.", fr: "Un bouquet du jardin et une bouteille de cidre de la vallée de l’Hudson, qui vous attendent dans la chambre.", ar: "باقة من الحديقة وزجاجة عصير تفاح من وادي هدسون، بانتظارك في الغرفة.", da: "بوكي من الجردة وقرعة ديال السيدر من وادي هدسون، كيتسناوك ف البيت." } },
  dog: { price: 35,
    name: { en: "Bringing a dog", fr: "Venir avec un chien", ar: "إحضار كلب", da: "جايب معاك كلب" },
    unit: { en: "per night, Fern rooms only", fr: "par nuit, chambres Fern uniquement", ar: "لليلة، في غرف Fern فقط", da: "لليلة، غير ف البيوت ديال Fern" },
    blurb: { en: "Bed, bowls and a map of the dog-friendly trails.", fr: "Un panier, des gamelles et une carte des sentiers ouverts aux chiens.", ar: "سرير وأوعية وخريطة للدروب المسموح فيها بالكلاب.", da: "فراش، زلايف، وخريطة ديال الثنيات اللي مسموح فيهم الكلاب." } },
};

export const OFFERS = [
  { id: "midweek",
    name: { en: "Midweek, third night free", fr: "En semaine, la troisième nuit offerte", ar: "وسط الأسبوع، الليلة الثالثة مجانًا", da: "وسط السيمانة، الليلة التالتة فابور" },
    line: { en: "Stay three nights between Sunday and Thursday and the third one is on us.", fr: "Restez trois nuits entre dimanche et jeudi : la troisième est pour nous.", ar: "أقم ثلاث ليالٍ بين الأحد والخميس، والليلة الثالثة على حسابنا.", da: "بات تلت ليالي بين الحد والخميس، والتالتة علينا." },
    rule: { en: "Three or more nights, all of them Sunday to Thursday nights. One free night for every three.", fr: "Trois nuits ou plus, toutes du dimanche au jeudi. Une nuit offerte toutes les trois.", ar: "ثلاث ليالٍ أو أكثر، كلها من ليالي الأحد إلى الخميس. ليلة مجانية عن كل ثلاث.", da: "تلت ليالي ولا كثر، كاملين من ليلة الحد حتى لليلة الخميس. ليلة فابور على كل تلاتة." },
    tag: { en: "Sunday to Thursday", fr: "Du dimanche au jeudi", ar: "من الأحد إلى الخميس", da: "من الحد حتى للخميس" } },
  { id: "long",
    name: { en: "Stay five, save 15%", fr: "Cinq nuits, 15 % de remise", ar: "أقم خمسًا ووفّر 15%", da: "بات خمسة ووفّر 15%" },
    line: { en: "Five nights or more and we take 15% off the room. Long enough to stop checking your phone.", fr: "Cinq nuits ou plus, et nous retirons 15 % du prix de la chambre. Assez longtemps pour oublier votre téléphone.", ar: "خمس ليالٍ أو أكثر ونخصم 15% من سعر الغرفة. مدة كافية لتتوقف عن تفقّد هاتفك.", da: "خمسة د الليالي ولا كثر وكننقصو 15% من الثمن ديال البيت. مدة كافية باش تنسى التيليفون ديالك." },
    rule: { en: "Five or more consecutive nights, any room, any time of year.", fr: "Cinq nuits consécutives ou plus, toute chambre, toute l’année.", ar: "خمس ليالٍ متتالية أو أكثر، أي غرفة، في أي وقت من السنة.", da: "خمسة د الليالي متتابعين ولا كثر، أي بيت، ف أي وقت ف العام." },
    tag: { en: "Five nights or more", fr: "Cinq nuits ou plus", ar: "خمس ليالٍ أو أكثر", da: "خمسة د الليالي ولا كثر" } },
  { id: "supper",
    name: { en: "Supper for two, included", fr: "Souper pour deux, offert", ar: "عشاء لشخصين، مشمول", da: "العشا لجوج، داخل" },
    line: { en: "Book two nights or more and supper by the fire for two is on the house, one evening of your choice.", fr: "Réservez deux nuits ou plus et le souper au coin du feu pour deux vous est offert, un soir de votre choix.", ar: "احجز ليلتين أو أكثر، ويكون العشاء بجانب النار لشخصين على حساب البيت، في أمسية من اختيارك.", da: "حجز جوج ليالي ولا كثر، والعشا حدا العافية لجوج على حساب الدار، عشية اللي بغيتي." },
    rule: { en: "Two or more nights that include a Thursday, Friday, Saturday or Sunday evening.", fr: "Deux nuits ou plus comprenant un jeudi, vendredi, samedi ou dimanche soir.", ar: "ليلتان أو أكثر تشملان أمسية خميس أو جمعة أو سبت أو أحد.", da: "جوج ليالي ولا كثر فيهم عشية ديال الخميس، الجمعة، السبت ولا الحد." },
    tag: { en: "Thursday to Sunday", fr: "Du jeudi au dimanche", ar: "من الخميس إلى الأحد", da: "من الخميس حتى للحد" } },
] as const satisfies readonly { id: string; name: Tx; line: Tx; rule: Tx; tag: Tx }[];
export type OfferId = (typeof OFFERS)[number]["id"];

export type Guest = { first: string; last: string; email: string; phone: string; arrival: string; requests: string; letters: boolean };
export type Booking = {
  ref: string; room: string; from: string; to: string; adults: number; children: number; extras: Extras; offer: OfferId | null;
  guest: Guest; total: number; status: "confirmed" | "cancelled"; createdAt: number; cancelledAt?: number; fee?: number; replaces?: string; replacedBy?: string;
};

/** Arrival windows are stored as these codes (the English label); ARRIVAL_LABEL gives the label in each language. */
export const ARRIVALS = ["15:00 – 16:00", "16:00 – 17:00", "17:00 – 18:00", "18:00 – 19:00", "19:00 – 20:00", "After 20:00 (we'll leave a key)"];
export const ARRIVAL_LABEL: Record<string, Tx> = {
  "After 20:00 (we'll leave a key)": { en: "After 20:00 (we'll leave a key)", fr: "Après 20:00 (nous laisserons une clé)", ar: "بعد 20:00 (سنترك لك مفتاحًا)", da: "من بعد 20:00 (غادي نخليو ليك ساروت)" },
};

export const EXPERIENCES: { id: string; extra?: ExtraKey; name: Tx; when: Tx; length: Tx | null; price: Tx; text: Tx }[] = [
  { id: "sauna", extra: "sauna", name: EXTRA_INFO.sauna.name,
    when: { en: "Daily, 8:00 – 21:00", fr: "Tous les jours, 8:00 – 21:00", ar: "يوميًا، 8:00 – 21:00", da: "كل نهار، 8:00 – 21:00" },
    length: { en: "1 hour", fr: "1 heure", ar: "ساعة واحدة", da: "ساعة وحدة" },
    price: { en: "$40 per hour", fr: "40 $ de l’heure", ar: "40 دولارًا للساعة", da: "40 دولار للساعة" },
    text: { en: "A wood-fired cedar sauna at the bottom of the meadow, a few steps from the creek. Up to four people. Robes, towels and tea in the library afterwards.", fr: "Un sauna en cèdre chauffé au bois au bas de la prairie, à quelques pas du ruisseau. Jusqu’à quatre personnes. Peignoirs, serviettes, et du thé à la bibliothèque après.", ar: "ساونا من خشب الأرز تُسخَّن بالحطب أسفل المرج، على بُعد خطوات من الجدول. تتسع لأربعة أشخاص. أرواب ومناشف، وشاي في المكتبة بعدها.", da: "ساونا ديال الأرز كتسخن بالحطب لتحت ف المرجة، شي خطوات من الساقية. حتى لربعة د الناس. برنوصات، فوطات، وأتاي ف المكتبة من بعد." } },
  { id: "supper", extra: "supper", name: EXTRA_INFO.supper.name,
    when: { en: "Thursday to Sunday, 19:00 or 20:30", fr: "Du jeudi au dimanche, 19:00 ou 20:30", ar: "من الخميس إلى الأحد، 19:00 أو 20:30", da: "من الخميس حتى للحد، 19:00 ولا 20:30" },
    length: { en: "About 2 hours", fr: "Environ 2 heures", ar: "نحو ساعتين", da: "تقريبا جوج سوايع" },
    price: { en: "$85 per person", fr: "85 $ par personne", ar: "85 دولارًا للشخص", da: "85 دولار للواحد" },
    text: { en: "Five courses at eight tables in the old parlour. The menu changes every week with what the farms around us bring in.", fr: "Cinq plats, huit tables, dans l’ancien salon. Le menu change chaque semaine selon ce qu’apportent les fermes alentour.", ar: "خمسة أطباق على ثماني طاولات في الصالون القديم. تتغيّر القائمة كل أسبوع بحسب ما تأتي به المزارع من حولنا.", da: "خمسة د الطباسل ف تمنية د الطبلات ف الصالون القديم. المنيو كيتبدل كل سيمانة على حساب داكشي اللي كيجيبو الفيرمات اللي دايرين بينا." } },
  { id: "picnic", extra: "picnic", name: { en: "Picnic basket", fr: "Panier pique-nique", ar: "سلة النزهة", da: "قفة البيكنيك" },
    when: { en: "Order by 9:00, collect from 11:00", fr: "À commander avant 9:00, à retirer dès 11:00", ar: "اطلبها قبل 9:00، واستلمها من 11:00", da: "طلبها قبل 9:00، وخودها من 11:00" },
    length: null,
    price: { en: "$45 for two", fr: "45 $ pour deux", ar: "45 دولارًا لشخصين", da: "45 دولار لجوج" },
    text: { en: "Pack it into a backpack and take the creek trail up to the ridge. Blanket included; bring the basket back whenever you like.", fr: "Glissez-le dans un sac à dos et prenez le sentier du ruisseau jusqu’à la crête. Plaid compris ; rapportez le panier quand vous voulez.", ar: "ضعها في حقيبة ظهر واسلك درب الجدول صعودًا إلى السلسلة الجبلية. البطانية مشمولة، وأعِد السلة متى شئت.", da: "حطها ف صاك ديال الضهر وطلع مع الثنية ديال الساقية حتى للجبل. المانطة داخلة؛ ورجّع القفة فوقما بغيتي." } },
  { id: "bike", extra: "bike", name: { en: "E-bikes on the rail trail", fr: "Vélos électriques sur la voie verte", ar: "دراجات كهربائية على درب السكة القديمة", da: "البيكالات الكهربائية ف الثنية ديال التران القديم" },
    when: { en: "Daily, April to November", fr: "Tous les jours, d’avril à novembre", ar: "يوميًا، من أبريل إلى نوفمبر", da: "كل نهار، من أبريل حتى لنونبر" },
    length: { en: "Half day", fr: "Demi-journée", ar: "نصف يوم", da: "نص نهار" },
    price: { en: "$35 per bike", fr: "35 $ par vélo", ar: "35 دولارًا للدراجة", da: "35 دولار للبيكالة" },
    text: { en: "The O&W rail trail runs along the end of our drive. Helmets, locks and a map of the farm stands along the way.", fr: "La voie verte O&W longe le bout de notre allée. Casques, antivols et une carte des étals de fermes en chemin.", ar: "يمرّ درب O&W عند نهاية ممرنا. خوذ وأقفال وخريطة لأكشاك المزارع على الطريق.", da: "الثنية ديال O&W دايزة ف اللخر ديال الممر ديالنا. كاسكات، قفولة، وخريطة ديال النصبات ديال الفيرمات ف الطريق." } },
  { id: "trail", name: { en: "The creek trail", fr: "Le sentier du ruisseau", ar: "درب الجدول", da: "الثنية ديال الساقية" },
    when: { en: "Any time", fr: "À toute heure", ar: "في أي وقت", da: "فوقما بغيتي" },
    length: { en: "2-mile loop", fr: "Boucle de 3 km", ar: "حلقة بطول ميلين", da: "دورة ديال جوج ميل" },
    price: { en: "Free", fr: "Gratuit", ar: "مجانًا", da: "فابور" },
    text: { en: "A marked loop through our twelve acres: through the orchard, along the creek and back past the barn. Boots in every size by the door.", fr: "Une boucle balisée à travers nos cinq hectares : par le verger, le long du ruisseau et retour devant la grange. Des bottes de toutes les tailles près de la porte.", ar: "حلقة معلَّمة عبر أفداننا الاثني عشر: عبر البستان، وعلى طول الجدول، والعودة مرورًا بالحظيرة. أحذية طويلة بكل المقاسات عند الباب.", da: "دورة معلّمة ف الطناش د الفدان ديالنا: من وسط البستان، مع الساقية، والرجوع حدا الكوري. البوطات بكل القياسات حدا الباب." } },
  { id: "farm", name: { en: "Saturday farm walk", fr: "Balade à la ferme du samedi", ar: "نزهة السبت إلى المزرعة", da: "التسارية ديال السبت للفيرمة" },
    when: { en: "Saturdays, 10:00", fr: "Le samedi, 10:00", ar: "أيام السبت، 10:00", da: "كل سبت، 10:00" },
    length: { en: "90 minutes", fr: "90 minutes", ar: "90 دقيقة", da: "90 دقيقة" },
    price: { en: "Free for guests", fr: "Gratuit pour les hôtes", ar: "مجانًا للنزلاء", da: "فابور للضياف" },
    text: { en: "Walk down the road to the farm that supplies our eggs and vegetables, and meet the people who grow them.", fr: "Descendez la route jusqu’à la ferme qui nous fournit œufs et légumes, et rencontrez ceux qui les cultivent.", ar: "امشِ على الطريق إلى المزرعة التي تزوّدنا بالبيض والخضار، وتعرّف إلى من يزرعونها.", da: "نزل مع الطريق للفيرمة اللي كتجيب لينا البيض والخضرة، وتعرّف على الناس اللي كيزرعوهم." } },
];

export const NEARBY: [string, Tx, Tx][] = [
  ["Minnewaska State Park Preserve", { en: "Lakes, waterfalls and cliff-top carriage roads", fr: "Lacs, cascades et chemins de calèche en haut des falaises", ar: "بحيرات وشلالات وطرق عربات على قمم المنحدرات", da: "بحيرات، شلالات، وطرقان ديال الكراريس فوق الجروف" }, { en: "20 min drive", fr: "20 min en voiture", ar: "20 دقيقة بالسيارة", da: "20 دقيقة بالطوموبيل" }],
  ["Mohonk Preserve", { en: "Climbing and long hikes on the Shawangunk Ridge", fr: "Escalade et longues randonnées sur la crête des Shawangunk", ar: "تسلق ونزهات طويلة على سلسلة شاوانغانك", da: "التسلق والتسارية الطويلة ف الجبل ديال شاوانغانك" }, { en: "25 min drive", fr: "25 min en voiture", ar: "25 دقيقة بالسيارة", da: "25 دقيقة بالطوموبيل" }],
  ["Kingston", { en: "The old stockade district, antiques and a Saturday market", fr: "Le vieux quartier fortifié, les antiquaires et un marché le samedi", ar: "الحي القديم المسوّر، والتحف، وسوق السبت", da: "الحومة القديمة المسوّرة، الأنتيكات، وسوق السبت" }, { en: "30 min drive", fr: "30 min en voiture", ar: "30 دقيقة بالسيارة", da: "30 دقيقة بالطوموبيل" }],
  ["Stone Ridge and High Falls", { en: "Farm stands, a cider mill and good coffee", fr: "Étals de fermes, un pressoir à cidre et du bon café", ar: "أكشاك مزارع، ومعصرة لعصير التفاح، وقهوة جيدة", da: "نصبات ديال الفيرمات، معصرة ديال السيدر، وقهوة مزيانة" }, { en: "10 min drive", fr: "10 min en voiture", ar: "10 دقائق بالسيارة", da: "10 دقايق بالطوموبيل" }],
];

export const SUPPER_MENU: [Tx | null, Tx][] = [
  [{ en: "To start", fr: "Pour commencer", ar: "للبداية", da: "باش نبداو" }, { en: "Warm sourdough, cultured butter, radishes from the farm down the road", fr: "Pain au levain chaud, beurre de culture, radis de la ferme d’en bas", ar: "خبز مخمّر دافئ، وزبدة مخمّرة، وفجل من المزرعة القريبة", da: "خبز بالخميرة البلدية سخون، زبدة مخمّرة، وفجل من الفيرمة اللي لتحت" }],
  [null, { en: "Celeriac soup, brown butter, toasted hazelnuts", fr: "Velouté de céleri-rave, beurre noisette, noisettes grillées", ar: "شوربة جذر الكرفس، وزبدة محمّرة، وبندق محمّص", da: "شوربة ديال الكرافس، زبدة محمّرة، وبندق محمّر" }],
  [null, { en: "Trout from the Esopus, beets, horseradish cream", fr: "Truite de l’Esopus, betteraves, crème de raifort", ar: "سلمون مرقّط من نهر إيسوبس، وشمندر، وكريمة الفجل الحار", da: "حوت التروتة من واد إيسوبس، البارطة، وكريمة ديال الفجل الحار" }],
  [{ en: "The main", fr: "Le plat", ar: "الطبق الرئيسي", da: "الطبسيل الكبير" }, { en: "Slow-roast pork shoulder or wild mushroom pie, greens from the garden", fr: "Épaule de porc rôtie lentement ou tourte aux champignons sauvages, verdure du jardin", ar: "كتف خنزير مشوي ببطء أو فطيرة الفطر البري، مع خضار من الحديقة", da: "كتف الحلوف مشوي على خاطرو ولا بسطيلة ديال الفطر البري، مع الخضرة ديال الجردة" }],
  [{ en: "To finish", fr: "Pour finir", ar: "للختام", da: "باش نساليو" }, { en: "Apple and quince crumble, cider caramel, vanilla ice cream", fr: "Crumble pomme-coing, caramel au cidre, glace vanille", ar: "كرامبل التفاح والسفرجل، وكراميل عصير التفاح، ومثلجات الفانيليا", da: "كرومبل ديال التفاح والسفرجل، كراميل بالسيدر، وكلاص بالفانيلا" }],
];

export const HOUSE_FAQ: [Tx, Tx][] = [
  [{ en: "What time are check-in and check-out?", fr: "À quelle heure sont l’arrivée et le départ ?", ar: "ما مواعيد الوصول والمغادرة؟", da: "فوقاش الدخول والخروج؟" }, { en: "Check-in is from 3pm to 8pm and check-out is by 11am. Arriving later? Tell us and we'll leave a key in an envelope by the door.", fr: "L’arrivée se fait de 15:00 à 20:00 et le départ avant 11:00. Vous arrivez plus tard ? Prévenez-nous et nous laisserons une clé dans une enveloppe près de la porte.", ar: "الوصول من 3 عصرًا حتى 8 مساءً، والمغادرة قبل 11 صباحًا. ستصل متأخرًا؟ أخبرنا وسنترك لك مفتاحًا في ظرف قرب الباب.", da: "الدخول من 3 د العشية حتى ل 8 د الليل، والخروج قبل 11 د الصباح. غادي توصل معطّل؟ قول لينا ونخليو ليك الساروت ف جوا حدا الباب." }],
  [{ en: "Is breakfast included?", fr: "Le petit-déjeuner est-il compris ?", ar: "هل الفطور مشمول؟", da: "واش الفطور داخل؟" }, { en: "Yes, every room rate includes breakfast, served from 7:30 to 10:30 in the dining room or, for the Porch Suite, on your porch.", fr: "Oui, chaque tarif comprend le petit-déjeuner, servi de 7:30 à 10:30 dans la salle à manger ou, pour la Porch Suite, sur votre véranda.", ar: "نعم، كل أسعار الغرف تشمل الفطور، ويُقدَّم من 7:30 إلى 10:30 في غرفة الطعام، أو على شرفتك في جناح Porch Suite.", da: "إيه، كل ثمن ديال البيت فيه الفطور، كيتقدّم من 7:30 حتى ل 10:30 ف بيت الماكلة، ولا ف البورش ديالك إلا كنتي ف Porch Suite." }],
  [{ en: "Can I bring my dog?", fr: "Puis-je venir avec mon chien ?", ar: "هل يمكنني إحضار كلبي؟", da: "واش نقدر نجيب الكلب ديالي؟" }, { en: "Dogs are welcome in the four Fern garden rooms for $35 a night. We provide a bed, bowls and a map of the trails that allow dogs.", fr: "Les chiens sont les bienvenus dans les quatre chambres jardin Fern, pour 35 $ la nuit. Nous fournissons un panier, des gamelles et une carte des sentiers où les chiens sont admis.", ar: "الكلاب مرحّب بها في غرف حديقة Fern الأربع مقابل 35 دولارًا لليلة. نوفّر سريرًا وأوعية وخريطة للدروب المسموح فيها بالكلاب.", da: "الكلاب مرحبا بيهم ف الربعة د البيوت ديال Fern ب 35 دولار لليلة. كنعطيو فراش، زلايف، وخريطة ديال الثنيات اللي مسموح فيهم الكلاب." }],
  [{ en: "Are children welcome?", fr: "Les enfants sont-ils les bienvenus ?", ar: "هل الأطفال مرحّب بهم؟", da: "واش الدراري مرحبا بيهم؟" }, { en: "Yes. The Birch suites and the Porch Suite have room for children, and we have cots for babies. The sauna is for over-twelves.", fr: "Oui. Les suites Birch et la Porch Suite ont de la place pour les enfants, et nous avons des lits pour bébés. Le sauna est réservé aux plus de douze ans.", ar: "نعم. في أجنحة Birch وجناح Porch Suite متسع للأطفال، ولدينا أسرّة للرضّع. والساونا لمن تجاوزوا الثانية عشرة.", da: "إيه. الأجنحة ديال Birch و Porch Suite فيهم البلاصة للدراري، وعندنا نماسي ديال البيبيات. والساونا غير للي فاتو طناش العام." }],
  [{ en: "Is the inn accessible?", fr: "L’auberge est-elle accessible ?", ar: "هل النُّزُل مهيّأ لذوي الإعاقة؟", da: "واش الدار مجهزة لذوي الإعاقة؟" }, { en: "One Fern room on the ground floor is fully accessible with a roll-in shower, and the dining room and library are step-free. The Moss attic rooms are reached by stairs only.", fr: "Une chambre Fern au rez-de-chaussée est entièrement accessible, avec douche de plain-pied, et la salle à manger et la bibliothèque sont sans marches. Les chambres mansardées Moss ne sont accessibles que par l’escalier.", ar: "إحدى غرف Fern في الطابق الأرضي مهيّأة بالكامل مع دُش بلا عتبة، وغرفة الطعام والمكتبة بلا درجات. أما غرف العلّية Moss فلا يُوصل إليها إلا بالدرج.", da: "بيت وحدة ديال Fern ف الطابق الأرضي مجهزة كاملة بدوش بلا عتبة، وبيت الماكلة والمكتبة بلا دروج. والبيوت ديال السطح Moss ما كيتوصلش ليهم غير بالدروج." }],
  [{ en: "What is your cancellation policy?", fr: "Quelle est votre politique d’annulation ?", ar: "ما سياسة الإلغاء لديكم؟", da: "شنو هي القاعدة ديال الإلغاء؟" }, { en: "Cancel up to 7 days before arrival at no charge. Inside 7 days we charge the first night. You can cancel or change your dates online from your booking page.", fr: "Annulation sans frais jusqu’à 7 jours avant l’arrivée. Dans les 7 derniers jours, nous facturons la première nuit. Vous pouvez annuler ou changer vos dates en ligne depuis votre page de réservation.", ar: "يمكنك الإلغاء دون أي رسوم حتى 7 أيام قبل الوصول. وخلال الأيام السبعة الأخيرة نحتسب الليلة الأولى. ويمكنك الإلغاء أو تغيير التواريخ عبر الإنترنت من صفحة حجزك.", da: "تقدر تلغي فابور حتى ل 7 أيام قبل ما توصل. وف السبعة د الأيام اللخرين كنحسبو الليلة اللولة. وتقدر تلغي ولا تبدل التواريخ أونلاين من الصفحة ديال الحجز ديالك." }],
  [{ en: "Is there parking and EV charging?", fr: "Y a-t-il un parking et des bornes de recharge ?", ar: "هل يوجد موقف للسيارات وشحن للسيارات الكهربائية؟", da: "واش كاين الباركينغ والشارجور ديال الطوموبيلات الكهربائية؟" }, { en: "Free parking for every room, and two Level 2 chargers by the barn. Ask at check-in for a cable.", fr: "Parking gratuit pour chaque chambre, et deux bornes de niveau 2 près de la grange. Demandez un câble à l’arrivée.", ar: "موقف مجاني لكل غرفة، وشاحنان من المستوى الثاني قرب الحظيرة. اطلب كابلًا عند الوصول.", da: "الباركينغ فابور لكل بيت، وجوج شارجورات ديال المستوى 2 حدا الكوري. طلب الكابل ملي توصل." }],
  [{ en: "Do you take a deposit?", fr: "Demandez-vous un acompte ?", ar: "هل تأخذون عربونًا؟", da: "واش كتاخدو العربون؟" }, { en: "No. We hold your reservation without a card and you settle at the end of your stay.", fr: "Non. Nous gardons votre réservation sans carte et vous réglez à la fin de votre séjour.", ar: "لا. نحتفظ بحجزك دون بطاقة، وتدفع في نهاية إقامتك.", da: "لا. كنحتافظو بالحجز ديالك بلا كارط، وكتخلص ف اللخر ديال الإقامة." }],
];

/* ---------- the grounds ---------- */

/** Places on the grounds map. x/y place the numbered pin in the 1000 × 640 drawing; `route` is the footpath from the front door. */
export type Place = { id: string; n: number; name: Tx; what: Tx; when: Tx; mins: number; x: number; y: number; route: [number, number][] };
export const FRONT_DOOR: [number, number] = [440, 460];
export const PLACES: Place[] = [
  { id: "house", n: 1, mins: 0, x: 440, y: 334, route: [],
    name: { en: "The house", fr: "La maison", ar: "البيت", da: "الدار" },
    what: { en: "Twelve rooms, the parlour, the library and the desk, in the farmhouse of 1843.", fr: "Douze chambres, le salon, la bibliothèque et la réception, dans la ferme de 1843.", ar: "اثنتا عشرة غرفة، والصالون، والمكتبة، والاستقبال، في البيت الريفي المبني عام 1843.", da: "طناش ديال البيوت، الصالون، المكتبة والاستقبال، ف الدار ديال الفيرمة ديال 1843." },
    when: { en: "Desk open 8:00 – 21:00. Breakfast 7:30 – 10:30.", fr: "Réception ouverte de 8:00 à 21:00. Petit-déjeuner de 7:30 à 10:30.", ar: "الاستقبال مفتوح 8:00 – 21:00. الفطور 7:30 – 10:30.", da: "الاستقبال محلول 8:00 – 21:00. الفطور 7:30 – 10:30." } },
  { id: "porch", n: 2, mins: 1, x: 362, y: 452, route: [[440, 460], [404, 462], [374, 454]],
    name: { en: "The porch", fr: "La véranda", ar: "الشرفة", da: "البورش" },
    what: { en: "Wraps around three sides of the house. Rocking chairs, and blankets in the chest by the door.", fr: "Elle fait le tour de trois côtés de la maison. Fauteuils à bascule, et plaids dans le coffre près de la porte.", ar: "تلتفّ حول ثلاثة جوانب من البيت. كراسٍ هزّازة، وبطانيات في الصندوق قرب الباب.", da: "دايرة بتلت جناب ديال الدار. كراسا كيتهزّو، والمانطات ف الصندوق حدا الباب." },
    when: { en: "Always open. Cider from the desk until 21:00.", fr: "Toujours ouverte. Cidre à la réception jusqu’à 21:00.", ar: "مفتوحة دائمًا. عصير التفاح من الاستقبال حتى 21:00.", da: "ديما محلولة. السيدر من الاستقبال حتى ل 21:00." } },
  { id: "garden", n: 3, mins: 2, x: 284, y: 320, route: [[440, 460], [404, 472], [352, 436], [306, 402], [286, 372]],
    name: { en: "Kitchen garden", fr: "Potager", ar: "حديقة المطبخ", da: "جردة الخضرة" },
    what: { en: "Twenty raised beds behind the old summer kitchen. Most of breakfast starts here.", fr: "Vingt carrés surélevés derrière l’ancienne cuisine d’été. L’essentiel du petit-déjeuner commence ici.", ar: "عشرون حوضًا مرتفعًا خلف مطبخ الصيف القديم. معظم الفطور يبدأ من هنا.", da: "عشرين ديال الحواض مرفوعين من ور الكوزينة ديال الصيف القديمة. أغلب الفطور كيبدا من هنا." },
    when: { en: "Walk through any time, dawn to dusk.", fr: "Promenade libre, de l’aube au crépuscule.", ar: "تجوّل فيها متى شئت، من الفجر إلى الغسق.", da: "دوز منها فوقما بغيتي، من الفجر حتى للمغرب." } },
  { id: "barn", n: 4, mins: 3, x: 606, y: 244, route: [[440, 460], [500, 470], [556, 424], [596, 368], [604, 344]],
    name: { en: "The barn", fr: "La grange", ar: "الحظيرة", da: "الكوري" },
    what: { en: "An 1880s timber barn, restored for suppers, weddings and retreats. E-bikes and the EV chargers alongside.", fr: "Une grange en bois des années 1880, restaurée pour les soupers, les mariages et les séminaires. Les vélos électriques et les bornes de recharge à côté.", ar: "حظيرة خشبية من ثمانينيات القرن التاسع عشر، رُمّمت للعشاءات والأعراس والخلوات. الدراجات الكهربائية وشواحن السيارات بجانبها.", da: "كوري ديال الخشب من 1880، مرمّم للعشاوات، العراسات والخلوات. البيكالات الكهربائية والشارجورات حداه." },
    when: { en: "E-bikes 8:00 – 18:00, April to November.", fr: "Vélos électriques de 8:00 à 18:00, d’avril à novembre.", ar: "الدراجات الكهربائية 8:00 – 18:00، من أبريل إلى نوفمبر.", da: "البيكالات الكهربائية 8:00 – 18:00، من أبريل حتى لنونبر." } },
  { id: "orchard", n: 5, mins: 4, x: 292, y: 204, route: [[440, 460], [404, 472], [352, 436], [330, 330], [306, 262], [294, 226]],
    name: { en: "The orchard", fr: "Le verger", ar: "البستان", da: "البستان" },
    what: { en: "140 apple and quince trees, the oldest planted by the family who built the house.", fr: "140 pommiers et cognassiers, les plus vieux plantés par la famille qui a bâti la maison.", ar: "140 شجرة تفاح وسفرجل، أقدمها غرستها العائلة التي بنت البيت.", da: "140 شجرة ديال التفاح والسفرجل، القدام فيهم غرساتهم العائلة اللي بنات الدار." },
    when: { en: "Picking from September to the end of October.", fr: "Cueillette de septembre à fin octobre.", ar: "القطاف من سبتمبر حتى نهاية أكتوبر.", da: "الجني من شتنبر حتى للخر أكتوبر." } },
  { id: "meadow", n: 6, mins: 5, x: 700, y: 432, route: [[440, 460], [510, 480], [600, 474], [684, 446]],
    name: { en: "The meadow", fr: "La prairie", ar: "المرج", da: "المرجة" },
    what: { en: "Mown paths through long grass, a fire pit, and the darkest sky on the property.", fr: "Des chemins fauchés dans les hautes herbes, un foyer extérieur, et le ciel le plus sombre de la propriété.", ar: "ممرات محشوشة بين العشب الطويل، وموقد نار، وأشد سماء ظلمة في الملكية.", da: "ثنيات محشوشين وسط الربيع الطويل، كانون ديال العافية، وأظلم سما ف الملك كامل." },
    when: { en: "Fire pit lit Friday and Saturday at dusk.", fr: "Le foyer est allumé le vendredi et le samedi au crépuscule.", ar: "يُشعل موقد النار يومَي الجمعة والسبت عند الغسق.", da: "الكانون كيتشعل نهار الجمعة والسبت مع المغرب." } },
  { id: "sauna", n: 7, mins: 6, x: 792, y: 428, route: [[440, 460], [510, 480], [624, 490], [722, 484], [776, 470]],
    name: { en: "Creek and sauna", fr: "Ruisseau et sauna", ar: "الجدول والساونا", da: "الساقية والساونا" },
    what: { en: "A wood-fired cedar sauna for four at the bottom of the meadow, and a cold plunge in the creek.", fr: "Un sauna en cèdre chauffé au bois, pour quatre, au bas de la prairie, et un bain froid dans le ruisseau.", ar: "ساونا من خشب الأرز تُسخَّن بالحطب لأربعة أشخاص أسفل المرج، وغطسة باردة في الجدول.", da: "ساونا ديال الأرز كتسخن بالحطب لربعة لتحت ف المرجة، وغطسة باردة ف الساقية." },
    when: { en: "Daily 8:00 – 21:00, $40 an hour. Over-twelves.", fr: "Tous les jours, 8:00 – 21:00, 40 $ de l’heure. Plus de douze ans.", ar: "يوميًا 8:00 – 21:00، بـ40 دولارًا للساعة. لمن تجاوزوا الثانية عشرة.", da: "كل نهار 8:00 – 21:00، ب 40 دولار للساعة. للي فاتو طناش العام." } },
  { id: "trail", n: 8, mins: 35, x: 596, y: 108, route: [[440, 460], [500, 470], [556, 424], [632, 326], [664, 250], [646, 182], [604, 124], [568, 92]],
    name: { en: "Trail to the ridge", fr: "Sentier de la crête", ar: "الدرب إلى السلسلة الجبلية", da: "الثنية للجبل" },
    what: { en: "The two-mile creek loop starts behind the barn; a marked spur climbs to a lookout on the Shawangunk Ridge.", fr: "La boucle du ruisseau, 3 km, part derrière la grange ; un embranchement balisé monte à un belvédère sur la crête des Shawangunk.", ar: "تبدأ حلقة الجدول البالغة ميلين خلف الحظيرة، ويصعد فرع معلَّم إلى مطلّ على سلسلة شاوانغانك.", da: "الدورة ديال الساقية، جوج ميل، كتبدا من ور الكوري؛ وفرع معلّم كيطلع لواحد المطل ف الجبل ديال شاوانغانك." },
    when: { en: "Any time. Boots in every size by the door.", fr: "À toute heure. Des bottes de toutes les tailles près de la porte.", ar: "في أي وقت. أحذية طويلة بكل المقاسات عند الباب.", da: "فوقما بغيتي. البوطات بكل القياسات حدا الباب." } },
];

/* ---------- a day at the house ---------- */

export const DAY: { time: string; h: Tx; p: Tx; at: Tx }[] = [
  { time: "7:30",
    h: { en: "Breakfast by the window", fr: "Petit-déjeuner près de la fenêtre", ar: "فطور بجانب النافذة", da: "الفطور حدا الشرجم" },
    p: { en: "Eggs from the farm on Mill Road, sourdough baked at five, coffee you pour yourself.", fr: "Des œufs de la ferme de Mill Road, du pain au levain cuit à cinq heures, du café que l’on se sert soi-même.", ar: "بيض من مزرعة طريق Mill Road، وخبز مخمّر خُبز في الخامسة فجرًا، وقهوة تصبّها بنفسك.", da: "البيض من الفيرمة ديال Mill Road، الخبز بالخميرة البلدية مطيّب مع الخمسة، والقهوة كتكبها بيدك." },
    at: { en: "The dining room · served until 10:30", fr: "La salle à manger · servi jusqu’à 10:30", ar: "غرفة الطعام · يُقدَّم حتى 10:30", da: "بيت الماكلة · كيتقدّم حتى ل 10:30" } },
  { time: "11:00",
    h: { en: "The creek trail", fr: "Le sentier du ruisseau", ar: "درب الجدول", da: "الثنية ديال الساقية" },
    p: { en: "Two miles through the orchard and along the creek. Boots and a thermos are by the door; the picnic basket is $45 for two.", fr: "Trois kilomètres à travers le verger et le long du ruisseau. Bottes et thermos près de la porte ; le panier pique-nique coûte 45 $ pour deux.", ar: "ميلان عبر البستان وعلى طول الجدول. الأحذية والترمس عند الباب، وسلة النزهة بـ45 دولارًا لشخصين.", da: "جوج ميل من وسط البستان ومع الساقية. البوطات والطرموس حدا الباب؛ وقفة البيكنيك ب 45 دولار لجوج." },
    at: { en: "Starts behind the barn · 3 min on foot", fr: "Départ derrière la grange · 3 min à pied", ar: "يبدأ خلف الحظيرة · 3 دقائق سيرًا", da: "كتبدا من ور الكوري · 3 دقايق على رجليك" } },
  { time: "16:00",
    h: { en: "Sauna, then tea", fr: "Sauna, puis thé", ar: "الساونا، ثم الشاي", da: "الساونا، ومن بعد أتاي" },
    p: { en: "The cedar sauna is yours for an hour. The creek is there if you are brave; tea in the library after.", fr: "Le sauna en cèdre est à vous pour une heure. Le ruisseau est là pour les courageux ; le thé, à la bibliothèque après.", ar: "ساونا الأرز لك لمدة ساعة. والجدول هناك إن كنت شجاعًا، والشاي في المكتبة بعدها.", da: "الساونا ديال الأرز ديالك ساعة. والساقية تما إلا كنتي شجاع؛ وأتاي ف المكتبة من بعد." },
    at: { en: "Bottom of the meadow · 6 min on foot", fr: "Au bas de la prairie · 6 min à pied", ar: "أسفل المرج · 6 دقائق سيرًا", da: "لتحت ف المرجة · 6 دقايق على رجليك" } },
  { time: "20:30",
    h: EXTRA_INFO.supper.name,
    p: { en: "A set menu from what the valley gave us this week. Eight tables, one long evening.", fr: "Un menu unique, avec ce que la vallée nous a donné cette semaine. Huit tables, une longue soirée.", ar: "قائمة ثابتة مما جاد به الوادي هذا الأسبوع. ثماني طاولات، وأمسية طويلة واحدة.", da: "منيو واحد من داكشي اللي عطانا الوادي هاد السيمانة. تمنية د الطبلات، وعشية طويلة وحدة." },
    at: { en: "The parlour · Thursday to Sunday", fr: "Le salon · du jeudi au dimanche", ar: "الصالون · من الخميس إلى الأحد", da: "الصالون · من الخميس حتى للحد" } },
];

/* ---------- the year at the house ---------- */

/** Month by month: average high in °F for Accord, what is in the garden, on the table and worth walking. Month names come from Intl. */
export const ALMANAC: { high: number; garden: Tx; table: Tx; walk: Tx }[] = [
  { high: 33, garden: { en: "Under straw and snow", fr: "Sous la paille et la neige", ar: "تحت القش والثلج", da: "تحت التبن والتلج" }, table: { en: "Cellar roots, braises, apple butter", fr: "Racines de cave, mijotés, beurre de pomme", ar: "جذور من القبو، وأطباق مطهوة ببطء، وزبدة التفاح", da: "الجذور ديال الكاف، الطواجن، وزبدة التفاح" }, walk: { en: "Snowshoes on the creek loop", fr: "Raquettes sur la boucle du ruisseau", ar: "أحذية الثلج على حلقة الجدول", da: "صبابط التلج ف الدورة ديال الساقية" } },
  { high: 37, garden: { en: "Seed orders; maple taps go in", fr: "Commandes de graines ; on entaille les érables", ar: "طلبيات البذور، وتُثبَّت صنابير القيقب", da: "طلبيات الزريعة؛ وكيتحطو الحنفيات ف القيقب" }, table: { en: "New maple syrup, winter squash", fr: "Sirop d’érable nouveau, courges d’hiver", ar: "شراب القيقب الجديد، وقرع الشتاء", da: "سيرو القيقب الجديد، والكرعة ديال الشتا" }, walk: { en: "Frozen falls at Minnewaska", fr: "Cascades gelées à Minnewaska", ar: "الشلالات المتجمدة في مينيواسكا", da: "الشلالات المجمّدين ف مينيواسكا" } },
  { high: 46, garden: { en: "First sowings under glass", fr: "Premiers semis sous verre", ar: "أول البذار تحت الزجاج", da: "أول زريعة تحت الجاج" }, table: { en: "Overwintered leeks, the first eggs of spring", fr: "Poireaux d’hiver, premiers œufs du printemps", ar: "كرّاث الشتاء، وأول بيض الربيع", da: "البوارو ديال الشتا، وأول بيض ديال الربيع" }, walk: { en: "Mud season: take the rail trail", fr: "Saison de la boue : prenez la voie verte", ar: "موسم الوحل: اسلك درب السكة القديمة", da: "وقت الغيس: خود الثنية ديال التران القديم" } },
  { high: 59, garden: { en: "Peas and radishes in", fr: "Petits pois et radis semés", ar: "زُرعت البازلاء والفجل", da: "الجلبانة والفجل تزرعو" }, table: { en: "Ramps, fiddleheads, asparagus", fr: "Ail des bois, crosses de fougère, asperges", ar: "الثوم البري، وبراعم السرخس، والهليون", da: "الثوم البري، فروخ السرخس، والسكوم" }, walk: { en: "Waterfalls at full flow", fr: "Cascades à plein débit", ar: "الشلالات في أوج تدفقها", da: "الشلالات عامرين" } },
  { high: 70, garden: { en: "Blossom in the orchard", fr: "Le verger en fleurs", ar: "الأزهار في البستان", da: "النوار ف البستان" }, table: { en: "Asparagus, rhubarb, morels", fr: "Asperges, rhubarbe, morilles", ar: "الهليون، والراوند، والفطر المغربي", da: "السكوم، الراوند، والفطر الغوشي" }, walk: { en: "Wildflowers to the ridge lookout", fr: "Fleurs sauvages jusqu’au belvédère de la crête", ar: "أزهار برية حتى مطلّ السلسلة الجبلية", da: "النوار البري حتى للمطل ديال الجبل" } },
  { high: 78, garden: { en: "Strawberries, first lettuces", fr: "Fraises, premières salades", ar: "الفراولة وأول الخس", da: "الفريز وأول الخس" }, table: { en: "Strawberries, peas, Esopus trout", fr: "Fraises, petits pois, truite de l’Esopus", ar: "الفراولة، والبازلاء، وسلمون إيسوبس المرقّط", da: "الفريز، الجلبانة، وحوت التروتة ديال إيسوبس" }, walk: { en: "Fireflies over the meadow", fr: "Lucioles au-dessus de la prairie", ar: "اليراعات فوق المرج", da: "بوضويات فوق المرجة" } },
  { high: 83, garden: { en: "Beans, herbs, first tomatoes", fr: "Haricots, herbes, premières tomates", ar: "الفاصولياء والأعشاب وأول الطماطم", da: "اللوبيا، العشوب، وأول مطيشة" }, table: { en: "Sweetcorn, tomatoes, peaches", fr: "Maïs doux, tomates, pêches", ar: "الذرة الحلوة، والطماطم، والخوخ", da: "الدرة الحلوة، المطيشة، والخوخ" }, walk: { en: "A swim at Lake Minnewaska", fr: "Une baignade au lac Minnewaska", ar: "سباحة في بحيرة مينيواسكا", da: "عومة ف البحيرة ديال مينيواسكا" } },
  { high: 81, garden: { en: "Everything at once", fr: "Tout à la fois", ar: "كل شيء دفعة واحدة", da: "كلشي ف مرة وحدة" }, table: { en: "Tomatoes, plums, blueberries", fr: "Tomates, prunes, myrtilles", ar: "الطماطم، والبرقوق، والتوت الأزرق", da: "المطيشة، البرقوق، والتوت الزرق" }, walk: { en: "Early starts, before the heat", fr: "Départs matinaux, avant la chaleur", ar: "انطلاقات مبكرة، قبل الحر", da: "خرج بكري، قبل السخانة" } },
  { high: 73, garden: { en: "Apple picking begins", fr: "La cueillette des pommes commence", ar: "يبدأ قطاف التفاح", da: "كيبدا الجني ديال التفاح" }, table: { en: "Apples, pears, squash", fr: "Pommes, poires, courges", ar: "التفاح، والإجاص، والقرع", da: "التفاح، البوعويد، والكرعة" }, walk: { en: "Hawk watch on the ridge", fr: "Observation des rapaces sur la crête", ar: "مراقبة الصقور على السلسلة الجبلية", da: "التفرج ف الصقورة ف الجبل" } },
  { high: 61, garden: { en: "Quince, last apples, cider pressing", fr: "Coings, dernières pommes, pressage du cidre", ar: "السفرجل، وآخر التفاح، وعصر التفاح", da: "السفرجل، آخر تفاح، وعصير السيدر" }, table: { en: "Cider, quince crumble, wild mushrooms", fr: "Cidre, crumble de coing, champignons sauvages", ar: "عصير التفاح، وكرامبل السفرجل، والفطر البري", da: "السيدر، كرومبل السفرجل، والفطر البري" }, walk: { en: "Peak colour on the creek trail", fr: "Couleurs au sommet sur le sentier du ruisseau", ar: "ذروة الألوان على درب الجدول", da: "الألوان ف القمة ديالهم ف الثنية ديال الساقية" } },
  { high: 49, garden: { en: "Garlic in, beds put to bed", fr: "Ail planté, carrés mis au repos", ar: "زُرع الثوم، وأُريحت الأحواض", da: "الثوم تزرع، والحواض خلّيناهم يرتاحو" }, table: { en: "Celeriac, slow-roast pork, chestnuts", fr: "Céleri-rave, porc rôti lentement, châtaignes", ar: "جذر الكرفس، ولحم خنزير مشوي ببطء، والكستناء", da: "الكرافس، الحلوف المشوي على خاطرو، والقسطل" }, walk: { en: "Long views once the leaves fall", fr: "De longues vues une fois les feuilles tombées", ar: "مناظر بعيدة بعد سقوط الأوراق", da: "المناظر بعاد ملي كيطيح الورق" } },
  { high: 38, garden: { en: "Greens for wreaths from the woods", fr: "Verdure des bois pour les couronnes", ar: "أغصان خضراء من الغابة للأكاليل", da: "الخضرة ديال الغابة للتيجان ديال الورد" }, table: { en: "Chestnuts, mulled cider, game pie", fr: "Châtaignes, cidre chaud épicé, tourte de gibier", ar: "الكستناء، وعصير التفاح الساخن بالتوابل، وفطيرة لحم الصيد", da: "القسطل، السيدر السخون بالعطرية، وبسطيلة ديال لحم الصيد" }, walk: { en: "First snow on the ridge", fr: "Première neige sur la crête", ar: "أول ثلج على السلسلة الجبلية", da: "أول تلج ف الجبل" } },
];

/* ---------- gatherings, routes, house rules ---------- */

export const GATHERINGS: { id: string; name: Tx; cap: Tx; price: Tx; when: Tx; text: Tx; inc: Tx[] }[] = [
  { id: "weekend",
    name: { en: "Whole-house weekend", fr: "Week-end dans toute la maison", ar: "عطلة نهاية أسبوع للبيت كله", da: "ويكاند ف الدار كاملة" },
    cap: { en: "Up to 26 guests overnight", fr: "Jusqu’à 26 personnes pour la nuit", ar: "حتى 26 ضيفًا للمبيت", da: "حتى ل 26 ضيف كيباتو" },
    price: { en: "From $9,400 for two nights", fr: "À partir de 9 400 $ pour deux nuits", ar: "ابتداءً من 9,400 دولار لليلتين", da: "من 9,400 دولار لجوج ليالي" },
    when: { en: "All year", fr: "Toute l’année", ar: "طوال العام", da: "العام كامل" },
    text: { en: "All twelve rooms, breakfast both mornings and supper by the fire on Saturday. Birthdays, reunions, a weekend with old friends.", fr: "Les douze chambres, le petit-déjeuner les deux matins et le souper au coin du feu le samedi. Anniversaires, retrouvailles, un week-end entre vieux amis.", ar: "الغرف الاثنتا عشرة كلها، والفطور في الصباحين، والعشاء بجانب النار يوم السبت. أعياد ميلاد، ولمّ شمل، وعطلة مع أصدقاء قدامى.", da: "الطناش د البيوت كاملين، الفطور ف الجوج صباحات، والعشا حدا العافية نهار السبت. أعياد الميلاد، اللمة ديال العائلة، وويكاند مع صحاب قدام." },
    inc: [{ en: "All 12 rooms for 2 nights", fr: "Les 12 chambres pour 2 nuits", ar: "الغرف الـ12 كلها لليلتين", da: "الطناش د البيوت كاملين لجوج ليالي" }, { en: "Breakfast both days", fr: "Le petit-déjeuner les deux jours", ar: "الفطور في اليومين", da: "الفطور ف الجوج أيام" }, { en: "Saturday supper for everyone", fr: "Le souper du samedi pour tous", ar: "عشاء السبت للجميع", da: "العشا ديال السبت للجميع" }, { en: "The sauna and grounds to yourselves", fr: "Le sauna et le domaine rien que pour vous", ar: "الساونا والأراضي لكم وحدكم", da: "الساونا والأرض ليكم بوحدكم" }] },
  { id: "wedding",
    name: { en: "Small weddings", fr: "Petits mariages", ar: "أعراس صغيرة", da: "عراسات صغار" },
    cap: { en: "Up to 60 guests, 26 staying", fr: "Jusqu’à 60 invités, dont 26 sur place", ar: "حتى 60 ضيفًا، يبيت منهم 26", da: "حتى ل 60 ضيف، 26 منهم كيباتو" },
    price: { en: "From $18,000", fr: "À partir de 18 000 $", ar: "ابتداءً من 18,000 دولار", da: "من 18,000 دولار" },
    when: { en: "May to October", fr: "De mai à octobre", ar: "من مايو إلى أكتوبر", da: "من ماي حتى لأكتوبر" },
    text: { en: "Ceremony in the orchard, dinner at long tables in the restored barn and dancing until eleven. We work with a short list of local florists, bands and photographers.", fr: "Cérémonie dans le verger, dîner à de longues tables dans la grange restaurée et danse jusqu’à vingt-trois heures. Nous travaillons avec une courte liste de fleuristes, de groupes et de photographes de la région.", ar: "مراسم في البستان، وعشاء على طاولات طويلة في الحظيرة المرمّمة، ورقص حتى الحادية عشرة. نعمل مع قائمة قصيرة من بائعي الزهور والفرق الموسيقية والمصورين المحليين.", da: "الحفل ف البستان، العشا ف طبلات طوال ف الكوري المرمّم، والشطيح حتى للحداش. كنخدمو مع لائحة قصيرة ديال البيّاعة ديال الورد، الأجواق والمصورين ديال المنطقة." },
    inc: [{ en: "Exclusive use Friday to Sunday", fr: "Exclusivité du vendredi au dimanche", ar: "استخدام حصري من الجمعة إلى الأحد", da: "الدار ليكم بوحدكم من الجمعة حتى للحد" }, { en: "Orchard ceremony and barn dinner", fr: "Cérémonie au verger et dîner dans la grange", ar: "مراسم في البستان وعشاء في الحظيرة", da: "الحفل ف البستان والعشا ف الكوري" }, { en: "A planner from first call to last dance", fr: "Une organisatrice du premier appel à la dernière danse", ar: "منظّم من أول مكالمة حتى آخر رقصة", da: "منظّم من أول مكالمة حتى لآخر شطحة" }, { en: "Rain plan in the barn", fr: "Solution de repli dans la grange en cas de pluie", ar: "خطة بديلة في الحظيرة إن أمطرت", da: "إلا طاحت الشتا، كلشي ف الكوري" }] },
  { id: "retreat",
    name: { en: "Midweek retreats", fr: "Séminaires en semaine", ar: "خلوات وسط الأسبوع", da: "خلوات وسط السيمانة" },
    cap: { en: "Up to 20 people", fr: "Jusqu’à 20 personnes", ar: "حتى 20 شخصًا", da: "حتى ل 20 واحد" },
    price: { en: "From $410 per person per night", fr: "À partir de 410 $ par personne et par nuit", ar: "ابتداءً من 410 دولارات للشخص في الليلة", da: "من 410 دولار للواحد ف الليلة" },
    when: { en: "Sunday to Thursday", fr: "Du dimanche au jeudi", ar: "من الأحد إلى الخميس", da: "من الحد حتى للخميس" },
    text: { en: "The library becomes a meeting room with a screen and good coffee. Walks at lunch, supper together, and no phone reception in the sauna.", fr: "La bibliothèque devient une salle de réunion, avec un écran et du bon café. Promenades à midi, souper ensemble, et pas de réseau dans le sauna.", ar: "تتحول المكتبة إلى قاعة اجتماعات بشاشة وقهوة جيدة. نزهات وقت الغداء، وعشاء معًا، ولا تغطية للهاتف في الساونا.", da: "المكتبة كتولي قاعة ديال الاجتماعات فيها شاشة وقهوة مزيانة. التسارية مع الغدا، العشا مجموعين، وما كاينش الريزو ف الساونا." },
    inc: [{ en: "Rooms, meals and meeting space", fr: "Chambres, repas et salle de réunion", ar: "الغرف والوجبات وقاعة الاجتماعات", da: "البيوت، الماكلة، وقاعة الاجتماعات" }, { en: "Screen, whiteboards and Wi-Fi", fr: "Écran, tableaux blancs et Wi-Fi", ar: "شاشة وألواح بيضاء وواي فاي", da: "شاشة، سبورات بيضين، والويفي" }, { en: "Guided walk or bread class", fr: "Balade guidée ou atelier pain", ar: "نزهة بمرشد أو درس في صنع الخبز", da: "تسارية مع مرشد ولا درس ديال الخبز" }, { en: "Sunday to Thursday", fr: "Du dimanche au jeudi", ar: "من الأحد إلى الخميس", da: "من الحد حتى للخميس" }] },
];

/** How to get here from New York. Minutes per leg; `ours` marks the car we send. */
export const ROUTES: { mode: Tx; total: Tx; stops: Tx[]; hops: { how: Tx; mins: number; ours?: boolean }[] }[] = [
  { mode: { en: "Train", fr: "Train", ar: "القطار", da: "التران" }, total: { en: "2 h 35", fr: "2 h 35", ar: "ساعتان و35 د", da: "جوج سوايع و35 د" },
    stops: [{ en: "Grand Central", fr: "Grand Central", ar: "Grand Central", da: "Grand Central" }, { en: "Poughkeepsie", fr: "Poughkeepsie", ar: "بوكيبسي", da: "بوكيبسي" }, { en: "The Alder House", fr: "The Alder House", ar: "The Alder House", da: "The Alder House" }],
    hops: [{ how: { en: "Metro-North, Hudson Line", fr: "Metro-North, ligne Hudson", ar: "مترو نورث، خط هدسون", da: "مترو نورث، خط هدسون" }, mins: 110 }, { how: { en: "Our car, $95 each way", fr: "Notre voiture, 95 $ par trajet", ar: "سيارتنا، 95 دولارًا لكل اتجاه", da: "الطوموبيل ديالنا، 95 دولار ف كل اتجاه" }, mins: 45, ours: true }] },
  { mode: { en: "Car", fr: "Voiture", ar: "السيارة", da: "الطوموبيل" }, total: { en: "About 2 h", fr: "Environ 2 h", ar: "نحو ساعتين", da: "تقريبا جوج سوايع" },
    stops: [{ en: "Manhattan", fr: "Manhattan", ar: "مانهاتن", da: "مانهاتن" }, { en: "New Paltz, Exit 18", fr: "New Paltz, sortie 18", ar: "نيو بالتز، المخرج 18", da: "نيو بالتز، المخرج 18" }, { en: "The Alder House", fr: "The Alder House", ar: "The Alder House", da: "The Alder House" }],
    hops: [{ how: { en: "I-87 north", fr: "I-87 nord", ar: "الطريق I-87 شمالًا", da: "الطريق I-87 للشمال" }, mins: 85 }, { how: { en: "Routes 299, 44/55 and 209", fr: "Routes 299, 44/55 et 209", ar: "الطرق 299 و44/55 و209", da: "الطرقان 299 و44/55 و209" }, mins: 35 }] },
  { mode: { en: "Bus", fr: "Car", ar: "الحافلة", da: "الكار" }, total: { en: "About 2 h", fr: "Environ 2 h", ar: "نحو ساعتين", da: "تقريبا جوج سوايع" },
    stops: [{ en: "Port Authority", fr: "Port Authority", ar: "Port Authority", da: "Port Authority" }, { en: "New Paltz", fr: "New Paltz", ar: "نيو بالتز", da: "نيو بالتز" }, { en: "The Alder House", fr: "The Alder House", ar: "The Alder House", da: "The Alder House" }],
    hops: [{ how: { en: "Trailways", fr: "Trailways", ar: "Trailways", da: "Trailways" }, mins: 90 }, { how: { en: "Taxi", fr: "Taxi", ar: "سيارة أجرة", da: "طاكسي" }, mins: 25 }] },
];
export const fmtMins = (m: number): Tx => {
  const h = Math.floor(m / 60), r = m % 60;
  if (m < 60) return { en: `${m} min`, fr: `${m} min`, ar: `${m} د`, da: `${m} د` };
  return { en: `${h} h${r ? ` ${r}` : ""}`, fr: `${h} h${r ? ` ${r}` : ""}`, ar: `${h} س${r ? ` ${r} د` : ""}`, da: `${h} س${r ? ` ${r} د` : ""}` };
};

export const HOUSE_HOURS: [Tx, Tx][] = [
  [{ en: "Check-in", fr: "Arrivée", ar: "الوصول", da: "الدخول" }, { en: "3pm – 8pm", fr: "15:00 – 20:00", ar: "3 عصرًا – 8 مساءً", da: "3 د العشية – 8 د الليل" }],
  [{ en: "Check-out", fr: "Départ", ar: "المغادرة", da: "الخروج" }, { en: "By 11am", fr: "Avant 11:00", ar: "قبل 11 صباحًا", da: "قبل 11 د الصباح" }],
  [{ en: "Breakfast", fr: "Petit-déjeuner", ar: "الفطور", da: "الفطور" }, { en: "7:30 – 10:30", fr: "7:30 – 10:30", ar: "7:30 – 10:30", da: "7:30 – 10:30" }],
  [{ en: "Supper", fr: "Souper", ar: "العشاء", da: "العشا" }, { en: "Thu – Sun, 7pm or 8:30pm", fr: "Jeu – dim, 19:00 ou 20:30", ar: "الخميس – الأحد، 7 أو 8:30 مساءً", da: "الخميس – الحد، 7 ولا 8:30 د الليل" }],
  [{ en: "Sauna", fr: "Sauna", ar: "الساونا", da: "الساونا" }, { en: "8am – 9pm", fr: "8:00 – 21:00", ar: "8 صباحًا – 9 مساءً", da: "8 د الصباح – 9 د الليل" }],
  [{ en: "Desk", fr: "Réception", ar: "الاستقبال", da: "الاستقبال" }, { en: "8am – 9pm", fr: "8:00 – 21:00", ar: "8 صباحًا – 9 مساءً", da: "8 د الصباح – 9 د الليل" }],
];
export const POLICIES: Tx[] = [
  { en: "Free cancellation until seven days before arrival. After that, we charge the first night.", fr: "Annulation gratuite jusqu’à sept jours avant l’arrivée. Ensuite, nous facturons la première nuit.", ar: "إلغاء مجاني حتى سبعة أيام قبل الوصول. وبعدها نحتسب الليلة الأولى.", da: "الإلغاء فابور حتى لسبعة د الأيام قبل ما توصل. من بعد، كنحسبو الليلة اللولة." },
  { en: "No deposit and no card to hold the room. You settle when you leave.", fr: "Ni acompte ni carte pour garder la chambre. Vous réglez à votre départ.", ar: "لا عربون ولا بطاقة لحجز الغرفة. تدفع عند المغادرة.", da: "لا عربون لا كارط باش نحجزو ليك البيت. كتخلص ملي تخرج." },
  { en: "A Saturday night comes with a two-night stay.", fr: "Une nuit de samedi implique un séjour de deux nuits.", ar: "ليلة السبت تأتي ضمن إقامة لليلتين.", da: "ليلة السبت كتجي مع إقامة ديال جوج ليالي." },
  { en: "Dogs are welcome in the Fern rooms, $35 a night. Children are welcome everywhere but the sauna.", fr: "Les chiens sont les bienvenus dans les chambres Fern, 35 $ la nuit. Les enfants sont les bienvenus partout, sauf au sauna.", ar: "الكلاب مرحّب بها في غرف Fern مقابل 35 دولارًا لليلة. والأطفال مرحّب بهم في كل مكان عدا الساونا.", da: "الكلاب مرحبا بيهم ف البيوت ديال Fern ب 35 دولار لليلة. والدراري مرحبا بيهم ف كل بلاصة من غير الساونا." },
];

/* ---------- dates and prices ---------- */

export const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const parse = (s: string) => new Date(s + "T12:00:00");
export const addDays = (s: string, n: number) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
export const nightsBetween = (a: string, b: string) => Math.max(0, Math.round((+parse(b) - +parse(a)) / 864e5));
export const nightList = (from: string, to: string) => Array.from({ length: nightsBetween(from, to) }, (_, i) => addDays(from, i));
export const dow = (s: string) => parse(s).getDay();
export const isWeekendNight = (s: string) => dow(s) === 5 || dow(s) === 6;
/** A YYYY-MM-DD date in a locale (Western digits; see kit/i18n/core.ts). English by default. */
export const fmt = (s: string, o: Intl.DateTimeFormatOptions = { weekday: "short", month: "short", day: "numeric" }, locale = "en-US") => parse(s).toLocaleDateString(locale, o);
export const fmtLong = (s: string, locale = "en-US") => fmt(s, { weekday: "long", month: "long", day: "numeric", year: "numeric" }, locale);
export const usd = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

export const nightPrice = (r: Room, night: string) => Math.round(r.rate * (isWeekendNight(night) ? 1 + WEEKEND_UPLIFT : 1));

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return ((h >>> 0) % 10000) / 10000;
}

/** Deterministic occupancy so the calendar looks lived-in: units already taken for a night. */
export function takenUnits(r: Room, night: string) {
  const base = Math.floor(Math.pow(hash(r.id + night), 1.4) * (r.units + 0.6));
  const bump = isWeekendNight(night) && r.units > 1 && hash(night + r.id + "w") > 0.35 ? 1 : 0;
  return Math.min(r.units, base + bump);
}

/**
 * The lowest nightly price on offer through a month for two guests, as the booking calendar shows it,
 * from the quietest night to the busiest: [lowest, highest].
 */
export function monthBand(year: number, month: number): [number, number] {
  const lows: number[] = [];
  for (let d = 1, n = new Date(year, month + 1, 0).getDate(); d <= n; d++) {
    const night = iso(new Date(year, month, d, 12));
    const open = ROOMS.filter((r) => r.units - takenUnits(r, night) > 0).map((r) => nightPrice(r, night));
    if (open.length) lows.push(Math.min(...open));
  }
  return lows.length ? [Math.min(...lows), Math.max(...lows)] : [0, 0];
}

export function unitsLeft(r: Room, night: string, bookings: Booking[], ignoreRef?: string) {
  const ours = bookings.filter((b) => b.status === "confirmed" && b.ref !== ignoreRef && b.room === r.id && b.from <= night && night < b.to).length;
  return Math.max(0, r.units - takenUnits(r, night) - ours);
}

/** Two-night minimum when a stay includes a Saturday night. */
export function minStayProblem(from: string, to: string): Tx | null {
  const nights = nightList(from, to);
  if (nights.length === 1 && dow(nights[0]) === 6) return { en: "Saturday nights need a two-night stay. Add the Friday or the Sunday.", fr: "Une nuit de samedi demande un séjour de deux nuits. Ajoutez le vendredi ou le dimanche.", ar: "ليلة السبت تتطلب إقامة لليلتين. أضف ليلة الجمعة أو الأحد.", da: "ليلة السبت خاصها إقامة ديال جوج ليالي. زيد الجمعة ولا الحد." };
  return null;
}

export const supperEvenings = (from: string, to: string) => nightList(from, to).filter((n) => [0, 4, 5, 6].includes(dow(n)));

export type Quote = {
  nights: { date: string; price: number }[]; room: number; extras: { key: string; label: Tx; amount: number }[]; extrasTotal: number;
  offer: { id: OfferId; label: Tx; amount: number; perk?: Tx } | null; offerNote: Tx | null; subtotal: number; tax: number; total: number;
};

const OFFER_NEEDS: Record<OfferId, Tx> = {
  midweek: { en: "needs three or more nights, all Sunday to Thursday", fr: "demande trois nuits ou plus, toutes du dimanche au jeudi", ar: "يتطلب ثلاث ليالٍ أو أكثر، كلها من الأحد إلى الخميس", da: "خاصو تلت ليالي ولا كثر، كاملين من الحد حتى للخميس" },
  long: { en: "needs five nights or more", fr: "demande cinq nuits ou plus", ar: "يتطلب خمس ليالٍ أو أكثر", da: "خاصو خمسة د الليالي ولا كثر" },
  supper: { en: "needs two nights or more including a Thursday to Sunday evening", fr: "demande deux nuits ou plus comprenant un soir du jeudi au dimanche", ar: "يتطلب ليلتين أو أكثر تشملان أمسية من الخميس إلى الأحد", da: "خاصو جوج ليالي ولا كثر فيهم عشية من الخميس حتى للحد" },
};

export function offerCheck(id: OfferId, from: string, to: string): Tx | null {
  const nights = nightList(from, to);
  if (id === "midweek") return nights.length >= 3 && nights.every((n) => dow(n) <= 4) ? null : OFFER_NEEDS.midweek;
  if (id === "long") return nights.length >= 5 ? null : OFFER_NEEDS.long;
  return nights.length >= 2 && supperEvenings(from, to).length > 0 ? null : OFFER_NEEDS.supper;
}

/** Joins two pieces of copy language by language: `cat(a, " ", b)`. */
const cat = (...parts: (Tx | string)[]): Tx => {
  const one = (l: "en" | "fr" | "ar" | "da") => parts.map((p) => (typeof p === "string" ? p : l === "da" ? p.da ?? p.ar : p[l])).join("");
  return { en: one("en"), fr: one("fr"), ar: one("ar"), da: one("da") };
};
const evenings = (n: number): Tx => ({ en: `${n} evening${n > 1 ? "s" : ""}`, fr: `${n} soir${n > 1 ? "s" : ""}`, ar: n === 1 ? "أمسية واحدة" : n === 2 ? "أمسيتان" : `${n} أمسيات`, da: n === 1 ? "عشية وحدة" : n === 2 ? "جوج عشيات" : `${n} عشيات` });
const hoursTx = (n: number): Tx => ({ en: `${n} hour${n > 1 ? "s" : ""}`, fr: `${n} heure${n > 1 ? "s" : ""}`, ar: n === 1 ? "ساعة واحدة" : n === 2 ? "ساعتان" : `${n} ساعات`, da: n === 1 ? "ساعة وحدة" : n === 2 ? "جوج سوايع" : `${n} سوايع` });

export function quote(r: Room, from: string, to: string, guests: number, extras: Extras, offerId: OfferId | null): Quote {
  const nights = nightList(from, to).map((date) => ({ date, price: nightPrice(r, date) }));
  const room = nights.reduce((a, n) => a + n.price, 0);
  const ex: Quote["extras"] = [];
  const I = EXTRA_INFO;
  if (extras.supper.length) ex.push({ key: "supper", label: cat(I.supper.name, ` · ${guests} × `, evenings(extras.supper.length)), amount: I.supper.price * guests * extras.supper.length });
  if (extras.sauna) ex.push({ key: "sauna", label: cat({ en: "Cedar sauna", fr: "Sauna en cèdre", ar: "ساونا الأرز", da: "الساونا ديال الأرز" }, " · ", hoursTx(extras.sauna)), amount: I.sauna.price * extras.sauna });
  if (extras.picnic) ex.push({ key: "picnic", label: cat({ en: "Picnic basket", fr: "Panier pique-nique", ar: "سلة النزهة", da: "قفة البيكنيك" }, ` × ${extras.picnic}`), amount: I.picnic.price * extras.picnic });
  if (extras.bike) ex.push({ key: "bike", label: cat({ en: "E-bikes", fr: "Vélos électriques", ar: "دراجات كهربائية", da: "البيكالات الكهربائية" }, ` × ${extras.bike}`), amount: I.bike.price * extras.bike });
  if (extras.late) ex.push({ key: "late", label: I.late.name, amount: I.late.price });
  if (extras.flowers) ex.push({ key: "flowers", label: I.flowers.name, amount: I.flowers.price });
  if (extras.dog && r.dogs) ex.push({ key: "dog", label: cat({ en: "Dog", fr: "Chien", ar: "كلب", da: "الكلب" }, " · ", nightsTx(nights.length)), amount: I.dog.price * nights.length });
  const extrasTotal = ex.reduce((a, e) => a + e.amount, 0);

  let offer: Quote["offer"] = null;
  let offerNote: Tx | null = null;
  const name = (id: OfferId) => OFFERS.find((o) => o.id === id)!.name;
  const tryOffer = (id: OfferId): Quote["offer"] => {
    if (offerCheck(id, from, to)) return null;
    if (id === "midweek") { const cheapest = Math.min(...nights.map((n) => n.price)); return { id, label: name(id), amount: Math.floor(nights.length / 3) * cheapest }; }
    if (id === "long") return { id, label: name(id), amount: Math.round(room * 0.15) };
    const worth = usd(I.supper.price * 2);
    return { id, label: name(id), amount: 0, perk: { en: `Supper by the fire for two on one evening, worth ${worth}`, fr: `Souper au coin du feu pour deux, un soir, d’une valeur de ${worth}`, ar: `عشاء بجانب النار لشخصين في أمسية واحدة، قيمته ⁦${worth}⁩`, da: `العشا حدا العافية لجوج ف عشية وحدة، كيسوى ⁦${worth}⁩` } };
  };
  if (offerId) {
    offer = tryOffer(offerId);
    if (!offer) offerNote = cat(name(offerId), " ", offerCheck(offerId, from, to)!, ".");
  } else {
    const best = [tryOffer("midweek"), tryOffer("long")].filter((o): o is NonNullable<Quote["offer"]> => !!o).sort((a, b) => b.amount - a.amount)[0];
    offer = best ?? null;
  }
  const subtotal = room + extrasTotal - (offer?.amount ?? 0);
  const tax = Math.round(subtotal * TAX);
  return { nights, room, extras: ex, extrasTotal, offer, offerNote, subtotal, tax, total: subtotal + tax };
}

export function cancellationFee(b: Booking, today: string) {
  const r = roomById(b.room)!;
  const daysOut = nightsBetween(today, b.from);
  return daysOut >= CANCEL_DAYS ? 0 : nightPrice(r, b.from);
}
export const freeCancelUntil = (from: string) => addDays(from, -CANCEL_DAYS);
