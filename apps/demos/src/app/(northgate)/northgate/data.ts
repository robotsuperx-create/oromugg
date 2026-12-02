import { ltr, pick, type Lang, type Tx } from "@/kit/i18n/core";

export const BASE = "/northgate";

export type Deal = "buy" | "rent";
/** Running costs of a listing: HOA and utilities per month, property tax per year (dollars), deposit in months of rent. `null` means none. */
export type CostKey = "hoa" | "tax" | "deposit" | "utilities";
export type Home = {
  id: string; slug: string; title: Tx; area: string; deal: Deal; price: number; beds: number; baths: number; sqft: number;
  x: number; y: number; tags: string[]; built: number; parking: Tx; outdoor: Tx; agent: string; days: number;
  address: string; summary: Tx; features: Tx[]; costs: [CostKey, number | null][];
};

export type Agent = { id: string; name: string; initials: string; role: Tx; desk: "Sales" | "Lettings"; quarters: string[]; languages: Tx[]; phone: string; email: string; years: number; sold: number; line: Tx };

const EN: Tx = { en: "English", fr: "anglais", ar: "الإنجليزية", da: "النجليزية" };
export const AGENTS: Agent[] = [
  { id: "maya", name: "Maya Okafor", initials: "MO", desk: "Sales", quarters: ["Canal Quarter", "Riverside"], phone: "(312) 555-0142", email: "maya@northgate.example", years: 11, sold: 186,
    role: { en: "Sales, Canal Quarter & Riverside", fr: "Ventes, Canal Quarter et Riverside", ar: "المبيعات، Canal Quarter وRiverside", da: "البيع، Canal Quarter وRiverside" },
    languages: [EN, { en: "French", fr: "français", ar: "الفرنسية", da: "الفرنسية" }],
    line: { en: "Grew up two streets from the canal. Knows which buildings flood and which ones don't.", fr: "A grandi à deux rues du canal. Sait quels immeubles prennent l’eau et lesquels non.", ar: "نشأت على بعد شارعين من القناة. تعرف أي المباني تغمرها المياه وأيها لا.", da: "كبرات على بعد جوج زناقي من القناة. كتعرف أشمن عمارات كيدخلها الما وأشمن لا." } },
  { id: "tom", name: "Tom Becker", initials: "TB", desk: "Sales", quarters: ["Elm Park", "Station Hill"], phone: "(312) 555-0167", email: "tom@northgate.example", years: 8, sold: 121,
    role: { en: "Sales, Elm Park & Station Hill", fr: "Ventes, Elm Park et Station Hill", ar: "المبيعات، Elm Park وStation Hill", da: "البيع، Elm Park وStation Hill" },
    languages: [EN, { en: "German", fr: "allemand", ar: "الألمانية", da: "الألمانية" }],
    line: { en: "Former architect. Reads a floor plan the way most people read a menu.", fr: "Ancien architecte. Lit un plan comme la plupart des gens lisent un menu.", ar: "مهندس معماري سابق. يقرأ مخطط البيت كما يقرأ معظم الناس قائمة الطعام.", da: "كان مهندس معماري. كيقرا البلان بحال ما كيقراو الناس المونيو." } },
  { id: "ines", name: "Inés Ramírez", initials: "IR", desk: "Lettings", quarters: ["*"], phone: "(312) 555-0189", email: "ines@northgate.example", years: 6, sold: 340,
    role: { en: "Lettings, all neighbourhoods", fr: "Locations, tous les quartiers", ar: "الإيجار، كل الأحياء", da: "الكرا، كاع الحومات" },
    languages: [EN, { en: "Spanish", fr: "espagnol", ar: "الإسبانية", da: "الصبليونية" }],
    line: { en: "Handles every rental from first viewing to the deposit return.", fr: "S’occupe de chaque location, de la première visite à la restitution du dépôt de garantie.", ar: "تتولى كل عملية إيجار من أول زيارة إلى استرجاع الضمانة.", da: "كتتكلف بكل كرا من أول زيارة حتى لرجوع الضمانة." } },
];
export const DESK: Record<Agent["desk"], Tx> = { Sales: { en: "Sales", fr: "Ventes", ar: "المبيعات", da: "البيع" }, Lettings: { en: "Lettings", fr: "Locations", ar: "الإيجار", da: "الكرا" } };
export const ALL_QUARTERS: Tx = { en: "All four quarters", fr: "Les quatre quartiers", ar: "الأحياء الأربعة كلها", da: "الحومات الربعة كاملين" };

/**
 * Figures come from the firm's own closed sales over the last twelve months.
 * `x`/`y` anchor the label on the map (percent of the map box); `poly` is the quarter's outline in the same space.
 */
export type Area = {
  street: { file: string; alt: Tx; caption: Tx };
  slug: string; no: string; name: string; line: Tx; median: number; rent: number; commute: number; schools: string; vibe: string[]; x: number; y: number;
  ppsf: number; dom: number; ratio: number; transit: number; stop: Tx; school: number; poly: [number, number][]; fabric: "grid" | "blocks" | "fine" | "towers";
};

export const AREAS: Area[] = [
  { street: { file: "canal", alt: { en: "Converted brick warehouses along the canal, with the iron footbridge", fr: "D’anciens entrepôts de brique le long du canal, avec la passerelle en fer", ar: "مستودعات من الطوب محوّلة على طول القناة، مع الجسر الحديدي للمشاة", da: "مخازن ديال الياجور تبدلو على طول القناة، مع القنطرة ديال الحديد" }, caption: { en: "Lock Street warehouses, from the footbridge", fr: "Les entrepôts de Lock Street, vus de la passerelle", ar: "مستودعات Lock Street، من الجسر", da: "المخازن ديال Lock Street، من القنطرة" } },
    slug: "canal-quarter", no: "01", name: "Canal Quarter", median: 655000, rent: 2450, commute: 22, schools: "Lock Street Elementary (A)", vibe: ["walkable", "character"], x: 8, y: 59,
    line: { en: "Warehouse lofts, Saturday market, everything within a ten-minute walk.", fr: "Lofts en entrepôt, marché du samedi, tout à dix minutes à pied.", ar: "شقق في مستودعات قديمة، وسوق يوم السبت، وكل شيء على بعد عشر دقائق مشيًا.", da: "لوفتات فمخازن قدام، سوق السبت، وكلشي على بعد عشر دقايق على رجليك." },
    ppsf: 520, dom: 11, ratio: 102.1, transit: 6, stop: { en: "Canal Street station", fr: "la gare de Canal Street", ar: "محطة Canal Street", da: "المحطة ديال Canal Street" }, school: 9.1, poly: [[6, 55.3], [45, 50.6], [45, 76], [6, 78]], fabric: "fine" },
  { street: { file: "elm", alt: { en: "A tree-lined street of brick townhouses with small front gardens in autumn", fr: "Une rue bordée d’arbres, maisons de ville en brique et petits jardins devant, en automne", ar: "شارع تصطف على جانبيه الأشجار ومنازل من الطوب بحدائق أمامية صغيرة في الخريف", da: "زنقة فيها الشجر من الجوج جناب، وديور ديال الياجور بجرادي صغار قدامهم، فالخريف" }, caption: { en: "Linden Row in October", fr: "Linden Row en octobre", ar: "Linden Row في أكتوبر", da: "Linden Row فأكتوبر" } },
    slug: "elm-park", no: "02", name: "Elm Park", median: 760000, rent: 2900, commute: 31, schools: "Elm Park Primary (A+)", vibe: ["family", "garden"], x: 51, y: 11,
    line: { en: "Tree-lined streets of bungalows and townhouses around the park.", fr: "Des rues arborées de bungalows et de maisons de ville autour du parc.", ar: "شوارع مشجّرة من البنغلوات والمنازل المتلاصقة حول الحديقة.", da: "زناقي فيهم الشجر، ديور د طبقة وحدة وديور متلاصقين داير بالجردة." },
    ppsf: 455, dom: 16, ratio: 101.4, transit: 11, stop: { en: "bus 22 on Linden Row", fr: "le bus 22 sur Linden Row", ar: "الحافلة 22 في Linden Row", da: "الطوبيس 22 ف Linden Row" }, school: 9.7, poly: [[49, 8], [94, 8], [94, 36.7], [49, 42.1]], fabric: "blocks" },
  { street: { file: "riverside", alt: { en: "Glass apartment buildings along the river walk at dusk", fr: "Des immeubles de verre le long de la promenade du fleuve, au crépuscule", ar: "عمارات سكنية زجاجية على طول ممشى النهر عند الغسق", da: "عمارات ديال الزاج على طول الكورنيش ديال الواد مع المغرب" }, caption: { en: "River Walk at dusk", fr: "River Walk au crépuscule", ar: "River Walk عند الغسق", da: "River Walk مع المغرب" } },
    slug: "riverside", no: "03", name: "Riverside", median: 1120000, rent: 3200, commute: 18, schools: "Riverside Academy (B+)", vibe: ["view", "modern"], x: 51, y: 53,
    line: { en: "Glass towers and penthouses with the best views in the city.", fr: "Tours de verre et penthouses avec les plus belles vues de la ville.", ar: "أبراج زجاجية وشقق علوية بأجمل الإطلالات في المدينة.", da: "أبراج ديال الزاج وبنتهاوسات فيهم أحسن منظر فالمدينة." },
    ppsf: 690, dom: 19, ratio: 99.2, transit: 8, stop: { en: "River Walk tram", fr: "le tram de River Walk", ar: "ترامواي River Walk", da: "الطرام ديال River Walk" }, school: 7.8, poly: [[49, 50.1], [94, 44.7], [94, 74], [49, 76]], fabric: "towers" },
  { street: { file: "station", alt: { en: "New brick and metal apartment buildings beside the railway station", fr: "Des immeubles neufs en brique et métal à côté de la gare", ar: "عمارات سكنية جديدة من الطوب والمعدن بجوار محطة القطار", da: "عمارات جداد ديال الياجور والحديد حدا المحطة ديال القطار" }, caption: { en: "Platform Square, beside Northgate station", fr: "Platform Square, à côté de la gare de Northgate", ar: "Platform Square، بجوار محطة Northgate", da: "Platform Square، حدا المحطة ديال Northgate" } },
    slug: "station-hill", no: "04", name: "Station Hill", median: 690000, rent: 3050, commute: 12, schools: "Northgate Primary (A)", vibe: ["commute", "family"], x: 8, y: 11,
    line: { en: "New builds and family houses twelve minutes from downtown by train.", fr: "Du neuf et des maisons familiales à douze minutes du centre en train.", ar: "مبانٍ جديدة ومنازل عائلية على بعد اثنتي عشرة دقيقة من وسط المدينة بالقطار.", da: "بني جديد وديور ديال العائلات، طناش دقيقة من وسط المدينة بالتران." },
    ppsf: 410, dom: 12, ratio: 101.3, transit: 4, stop: { en: "Northgate station", fr: "la gare de Northgate", ar: "محطة Northgate", da: "المحطة ديال Northgate" }, school: 9.0, poly: [[6, 8], [45, 8], [45, 42.6], [6, 47.3]], fabric: "grid" },
];

/** Fixed features of the map, in the same 0–100 space as the quarters. */
export const MAP = {
  canal: [[0, 52], [100, 40]] as [number, number][],
  river: "M0 85 C 22 81, 40 90, 60 85 S 88 79, 100 83 L100 100 L0 100Z",
  rail: [[3, 0], [3, 100]] as [number, number][],
  stations: [{ x: 3, y: 26, name: "Northgate" }, { x: 3, y: 51.6, name: "Canal St" }],
  park: { x: 70, y: 13, w: 17, h: 12 },
};

const ONE_MONTH = 1;
export const HOMES: Home[] = [
  { id: "h1", slug: "brick-loft-above-the-canal", area: "Canal Quarter", deal: "buy", price: 645000, beds: 2, baths: 2, sqft: 1240, x: 35, y: 67, tags: ["walkable", "character"], built: 1908, agent: "maya", days: 12, address: "41 Lock Street, Unit 4B",
    title: { en: "Brick loft above the canal", fr: "Loft en brique au-dessus du canal", ar: "لوفت من الطوب فوق القناة", da: "لوفت ديال الياجور فوق القناة" },
    parking: { en: "Bike room", fr: "Local vélos", ar: "غرفة للدراجات", da: "بيت ديال البشكليطات" }, outdoor: { en: "Juliet balcony", fr: "Balcon à la française", ar: "شرفة فرنسية", da: "بالكون صغير" },
    summary: { en: "A converted 1908 grain warehouse with 14-foot ceilings, exposed brick and steel windows facing the water. The open kitchen has a 10-foot island; both bedrooms fit a king bed.", fr: "Un entrepôt à grains de 1908 transformé, avec 4,3 m sous plafond, brique apparente et fenêtres acier face à l’eau. La cuisine ouverte a un îlot de 3 m ; les deux chambres accueillent un grand lit.", ar: "مستودع حبوب من عام 1908 جرى تحويله، بأسقف ارتفاعها 4.3 أمتار، وطوب ظاهر، ونوافذ فولاذية تطل على الماء. المطبخ المفتوح فيه جزيرة بطول 3 أمتار، وكل من غرفتي النوم تتسع لسرير كبير.", da: "مخزن ديال الزرع من 1908 تبدل، السقف علوو 4.3 متر، الياجور باين، والسراجم ديال الحديد على الما. الكوزينة محلولة فيها جزيرة ديال 3 متر؛ وجوج بيوت النعاس كيدخل فيهم ناموسية كبيرة." },
    features: [{ en: "14 ft ceilings", fr: "4,3 m sous plafond", ar: "أسقف بارتفاع 4.3 م", da: "السقف 4.3 متر" }, { en: "Original steel windows", fr: "Fenêtres acier d’origine", ar: "نوافذ فولاذية أصلية", da: "السراجم ديال الحديد الأصليين" }, { en: "In-unit washer & dryer", fr: "Lave-linge et sèche-linge dans l’appartement", ar: "غسالة ومجففة داخل الشقة", da: "ماشينة الصابون والسيشوار داخل الدار" }, { en: "Elevator building", fr: "Immeuble avec ascenseur", ar: "عمارة بمصعد", da: "العمارة فيها السانسور" }, { en: "Shared roof terrace", fr: "Toit-terrasse partagé", ar: "سطح مشترك", da: "سطح مشترك" }],
    costs: [["hoa", 420], ["tax", 7980]] },
  { id: "h2", slug: "garden-townhouse-south-facing", area: "Elm Park", deal: "buy", price: 820000, beds: 3, baths: 2, sqft: 1780, x: 58, y: 36, tags: ["family", "garden"], built: 1962, agent: "tom", days: 6, address: "17 Linden Row",
    title: { en: "Garden townhouse, south-facing", fr: "Maison de ville avec jardin plein sud", ar: "منزل بحديقة متجهة جنوبًا", da: "دار بجردة مقابلة الجنوب" },
    parking: { en: "1-car garage", fr: "Garage une voiture", ar: "مرآب لسيارة واحدة", da: "كاراج لطوموبيل وحدة" }, outdoor: { en: "45 ft garden", fr: "Jardin de 14 m", ar: "حديقة بطول 14 م", da: "جردة ديال 14 متر" },
    summary: { en: "An end-of-terrace townhouse renovated in 2022, with a south-facing 45-foot garden, a new kitchen opening onto the patio and three bedrooms upstairs.", fr: "Une maison de bout de rangée rénovée en 2022, avec un jardin plein sud de 14 mètres, une cuisine neuve ouverte sur le patio et trois chambres à l’étage.", ar: "منزل في طرف صف من البيوت، جُدّد في 2022، بحديقة متجهة جنوبًا طولها 14 مترًا، ومطبخ جديد يفتح على الفناء، وثلاث غرف نوم في الطابق العلوي.", da: "دار فاللخر ديال الصف، تجددات ف 2022، فيها جردة مقابلة الجنوب ديال 14 متر، كوزينة جديدة محلولة على الباسيو، وتلاتة د البيوت ديال النعاس لفوق." },
    features: [{ en: "Renovated 2022", fr: "Rénovée en 2022", ar: "جُدّد في 2022", da: "تجددات ف 2022" }, { en: "South-facing garden", fr: "Jardin plein sud", ar: "حديقة متجهة جنوبًا", da: "جردة مقابلة الجنوب" }, { en: "Gas fireplace", fr: "Cheminée au gaz", ar: "مدفأة غاز", da: "شوميني بالغاز" }, { en: "Two blocks from the park", fr: "À deux rues du parc", ar: "على بعد شارعين من الحديقة", da: "جوج زناقي على الجردة" }, { en: "Garage with EV charger", fr: "Garage avec borne de recharge", ar: "مرآب بشاحن للسيارات الكهربائية", da: "كاراج فيه شارجور ديال الطوموبيلات الكهربائية" }],
    costs: [["hoa", null], ["tax", 10150]] },
  { id: "h3", slug: "corner-studio-with-river-view", area: "Riverside", deal: "rent", price: 2150, beds: 1, baths: 1, sqft: 560, x: 62, y: 71, tags: ["walkable", "view"], built: 2016, agent: "ines", days: 3, address: "200 River Walk, Apt 1907",
    title: { en: "Corner studio with river view", fr: "Studio d’angle avec vue sur le fleuve", ar: "استوديو في زاوية مطل على النهر", da: "ستوديو فالركنة كيشوف على الواد" },
    parking: { en: "Available, $180/mo", fr: "Disponible, 180 $/mois", ar: `متاح، ${ltr("$180")} شهريًا`, da: `كاين، ${ltr("$180")} فالشهر` }, outdoor: { en: "None", fr: "Aucun", ar: "لا يوجد", da: "ما كاينش" },
    summary: { en: "A 19th-floor corner studio with floor-to-ceiling windows on two sides, a separate sleeping alcove and a doorman building with a gym.", fr: "Un studio d’angle au 19e étage, baies vitrées du sol au plafond sur deux côtés, coin nuit séparé, immeuble avec gardien et salle de sport.", ar: "استوديو في زاوية الطابق التاسع عشر بنوافذ من الأرض إلى السقف على جهتين، وركن نوم منفصل، في عمارة بحارس وقاعة رياضة.", da: "ستوديو فالركنة فالطبقة 19، السراجم من الأرض حتى للسقف من جوج جهات، ركنة ديال النعاس بوحدها، وعمارة فيها بواب وصالة الرياضة." },
    features: [{ en: "19th floor", fr: "19e étage", ar: "الطابق 19", da: "الطبقة 19" }, { en: "Doorman", fr: "Gardien", ar: "حارس", da: "بواب" }, { en: "Gym & pool", fr: "Salle de sport et piscine", ar: "قاعة رياضة ومسبح", da: "صالة الرياضة والبيسين" }, { en: "Pets welcome", fr: "Animaux acceptés", ar: "يُسمح بالحيوانات الأليفة", da: "الحيوانات مرحبا بيهم" }, { en: "12-month lease", fr: "Bail de 12 mois", ar: "عقد إيجار لـ12 شهرًا", da: "عقد الكرا 12 شهر" }],
    costs: [["deposit", ONE_MONTH], ["utilities", 90]] },
  { id: "h4", slug: "mid-century-bungalow", area: "Elm Park", deal: "buy", price: 710000, beds: 3, baths: 1, sqft: 1420, x: 88, y: 33, tags: ["character", "garden"], built: 1957, agent: "tom", days: 21, address: "8 Juniper Court",
    title: { en: "Mid-century bungalow", fr: "Bungalow des années 1950", ar: "بنغلو من منتصف القرن", da: "بنغلو من نص القرن" },
    parking: { en: "Driveway, 2 cars", fr: "Allée, 2 voitures", ar: "ممر لسيارتين", da: "مدخل لجوج طوموبيلات" }, outdoor: { en: "Wraparound yard", fr: "Jardin tout autour", ar: "فناء يحيط بالمنزل", da: "جردة داورة بالدار" },
    summary: { en: "A single-storey 1957 bungalow with original terrazzo floors, a sunken living room and a wraparound yard. Room to add a second bathroom.", fr: "Un bungalow de plain-pied de 1957, sols en terrazzo d’origine, salon en contrebas et jardin tout autour. De la place pour une deuxième salle de bains.", ar: "بنغلو من طابق واحد يعود إلى 1957، بأرضيات تيرازو أصلية، وصالون منخفض، وفناء يحيط بالمنزل. مع مساحة لإضافة حمّام ثانٍ.", da: "بنغلو ديال طبقة وحدة من 1957، الزليج ديال التيرازو الأصلي، صالون هابط شوية، وجردة داورة بيها. فيها بلاصة لحمام تاني." },
    features: [{ en: "Original terrazzo", fr: "Terrazzo d’origine", ar: "تيرازو أصلي", da: "تيرازو أصلي" }, { en: "Sunken living room", fr: "Salon en contrebas", ar: "صالون منخفض", da: "صالون هابط" }, { en: "Corner lot", fr: "Terrain d’angle", ar: "قطعة أرض في زاوية", da: "بقعة فالركنة" }, { en: "New roof 2021", fr: "Toiture neuve en 2021", ar: "سقف جديد في 2021", da: "سقف جديد ف 2021" }, { en: "Plans for a 2nd bath", fr: "Plans pour une 2e salle de bains", ar: "مخططات لحمّام ثانٍ", da: "بلانات لحمام تاني" }],
    costs: [["hoa", null], ["tax", 8700]] },
  { id: "h5", slug: "new-build-two-bed-gym-in-building", area: "Station Hill", deal: "rent", price: 3100, beds: 2, baths: 2, sqft: 980, x: 35, y: 27, tags: ["modern", "commute"], built: 2024, agent: "ines", days: 9, address: "3 Platform Square, Apt 604",
    title: { en: "New-build two-bed, gym in building", fr: "Deux-chambres neuf, salle de sport dans l’immeuble", ar: "شقة جديدة بغرفتي نوم، وقاعة رياضة في العمارة", da: "شقة جديدة بجوج بيوت، والصالة ديال الرياضة فالعمارة" },
    parking: { en: "1 space included", fr: "1 place incluse", ar: "مكان واحد مشمول", da: "بلاصة وحدة داخلة" }, outdoor: { en: "Balcony", fr: "Balcon", ar: "شرفة", da: "بالكون" },
    summary: { en: "A brand-new two-bed, two-bath with a balcony, built-in storage and a co-working lounge downstairs. The station is a four-minute walk.", fr: "Un deux-chambres neuf avec deux salles de bains, balcon, rangements intégrés et espace de coworking au rez-de-chaussée. La gare est à quatre minutes à pied.", ar: "شقة جديدة كليًا بغرفتي نوم وحمّامين، مع شرفة، وخزائن مدمجة، وفضاء للعمل المشترك في الطابق الأرضي. المحطة على بعد أربع دقائق مشيًا.", da: "شقة جديدة بجوج بيوت ديال النعاس وجوج حمامات، فيها بالكون، بالمحطة ديال القطارات فالحيط، وفضاء ديال الكووركينك لتحت. المحطة ربعة د الدقايق على رجليك." },
    features: [{ en: "Built 2024", fr: "Construit en 2024", ar: "بُني في 2024", da: "تبنا ف 2024" }, { en: "4 min to the station", fr: "4 min de la gare", ar: "4 دقائق إلى المحطة", da: "4 دقايق للمحطة" }, { en: "Co-working lounge", fr: "Espace de coworking", ar: "فضاء للعمل المشترك", da: "فضاء ديال الخدمة المشتركة" }, { en: "Parking included", fr: "Parking inclus", ar: "موقف سيارات مشمول", da: "الباركينغ داخل" }, { en: "Smart locks", fr: "Serrures connectées", ar: "أقفال ذكية", da: "قفولة ذكية" }],
    costs: [["deposit", ONE_MONTH], ["utilities", 120]] },
  { id: "h6", slug: "family-house-near-northgate-primary", area: "Station Hill", deal: "buy", price: 935000, beds: 4, baths: 3, sqft: 2310, x: 16, y: 40, tags: ["family", "commute"], built: 1998, agent: "tom", days: 15, address: "26 School Lane",
    title: { en: "Family house near Northgate Primary", fr: "Maison familiale près de Northgate Primary", ar: "منزل عائلي قرب مدرسة Northgate Primary", da: "دار ديال العائلة قريبة من Northgate Primary" },
    parking: { en: "2-car garage", fr: "Garage deux voitures", ar: "مرآب لسيارتين", da: "كاراج لجوج طوموبيلات" }, outdoor: { en: "Back garden & deck", fr: "Jardin arrière et terrasse en bois", ar: "حديقة خلفية وشرفة خشبية", da: "جردة من اللور وتيراس ديال الخشب" },
    summary: { en: "A four-bedroom family house a five-minute walk from Northgate Primary, with a finished basement, a deck off the kitchen and a two-car garage.", fr: "Une maison familiale de quatre chambres à cinq minutes à pied de Northgate Primary, avec sous-sol aménagé, terrasse en bois depuis la cuisine et garage deux voitures.", ar: "منزل عائلي بأربع غرف نوم على بعد خمس دقائق مشيًا من Northgate Primary، بقبو مجهّز، وشرفة خشبية تفتح من المطبخ، ومرآب لسيارتين.", da: "دار ديال العائلة بربعة د البيوت ديال النعاس، خمسة د الدقايق على رجليك من Northgate Primary، فيها كاف مجهز، تيراس ديال الخشب خارجة من الكوزينة، وكاراج لجوج طوموبيلات." },
    features: [{ en: "Finished basement", fr: "Sous-sol aménagé", ar: "قبو مجهّز", da: "كاف مجهز" }, { en: "Primary suite with walk-in", fr: "Suite parentale avec dressing", ar: "جناح رئيسي بغرفة ملابس", da: "بيت كبيرة فيها دريسينك" }, { en: "Deck off the kitchen", fr: "Terrasse depuis la cuisine", ar: "شرفة خشبية من المطبخ", da: "تيراس خارجة من الكوزينة" }, { en: "5 min walk to school", fr: "École à 5 min à pied", ar: "5 دقائق مشيًا إلى المدرسة", da: "5 دقايق على رجليك للمدرسة" }, { en: "Solar panels", fr: "Panneaux solaires", ar: "ألواح شمسية", da: "بلاكات ديال الطاقة الشمسية" }],
    costs: [["hoa", null], ["tax", 11600]] },
  { id: "h7", slug: "penthouse-with-wraparound-terrace", area: "Riverside", deal: "buy", price: 1480000, beds: 3, baths: 3, sqft: 1960, x: 84, y: 66, tags: ["view", "modern"], built: 2019, agent: "maya", days: 30, address: "1 Harbour Point, PH2",
    title: { en: "Penthouse with wraparound terrace", fr: "Penthouse avec terrasse tout autour", ar: "شقة علوية بشرفة تحيط بها", da: "بنتهاوس بتيراس داورة بيه" },
    parking: { en: "2 spaces", fr: "2 places", ar: "مكانان", da: "جوج بلايص" }, outdoor: { en: "1,100 sq ft terrace", fr: "Terrasse de 100 m²", ar: "شرفة بمساحة 100 م²", da: "تيراس ديال 100 م²" },
    summary: { en: "The top floor of Harbour Point, with a 1,100-square-foot wraparound terrace, a chef's kitchen and views from the river to downtown.", fr: "Le dernier étage de Harbour Point, avec une terrasse de 100 m² tout autour, une cuisine de chef et une vue du fleuve jusqu’au centre-ville.", ar: "الطابق الأخير في Harbour Point، بشرفة تحيط به مساحتها 100 م²، ومطبخ احترافي، وإطلالة تمتد من النهر إلى وسط المدينة.", da: "الطبقة اللخرة ف Harbour Point، فيها تيراس داورة ديال 100 م²، كوزينة ديال الشاف، ومنظر من الواد حتى لوسط المدينة." },
    features: [{ en: "1,100 sq ft terrace", fr: "Terrasse de 100 m²", ar: "شرفة 100 م²", da: "تيراس 100 م²" }, { en: "Private elevator", fr: "Ascenseur privé", ar: "مصعد خاص", da: "سانسور خاص" }, { en: "Chef's kitchen", fr: "Cuisine de chef", ar: "مطبخ احترافي", da: "كوزينة ديال الشاف" }, { en: "24-hour concierge", fr: "Conciergerie 24 h/24", ar: "خدمة استقبال على مدار الساعة", da: "كونسيرج 24 ساعة" }, { en: "2 parking spaces", fr: "2 places de parking", ar: "مكانان لركن السيارات", da: "جوج بلايص ديال الباركينغ" }],
    costs: [["hoa", 1280], ["tax", 18400]] },
  { id: "h8", slug: "top-floor-flat-original-beams", area: "Canal Quarter", deal: "rent", price: 2480, beds: 2, baths: 1, sqft: 870, x: 17, y: 74, tags: ["character", "walkable"], built: 1890, agent: "ines", days: 5, address: "9 Mill Lane, Floor 3",
    title: { en: "Top-floor flat, original beams", fr: "Dernier étage, poutres d’origine", ar: "شقة في الطابق الأخير بعوارض أصلية", da: "شقة فالطبقة اللخرة، الخشب الأصلي فالسقف" },
    parking: { en: "Street", fr: "Dans la rue", ar: "في الشارع", da: "فالزنقة" }, outdoor: { en: "None", fr: "Aucun", ar: "لا يوجد", da: "ما كاينش" },
    summary: { en: "A top-floor flat under the original oak beams of an 1890 mill, with skylights, a bath under the eaves and the market on your doorstep.", fr: "Un appartement au dernier étage sous les poutres en chêne d’origine d’un moulin de 1890, avec fenêtres de toit, baignoire sous les combles et le marché au pied de l’immeuble.", ar: "شقة في الطابق الأخير تحت عوارض البلوط الأصلية لمطحنة من عام 1890، بنوافذ سقفية، وحوض استحمام تحت السقف المائل، والسوق عند بابك.", da: "شقة فالطبقة اللخرة تحت الخشب ديال البلوط الأصلي ديال مطحنة من 1890، فيها سراجم فالسقف، بانيو تحت السقف المايل، والسوق قدام الباب." },
    features: [{ en: "Original oak beams", fr: "Poutres en chêne d’origine", ar: "عوارض بلوط أصلية", da: "خشب البلوط الأصلي" }, { en: "Skylights", fr: "Fenêtres de toit", ar: "نوافذ سقفية", da: "سراجم فالسقف" }, { en: "Market on the doorstep", fr: "Le marché en bas", ar: "السوق عند الباب", da: "السوق قدام الباب" }, { en: "Washer in unit", fr: "Lave-linge dans l’appartement", ar: "غسالة داخل الشقة", da: "ماشينة الصابون فالدار" }, { en: "Available Nov 1", fr: "Disponible le 1er novembre", ar: "متاحة ابتداءً من فاتح نونبر", da: "خاوية من فاتح نونبر" }],
    costs: [["deposit", ONE_MONTH], ["utilities", 85]] },
];

export const PRIORITIES: [string, Tx][] = [
  ["walkable", { en: "Walk everywhere", fr: "Tout à pied", ar: "كل شيء مشيًا", da: "كلشي على رجليك" }],
  ["family", { en: "Room for a family", fr: "De la place pour une famille", ar: "مساحة لعائلة", da: "بلاصة لعائلة" }],
  ["garden", { en: "Outdoor space", fr: "Un extérieur", ar: "مساحة خارجية", da: "بلاصة برا" }],
  ["view", { en: "A view", fr: "Une vue", ar: "إطلالة", da: "منظر" }],
  ["character", { en: "Character", fr: "Du cachet", ar: "طابع أصيل", da: "فيها الروح" }],
  ["modern", { en: "Brand new", fr: "Tout neuf", ar: "جديد كليًا", da: "جديد جديد" }],
  ["commute", { en: "Quick commute", fr: "Trajet court", ar: "تنقل سريع", da: "الطريق قريبة" }],
];

const LOC: Record<Lang, string> = { en: "en-US", fr: "fr-FR", ar: "ar-u-nu-latn", da: "ar-MA-u-nu-latn" };
/** Dollars: « $645,000 », « 645 000 $ », kept left to right in Arabic; rents carry « /mo », « /mois », « شهريًا ». */
export const money = (n: number, deal?: Deal, l: Lang = "en") => {
  const rent = deal === "rent";
  if (l === "fr") return `${Math.round(n).toLocaleString("fr-FR")} $${rent ? "/mois" : ""}`;
  const s = `$${Math.round(n).toLocaleString("en-US")}`;
  if (l === "en") return `${s}${rent ? "/mo" : ""}`;
  return `${ltr(s)}${rent ? (l === "ar" ? " شهريًا" : " فالشهر") : ""}`;
};
export const short = (h: Home) => (h.deal === "rent" ? `$${(h.price / 1000).toFixed(1)}k` : h.price >= 1_000_000 ? `$${(h.price / 1_000_000).toFixed(2)}M` : `$${Math.round(h.price / 1000)}k`);
export const homeBySlug = (s: string) => HOMES.find((h) => h.slug === s);
export const areaByName = (n: string) => AREAS.find((a) => a.name === n)!;
export const agentById = (id: string) => AGENTS.find((a) => a.id === id)!;
/** Numbers and dates in the page's language, Western digits. */
export const num = (n: number, l: Lang, digits?: number) => n.toLocaleString(LOC[l], digits === undefined ? undefined : { minimumFractionDigits: digits, maximumFractionDigits: digits });
export const dateIn = (d: Date, l: Lang, o: Intl.DateTimeFormatOptions) => d.toLocaleDateString(LOC[l], o);
/** Floor area: « 1,240 sq ft » in English; metric elsewhere (« 115 m² », « 115 م² »). */
const SQM = 0.09290304;
export const floorArea = (sqft: number, l: Lang) => (l === "en" ? `${sqft.toLocaleString("en-US")} sq ft` : `${Math.round(sqft * SQM).toLocaleString(LOC[l])} ${l === "fr" ? "m²" : "م²"}`);
/** Price per unit of floor area: « $520 » per sq ft in English, per m² elsewhere. */
export const perFloor = (perSqft: number, l: Lang) => money(l === "en" ? perSqft : perSqft / SQM, undefined, l);
export const PER_FLOOR: Tx = { en: "per sq ft", fr: "le m²", ar: "للمتر المربع", da: "للمتر المربع" };
/** « 12 days », « 12 jours », « 12 يومًا », « 12 يوم ». */
export function daysTx(n: number): Tx {
  return {
    en: `${n} ${n === 1 ? "day" : "days"}`,
    fr: `${n} ${n === 1 ? "jour" : "jours"}`,
    ar: n === 1 ? "يوم واحد" : n === 2 ? "يومان" : n <= 10 ? `${n} أيام` : `${n} يومًا`,
    da: n === 1 ? "نهار واحد" : n === 2 ? "جوج أيام" : n <= 10 ? `${n} أيام` : `${n} يوم`,
  };
}
export const minTx = (n: number): Tx => ({ en: `${n} min`, fr: `${n} min`, ar: `${n} دقيقة`, da: `${n} دقيقة` });
/** « 2 bd · 2 ba · 1,240 sq ft » */
export function metaLine(h: Home, l: Lang) {
  const a = floorArea(h.sqft, l);
  return pick(l, { en: `${h.beds} bd · ${h.baths} ba · ${a}`, fr: `${h.beds} ch. · ${h.baths} sdb · ${a}`, ar: `غرف النوم ${h.beds} · الحمّامات ${h.baths} · ${a}`, da: `بيوت النعاس ${h.beds} · الحمامات ${h.baths} · ${a}` });
}
/** Shared by server pages and client components, so it lives here rather than in ui.tsx. */
export const TALK: Tx = { en: "Talk to an agent", fr: "Parler à un agent", ar: "تحدّث إلى وكيل", da: "هضر مع وكيل" };
export const DEAL: Record<Deal, Tx> = { buy: { en: "For sale", fr: "À vendre", ar: "للبيع", da: "للبيع" }, rent: { en: "For rent", fr: "À louer", ar: "للإيجار", da: "للكرا" } };
export const pct = (n: number, l: Lang, digits = 1) => { const s = n.toLocaleString(l === "fr" ? "fr-FR" : "en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits }); return l === "fr" ? `${s} %` : l === "en" ? `${s}%` : ltr(`${s}%`); };

export const COST_LABEL: Record<CostKey, Tx> = {
  hoa: { en: "HOA", fr: "Charges de copropriété", ar: "رسوم الملكية المشتركة", da: "مصاريف السانديك" },
  tax: { en: "Property tax", fr: "Taxe foncière", ar: "الضريبة العقارية", da: "الضريبة العقارية" },
  deposit: { en: "Deposit", fr: "Dépôt de garantie", ar: "الضمانة", da: "الضمانة" },
  utilities: { en: "Utilities", fr: "Charges (eau, énergie)", ar: "الخدمات (ماء وطاقة)", da: "الما والضو" },
};
export function costValue(k: CostKey, v: number | null, l: Lang) {
  const t = (x: Tx) => pick(l, x);
  if (v === null) return t({ en: "None", fr: "Aucune", ar: "لا شيء", da: "والو" });
  if (k === "deposit") return t({ en: "1 month", fr: "1 mois", ar: "شهر واحد", da: "شهر واحد" });
  const m = money(v, undefined, l);
  if (k === "tax") return t({ en: `${m}/yr`, fr: `${m}/an`, ar: `${m} سنويًا`, da: `${m} فالعام` });
  if (k === "utilities") return t({ en: `~${m}/mo`, fr: `~${m}/mois`, ar: `نحو ${m} شهريًا`, da: `تقريبا ${m} فالشهر` });
  return t({ en: `${m}/mo`, fr: `${m}/mois`, ar: `${m} شهريًا`, da: `${m} فالشهر` });
}
export const costText = (h: Home, k: CostKey, l: Lang) => { const c = h.costs.find((x) => x[0] === k); return c ? costValue(k, c[1], l) : ""; };

/** The firm's last six closings, newest first. `ago` is days before today so the register never looks stale. */
export const SALES = [
  { ago: 9, street: "Lock Street", area: "Canal Quarter", asked: 612000, sold: 631000, days: 9 },
  { ago: 16, street: "Linden Row", area: "Elm Park", asked: 795000, sold: 802000, days: 13 },
  { ago: 23, street: "River Walk", area: "Riverside", asked: 1050000, sold: 1034000, days: 27 },
  { ago: 28, street: "School Lane", area: "Station Hill", asked: 688000, sold: 701000, days: 11 },
  { ago: 37, street: "Mill Lane", area: "Canal Quarter", asked: 540000, sold: 556000, days: 8 },
  { ago: 43, street: "Juniper Court", area: "Elm Park", asked: 735000, sold: 742000, days: 16 },
];

/** Firm-wide figures quoted across the site. */
export const FIRM = { fee: 1.5, typicalFee: [5, 6] as [number, number], dom: 14, ratio: 101, rate: 6.4, taxRate: 1.1, insurance: 145 };

/** Monthly principal and interest on a loan. */
export function principalAndInterest(loan: number, ratePct = FIRM.rate, years = 30) {
  const i = ratePct / 100 / 12;
  const n = years * 12;
  return i === 0 ? loan / n : (loan * i) / (1 - Math.pow(1 + i, -n));
}

export const costOf = (h: Home, k: CostKey) => h.costs.find((c) => c[0] === k)?.[1] ?? 0;

/** What a home for sale costs each month with 20% down at today's rate, using the listing's own tax and HOA. */
export function monthlyCost(h: Home, downPct = 20) {
  const pi = principalAndInterest(h.price * (1 - downPct / 100));
  const tax = (costOf(h, "tax") ?? 0) / 12;
  const hoa = costOf(h, "hoa") ?? 0;
  return { pi, tax, hoa, total: pi + tax + hoa, down: h.price * downPct / 100 };
}

/** One honest sentence per priority tag: why a listing ranks for a buyer who picked it. */
export const WHY: Record<string, Tx> = {
  walkable: { en: "Shops, the market and a station are all inside a ten-minute walk.", fr: "Commerces, marché et gare : tout est à moins de dix minutes à pied.", ar: "المحلات والسوق ومحطة كلها على بعد أقل من عشر دقائق مشيًا.", da: "الحوانت، السوق والمحطة، كلشي أقل من عشر دقايق على رجليك." },
  character: { en: "Original fabric kept: brick, beams, steel or terrazzo, not a reproduction.", fr: "Matériaux d’origine conservés : brique, poutres, acier ou terrazzo, pas une copie.", ar: "عناصر أصلية محفوظة: طوب أو عوارض أو فولاذ أو تيرازو، لا تقليد.", da: "الحوايج الأصلية باقين: ياجور، خشب، حديد ولا تيرازو، ماشي تقليد." },
  family: { en: "Three bedrooms or more, and an A-rated school within walking distance.", fr: "Trois chambres ou plus, et une école notée A accessible à pied.", ar: "ثلاث غرف نوم أو أكثر، ومدرسة بتقييم A على مسافة مشي.", da: "تلاتة د البيوت ولا كثر، ومدرسة متنقطة A قريبة على رجليك." },
  garden: { en: "Private outdoor space you can actually sit in, on the title.", fr: "Un extérieur privatif où l’on peut vraiment s’asseoir, inscrit au titre.", ar: "مساحة خارجية خاصة يمكنك الجلوس فيها فعلًا، مسجّلة في عقد الملكية.", da: "بلاصة برا ديالك بوحدك تقدر تجلس فيها بصح، مكتوبة فالرسم." },
  view: { en: "An open view from the main room that a new building cannot take away.", fr: "Une vue dégagée depuis la pièce principale, qu’aucun nouvel immeuble ne peut boucher.", ar: "إطلالة مفتوحة من الغرفة الرئيسية لا يمكن لمبنى جديد أن يحجبها.", da: "منظر محلول من البيت الكبيرة، حتى عمارة جديدة ما تقدر تسدو." },
  modern: { en: "Built in the last ten years: low bills, a warranty, nothing to renovate.", fr: "Construit ces dix dernières années : factures basses, garantie, rien à rénover.", ar: "بُني خلال السنوات العشر الأخيرة: فواتير منخفضة، وضمان، ولا شيء يحتاج إلى تجديد.", da: "تبنا فعشر سنين اللخرين: الفاكتورات قلال، الضمانة، وما خاصو حتى إصلاح." },
  commute: { en: "Under fifteen minutes to the downtown loop, door to platform included.", fr: "Moins de quinze minutes jusqu’au centre, de la porte au quai compris.", ar: "أقل من خمس عشرة دقيقة إلى وسط المدينة، من الباب إلى الرصيف.", da: "أقل من خمستاش دقيقة لوسط المدينة، من الباب حتى للقاي." },
};
export const priorityLabel = (k: string): Tx => PRIORITIES.find((p) => p[0] === k)?.[1] ?? { en: k, fr: k, ar: k };

/**
 * Photography beyond the listing photos. Street scenes (canal, elm, riverside, station) and agent portraits
 * (maya, tom, ines) live in /public/img/northgate; each flag switches its set on across the site.
 */
export const PHOTOS = { streets: true, portraits: true };
export const portraitSrc = (a: Agent) => `/img/northgate/${a.id}.webp`;

/** The picture that stands for a quarter: its street scene when there is one, otherwise one of its listings. */
export function areaPhoto(a: Area, sort: "newest" | "oldest" = "oldest") {
  if (PHOTOS.streets) return { src: `/img/northgate/${a.street.file}.webp`, alt: a.street.alt, caption: a.street.caption as Tx | null, home: null as Home | null };
  const h = HOMES.filter((x) => x.area === a.name).sort((x, y) => (sort === "oldest" ? y.days - x.days : x.days - y.days))[0];
  return { src: `/img/northgate/${h.id}.webp`, alt: { en: `${h.title.en}, ${a.name}`, fr: `${h.title.fr}, ${a.name}`, ar: `${h.title.ar}، ${a.name}`, da: `${h.title.da ?? h.title.ar}، ${a.name}` } as Tx, caption: null as Tx | null, home: h as Home | null };
}
