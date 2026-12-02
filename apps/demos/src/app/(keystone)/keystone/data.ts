import { ltr, type I18n, type Tx } from "@/kit/i18n/core";

export const BASE = "/keystone";
export const ADDRESS = "48 Brickyard Lane, Denver, CO 80216";
export const STREET = "48 Brickyard Lane";
export const PHONE = "(720) 555-0117";
export const EMAIL = "estimates@keystone.example";

/* ---------- numbers in each language ---------- */
/** Whole dollars: "$61,400". In Arabic and Darija the amount keeps its English form, isolated left to right. */
export const usd = (i: I18n, n: number) => i.money(Math.round(n), "USD", { minimumFractionDigits: 0, maximumFractionDigits: 0 });
/** Dollars to the nearest hundred, for estimates. */
export const money = (i: I18n, n: number) => usd(i, Math.round(n / 100) * 100);
/** "+$1,150" or "−$900", kept in one piece inside Arabic text. */
export const signed = (i: I18n, n: number, f: (i: I18n, n: number) => string = money) => {
  // One isolate around sign and amount; nested isolates can let the sign drift to the far side in Chrome.
  const s = `${n < 0 ? "−" : "+"}${f(i, Math.abs(n)).replace(/[\u2066-\u2069]/g, "")}`;
  return i.rtl ? ltr(s) : s;
};
/** "$58,000 to $64,000". */
export const range = (i: I18n, a: string, b: string) => i.t({ en: `${a} to ${b}`, fr: `${a} à ${b}`, ar: `من ${a} إلى ${b}`, da: `من ${a} حتى ${b}` });
/** A number with its unit: "210 sq ft". */
export const sqft = (i: I18n, n: number) => i.t({ en: `${n} sq ft`, fr: `${i.num(n)} pi²`, ar: `${n} قدم مربع`, da: `${n} قدم مربع` });
/** "6 weeks", with the Arabic plural rules. */
export const weeks = (i: I18n, n: number) => i.t({
  en: n === 1 ? "1 week" : `${n} weeks`,
  fr: n === 1 ? "1 semaine" : `${n} semaines`,
  ar: n === 1 ? "أسبوع واحد" : n === 2 ? "أسبوعين" : n <= 10 ? `${n} أسابيع` : `${n} أسبوعًا`,
  da: n === 1 ? "سيمانة وحدة" : n === 2 ? "جوج سيمانات" : n <= 10 ? `${n} سيمانات` : `${n} سيمانة`,
});
/** "about 6 weeks on site". */
export const aboutWeeks = (i: I18n, n: number) => i.t({ en: `about ${weeks(i, n)} on site`, fr: `environ ${weeks(i, n)} de chantier`, ar: `نحو ${weeks(i, n)} في الموقع`, da: `تقريبا ${weeks(i, n)} ف الشانطي` });
/** The change between two figures as a percentage: "1.9%". */
export const pct = (i: I18n, a: number, b: number) => {
  const v = a === b ? 0 : (a - b) / b;
  const s = i.num(v, { style: "percent", minimumFractionDigits: 1, maximumFractionDigits: 1 }).replace(/[‎‏؜]/g, "");
  return i.rtl ? ltr(s) : s;
};
/** "+1.9%". */
export const plusPct = (i: I18n, a: number, b: number) => (i.rtl ? ltr(`+${pct(i, a, b).replace(/[\u2066-\u2069]/g, "")}`) : `+${pct(i, a, b)}`);
/** "Job 01". */
export const pad = (n: number) => String(n).padStart(2, "0");

/* ---------- words used across pages ---------- */
export const W = {
  home: { en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" },
  services: { en: "Services", fr: "Services", ar: "الخدمات", da: "الخدمات" },
  projects: { en: "Projects", fr: "Réalisations", ar: "المشاريع", da: "المشاريع" },
  process: { en: "How we work", fr: "Notre méthode", ar: "طريقة عملنا", da: "كيفاش كنخدمو" },
  about: { en: "About", fr: "À propos", ar: "من نحن", da: "شكون حنا" },
  contact: { en: "Contact", fr: "Contact", ar: "تواصل معنا", da: "تواصل معانا" },
  estimate: { en: "Instant estimate", fr: "Estimation immédiate", ar: "تقدير فوري", da: "تقدير دغيا" },
  getEstimate: { en: "Get an estimate", fr: "Obtenir une estimation", ar: "احصل على تقدير", da: "خود تقدير" },
  mine: { en: "My projects", fr: "Mes projets", ar: "مشاريعي", da: "المشاريع ديالي" },
  bookVisit: { en: "Book a free site visit", fr: "Réserver une visite gratuite", ar: "احجز زيارة ميدانية مجانية", da: "حجز زيارة بلاش للدار" },
  siteVisit: { en: "Site visit", fr: "Visite technique", ar: "الزيارة الميدانية", da: "الزيارة" },
  allProjects: { en: "All projects", fr: "Toutes les réalisations", ar: "كل المشاريع", da: "كاع المشاريع" },
  questions: { en: "Questions", fr: "Questions", ar: "أسئلة", da: "أسئلة" },
  quoted: { en: "Quoted", fr: "Devis", ar: "عرض السعر", da: "الدوفي" },
  final: { en: "Final", fr: "Final", ar: "النهائي", da: "النهائي" },
  onSite: { en: "On site", fr: "Chantier", ar: "في الموقع", da: "ف الشانطي" },
  size: { en: "Size", fr: "Surface", ar: "المساحة", da: "المساحة" },
  finish: { en: "Finish", fr: "Finition", ar: "التشطيب", da: "الفينيسيون" },
  room: { en: "Room", fr: "Pièce", ar: "الغرفة", da: "البيت" },
  area: { en: "Area", fr: "Quartier", ar: "الحي", da: "الحومة" },
  fixedQuote: { en: "Fixed quote", fr: "Devis ferme", ar: "عرض سعر ثابت", da: "دوفي ثابت" },
  finalInvoice: { en: "Final invoice", fr: "Facture finale", ar: "الفاتورة النهائية", da: "الفاتورة الأخيرة" },
  change01: { en: "Change order 01, signed", fr: "Avenant 01, signé", ar: "أمر التغيير 01، موقَّع", da: "ورقة التبديل 01، مسيني" },
  changeOrders: { en: "Change orders", fr: "Avenants", ar: "أوامر التغيير", da: "أوراق التبديل" },
  bandKey: { en: "The grey band is the online estimate, the line is the fixed quote, the dot is the final invoice.", fr: "La bande grise est l’estimation en ligne, le trait le devis ferme, le point la facture finale.", ar: "الشريط الرمادي هو التقدير على الإنترنت، والخط هو عرض السعر الثابت، والنقطة هي الفاتورة النهائية.", da: "الشريط الرمادي هو التقدير ديال الأنترنيت، الخط هو الدوفي الثابت، والنقطة هي الفاتورة الأخيرة." },
  finished: { en: "finished", fr: "terminé", ar: "بعد الإنجاز", da: "من بعد الخدمة" },
} satisfies Record<string, Tx>;

/** Arrows that point the way the page reads. */
export const arrow = (i: I18n) => (i.rtl ? "←" : "→");

/* ---------- the four kinds of job ---------- */
export type Kind = "kitchen" | "bath" | "basement" | "deck";
type KindInfo = { name: Tx; short: Tx; intro: Tx; includes: Tx[]; extras: [string, Tx, number][]; permits: Tx; faqs: [Tx, Tx][]; slug: string; base: number; min: number; max: number; weeks: number; img: string };
export const KINDS: Record<Kind, KindInfo> = {
  kitchen: {
    slug: "kitchen-remodeling", base: 165, min: 80, max: 400, weeks: 6, img: "kitchen",
    name: { en: "Kitchen", fr: "Cuisine", ar: "المطبخ", da: "الكوزينة" },
    short: { en: "Layouts that work, cabinets that last, and a firm price before we start.", fr: "Des plans qui fonctionnent, des meubles qui durent et un prix ferme avant de commencer.", ar: "تصاميم عملية، وخزائن تدوم، وسعر ثابت قبل أن نبدأ.", da: "تصميم كيخدم، نماليات كيدومو، وثمن ثابت قبل ما نبداو." },
    intro: { en: "From a refresh of cabinets and counters to taking out a wall and moving the sink, we handle the design, permits, trades and cleanup, with one project manager and one fixed price.", fr: "Du simple rafraîchissement des meubles et plans de travail à la démolition d’un mur avec déplacement de l’évier, nous gérons la conception, les permis, les corps de métier et le nettoyage, avec un seul chef de projet et un prix ferme.", ar: "من تجديد الخزائن وأسطح العمل إلى إزالة جدار ونقل المغسلة، نتولّى التصميم والتصاريح والحِرف والتنظيف، مع مدير مشروع واحد وسعر ثابت واحد.", da: "من تجديد النماليات والكونطوار حتى لهدان شي حيط وتبديل البلاصة ديال المغسلة، حنا اللي كنتكلفو بالتصميم، الرخص، الصنايعية والتنقية، مع مسؤول واحد على المشروع وثمن واحد ثابت." },
    includes: [
      { en: "Design and 3D layout", fr: "Conception et plan 3D", ar: "التصميم والمخطط ثلاثي الأبعاد", da: "التصميم والبلان 3D" },
      { en: "Demolition and disposal", fr: "Démolition et évacuation", ar: "الهدم والتخلص من المخلفات", da: "الهدان وتحياد الردم" },
      { en: "Cabinets, counters and backsplash", fr: "Meubles, plans de travail et crédence", ar: "الخزائن وأسطح العمل وبلاط الجدار", da: "النماليات، الكونطوار والزليج ديال الحيط" },
      { en: "Plumbing, electrical and lighting", fr: "Plomberie, électricité et éclairage", ar: "السباكة والكهرباء والإنارة", da: "الپلومبري، الضو والإنارة" },
      { en: "Flooring and paint", fr: "Sols et peinture", ar: "الأرضيات والطلاء", da: "الأرضية والصباغة" },
      { en: "Appliance install", fr: "Pose de l’électroménager", ar: "تركيب الأجهزة", da: "تركيب الآلات ديال الكوزينة" },
    ],
    extras: [
      ["move", { en: "Move plumbing or gas", fr: "Déplacer la plomberie ou le gaz", ar: "نقل السباكة أو الغاز", da: "تبديل البلاصة ديال الما ولا الغاز" }, 4800],
      ["wall", { en: "Remove a wall", fr: "Supprimer un mur", ar: "إزالة جدار", da: "هدان حيط" }, 7500],
      ["floor", { en: "New flooring", fr: "Nouveau sol", ar: "أرضية جديدة", da: "أرضية جديدة" }, 3200],
    ],
    permits: { en: "Most kitchen remodels in Denver need building, electrical and plumbing permits. We pull them, schedule every inspection and meet the inspector.", fr: "La plupart des rénovations de cuisine à Denver exigent des permis de construire, d’électricité et de plomberie. Nous les obtenons, planifions chaque inspection et recevons l’inspecteur.", ar: "تحتاج معظم أعمال تجديد المطابخ في دنفر إلى تصاريح بناء وكهرباء وسباكة. نستخرجها ونحدد مواعيد كل الفحوص ونستقبل المفتش.", da: "أغلب الخدمات ديال الكوزينة ف دنڤر خاصهم رخص ديال البني، الضو والپلومبري. حنا اللي كنخرجوهم، كنحددو كاع المراقبات وكنستقبلو المراقب." },
    faqs: [
      [{ en: "Can we still use the kitchen during the work?", fr: "Pourrons-nous utiliser la cuisine pendant les travaux ?", ar: "هل يمكننا استخدام المطبخ أثناء العمل؟", da: "واش نقدرو نخدمو بالكوزينة وقت الخدمة؟" },
        { en: "Not for most of it. We set up a temporary kitchen with your fridge and a counter elsewhere in the house for the six or so weeks we're working.", fr: "Pas pendant la plus grande partie. Nous installons une cuisine provisoire avec votre réfrigérateur et un plan de travail ailleurs dans la maison pendant les six semaines environ du chantier.", ar: "ليس في معظم الوقت. نجهّز مطبخًا مؤقتًا بثلاجتك وسطح عمل في مكان آخر من البيت طوال الأسابيع الستة تقريبًا التي نعمل فيها.", da: "لا، أغلب الوقت لا. كنوجدو كوزينة مؤقتة فيها التلاجة ديالك وكونطوار ف شي بلاصة أخرى ف الدار طول الستة سيمانات تقريبا اللي كنخدمو فيهم." }],
      [{ en: "How far in advance should we book?", fr: "Combien de temps à l’avance faut-il réserver ?", ar: "قبل كم من الوقت يجب أن نحجز؟", da: "شحال قبل خاصنا نحجزو؟" },
        { en: "We're usually booking six to eight weeks ahead. Cabinet lead times add another four to six weeks, which we order during design.", fr: "Nous réservons en général six à huit semaines à l’avance. Les délais des meubles ajoutent quatre à six semaines, d’où leur commande pendant la conception.", ar: "نحجز عادةً قبل ستة إلى ثمانية أسابيع. وتضيف مدة تسليم الخزائن أربعة إلى ستة أسابيع أخرى، لذا نطلبها أثناء التصميم.", da: "غالبا كنحجزو قبل بستة حتى لتمنية سيمانات. والنماليات كيزيدو ربعة حتى لستة سيمانات باش يوصلو، داكشي علاش كنطلبوهم وقت التصميم." }],
    ],
  },
  bath: {
    slug: "bathroom-remodeling", base: 290, min: 35, max: 150, weeks: 3, img: "bath",
    name: { en: "Bathroom", fr: "Salle de bains", ar: "الحمّام", da: "الحمّام" },
    short: { en: "Curbless showers, heated floors and tile done properly behind the walls.", fr: "Douches à l’italienne, sols chauffants et carrelage bien fait, jusque derrière les murs.", ar: "دُشّ بلا عتبة، وأرضيات مدفأة، وبلاط منفّذ كما يجب حتى خلف الجدران.", da: "دوش بلا عتبة، أرضية سخونة وزليج مخدوم مزيان حتى من مور الحيوط." },
    intro: { en: "Bathrooms are small rooms with a lot packed in. We waterproof every wet area to manufacturer spec, run new supply lines where the old ones are tired, and finish with tile work we're proud to show.", fr: "Une salle de bains est une petite pièce où tout se concentre. Nous étanchéifions chaque zone humide selon les prescriptions du fabricant, remplaçons les arrivées d’eau fatiguées et terminons par un carrelage que nous sommes fiers de montrer.", ar: "الحمّامات غرف صغيرة تجتمع فيها أشياء كثيرة. نعزل كل منطقة رطبة وفق مواصفات الشركة المصنّعة، ونمدّ أنابيب تغذية جديدة حيث تكون القديمة متهالكة، ونختم ببلاط نفخر بعرضه.", da: "الحمّام بيت صغير وفيه بزاف ديال الحوايج. كنعزلو كل بلاصة فيها الما كيفما كيقول المصنع، كنبدلو الجعابات القدام اللي عياو، وكنساليو بزليج كنفتخرو بيه." },
    includes: [
      { en: "Demolition to the studs", fr: "Démolition jusqu’à l’ossature", ar: "الهدم حتى الهيكل", da: "الهدان حتى للهيكل" },
      { en: "Waterproofing and new subfloor", fr: "Étanchéité et nouveau support de sol", ar: "العزل المائي وأرضية أساس جديدة", da: "العزل ديال الما وأرضية جديدة من التحت" },
      { en: "Plumbing and ventilation", fr: "Plomberie et ventilation", ar: "السباكة والتهوية", da: "الپلومبري والتهوية" },
      { en: "Tile, vanity and fixtures", fr: "Carrelage, meuble vasque et robinetterie", ar: "البلاط وخزانة المغسلة والتجهيزات", da: "الزليج، المغسلة والروبينيات" },
      { en: "Lighting and electrical", fr: "Éclairage et électricité", ar: "الإنارة والكهرباء", da: "الإنارة والضو" },
      { en: "Paint and final clean", fr: "Peinture et nettoyage final", ar: "الطلاء والتنظيف النهائي", da: "الصباغة والتنقية الأخيرة" },
    ],
    extras: [
      ["shower", { en: "Curbless walk-in shower", fr: "Douche à l’italienne", ar: "دُشّ مفتوح بلا عتبة", da: "دوش مفتوح بلا عتبة" }, 3900],
      ["heat", { en: "Heated floors", fr: "Sol chauffant", ar: "أرضيات مدفأة", da: "أرضية سخونة" }, 1800],
      ["vanity", { en: "Double vanity", fr: "Double vasque", ar: "مغسلة مزدوجة", da: "جوج مغاسل" }, 1400],
    ],
    permits: { en: "Moving fixtures or adding circuits needs a permit. Straight replacements often don't; we tell you which applies at the site visit.", fr: "Déplacer des équipements ou ajouter des circuits exige un permis. Un simple remplacement, souvent non ; nous vous disons ce qui s’applique lors de la visite.", ar: "نقل التجهيزات أو إضافة دوائر كهربائية يحتاج إلى تصريح. أما الاستبدال المباشر فغالبًا لا؛ ونخبرك بما ينطبق عليك في الزيارة الميدانية.", da: "إلا بدلتي البلاصة ديال شي حاجة ولا زدتي الضو، خاصك رخصة. التبديل نيشان غالبا لا؛ وكنقولو ليك شنو كيخصك ف الزيارة." },
    faqs: [
      [{ en: "How long will we be without the bathroom?", fr: "Combien de temps serons-nous privés de salle de bains ?", ar: "كم من الوقت سنبقى دون حمّام؟", da: "شحال غادي نبقاو بلا حمّام؟" },
        { en: "About three weeks for a full remodel. If it's your only bathroom, we plan the work so the toilet is out of action for as few days as possible.", fr: "Environ trois semaines pour une rénovation complète. Si c’est votre seule salle de bains, nous organisons les travaux pour que les toilettes soient hors service le moins de jours possible.", ar: "نحو ثلاثة أسابيع للتجديد الكامل. وإن كان حمّامك الوحيد، نخطط العمل بحيث يتعطل المرحاض أقل عدد ممكن من الأيام.", da: "تقريبا تلت سيمانات للخدمة كاملة. إلا كان هو الحمّام الوحيد، كنوجدو الخدمة باش بيت الما يبقى مسدود أقل عدد ديال الأيام." }],
      [{ en: "Do you do accessible bathrooms?", fr: "Faites-vous des salles de bains accessibles ?", ar: "هل تنفّذون حمّامات مهيأة لذوي الإعاقة؟", da: "واش كديرو حمّامات مجهزين لذوي الإعاقة؟" },
        { en: "Yes: curbless showers, grab-bar blocking, comfort-height toilets and wider doors. Ask about it at the site visit.", fr: "Oui : douches de plain-pied, renforts pour barres d’appui, WC surélevés et portes plus larges. Parlez-en lors de la visite.", ar: "نعم: دُشّ بلا عتبة، وتدعيم لمقابض الإمساك، ومراحيض بارتفاع مريح، وأبواب أعرض. اسأل عن ذلك في الزيارة الميدانية.", da: "إيه: دوش بلا عتبة، تقوية ديال المقابض، طواليط عالية شوية وبيبان عراض. سول عليها ف الزيارة." }],
    ],
  },
  basement: {
    slug: "basement-finishing", base: 62, min: 300, max: 1500, weeks: 7, img: "basement",
    name: { en: "Basement finish", fr: "Aménagement de sous-sol", ar: "تشطيب القبو", da: "تجهيز الكاڤ" },
    short: { en: "Turn the space under your feet into bedrooms, a family room or a suite.", fr: "Transformez l’espace sous vos pieds en chambres, en salle familiale ou en suite.", ar: "حوّل المساحة التي تحت قدميك إلى غرف نوم أو غرفة للعائلة أو جناح مستقل.", da: "رجّع البلاصة اللي تحت رجليك بيوت نعاس، صالون للعائلة ولا سويت." },
    intro: { en: "A finished basement is often the best-value space in a Denver house. We frame, insulate and finish to code, add egress where bedrooms need it, and keep moisture where it belongs: outside.", fr: "Un sous-sol aménagé est souvent l’espace le plus rentable d’une maison à Denver. Nous montons l’ossature, isolons et finissons selon les normes, ajoutons les sorties de secours là où les chambres l’exigent, et gardons l’humidité là où elle doit être : dehors.", ar: "غالبًا ما يكون القبو المشطَّب أعلى المساحات قيمةً في بيوت دنفر. نبني الهيكل ونعزله ونشطّبه وفق الكود، ونضيف مخارج الطوارئ حيث تحتاجها غرف النوم، ونُبقي الرطوبة حيث يجب أن تكون: في الخارج.", da: "الكاڤ المجهز غالبا هو البلاصة اللي كتسوا كثر ف ديور دنڤر. كنبنيو الهيكل، كنعزلو وكنساليو كيفما كيقول القانون، كنزيدو منفذ للخروج فين كيخصو بيوت النعاس، وكنخليو الرطوبة فين خاصها تكون: برا." },
    includes: [
      { en: "Moisture check and framing", fr: "Contrôle de l’humidité et ossature", ar: "فحص الرطوبة وبناء الهيكل", da: "فحص الرطوبة والهيكل" },
      { en: "Insulation and drywall", fr: "Isolation et plaques de plâtre", ar: "العزل والألواح الجبسية", da: "العزل والبلاكو" },
      { en: "Electrical, lighting and HVAC runs", fr: "Électricité, éclairage et gaines CVC", ar: "الكهرباء والإنارة وقنوات التدفئة والتهوية", da: "الضو، الإنارة والقنوات ديال التسخين والتهوية" },
      { en: "Flooring, doors and trim", fr: "Sols, portes et moulures", ar: "الأرضيات والأبواب والحواف", da: "الأرضية، البيبان والبوردورات" },
      { en: "Paint and finishing", fr: "Peinture et finitions", ar: "الطلاء والتشطيبات", da: "الصباغة والفينيسيون" },
      { en: "Permits and inspections", fr: "Permis et inspections", ar: "التصاريح والفحوص", da: "الرخص والمراقبة" },
    ],
    extras: [
      ["egress", { en: "Egress window", fr: "Fenêtre d’évacuation", ar: "نافذة طوارئ", da: "شرجم ديال الخروج" }, 4200],
      ["bath", { en: "Add a bathroom", fr: "Ajouter une salle de bains", ar: "إضافة حمّام", da: "زيد حمّام" }, 14000],
      ["bar", { en: "Wet bar", fr: "Bar avec évier", ar: "ركن مشروبات بمغسلة", da: "كونطوار بمغسلة" }, 6200],
    ],
    permits: { en: "Basement finishes always need a building permit in Denver. Any bedroom needs an egress window that meets code; we design and install it.", fr: "Aménager un sous-sol exige toujours un permis de construire à Denver. Toute chambre doit avoir une fenêtre d’évacuation conforme ; nous la concevons et la posons.", ar: "يحتاج تشطيب القبو دائمًا إلى تصريح بناء في دنفر. وكل غرفة نوم تحتاج إلى نافذة طوارئ مطابقة للكود؛ نصمّمها ونركّبها.", da: "تجهيز الكاڤ ديما خاصو رخصة ديال البني ف دنڤر. وكل بيت نعاس خاصو شرجم ديال الخروج كيفما كيقول القانون؛ حنا اللي كنصممو وكنركبو." },
    faqs: [
      [{ en: "Our basement has been damp. Can you still finish it?", fr: "Notre sous-sol a été humide. Pouvez-vous quand même l’aménager ?", ar: "قبونا كان رطبًا. هل يمكنكم تشطيبه رغم ذلك؟", da: "الكاڤ ديالنا كان فيه الرطوبة. واش تقدرو تجهزوه؟" },
        { en: "We find out why first. Often it's grading or gutters outside, which is cheaper to fix than you'd think. We don't finish over a wet problem.", fr: "Nous cherchons d’abord la cause. C’est souvent la pente du terrain ou les gouttières, moins cher à corriger qu’on ne le pense. Nous n’aménageons jamais par-dessus un problème d’eau.", ar: "نبحث عن السبب أولًا. كثيرًا ما يكون ميلان الأرض أو المزاريب في الخارج، وإصلاحه أرخص مما تظن. لا نشطّب فوق مشكلة رطوبة.", da: "كنقلبو على السبة هي اللولة. بزاف ديال المرات كتكون الميلة ديال الأرض ولا الجعابات ديال الشتا برا، وتصليحها رخيص كثر مما كتظن. ما كنجهزوش فوق مشكل ديال الما." }],
      [{ en: "Does a finished basement add value?", fr: "Un sous-sol aménagé ajoute-t-il de la valeur ?", ar: "هل يرفع القبو المشطَّب قيمة البيت؟", da: "واش الكاڤ المجهز كيزيد ف القيمة ديال الدار؟" },
        { en: "Usually, especially with a bedroom and bathroom. We can't promise a figure, but we can tell you what local buyers expect to see.", fr: "En général, surtout avec une chambre et une salle de bains. Nous ne pouvons pas promettre de chiffre, mais nous pouvons vous dire ce que les acheteurs du quartier s’attendent à trouver.", ar: "عادةً نعم، خاصة مع غرفة نوم وحمّام. لا نستطيع أن نعد برقم، لكن يمكننا أن نخبرك بما يتوقع المشترون المحليون أن يجدوه.", da: "غالبا إيه، خصوصا إلا فيه بيت نعاس وحمّام. ما نقدروش نوعدوك برقم، ولكن نقدرو نقولو ليك شنو كيتسناو يلقاو اللي كيشريو ف الحومة." }],
    ],
  },
  deck: {
    slug: "decks-and-patios", base: 48, min: 120, max: 600, weeks: 2, img: "deck",
    name: { en: "Deck", fr: "Terrasse", ar: "الشرفة الخشبية", da: "التيراس" },
    short: { en: "Composite or hardwood decks, pergolas and lighting for long Colorado evenings.", fr: "Terrasses en composite ou en bois exotique, pergolas et éclairage pour les longues soirées du Colorado.", ar: "شرفات من الألواح المركّبة أو الخشب الصلب، وعرائش وإنارة لأمسيات كولورادو الطويلة.", da: "تيراسات ديال الكومپوزيت ولا الخشب القاصح، عريشات وإنارة للعشيات الطويلة ديال كولورادو." },
    intro: { en: "We build decks to last through Denver winters: proper footings below the frost line, hidden fasteners and composite boards that won't splinter, with railings and lighting planned in from the start.", fr: "Nous construisons des terrasses qui résistent aux hivers de Denver : de vraies fondations sous la ligne de gel, des fixations invisibles et des lames composites qui ne s’écaillent pas, avec garde-corps et éclairage prévus dès le départ.", ar: "نبني شرفات تصمد أمام شتاء دنفر: أساسات صحيحة تحت خط التجمّد، ومثبّتات مخفية، وألواح مركّبة لا تتشظّى، مع درابزين وإنارة مخططة منذ البداية.", da: "كنبنيو تيراسات كيصبرو لبرد دنڤر: فونداسيون مزيانة تحت الخط ديال الجليد، مسامر مخبيين ولوحات ديال الكومپوزيت ما كيتشققوش، والدرابزين والإنارة مخططين من اللول." },
    includes: [
      { en: "Design and permit drawings", fr: "Conception et plans pour le permis", ar: "التصميم ورسومات التصريح", da: "التصميم والبلانات ديال الرخصة" },
      { en: "Footings and framing", fr: "Fondations et structure", ar: "الأساسات والهيكل", da: "الفونداسيون والهيكل" },
      { en: "Decking and railings", fr: "Lames et garde-corps", ar: "الألواح والدرابزين", da: "اللوحات والدرابزين" },
      { en: "Stairs and landings", fr: "Escaliers et paliers", ar: "الدرج والمنبسطات", da: "الدروج والبلايص ديال الوقوف" },
      { en: "Lighting rough-in", fr: "Pré-câblage de l’éclairage", ar: "تمديدات الإنارة", da: "التمديدات ديال الإنارة" },
      { en: "Cleanup and haul-away", fr: "Nettoyage et évacuation", ar: "التنظيف ونقل المخلفات", da: "التنقية وتحياد الردم" },
    ],
    extras: [
      ["rail", { en: "Cable railing", fr: "Garde-corps à câbles", ar: "درابزين بالكابلات", da: "درابزين بالكابلات" }, 2600],
      ["light", { en: "Step lighting", fr: "Éclairage des marches", ar: "إنارة الدرجات", da: "الضو ديال الدروج" }, 900],
      ["roof", { en: "Pergola", fr: "Pergola", ar: "عريشة", da: "عريشة" }, 5400],
    ],
    permits: { en: "Decks over 30 inches high or attached to the house need a permit. We handle the drawings and inspections.", fr: "Les terrasses de plus de 30 pouces de haut ou attenantes à la maison exigent un permis. Nous nous occupons des plans et des inspections.", ar: "تحتاج الشرفات التي يزيد ارتفاعها على 30 بوصة أو المتصلة بالبيت إلى تصريح. نتولّى الرسومات والفحوص.", da: "التيراسات اللي فايتين 30 پوس ف العلو ولا لاصقين ف الدار خاصهم رخصة. حنا اللي كنتكلفو بالبلانات والمراقبة." },
    faqs: [
      [{ en: "Composite or wood?", fr: "Composite ou bois ?", ar: "ألواح مركّبة أم خشب؟", da: "كومپوزيت ولا خشب؟" },
        { en: "Composite costs more up front but needs almost no maintenance. Hardwoods look beautiful and need oiling every year or two. We'll show you both at the site visit.", fr: "Le composite coûte plus cher au départ mais ne demande presque aucun entretien. Les bois exotiques sont superbes et doivent être huilés tous les ans ou tous les deux ans. Nous vous montrerons les deux lors de la visite.", ar: "الألواح المركّبة أغلى في البداية لكنها لا تحتاج تقريبًا إلى صيانة. أما الخشب الصلب فجميل المظهر ويحتاج إلى تزييت كل سنة أو سنتين. سنريك الاثنين في الزيارة الميدانية.", da: "الكومپوزيت غالي ف اللول ولكن تقريبا ما كيبغي حتى صيانة. الخشب القاصح زوين وخاصو الزيت كل عام ولا عامين. غادي نوريوك بجوج ف الزيارة." }],
      [{ en: "When is the best time to build?", fr: "Quel est le meilleur moment pour construire ?", ar: "ما أفضل وقت للبناء؟", da: "إمتى أحسن وقت باش نبنيو؟" },
        { en: "We build from March to November. Booking in winter gets you the first slots in spring.", fr: "Nous construisons de mars à novembre. Réserver en hiver vous assure les premiers créneaux du printemps.", ar: "نبني من مارس إلى نوفمبر. والحجز في الشتاء يمنحك أول المواعيد في الربيع.", da: "كنبنيو من مارس حتى لنونبر. إلا حجزتي ف الشتا، كتاخد أول البلايص ف الربيع." }],
    ],
  },
};
export const KIND_LIST = Object.keys(KINDS) as Kind[];
/** The room as it reads inside a sentence: "your kitchen". */
export const ROOM_WORD: Record<Kind, Tx> = {
  kitchen: { en: "kitchen", fr: "cuisine", ar: "مطبخك", da: "الكوزينة ديالك" },
  bath: { en: "bathroom", fr: "salle de bains", ar: "حمّامك", da: "الحمّام ديالك" },
  basement: { en: "basement", fr: "sous-sol", ar: "قبوك", da: "الكاڤ ديالك" },
  deck: { en: "deck", fr: "terrasse", ar: "شرفتك", da: "التيراس ديالك" },
};
/** The room on its own, without "your": "a kitchen". */
export const ROOM_PLAIN: Record<Kind, Tx> = {
  kitchen: { en: "kitchen", fr: "cuisine", ar: "مطبخ", da: "كوزينة" },
  bath: { en: "bathroom", fr: "salle de bains", ar: "حمّام", da: "حمّام" },
  basement: { en: "basement", fr: "sous-sol", ar: "قبو", da: "كاڤ" },
  deck: { en: "deck", fr: "terrasse", ar: "شرفة", da: "تيراس" },
};
/** Short names for the room buttons: "Basement" rather than "Basement finish". */
export const KIND_SHORT: Record<Kind, Tx> = {
  kitchen: KINDS.kitchen.name, bath: KINDS.bath.name, deck: KINDS.deck.name,
  basement: { en: "Basement", fr: "Sous-sol", ar: "القبو", da: "الكاڤ" },
};
/** The size most jobs of a kind come in at, to the nearest 5 sq ft. */
export const typical = (k: Kind) => Math.round((KINDS[k].min + KINDS[k].max) / 3 / 5) * 5;
export const kindBySlug = (s: string) => KIND_LIST.find((k) => KINDS[k].slug === s);

export const FINISH = [
  { id: "std", mult: 1, name: { en: "Standard", fr: "Standard", ar: "عادي", da: "ستاندار" }, note: { en: "Stock cabinets, laminate or LVP, builder-grade fixtures", fr: "Meubles de série, stratifié ou vinyle, équipements d’entrée de gamme", ar: "خزائن جاهزة، وأرضيات رقائقية أو فينيل، وتجهيزات قياسية", da: "نماليات واجدين، پاركي ستراتيفيي ولا ڤينيل، ولوازم عاديين" } },
  { id: "pre", mult: 1.45, name: { en: "Premium", fr: "Premium", ar: "ممتاز", da: "پريميوم" }, note: { en: "Semi-custom cabinets, quartz, tile, mid-range fixtures", fr: "Meubles semi-sur-mesure, quartz, carrelage, équipements milieu de gamme", ar: "خزائن شبه مفصّلة، وكوارتز، وبلاط، وتجهيزات متوسطة الفئة", da: "نماليات نص على القياس، كوارتز، زليج ولوازم متوسطين" } },
  { id: "lux", mult: 2.1, name: { en: "Luxury", fr: "Luxe", ar: "فاخر", da: "لوكس" }, note: { en: "Custom millwork, natural stone, designer fixtures", fr: "Menuiserie sur mesure, pierre naturelle, équipements design", ar: "نجارة مفصّلة، وحجر طبيعي، وتجهيزات من مصممين", da: "منجورة على القياس، حجر طبيعي ولوازم ديال المصممين" } },
] as const;
export type FinishId = (typeof FINISH)[number]["id"];
export const finishById = (id: FinishId) => FINISH.find((f) => f.id === id)!;
/** "Premium finish". */
export const finishWord = (i: I18n, id: FinishId) => { const n = i.t(finishById(id).name); return i.t({ en: `${n} finish`, fr: `finition ${n}`, ar: `تشطيب ${n}`, da: `فينيسيون ${n}` }); };

export const PARTS: [Tx, number][] = [
  [{ en: "Materials", fr: "Matériaux", ar: "المواد", da: "الماطيريال" }, 0.42],
  [{ en: "Labour", fr: "Main-d’œuvre", ar: "اليد العاملة", da: "اليد العاملة" }, 0.46],
  [{ en: "Permits & disposal", fr: "Permis et évacuation", ar: "التصاريح والتخلص من المخلفات", da: "الرخص وتحياد الردم" }, 0.06],
  [{ en: "Project management", fr: "Gestion de projet", ar: "إدارة المشروع", da: "تسيير المشروع" }, 0.06],
];

export function estimate(kind: Kind, size: number, finish: FinishId, extras: string[]) {
  const p = KINDS[kind];
  const f = finishById(finish);
  const extraCost = p.extras.filter(([id]) => extras.includes(id)).reduce((a, [, , c]) => a + c, 0);
  const mid = size * p.base * f.mult + extraCost;
  return { mid, low: mid * 0.88, high: mid * 1.15, weeks: p.weeks + (finish === "lux" ? 2 : 0) + (extras.length > 1 ? 1 : 0), extraCost };
}

/**
 * Photos still being shot. Every one has a drawn or cropped fallback, so the site is complete without them.
 * When a file lands in /public/img/keystone/<name>.webp, switch its flag on here and nothing else changes.
 */
export const PHOTOS = { before: true, after: true, kitchen2: true, bath2: true, mudroom: true, attic: true, crew: true };
export type PhotoKey = keyof typeof PHOTOS;
export const PHOTO_META: Record<string, { w: number; h: number; alt: Tx }> = {
  kitchen: { w: 1200, h: 674, alt: { en: "White shaker kitchen with a walnut island, brass pendants and an oak floor", fr: "Cuisine shaker blanche avec un îlot en noyer, des suspensions en laiton et un parquet en chêne", ar: "مطبخ أبيض بطراز شيكر مع جزيرة من خشب الجوز ومصابيح نحاسية معلّقة وأرضية من البلوط", da: "كوزينة بيضا ستيل شيكر فيها جزيرة ديال الكركاع، تريات ديال النحاس وأرضية ديال البلوط" } },
  bath: { w: 1200, h: 897, alt: { en: "Primary bathroom with a floating oak vanity, a walk-in tiled shower and a freestanding tub", fr: "Salle de bains parentale avec meuble vasque suspendu en chêne, douche carrelée ouverte et baignoire îlot", ar: "حمّام رئيسي بخزانة مغسلة معلّقة من البلوط ودُشّ مبلّط مفتوح وحوض استحمام قائم بذاته", da: "حمّام كبير فيه مغسلة معلقة ديال البلوط، دوش مفتوح بالزليج وبانيو بوحدو" } },
  basement: { w: 1200, h: 897, alt: { en: "Finished basement family room with built-in shelving and a wet bar", fr: "Salle familiale en sous-sol avec rangements intégrés et bar avec évier", ar: "غرفة عائلية في قبو مشطَّب مع رفوف مدمجة وركن مشروبات بمغسلة", da: "صالون العائلة ف كاڤ مجهز فيه رفوف مبنيين وكونطوار بمغسلة" } },
  deck: { w: 1200, h: 897, alt: { en: "Timber deck at dusk with a built-in bench, string lights and a dining table", fr: "Terrasse en bois au crépuscule avec un banc intégré, des guirlandes lumineuses et une table", ar: "شرفة خشبية عند الغروب مع مقعد مدمج وسلاسل أضواء وطاولة طعام", da: "تيراس ديال الخشب مع المغرب فيه بانكة مبنية، ضواو معلقين وطبلة ديال الماكلة" } },
  before: { w: 1800, h: 1200, alt: { en: "The Park Hill kitchen before: honey-oak cabinets, laminate counters and a wall closing it from the dining room", fr: "La cuisine de Park Hill avant : meubles en chêne miel, plans stratifiés et un mur qui la sépare de la salle à manger", ar: "مطبخ بارك هيل قبل العمل: خزائن من البلوط العسلي وأسطح رقائقية وجدار يفصله عن غرفة الطعام", da: "الكوزينة ديال بارك هيل قبل: نماليات ديال البلوط بلون العسل، كونطوار ستراتيفيي وحيط مسدها على بيت الماكلة" } },
  after: { w: 1800, h: 1200, alt: { en: "The same kitchen after: wall removed, white shaker cabinets and a walnut island under brass pendants", fr: "La même cuisine après : mur supprimé, meubles shaker blancs et îlot en noyer sous des suspensions en laiton", ar: "المطبخ نفسه بعد العمل: الجدار أُزيل، وخزائن شيكر بيضاء وجزيرة من الجوز تحت مصابيح نحاسية", da: "نفس الكوزينة من بعد: الحيط تهدم، نماليات شيكر بيضين وجزيرة ديال الكركاع تحت تريات ديال النحاس" } },
  kitchen2: { w: 1264, h: 848, alt: { en: "Green shaker kitchen with brass pulls, white quartz counters and an oak floor", fr: "Cuisine shaker verte avec poignées en laiton, plans en quartz blanc et parquet en chêne", ar: "مطبخ أخضر بطراز شيكر بمقابض نحاسية وأسطح كوارتز بيضاء وأرضية بلوط", da: "كوزينة خضرا ستيل شيكر فيها مقابض ديال النحاس، كونطوار كوارتز أبيض وأرضية ديال البلوط" } },
  bath2: { w: 1264, h: 848, alt: { en: "Small bathroom with green zellige tile, a walnut vanity and a round mirror", fr: "Petite salle de bains en zellige vert, avec meuble vasque en noyer et miroir rond", ar: "حمّام صغير ببلاط زليج أخضر وخزانة مغسلة من الجوز ومرآة مستديرة", da: "حمّام صغير بالزليج الخضر، مغسلة ديال الكركاع ومراية دايرة" } },
  mudroom: { w: 1264, h: 848, alt: { en: "Built-in mudroom with an oak bench, hooks, cubbies and a slate floor", fr: "Vestiaire d’entrée intégré avec banc en chêne, patères, casiers et sol en ardoise", ar: "غرفة مدخل مجهّزة بمقعد من البلوط وعلّاقات وخانات وأرضية من الأردواز", da: "بلاصة ديال الدخلة مبنية فيها بانكة ديال البلوط، علاقات، خانات وأرضية ديال الأردواز" } },
  attic: { w: 1264, h: 848, alt: { en: "Attic home office with skylights and a built-in white oak desk", fr: "Bureau sous les combles avec fenêtres de toit et bureau intégré en chêne blanc", ar: "مكتب منزلي في العلّية بنوافذ سقفية ومكتب مدمج من البلوط الأبيض", da: "بيرو ف السدة فيه شراجم ف السقف وبيرو مبني ديال البلوط الأبيض" } },
  crew: { w: 1264, h: 848, alt: { en: "A Keystone carpenter marking an oak cabinet panel with a pencil and square", fr: "Un menuisier de Keystone trace un panneau de meuble en chêne au crayon et à l’équerre", ar: "نجّار من Keystone يعلّم لوح خزانة من البلوط بقلم رصاص ومسطرة زاوية", da: "نجار ديال Keystone كيعلّم لوحة ديال نمالية ديال البلوط بالقلم والكير" } },
};
export const img = (name: string) => `/img/keystone/${name}.webp`;

/* ---------- finished jobs ---------- */
type Line = [Tx, Tx, number];
export type Project = { slug: string; kind: Kind; title: Tx; area: Tx; size: number; finish: FinishId; weeks: number; quotedWeeks: number; budget: [number, number]; quote: number; final: number; change?: [Tx, number]; own?: Line[]; photo?: PhotoKey; crop: string; zoom?: number; summary: Tx; challenge: Tx; did: Tx[]; materials: Tx[] };
export const PROJECTS: Project[] = [
  { slug: "park-hill-kitchen", kind: "kitchen", size: 210, finish: "pre", weeks: 7, quotedWeeks: 7, budget: [58000, 64000], quote: 60250, final: 61400, crop: "50% 50%",
    title: { en: "Park Hill kitchen, wall removed", fr: "Cuisine à Park Hill, mur supprimé", ar: "مطبخ بارك هيل، بعد إزالة الجدار", da: "كوزينة بارك هيل، الحيط تهدم" },
    area: { en: "Park Hill", fr: "Park Hill", ar: "بارك هيل", da: "بارك هيل" },
    change: [{ en: "Pantry pull-out and two extra counter outlets, asked for in week 4", fr: "Garde-manger coulissant et deux prises supplémentaires sur le plan de travail, demandés en semaine 4", ar: "خزانة مؤن منزلقة ومقبسان إضافيان فوق سطح العمل، طُلبت في الأسبوع الرابع", da: "خزانة ديال المونة كتجبد وجوج پريزات زايدين فوق الكونطوار، طلبوهم ف السيمانة الرابعة" }, 1150],
    own: [
      [{ en: "Structural: engineered flush beam", fr: "Structure : poutre noyée calculée par l’ingénieur", ar: "إنشائي: عارضة مدفونة بتصميم هندسي", da: "الهيكل: پوتر مدفونة محسوبة من عند المهندس" }, { en: "Engineer's stamp, temporary shoring, beam set in one day", fr: "Visa de l’ingénieur, étaiement provisoire, poutre posée en une journée", ar: "ختم المهندس، ودعامات مؤقتة، وتركيب العارضة في يوم واحد", da: "الطابع ديال المهندس، ركايز مؤقتين، والپوتر تركبات ف نهار واحد" }, 7500],
      [{ en: "Walnut island where the wall stood", fr: "Îlot en noyer à la place du mur", ar: "جزيرة من الجوز مكان الجدار", da: "جزيرة ديال الكركاع ف بلاصة الحيط" }, { en: "Built on site with seating for three, outlets and a quartz top", fr: "Fabriqué sur place, trois places assises, prises et plateau en quartz", ar: "صُنعت في الموقع بمقاعد لثلاثة أشخاص ومقابس وسطح كوارتز", da: "تصاوبات ف البلاصة، فيها بلاصة لتلاتة، پريزات وفوقها كوارتز" }, 4800],
    ],
    summary: { en: "A closed 1920s kitchen opened into the dining room, with a walnut island where the wall used to be.", fr: "Une cuisine fermée des années 1920 ouverte sur la salle à manger, avec un îlot en noyer à la place de l’ancien mur.", ar: "مطبخ مغلق من عشرينيات القرن الماضي فُتح على غرفة الطعام، مع جزيرة من الجوز حيث كان الجدار.", da: "كوزينة مسدودة من العشرينات تحلّات على بيت الماكلة، وجزيرة ديال الكركاع فين كان الحيط." },
    challenge: { en: "The wall between kitchen and dining room was load-bearing and carried a bathroom above.", fr: "Le mur entre la cuisine et la salle à manger était porteur et soutenait une salle de bains à l’étage.", ar: "كان الجدار بين المطبخ وغرفة الطعام حاملًا، ويحمل حمّامًا في الطابق العلوي.", da: "الحيط اللي بين الكوزينة وبيت الماكلة كان حامل، وفوقو حمّام ف الطبقة اللي الفوق." },
    did: [
      { en: "Engineered and installed a flush beam so the ceiling stayed flat", fr: "Conception et pose d’une poutre noyée pour garder un plafond plat", ar: "صمّمنا عارضة مدفونة وركّبناها ليبقى السقف مستويًا", da: "صممنا وركبنا پوتر مدفونة باش يبقى السقف مستوي" },
      { en: "Built a walnut island with seating for three where the wall stood", fr: "Fabrication d’un îlot en noyer avec trois places assises à la place du mur", ar: "بنينا جزيرة من الجوز بمقاعد لثلاثة حيث كان الجدار", da: "بنينا جزيرة ديال الكركاع فيها بلاصة لتلاتة فين كان الحيط" },
      { en: "Semi-custom white shaker cabinets and quartz counters", fr: "Meubles shaker blancs semi-sur-mesure et plans en quartz", ar: "خزائن شيكر بيضاء شبه مفصّلة وأسطح من الكوارتز", da: "نماليات شيكر بيضين نص على القياس وكونطوار ديال الكوارتز" },
      { en: "New wiring, under-cabinet lighting and a dedicated induction circuit", fr: "Nouveau câblage, éclairage sous meubles et circuit dédié à l’induction", ar: "أسلاك جديدة وإنارة تحت الخزائن ودائرة مخصصة للطبخ بالحث", da: "خيوط ديال الضو جداد، إنارة تحت النماليات ودائرة بوحدها للبلاكة ديال الأنديكسيون" },
    ],
    materials: [
      { en: "White oak semi-custom cabinets", fr: "Meubles semi-sur-mesure en chêne blanc", ar: "خزائن شبه مفصّلة من البلوط الأبيض", da: "نماليات نص على القياس ديال البلوط الأبيض" },
      { en: "Quartz counters", fr: "Plans en quartz", ar: "أسطح من الكوارتز", da: "كونطوار ديال الكوارتز" },
      { en: "Handmade zellige backsplash", fr: "Crédence en zellige fait main", ar: "بلاط زليج مصنوع يدويًا للجدار", da: "زليج ديال اليد ف الحيط" },
      { en: "Induction range", fr: "Cuisinière à induction", ar: "موقد بالحث", da: "كوزينيير ديال الأنديكسيون" },
    ] },
  { slug: "wash-park-primary-bath", kind: "bath", size: 85, finish: "pre", weeks: 4, quotedWeeks: 4, budget: [41000, 46000], quote: 44900, final: 44900, crop: "50% 40%",
    title: { en: "Wash Park primary bath", fr: "Salle de bains parentale à Wash Park", ar: "الحمّام الرئيسي في واش بارك", da: "الحمّام الكبير ف واش بارك" },
    area: { en: "Washington Park", fr: "Washington Park", ar: "واشنطن بارك", da: "واشنطن بارك" },
    own: [
      [{ en: "Curbless shower", fr: "Douche à l’italienne", ar: "دُشّ بلا عتبة", da: "دوش بلا عتبة" }, { en: "Pan recessed between sistered joists, linear drain", fr: "Receveur encastré entre solives doublées, caniveau linéaire", ar: "قاعدة غائرة بين روافد مضاعفة، وتصريف خطّي", da: "القاعدة هابطة بين جوايز مدوبلين، وصرف طويل" }, 3900],
      [{ en: "Heated floor", fr: "Sol chauffant", ar: "أرضية مدفأة", da: "أرضية سخونة" }, { en: "Electric mat on a programmable thermostat", fr: "Natte électrique sur thermostat programmable", ar: "حصيرة كهربائية بمنظّم حرارة قابل للبرمجة", da: "حصيرة ديال الضو مع ترموستا كيتبرمج" }, 1800],
      [{ en: "Double vanity", fr: "Double vasque", ar: "مغسلة مزدوجة", da: "جوج مغاسل" }, { en: "Wall-hung, with new venting to code", fr: "Suspendue, avec une nouvelle ventilation aux normes", ar: "معلّقة على الجدار مع تهوية جديدة وفق الكود", da: "معلقة ف الحيط، مع تهوية جديدة كيفما كيقول القانون" }, 1400],
    ],
    summary: { en: "A cramped primary bath rebuilt around a curbless shower and a freestanding tub.", fr: "Une salle de bains parentale exiguë reconstruite autour d’une douche à l’italienne et d’une baignoire îlot.", ar: "حمّام رئيسي ضيّق أُعيد بناؤه حول دُشّ بلا عتبة وحوض استحمام قائم بذاته.", da: "حمّام كبير كان مزيّر، تعاود تبنى على دوش بلا عتبة وبانيو بوحدو." },
    challenge: { en: "Making the shower curbless meant lowering the subfloor between joists without weakening them.", fr: "Supprimer le seuil de la douche imposait d’abaisser le support de sol entre les solives sans les affaiblir.", ar: "إزالة عتبة الدُشّ تطلّبت خفض أرضية الأساس بين الروافد دون إضعافها.", da: "باش يولي الدوش بلا عتبة، كان خاص نهبطو الأرضية بين الجوايز بلا ما نضعفوهم." },
    did: [
      { en: "Recessed the shower pan between sistered joists", fr: "Receveur encastré entre des solives doublées", ar: "أغرقنا قاعدة الدُشّ بين روافد مضاعفة", da: "هبطنا القاعدة ديال الدوش بين جوايز مدوبلين" },
      { en: "Full waterproofing membrane with a linear drain", fr: "Membrane d’étanchéité complète avec caniveau linéaire", ar: "غشاء عزل مائي كامل مع تصريف خطّي", da: "عازل ديال الما كامل مع صرف طويل" },
      { en: "Heated floors on a programmable thermostat", fr: "Sol chauffant sur thermostat programmable", ar: "أرضيات مدفأة بمنظّم حرارة قابل للبرمجة", da: "أرضية سخونة مع ترموستا كيتبرمج" },
      { en: "Double vanity with new venting to code", fr: "Double vasque avec nouvelle ventilation aux normes", ar: "مغسلة مزدوجة مع تهوية جديدة وفق الكود", da: "جوج مغاسل مع تهوية جديدة كيفما كيقول القانون" },
    ],
    materials: [
      { en: "Porcelain slab walls", fr: "Murs en grandes dalles de grès cérame", ar: "جدران من ألواح البورسلين", da: "حيوط بلوحات كبار ديال البورسلين" },
      { en: "Linear drain", fr: "Caniveau linéaire", ar: "تصريف خطّي", da: "صرف طويل" },
      { en: "Electric radiant floor", fr: "Plancher chauffant électrique", ar: "تدفئة أرضية كهربائية", da: "تسخين الأرضية بالضو" },
      { en: "Wall-hung double vanity", fr: "Double vasque suspendue", ar: "مغسلة مزدوجة معلّقة", da: "جوج مغاسل معلقين" },
    ] },
  { slug: "highlands-basement-suite", kind: "basement", size: 950, finish: "std", weeks: 9, quotedWeeks: 8, budget: [74000, 82000], quote: 77800, final: 79300, crop: "50% 60%",
    title: { en: "Highlands basement guest suite", fr: "Suite d’amis en sous-sol à Highlands", ar: "جناح الضيوف في قبو هايلاندز", da: "سويت ديال الضياف ف الكاڤ ديال هايلاندز" },
    area: { en: "Highland", fr: "Highland", ar: "هايلاند", da: "هايلاند" },
    change: [{ en: "Bedroom closet changed to built-in shelving", fr: "Placard de la chambre remplacé par des étagères intégrées", ar: "استُبدلت خزانة غرفة النوم برفوف مدمجة", da: "الپلاكار ديال بيت النعاس تبدل برفوف مبنيين" }, 1500],
    own: [
      [{ en: "Egress window and stepped well", fr: "Fenêtre d’évacuation et saut-de-loup à marches", ar: "نافذة طوارئ وبئر مدرّجة", da: "شرجم ديال الخروج وحفرة بالدروج" }, { en: "Cut, set and inspected for the guest bedroom", fr: "Percée, posée et inspectée pour la chambre d’amis", ar: "قُطعت ورُكّبت وفُحصت لغرفة نوم الضيوف", da: "تقطعات، تركبات وتراقبات لبيت نعاس الضياف" }, 4200],
      [{ en: "Full bathroom with ejector pit", fr: "Salle de bains complète avec poste de relevage", ar: "حمّام كامل مع حفرة مضخة طرد", da: "حمّام كامل مع حفرة ديال الپومپ" }, { en: "Shower, vanity, toilet and a sealed pit", fr: "Douche, vasque, WC et puisard étanche", ar: "دُشّ ومغسلة ومرحاض وحفرة محكمة الإغلاق", da: "دوش، مغسلة، طواليط وحفرة مسدودة مزيان" }, 14000],
    ],
    summary: { en: "An unfinished basement turned into a family room, a guest bedroom and a full bathroom.", fr: "Un sous-sol brut transformé en salle familiale, chambre d’amis et salle de bains complète.", ar: "قبو غير مشطَّب تحوّل إلى غرفة للعائلة وغرفة نوم للضيوف وحمّام كامل.", da: "كاڤ خام ولّى صالون للعائلة، بيت نعاس للضياف وحمّام كامل." },
    challenge: { en: "The bedroom needed code-compliant egress on a tight side yard.", fr: "La chambre exigeait une sortie de secours conforme, dans une cour latérale étroite.", ar: "احتاجت غرفة النوم إلى مخرج طوارئ مطابق للكود في فناء جانبي ضيّق.", da: "بيت النعاس كان خاصو منفذ ديال الخروج كيفما كيقول القانون، والجنب ديال الدار ضيق." },
    did: [
      { en: "Cut and installed an egress window with a stepped well", fr: "Percement et pose d’une fenêtre d’évacuation avec saut-de-loup à marches", ar: "قطعنا نافذة طوارئ وركّبناها مع بئر مدرّجة", da: "قطعنا وركبنا شرجم ديال الخروج مع حفرة بالدروج" },
      { en: "Added a full bathroom with an ejector pit", fr: "Ajout d’une salle de bains complète avec poste de relevage", ar: "أضفنا حمّامًا كاملًا مع حفرة مضخة طرد", da: "زدنا حمّام كامل مع حفرة ديال الپومپ" },
      { en: "Insulated rim joists and framed with a thermal break", fr: "Isolation des solives de rive et ossature avec rupteur thermique", ar: "عزلنا الروافد الطرفية وبنينا الهيكل بفاصل حراري", da: "عزلنا الجوايز ديال الجناب وبنينا الهيكل بفاصل ديال الحرارة" },
      { en: "Ran ducting for even heating in every room", fr: "Pose de gaines pour un chauffage homogène dans chaque pièce", ar: "مددنا قنوات لتدفئة متساوية في كل غرفة", da: "دوزنا القنوات باش السخانة تكون بحال بحال ف كل بيت" },
    ],
    materials: [
      { en: "Egress window and well", fr: "Fenêtre d’évacuation et saut-de-loup", ar: "نافذة طوارئ وبئر", da: "شرجم ديال الخروج وحفرة" },
      { en: "Luxury vinyl plank", fr: "Lames de vinyle haut de gamme", ar: "ألواح فينيل فاخرة", da: "لوحات ديال الڤينيل مزيانين" },
      { en: "Solid-core doors", fr: "Portes à âme pleine", ar: "أبواب مصمتة", da: "بيبان عامرين" },
      { en: "Recessed LED lighting", fr: "Spots LED encastrés", ar: "إنارة LED غائرة", da: "سبوتات LED مدفونين" },
    ] },
  { slug: "lakewood-deck-pergola", kind: "deck", size: 300, finish: "std", weeks: 3, quotedWeeks: 3, budget: [21000, 24000], quote: 22100, final: 22100, crop: "50% 55%",
    title: { en: "Lakewood deck and pergola", fr: "Terrasse et pergola à Lakewood", ar: "شرفة وعريشة في ليكوود", da: "تيراس وعريشة ف ليكوود" },
    area: { en: "Lakewood", fr: "Lakewood", ar: "ليكوود", da: "ليكوود" },
    own: [
      [{ en: "Cable railing", fr: "Garde-corps à câbles", ar: "درابزين بالكابلات", da: "درابزين بالكابلات" }, { en: "Stainless, a 34 ft run", fr: "Inox, 34 pieds de long", ar: "من الفولاذ المقاوم للصدأ، بطول 34 قدمًا", da: "إينوكس، طولو 34 قدم" }, 2600],
      [{ en: "Cedar pergola", fr: "Pergola en cèdre", ar: "عريشة من خشب الأرز", da: "عريشة ديال خشب الأرز" }, { en: "12 by 10 ft over the dining end", fr: "12 × 10 pieds au-dessus du coin repas", ar: "12 × 10 أقدام فوق ركن الطعام", da: "12 على 10 قدم فوق البلاصة ديال الماكلة" }, 5400],
    ],
    summary: { en: "A rotten wooden deck replaced with composite boards, cable railing and a pergola for summer shade.", fr: "Une terrasse en bois pourri remplacée par des lames composites, un garde-corps à câbles et une pergola pour l’ombre de l’été.", ar: "شرفة خشبية متعفّنة استُبدلت بألواح مركّبة ودرابزين بالكابلات وعريشة لظل الصيف.", da: "تيراس ديال الخشب مخماج تبدل بلوحات ديال الكومپوزيت، درابزين بالكابلات وعريشة للضل ف الصيف." },
    challenge: { en: "The original footings were too shallow and had heaved over several winters.", fr: "Les fondations d’origine étaient trop peu profondes et s’étaient soulevées au fil des hivers.", ar: "كانت الأساسات الأصلية سطحية جدًا وارتفعت بفعل الصقيع على مدى عدة شتاءات.", da: "الفونداسيون القدام كانو قراب بزاف للسطح وطلعو مع الجليد ديال بزاف ديال الشتاوات." },
    did: [
      { en: "Removed the old deck and footings", fr: "Dépose de l’ancienne terrasse et de ses fondations", ar: "أزلنا الشرفة القديمة وأساساتها", da: "حيدنا التيراس القديم والفونداسيون ديالو" },
      { en: "Poured new footings below the frost line", fr: "Coulage de nouvelles fondations sous la ligne de gel", ar: "صببنا أساسات جديدة تحت خط التجمّد", da: "كبينا فونداسيون جداد تحت الخط ديال الجليد" },
      { en: "Composite decking with hidden fasteners", fr: "Lames composites à fixations invisibles", ar: "ألواح مركّبة بمثبّتات مخفية", da: "لوحات ديال الكومپوزيت بمسامر مخبيين" },
      { en: "Cable railing and a cedar pergola", fr: "Garde-corps à câbles et pergola en cèdre", ar: "درابزين بالكابلات وعريشة من الأرز", da: "درابزين بالكابلات وعريشة ديال الأرز" },
    ],
    materials: [
      { en: "Composite decking", fr: "Lames composites", ar: "ألواح مركّبة", da: "لوحات ديال الكومپوزيت" },
      { en: "Stainless cable railing", fr: "Garde-corps à câbles inox", ar: "درابزين كابلات من الفولاذ المقاوم للصدأ", da: "درابزين بكابلات ديال الإينوكس" },
      { en: "Cedar pergola", fr: "Pergola en cèdre", ar: "عريشة من الأرز", da: "عريشة ديال الأرز" },
      { en: "Low-voltage step lights", fr: "Éclairage basse tension des marches", ar: "إنارة درجات منخفضة الجهد", da: "ضواو صغار ديال الدروج" },
    ] },
  { slug: "sloans-lake-galley-kitchen", kind: "kitchen", size: 120, finish: "pre", weeks: 5, quotedWeeks: 5, budget: [26000, 29000], quote: 27650, final: 27650, photo: "kitchen2", crop: "15% 75%", zoom: 1.7,
    title: { en: "Sloan's Lake galley kitchen", fr: "Cuisine couloir à Sloan’s Lake", ar: "مطبخ ممرّي في سلونز ليك", da: "كوزينة طويلة وضيقة ف سلونز ليك" },
    area: { en: "Sloan Lake", fr: "Sloan Lake", ar: "سلون ليك", da: "سلون ليك" },
    summary: { en: "A narrow galley kitchen made to feel twice the size with cabinets to the ceiling and better light.", fr: "Une cuisine couloir étroite qui semble deux fois plus grande grâce à des meubles jusqu’au plafond et une meilleure lumière.", ar: "مطبخ ممرّي ضيّق صار يبدو بضعف حجمه بفضل خزائن تصل إلى السقف وإضاءة أفضل.", da: "كوزينة ضيقة ولّات كتبان قد جوج مرات بالنماليات حتى للسقف وضو حسن." },
    challenge: { en: "Very little wall space and a window in the middle of the run.", fr: "Très peu de surface murale et une fenêtre au milieu du linéaire.", ar: "مساحة جدارية قليلة جدًا ونافذة في منتصف الصف.", da: "الحيط قليل بزاف وشرجم ف الوسط ديال الصف." },
    did: [
      { en: "Shaker cabinets run to the ceiling, with a pull-out pantry at the end of the run", fr: "Meubles shaker jusqu’au plafond, avec un garde-manger coulissant en bout de linéaire", ar: "خزائن شيكر حتى السقف، مع خزانة مؤن منزلقة في نهاية الصف", da: "نماليات شيكر حتى للسقف، وخزانة ديال المونة كتجبد ف آخر الصف" },
      { en: "Quartz counters cut around the window so the sill becomes a shelf", fr: "Plans en quartz découpés autour de la fenêtre pour que l’appui devienne une étagère", ar: "أسطح كوارتز مقطوعة حول النافذة لتصير عتبتها رفًّا", da: "كونطوار ديال الكوارتز مقطوع على قد الشرجم باش العتبة ديالو تولي رف" },
      { en: "LED strip lighting under every wall cabinet", fr: "Rubans LED sous chaque meuble haut", ar: "شرائط إنارة LED تحت كل خزانة جدارية", da: "شريط LED تحت كل نمالية ديال الحيط" },
      { en: "Oak flooring laced into the hall so there is no threshold", fr: "Parquet en chêne raccordé au couloir, sans seuil", ar: "أرضية بلوط موصولة بالممر دون عتبة", da: "أرضية ديال البلوط موصولة مع الكولوار بلا عتبة" },
    ],
    materials: [
      { en: "Semi-custom shaker cabinets", fr: "Meubles shaker semi-sur-mesure", ar: "خزائن شيكر شبه مفصّلة", da: "نماليات شيكر نص على القياس" },
      { en: "Quartz counters", fr: "Plans en quartz", ar: "أسطح من الكوارتز", da: "كونطوار ديال الكوارتز" },
      { en: "Brass pulls", fr: "Poignées en laiton", ar: "مقابض نحاسية", da: "مقابض ديال النحاس" },
      { en: "Site-finished oak floor", fr: "Parquet en chêne fini sur place", ar: "أرضية بلوط مشطّبة في الموقع", da: "أرضية ديال البلوط تساليات ف البلاصة" },
    ] },
  { slug: "congress-park-hall-bath", kind: "bath", size: 45, finish: "pre", weeks: 3, quotedWeeks: 3, budget: [17000, 19500], quote: 17900, final: 18200, photo: "bath2", crop: "75% 70%", zoom: 1.6,
    title: { en: "Congress Park hall bath", fr: "Salle de bains familiale à Congress Park", ar: "حمّام الممر في كونغرس بارك", da: "حمّام الكولوار ف كونغرس بارك" },
    area: { en: "Congress Park", fr: "Congress Park", ar: "كونغرس بارك", da: "كونغرس بارك" },
    change: [{ en: "Second niche in the tub surround", fr: "Deuxième niche dans l’habillage de la baignoire", ar: "تجويف ثانٍ في جدار حوض الاستحمام", da: "تجويفة تانية ف الحيط ديال البانيو" }, 300],
    own: [[{ en: "Supply lines replaced in PEX", fr: "Arrivées d’eau remplacées en PEX", ar: "استبدال أنابيب التغذية بأنابيب PEX", da: "الجعابات ديال الما تبدلو بالـPEX" }, { en: "Galvanised pipe out, back to the main", fr: "Tuyaux galvanisés déposés, jusqu’à l’arrivée principale", ar: "إزالة الأنابيب المجلفنة حتى الخط الرئيسي", da: "الجعابات المجلفنين تحيدو حتى للخط الرئيسي" }, 2100]],
    summary: { en: "A family bathroom refreshed with a tub-shower that's easy to clean and a vanity with real storage.", fr: "Une salle de bains familiale rafraîchie avec une baignoire-douche facile à nettoyer et un meuble vasque qui range vraiment.", ar: "حمّام عائلي جُدّد بحوض ودُشّ سهلَي التنظيف وخزانة مغسلة بمساحة تخزين حقيقية.", da: "حمّام ديال العائلة تجدد ببانيو ودوش ساهلين ف التنقية ومغسلة فيها بلاصة بصح للحوايج." },
    challenge: { en: "Old galvanised supply pipes behind the walls needed replacing.", fr: "Les vieux tuyaux galvanisés derrière les murs devaient être remplacés.", ar: "كانت أنابيب التغذية المجلفنة القديمة خلف الجدران بحاجة إلى استبدال.", da: "الجعابات القدام المجلفنين اللي من مور الحيوط كان خاصهم يتبدلو." },
    did: [
      { en: "Replaced supply lines with PEX back to the main", fr: "Remplacement des arrivées d’eau en PEX jusqu’à l’arrivée principale", ar: "استبدلنا أنابيب التغذية بأنابيب PEX حتى الخط الرئيسي", da: "بدلنا الجعابات بالـPEX حتى للخط الرئيسي" },
      { en: "New tub with a tiled surround and niche", fr: "Nouvelle baignoire avec habillage carrelé et niche", ar: "حوض جديد بجدار مبلّط وتجويف", da: "بانيو جديد بالزليج داير بيه وتجويفة" },
      { en: "Quiet extractor fan vented outside", fr: "Extracteur silencieux évacué vers l’extérieur", ar: "مروحة شفط هادئة تُخرج الهواء إلى الخارج", da: "مروحة ديال الشفط ما كتصدعش وكتخرج الهوا لبرا" },
      { en: "Wood vanity with drawers and a stone top", fr: "Meuble vasque en bois à tiroirs avec plateau en pierre", ar: "خزانة مغسلة خشبية بأدراج وسطح حجري", da: "مغسلة ديال الخشب فيها جرارات وفوقها حجر" },
    ],
    materials: [
      { en: "Enamelled steel tub", fr: "Baignoire en acier émaillé", ar: "حوض من الفولاذ المطلي بالمينا", da: "بانيو ديال الحديد المزجج" },
      { en: "Glazed wall tile", fr: "Faïence murale émaillée", ar: "بلاط جدران مزجّج", da: "زليج مزجج ف الحيط" },
      { en: "Wood vanity, quartz top", fr: "Meuble vasque en bois, plateau en quartz", ar: "خزانة مغسلة خشبية بسطح كوارتز", da: "مغسلة ديال الخشب، فوقها كوارتز" },
    ] },
];
export const projectBySlug = (s: string) => PROJECTS.find((p) => p.slug === s);
/** "Wash Park" for the map key, where space is short. */
export const shortArea = (i: I18n, p: Project) => (p.slug === "wash-park-primary-bath" ? i.t({ en: "Wash Park", fr: "Wash Park", ar: "واش بارك", da: "واش بارك" }) : i.t(p.area));
/** The photograph for a project: its own once it has been shot, otherwise a deliberate crop of the room-type photo. */
export function projectImage(p: Project) {
  if (p.photo && PHOTOS[p.photo]) return { src: img(p.photo), ...PHOTO_META[p.photo], crop: "50% 50%", zoom: undefined as number | undefined };
  const k = KINDS[p.kind].img;
  return { src: img(k), ...PHOTO_META[k], crop: p.crop, zoom: p.zoom };
}

/* ---------- a fixed quote, line by line: a 160 sq ft kitchen at Premium finish (160 x $165 x 1.45) ---------- */
export const ALLOWANCE: Tx = { en: "Allowance", fr: "Provision", ar: "مبلغ مخصّص", da: "ميزانية محددة" };
export type QuoteLine = { item: Tx; note?: Tx; amount: number; allow?: boolean; sized?: boolean };
export type Pay = [number, Tx];
export const QUOTE = {
  no: "Q-2417", kind: "kitchen" as Kind, size: 160, finish: "pre" as FinishId, total: 38280, weeks: 6,
  lines: [
    { item: { en: "Design, drawings and 3D layout", fr: "Conception, plans et vue 3D", ar: "التصميم والرسومات والمخطط ثلاثي الأبعاد", da: "التصميم، البلانات والـ3D" }, amount: 1900 },
    { item: { en: "Demolition, protection and disposal", fr: "Démolition, protection et évacuation", ar: "الهدم والحماية والتخلص من المخلفات", da: "الهدان، الحماية وتحياد الردم" }, note: { en: "One 20-yard dumpster, floor and stair protection", fr: "Une benne de 15 m³, protection des sols et de l’escalier", ar: "حاوية واحدة سعة 20 ياردة، وحماية الأرضيات والدرج", da: "بنة وحدة كبيرة، والحماية ديال الأرضية والدروج" }, amount: 2150 },
    { item: { en: "Framing and rough carpentry", fr: "Ossature et charpente brute", ar: "الهيكل والنجارة الأولية", da: "الهيكل والنجارة الخشينة" }, note: { en: "Blocking for cabinets, soffit removed", fr: "Renforts pour les meubles, soffite déposé", ar: "دعامات للخزائن، وإزالة السقف المستعار", da: "تقوية للنماليات، والسقف المعلق تحيد" }, amount: 2400 },
    { item: { en: "Plumbing", fr: "Plomberie", ar: "السباكة", da: "الپلومبري" }, note: { en: "Sink, dishwasher and fridge line on existing runs", fr: "Évier, lave-vaisselle et arrivée du réfrigérateur sur les réseaux existants", ar: "المغسلة وغسالة الصحون وخط الثلاجة على التمديدات الحالية", da: "المغسلة، الماشينة ديال المواعن والتلاجة على الجعابات اللي كاينين" }, amount: 3350 },
    { item: { en: "Electrical and lighting", fr: "Électricité et éclairage", ar: "الكهرباء والإنارة", da: "الضو والإنارة" }, note: { en: "Six circuits, eight recessed lights, under-cabinet strip", fr: "Six circuits, huit spots encastrés, ruban sous les meubles", ar: "ست دوائر، وثمانية مصابيح غائرة، وشريط إنارة تحت الخزائن", da: "ستة ديال الدوائر، تمنية سبوتات مدفونين وشريط تحت النماليات" }, amount: 3900 },
    { item: { en: "Cabinets, semi-custom", fr: "Meubles, semi-sur-mesure", ar: "الخزائن، شبه مفصّلة", da: "النماليات، نص على القياس" }, note: ALLOWANCE, allow: true, amount: 9800 },
    { item: { en: "Counters, quartz", fr: "Plans de travail, quartz", ar: "أسطح العمل، كوارتز", da: "الكونطوار، كوارتز" }, note: { en: "Allowance, 42 sq ft", fr: "Provision, 3,9 m²", ar: "مبلغ مخصّص، 42 قدمًا مربعًا", da: "ميزانية محددة، 42 قدم مربع" }, allow: true, amount: 4600 },
    { item: { en: "Backsplash tile", fr: "Crédence carrelée", ar: "بلاط جدار المطبخ", da: "الزليج ديال الحيط" }, note: { en: "Allowance, 30 sq ft", fr: "Provision, 2,8 m²", ar: "مبلغ مخصّص، 30 قدمًا مربعًا", da: "ميزانية محددة، 30 قدم مربع" }, allow: true, amount: 1480 },
    { item: { en: "Flooring", fr: "Sol", ar: "الأرضية", da: "الأرضية" }, note: { en: "160 sq ft, laid before cabinets", fr: "15 m², posé avant les meubles", ar: "160 قدمًا مربعًا، تُفرش قبل الخزائن", da: "160 قدم مربع، كتتفرش قبل النماليات" }, sized: true, amount: 2900 },
    { item: { en: "Paint and finish carpentry", fr: "Peinture et menuiserie de finition", ar: "الطلاء ونجارة التشطيب", da: "الصباغة والنجارة ديال الفينيسيون" }, note: { en: "Walls, ceiling, trim and one door", fr: "Murs, plafond, moulures et une porte", ar: "الجدران والسقف والحواف وباب واحد", da: "الحيوط، السقف، البوردورات وباب واحد" }, amount: 1700 },
    { item: { en: "Appliance installation", fr: "Pose de l’électroménager", ar: "تركيب الأجهزة", da: "تركيب الآلات" }, note: { en: "Appliances supplied by you", fr: "Appareils fournis par vous", ar: "الأجهزة من توفيرك", da: "الآلات كتجيبهم نتا" }, amount: 650 },
    { item: { en: "Permits and inspections", fr: "Permis et inspections", ar: "التصاريح والفحوص", da: "الرخص والمراقبة" }, note: { en: "Building, electrical, plumbing", fr: "Construction, électricité, plomberie", ar: "البناء والكهرباء والسباكة", da: "البني، الضو، الپلومبري" }, amount: 1150 },
    { item: { en: "Project management", fr: "Gestion de projet", ar: "إدارة المشروع", da: "تسيير المشروع" }, note: { en: "One manager, weekly written update", fr: "Un seul chef de projet, un compte rendu écrit chaque semaine", ar: "مدير واحد، وتقرير مكتوب كل أسبوع", da: "مسؤول واحد، وتقرير مكتوب كل سيمانة" }, amount: 2300 },
  ] as QuoteLine[],
  excluded: [
    { en: "The appliances themselves", fr: "L’électroménager lui-même", ar: "الأجهزة نفسها", da: "الآلات براسهم" },
    { en: "Window coverings and furniture moving", fr: "Habillages de fenêtres et déménagement des meubles", ar: "ستائر النوافذ ونقل الأثاث", da: "الريدوات وتحريك الأثاث" },
    { en: "Asbestos or lead abatement, priced before any work if testing finds it", fr: "Désamiantage ou déplombage, chiffrés avant tout travail si les analyses en détectent", ar: "إزالة الأسبستوس أو الرصاص، وتُسعَّر قبل أي عمل إذا كشفتها الفحوص", da: "تحياد الأميونت ولا الرصاص، كيتحسب الثمن ديالو قبل أي خدمة إلا بانو ف التحاليل" },
    { en: "Structural repairs hidden behind finishes, priced as a change order you sign first", fr: "Réparations structurelles cachées derrière les finitions, chiffrées par un avenant que vous signez d’abord", ar: "الإصلاحات الإنشائية المخفية خلف التشطيبات، وتُسعَّر بأمر تغيير توقّعه أولًا", da: "التصليحات ديال الهيكل المخبيين مور الفينيسيون، كيتحسبو ف ورقة تبديل كتسينيها هي اللولة" },
  ] as Tx[],
  payments: [
    [10, { en: "On signing", fr: "À la signature", ar: "عند التوقيع", da: "ملي كتسيني" }],
    [25, { en: "Demolition complete", fr: "Démolition terminée", ar: "اكتمال الهدم", da: "الهدان سالا" }],
    [30, { en: "Rough-in inspection passed", fr: "Inspection des réseaux validée", ar: "اجتياز فحص التمديدات", da: "المراقبة ديال التمديدات دازت" }],
    [25, { en: "Cabinets and counters in", fr: "Meubles et plans posés", ar: "تركيب الخزائن وأسطح العمل", da: "النماليات والكونطوار تركبو" }],
    [10, { en: "After the walkthrough", fr: "Après la visite de réception", ar: "بعد جولة الاستلام", da: "من بعد الجولة ديال التسليم" }],
  ] as Pay[],
};

/* ---------- a finished job, line by line ---------- */
type Split = [Tx, Tx | null, number, boolean?];
const L = (en: string, fr: string, ar: string, da: string): Tx => ({ en, fr, ar, da });
const PM: Tx = L("One manager, weekly written update", "Un seul chef de projet, un compte rendu écrit chaque semaine", "مدير واحد، وتقرير مكتوب كل أسبوع", "مسؤول واحد، وتقرير مكتوب كل سيمانة");
const PERMITS: Tx = L("Permits and inspections", "Permis et inspections", "التصاريح والفحوص", "الرخص والمراقبة");
const MANAGE: Tx = L("Project management", "Gestion de projet", "إدارة المشروع", "تسيير المشروع");
/** How a fixed quote usually splits for each kind of room, before the lines particular to one house. The last two lines are always permits and management. */
const SPLITS: Record<Kind, Split[]> = {
  kitchen: QUOTE.lines.map((l) => [l.item, l.allow ? ALLOWANCE : l.sized ? null : l.note ?? null, l.amount / QUOTE.total, l.allow]),
  bath: [[L("Design and drawings", "Conception et plans", "التصميم والرسومات", "التصميم والبلانات"), null, .04], [L("Demolition to the studs", "Démolition jusqu’à l’ossature", "الهدم حتى الهيكل", "الهدان حتى للهيكل"), L("Protection and disposal", "Protection et évacuation", "الحماية والتخلص من المخلفات", "الحماية وتحياد الردم"), .07], [L("Framing, blocking and subfloor", "Ossature, renforts et support de sol", "الهيكل والدعامات وأرضية الأساس", "الهيكل، التقوية والأرضية من التحت"), null, .06], [L("Plumbing", "Plomberie", "السباكة", "الپلومبري"), L("New supply lines and drains", "Nouvelles arrivées et évacuations", "أنابيب تغذية وتصريف جديدة", "جعابات جداد ديال الما والصرف"), .13], [L("Waterproofing", "Étanchéité", "العزل المائي", "العزل ديال الما"), L("Membrane over every wet area", "Membrane sur chaque zone humide", "غشاء فوق كل منطقة رطبة", "عازل فوق كل بلاصة فيها الما"), .06], [L("Electrical, fan and lighting", "Électricité, extracteur et éclairage", "الكهرباء والمروحة والإنارة", "الضو، المروحة والإنارة"), null, .09], [L("Tile", "Carrelage", "البلاط", "الزليج"), ALLOWANCE, .20, true], [L("Vanity, fixtures and glass", "Vasque, robinetterie et paroi vitrée", "المغسلة والتجهيزات والزجاج", "المغسلة، الروبينيات والزاج"), ALLOWANCE, .19, true], [L("Paint and finish carpentry", "Peinture et menuiserie de finition", "الطلاء ونجارة التشطيب", "الصباغة والنجارة ديال الفينيسيون"), null, .04], [PERMITS, null, .03], [MANAGE, PM, .09]],
  basement: [[L("Moisture check and drawings", "Contrôle de l’humidité et plans", "فحص الرطوبة والرسومات", "فحص الرطوبة والبلانات"), null, .04], [L("Framing with a thermal break", "Ossature avec rupteur thermique", "الهيكل بفاصل حراري", "الهيكل بفاصل ديال الحرارة"), null, .12], [L("Insulation", "Isolation", "العزل", "العزل"), L("Rim joists and outside walls", "Solives de rive et murs extérieurs", "الروافد الطرفية والجدران الخارجية", "الجوايز ديال الجناب والحيوط ديال برا"), .07], [L("Electrical and lighting", "Électricité et éclairage", "الكهرباء والإنارة", "الضو والإنارة"), null, .11], [L("Heating runs and returns", "Gaines de chauffage et retours", "قنوات التدفئة والإرجاع", "القنوات ديال السخانة والرجوع"), null, .06], [L("Drywall, tape and paint", "Plaques de plâtre, bandes et peinture", "الألواح الجبسية والأشرطة والطلاء", "البلاكو، الشريط والصباغة"), null, .16], [L("Flooring", "Sol", "الأرضية", "الأرضية"), ALLOWANCE, .12, true], [L("Doors, trim and stair", "Portes, moulures et escalier", "الأبواب والحواف والدرج", "البيبان، البوردورات والدروج"), null, .09], [L("Built-ins and finish carpentry", "Rangements intégrés et menuiserie de finition", "المدمجات ونجارة التشطيب", "الحوايج المبنيين والنجارة ديال الفينيسيون"), null, .07], [PERMITS, null, .04], [MANAGE, PM, .12]],
  deck: [[L("Design and permit drawings", "Conception et plans pour le permis", "التصميم ورسومات التصريح", "التصميم والبلانات ديال الرخصة"), null, .05], [L("Old deck out, haul-away", "Dépose de l’ancienne terrasse, évacuation", "إزالة الشرفة القديمة ونقلها", "تحياد التيراس القديم والردم"), null, .07], [L("Footings below the frost line", "Fondations sous la ligne de gel", "أساسات تحت خط التجمّد", "فونداسيون تحت الخط ديال الجليد"), null, .13], [L("Framing and ledger", "Structure et lambourde murale", "الهيكل والعارضة الجدارية", "الهيكل والعارضة ديال الحيط"), null, .16], [L("Decking, hidden fasteners", "Lames, fixations invisibles", "الألواح بمثبّتات مخفية", "اللوحات بمسامر مخبيين"), ALLOWANCE, .26, true], [L("Railings", "Garde-corps", "الدرابزين", "الدرابزين"), null, .12], [L("Stairs and landing", "Escalier et palier", "الدرج والمنبسط", "الدروج والبلاصة ديال الوقوف"), null, .08], [L("Lighting rough-in", "Pré-câblage de l’éclairage", "تمديدات الإنارة", "التمديدات ديال الإنارة"), null, .03], [PERMITS, null, .03], [MANAGE, PM, .07]],
};
export type JobLine = { label: Tx; note: Tx | null; amount: number; own: boolean; allow: boolean };
/** The fixed quote for a finished job, as it was written: the usual split for its room, the lines particular to the house, then any signed change. */
export function jobLines(p: Project): JobLine[] {
  const own = p.own ?? [];
  const rest = p.quote - own.reduce((a, [, , c]) => a + c, 0);
  const split = SPLITS[p.kind];
  const base: JobLine[] = split.map(([label, note, share, allow]) => ({ label, note, amount: Math.round((rest * share) / 10) * 10, own: false, allow: !!allow }));
  const big = base.reduce((m, l, i) => (l.amount > base[m].amount ? i : m), 0);
  base[big].amount += rest - base.reduce((a, l) => a + l.amount, 0);
  const mine: JobLine[] = own.map(([label, note, amount]) => ({ label, note, amount, own: true, allow: false }));
  return [...base.slice(0, -2), ...mine, ...base.slice(-2)];
}

/* ---------- how a six-week kitchen runs. Columns are weeks: 0-4 before we start, 5-10 on site. ---------- */
export const SCHEDULE = {
  pre: 5, site: 6,
  rows: [
    { label: L("Design and selections", "Conception et choix", "التصميم والاختيارات", "التصميم والاختيارات"), from: 0, to: 3, note: L("Layout, 3D views, showroom day", "Plan, vues 3D, journée en showroom", "المخطط، مشاهد ثلاثية الأبعاد، يوم في صالة العرض", "البلان، الـ3D، نهار ف الشوروم") },
    { label: L("Permits", "Permis", "التصاريح", "الرخص"), from: 2, to: 5, note: L("Drawn, submitted, tracked", "Dessinés, déposés, suivis", "رسم وتقديم ومتابعة", "رسم، إيداع وتتبع") },
    { label: L("Demolition", "Démolition", "الهدم", "الهدان"), from: 5, to: 6, note: L("Dust barriers up Monday", "Protections anti-poussière posées lundi", "حواجز الغبار تُركّب يوم الاثنين", "الحواجز ديال الغبرة كيتركبو نهار التنين") },
    { label: L("Rough-in", "Réseaux", "التمديدات", "التمديدات"), from: 6, to: 7, note: L("Framing, plumbing, electrical", "Ossature, plomberie, électricité", "الهيكل والسباكة والكهرباء", "الهيكل، الپلومبري، الضو") },
    { label: L("Inspection, then drywall", "Inspection, puis plâtre", "الفحص، ثم الألواح الجبسية", "المراقبة، ومن بعد البلاكو"), from: 7.35, to: 8, at: 7.3, note: L("Inspector on Tuesday", "Inspecteur mardi", "المفتش يوم الثلاثاء", "المراقب نهار التلات") },
    { label: L("Cabinets and counters", "Meubles et plans", "الخزائن وأسطح العمل", "النماليات والكونطوار"), from: 8, to: 10, lead: 2.6, note: L("Ordered during design", "Commandés pendant la conception", "تُطلب أثناء التصميم", "كيتطلبو وقت التصميم") },
    { label: L("Finishes", "Finitions", "التشطيبات", "الفينيسيون"), from: 9, to: 10.8, note: L("Flooring, paint, tile, fixtures", "Sols, peinture, carrelage, équipements", "الأرضيات والطلاء والبلاط والتجهيزات", "الأرضية، الصباغة، الزليج واللوازم") },
    { label: L("Walkthrough", "Réception", "جولة الاستلام", "الجولة ديال التسليم"), from: 10.8, to: 10.8, at: 10.85, note: L("Punch list signed off", "Liste des réserves levée", "التوقيع على قائمة الملاحظات", "اللائحة ديال الملاحظات تسينات") },
  ] as { label: Tx; from: number; to: number; at?: number; lead?: number; note: Tx }[],
  crew: [
    [L("Project manager", "Chef de projet", "مدير المشروع", "المسؤول على المشروع"), [1, 1, 1, 1, 1, 1]],
    [L("Demolition crew of two", "Équipe de démolition de deux", "فريق هدم من شخصين", "جوج ديال الهدّامة"), [1, 0, 0, 0, 0, 0]],
    [L("Lead carpenter", "Menuisier principal", "كبير النجّارين", "النجار الكبير"), [0, 1, 0, 0, 1, 0]],
    [L("Plumber", "Plombier", "السبّاك", "الپلومبي"), [0, 1, 0, 0, 0, 1]],
    [L("Electrician", "Électricien", "الكهربائي", "الضوّاي"), [0, 1, 0, 0, 0, 1]],
    [L("City inspector", "Inspecteur municipal", "مفتش البلدية", "المراقب ديال البلدية"), [0, 0, 2, 0, 0, 2]],
    [L("Drywall and paint crew", "Équipe plâtre et peinture", "فريق الجبس والطلاء", "الفرقة ديال البلاكو والصباغة"), [0, 0, 1, 0, 1, 0]],
    [L("Cabinet installers", "Poseurs de meubles", "مركّبو الخزائن", "اللي كيركبو النماليات"), [0, 0, 0, 1, 0, 0]],
    [L("Counter fabricator", "Fabricant des plans", "مصنّع أسطح العمل", "اللي كيصاوب الكونطوار"), [0, 0, 0, 2, 2, 0]],
    [L("Tile setter", "Carreleur", "مركّب البلاط", "الزلايجي"), [0, 0, 0, 0, 0, 1]],
  ] as [Tx, number[]][],
  weeks: [
    [L("Demolition", "Démolition", "الهدم", "الهدان"), L("Dust barriers and floor protection go up Monday. The old kitchen is out by Wednesday and the dumpster leaves Thursday.", "Protections anti-poussière et de sol posées lundi. L’ancienne cuisine est déposée mercredi et la benne repart jeudi.", "تُركَّب حواجز الغبار وحماية الأرضيات يوم الاثنين. يُزال المطبخ القديم بحلول الأربعاء وتغادر الحاوية يوم الخميس.", "الحواجز ديال الغبرة والحماية ديال الأرضية كيتركبو نهار التنين. الكوزينة القديمة كتحيد حتى للربع والبنة كتمشي نهار الخميس."), L("Photos of what was behind the walls, and anything that changes the plan.", "Photos de ce qu’il y avait derrière les murs, et de tout ce qui change le plan.", "صور لما كان خلف الجدران، ولأي شيء يغيّر الخطة.", "تصاور ديال شنو كان مور الحيوط، وأي حاجة كتبدل الخطة.")],
    [L("Rough-in", "Réseaux", "التمديدات", "التمديدات"), L("Framing, then new plumbing and wiring while the walls are open. Loud mornings, quiet by four.", "Ossature, puis nouvelle plomberie et nouveau câblage tant que les murs sont ouverts. Matinées bruyantes, calme dès 16 h.", "الهيكل، ثم سباكة وأسلاك جديدة والجدران مفتوحة. صباحات صاخبة، وهدوء بحلول الرابعة.", "الهيكل، ومن بعد الپلومبري والخيوط الجداد والحيوط محلولين. الصباح فيه الصداع، ومع الربعة كلشي هادي."), L("Photos of every wall before it closes, for your records.", "Photos de chaque mur avant sa fermeture, pour vos archives.", "صور لكل جدار قبل إغلاقه، لأرشيفك.", "تصاور ديال كل حيط قبل ما يتسد، باش تحتافظ بيهم.")],
    [L("Inspection and drywall", "Inspection et plâtre", "الفحص والألواح الجبسية", "المراقبة والبلاكو"), L("The city inspector comes Tuesday. Insulation and drywall follow the same week, then primer.", "L’inspecteur municipal passe mardi. Isolation et plâtre suivent la même semaine, puis la sous-couche.", "يأتي مفتش البلدية يوم الثلاثاء. يليه العزل والألواح الجبسية في الأسبوع نفسه، ثم الطبقة الأساسية.", "المراقب ديال البلدية كيجي نهار التلات. العزل والبلاكو كيتبعو ف نفس السيمانة، ومن بعد السوكوش."), L("The signed inspection card.", "La fiche d’inspection signée.", "بطاقة الفحص الموقّعة.", "الورقة ديال المراقبة مسينية.")],
    [L("Cabinets", "Meubles", "الخزائن", "النماليات"), L("Two installers set cabinets Monday to Thursday. The counter fabricator templates on Friday.", "Deux poseurs installent les meubles du lundi au jeudi. Le fabricant des plans prend les gabarits vendredi.", "يركّب عاملان الخزائن من الاثنين إلى الخميس. ويأخذ مصنّع أسطح العمل القياسات يوم الجمعة.", "جوج ديال الخدامة كيركبو النماليات من التنين حتى للخميس. واللي كيصاوب الكونطوار كياخد القياسات نهار الجمعة."), L("Cabinet punch list and the counter drawing for you to approve.", "Liste des réserves des meubles et dessin des plans à valider.", "قائمة ملاحظات الخزائن ورسم أسطح العمل لتوافق عليه.", "اللائحة ديال الملاحظات على النماليات والرسم ديال الكونطوار باش توافق عليه.")],
    [L("Flooring, paint, counters", "Sols, peinture, plans", "الأرضيات والطلاء وأسطح العمل", "الأرضية، الصباغة، الكونطوار"), L("Finish carpentry and paint early in the week. Counters are set on Friday.", "Menuiserie de finition et peinture en début de semaine. Les plans sont posés vendredi.", "نجارة التشطيب والطلاء في أول الأسبوع. وتُركَّب أسطح العمل يوم الجمعة.", "النجارة ديال الفينيسيون والصباغة ف اللول ديال السيمانة. والكونطوار كيتركب نهار الجمعة."), L("What is left, item by item.", "Ce qu’il reste, point par point.", "ما تبقّى، بندًا بندًا.", "شنو باقي، حاجة بحاجة.")],
    [L("Tile, fixtures, walkthrough", "Carrelage, équipements, réception", "البلاط والتجهيزات وجولة الاستلام", "الزليج، اللوازم والتسليم"), L("Backsplash, lights, faucet and appliances go in. Final inspection, then we walk the room with you on Friday.", "Crédence, luminaires, robinet et électroménager sont posés. Inspection finale, puis visite de la pièce avec vous vendredi.", "يُركَّب بلاط الجدار والمصابيح والصنبور والأجهزة. الفحص النهائي، ثم نتجول معك في الغرفة يوم الجمعة.", "الزليج ديال الحيط، الضواو، الروبيني والآلات كيتركبو. المراقبة الأخيرة، ومن بعد كندورو معاك ف البيت نهار الجمعة."), L("The warranty folder and the final invoice.", "Le dossier de garantie et la facture finale.", "ملف الضمان والفاتورة النهائية.", "الدوسي ديال الضمانة والفاتورة الأخيرة.")],
  ] as [Tx, Tx, Tx][],
  payAt: [0, 6, 7.3, 10, 10.85],
};

/* ---------- where we work: a drawn plan of the Denver metro, 640 x 500, about 16 px to the mile ---------- */
export const TOWNS: [Tx, number, number, "s" | "e" | "w" | "n"][] = [
  [L("Arvada", "Arvada", "أرفادا", "أرفادا"), 214, 138, "n"], [L("Wheat Ridge", "Wheat Ridge", "ويت ريدج", "ويت ريدج"), 214, 228, "w"], [L("Edgewater", "Edgewater", "إدجووتر", "إدجووتر"), 264, 252, "w"], [L("Lakewood", "Lakewood", "ليكوود", "ليكوود"), 196, 296, "s"],
  [L("Denver", "Denver", "دنفر", "دنڤر"), 322, 252, "e"], [L("Aurora", "Aurora", "أورورا", "أورورا"), 474, 262, "e"], [L("Englewood", "Englewood", "إنغلوود", "إنغلوود"), 326, 352, "e"], [L("Littleton", "Littleton", "ليتلتون", "ليتلتون"), 296, 418, "w"],
];
export const TOWNS_TEXT: Tx = L("Denver, Aurora, Lakewood, Englewood, Littleton, Arvada, Wheat Ridge and Edgewater", "Denver, Aurora, Lakewood, Englewood, Littleton, Arvada, Wheat Ridge et Edgewater", "دنفر وأورورا وليكوود وإنغلوود وليتلتون وأرفادا وويت ريدج وإدجووتر", "دنڤر، أورورا، ليكوود، إنغلوود، ليتلتون، أرفادا، ويت ريدج وإدجووتر");
export const PINS: [string, number, number][] = [
  ["park-hill-kitchen", 394, 226], ["wash-park-primary-bath", 340, 306], ["highlands-basement-suite", 304, 216],
  ["lakewood-deck-pergola", 230, 300], ["sloans-lake-galley-kitchen", 284, 236], ["congress-park-hall-bath", 378, 284],
];
export const PAPERWORK: [Tx, Tx, Tx][] = [
  [L("Licence", "Licence", "الترخيص", "الرخصة"), L("General contractor, City and County of Denver", "Entrepreneur général, ville et comté de Denver", "مقاول عام، مدينة ومقاطعة دنفر", "مقاول عام، المدينة والعمالة ديال دنڤر"), L("Class and number printed on every quote and every permit.", "Catégorie et numéro imprimés sur chaque devis et chaque permis.", "الفئة والرقم مطبوعان على كل عرض سعر وكل تصريح.", "الصنف والنمرة مطبوعين ف كل دوفي وكل رخصة.")],
  [L("Insurance", "Assurance", "التأمين", "التأمين"), L("General liability and workers' compensation", "Responsabilité civile et accidents du travail", "المسؤولية العامة وتعويضات العمّال", "المسؤولية المدنية وحوادث الشغل"), L("Certificates sent to you before the first day on site.", "Attestations envoyées avant le premier jour de chantier.", "نرسل إليك الشهادات قبل أول يوم في الموقع.", "كنصيفطو ليك الشواهد قبل أول نهار ف الشانطي.")],
  [L("Permits", "Permis", "التصاريح", "الرخص"), L("Pulled, tracked and closed by us", "Obtenus, suivis et clôturés par nous", "نستخرجها ونتابعها ونغلقها بأنفسنا", "حنا اللي كنخرجوهم، كنتبعوهم وكنسدوهم"), L("We draw, submit, book every inspection and meet the inspector.", "Nous dessinons, déposons, réservons chaque inspection et recevons l’inspecteur.", "نرسم ونقدّم ونحجز كل فحص ونستقبل المفتش.", "كنرسمو، كنديبوزيو، كنحجزو كل مراقبة وكنستقبلو المراقب.")],
  [L("Warranty", "Garantie", "الضمان", "الضمانة"), L("Two years on workmanship", "Deux ans sur la main-d’œuvre", "سنتان على جودة التنفيذ", "عامين على الخدمة"), L("Plus the manufacturers' warranties, which we register in your name.", "En plus des garanties fabricants, que nous enregistrons à votre nom.", "إضافة إلى ضمانات الشركات المصنّعة، التي نسجّلها باسمك.", "زايد الضمانات ديال المصانع، اللي كنسجلوهم سميتك.")],
  [L("Older homes", "Maisons anciennes", "البيوت القديمة", "الديور القدام"), L("Lead-safe certified", "Certifiés « lead-safe »", "معتمدون للعمل الآمن مع الرصاص", "عندنا الشهادة ديال الخدمة الآمنة مع الرصاص"), L("Homes built before 1978 are tested before demolition starts.", "Les maisons construites avant 1978 sont analysées avant toute démolition.", "تُفحص البيوت المبنية قبل 1978 قبل بدء الهدم.", "الديور المبنيين قبل 1978 كيتحللو قبل ما يبدا الهدان.")],
  [L("Since", "Depuis", "منذ", "من"), L("2012, in Denver", "2012, à Denver", "2012، في دنفر", "2012، ف دنڤر"), L("Carpenters, tilers and finishers on our own payroll.", "Menuisiers, carreleurs et finisseurs salariés chez nous.", "نجّارون ومبلّطون وعمّال تشطيب على كشوف رواتبنا.", "النجارة، الزلايجية وصحاب الفينيسيون خدامين عندنا بالخلصة.")],
];

export const PROCESS: [Tx, Tx, Tx][] = [
  [L("Free site visit", "Visite technique gratuite", "زيارة ميدانية مجانية", "زيارة بلاش للدار"), L("We measure, look behind what we can, and talk through what you want and what it will take.", "Nous mesurons, regardons derrière ce qui peut s’ouvrir, et parlons de ce que vous voulez et de ce que cela demandera.", "نقيس، وننظر خلف ما يمكن فتحه، ونتحدث عما تريده وما سيتطلبه.", "كنقيسو، كنشوفو مور اللي يتحل، وكنهضرو على شنو بغيتي وشنو غادي يتطلب."), L("45–60 minutes", "45 à 60 minutes", "45 إلى 60 دقيقة", "45 حتى 60 دقيقة")],
  [L("Fixed quote", "Devis ferme", "عرض سعر ثابت", "دوفي ثابت"), L("A line-by-line quote within five working days. It doesn't move more than 5% without a change order you sign.", "Un devis détaillé ligne par ligne sous cinq jours ouvrés. Il ne bouge pas de plus de 5 % sans un avenant que vous signez.", "عرض سعر مفصّل بندًا بندًا خلال خمسة أيام عمل. لا يتغيّر بأكثر من 5% دون أمر تغيير توقّعه.", "دوفي مفصل سطر بسطر ف ظرف خمسة أيام ديال الخدمة. ما كيتحركش كثر من 5% بلا ورقة تبديل كتسينيها نتا."), L("Within 5 days", "Sous 5 jours", "خلال 5 أيام", "ف ظرف 5 أيام")],
  [L("Design & selections", "Conception et choix", "التصميم والاختيارات", "التصميم والاختيارات"), L("Layouts, 3D views and a showroom day to choose cabinets, tile and fixtures. We order long-lead items early.", "Plans, vues 3D et une journée en showroom pour choisir meubles, carrelage et équipements. Nous commandons tôt ce qui a de longs délais.", "مخططات ومشاهد ثلاثية الأبعاد ويوم في صالة العرض لاختيار الخزائن والبلاط والتجهيزات. نطلب مبكرًا ما يتأخر تسليمه.", "بلانات، 3D ونهار ف الشوروم باش تختار النماليات، الزليج واللوازم. كنطلبو بكري الحوايج اللي كيعطلو."), L("2–4 weeks", "2 à 4 semaines", "من 2 إلى 4 أسابيع", "من 2 حتى 4 سيمانات")],
  [L("Permits", "Permis", "التصاريح", "الرخص"), L("We draw, submit and track permits with the City and County of Denver, and schedule every inspection.", "Nous dessinons, déposons et suivons les permis auprès de la ville et du comté de Denver, et planifions chaque inspection.", "نرسم التصاريح ونقدّمها ونتابعها لدى مدينة ومقاطعة دنفر، ونحدد موعد كل فحص.", "كنرسمو، كنديبوزيو وكنتبعو الرخص مع المدينة والعمالة ديال دنڤر، وكنحددو كل مراقبة."), L("1–3 weeks", "1 à 3 semaines", "من أسبوع إلى 3 أسابيع", "من سيمانة حتى 3 سيمانات")],
  [L("Build", "Chantier", "التنفيذ", "الخدمة"), L("One project manager, a weekly written update, dust barriers and a tidy site every evening.", "Un seul chef de projet, un compte rendu écrit chaque semaine, des protections anti-poussière et un chantier rangé chaque soir.", "مدير مشروع واحد، وتقرير مكتوب كل أسبوع، وحواجز للغبار، وموقع مرتّب كل مساء.", "مسؤول واحد على المشروع، تقرير مكتوب كل سيمانة، حواجز ديال الغبرة وشانطي منقي كل عشية."), L("As quoted", "Comme au devis", "كما في عرض السعر", "كيفما ف الدوفي")],
  [L("Walkthrough & warranty", "Réception et garantie", "جولة الاستلام والضمان", "التسليم والضمانة"), L("We fix anything on the punch list, hand over documents and stand behind the work for two years.", "Nous levons chaque réserve, remettons les documents et garantissons le travail pendant deux ans.", "نصلح كل ما في قائمة الملاحظات، ونسلّم الوثائق، ونضمن العمل لمدة سنتين.", "كنصلحو كلشي اللي ف اللائحة ديال الملاحظات، كنسلمو الوراق وكنضمنو الخدمة عامين."), L("2-year warranty", "Garantie 2 ans", "ضمان لمدة سنتين", "ضمانة ديال عامين")],
];

export const FAQ: [Tx, Tx][] = [
  [L("How accurate is the online estimate?", "L’estimation en ligne est-elle précise ?", "ما مدى دقة التقدير على الإنترنت؟", "واش التقدير ديال الأنترنيت مضبوط؟"), L("It uses the same rates our estimators use, so it's usually close. Your fixed quote follows the site visit, once we've seen the space and agreed the finishes.", "Elle utilise les mêmes tarifs que nos estimateurs, elle est donc en général proche. Votre devis ferme suit la visite, une fois l’espace vu et les finitions convenues.", "يستخدم الأسعار نفسها التي يستخدمها مقدّرونا، لذا يكون قريبًا عادةً. ويأتي عرض السعر الثابت بعد الزيارة الميدانية، بعد أن نرى المكان ونتفق على التشطيبات.", "كيخدم بنفس الأثمنة اللي كيخدمو بيها المقدرين ديالنا، داكشي علاش غالبا كيكون قريب. والدوفي الثابت كيجي من بعد الزيارة، ملي نشوفو البلاصة ونتفاهمو على الفينيسيون.")],
  [L("What's your payment schedule?", "Quel est votre échéancier de paiement ?", "ما جدول الدفعات لديكم؟", "كيفاش كيتخلص؟"), L("10% when you sign, progress payments at agreed milestones, and the last 10% only after the final walkthrough is signed off.", "10 % à la signature, des paiements aux étapes convenues, et les derniers 10 % seulement après la signature de la réception.", "10% عند التوقيع، ودفعات عند المراحل المتفق عليها، وآخر 10% فقط بعد التوقيع على جولة الاستلام النهائية.", "10% ملي كتسيني، خلصات مع المراحل اللي متفقين عليها، وآخر 10% غير من بعد ما تسيني على التسليم.")],
  [L("Are you licensed and insured?", "Êtes-vous agréés et assurés ?", "هل أنتم مرخّصون ومؤمَّنون؟", "واش عندكم الرخصة والتأمين؟"), L("Yes. We're a licensed general contractor in the City and County of Denver, with general liability and workers' compensation insurance. Certificates on request.", "Oui. Nous sommes entrepreneur général agréé dans la ville et le comté de Denver, assurés en responsabilité civile et en accidents du travail. Attestations sur demande.", "نعم. نحن مقاول عام مرخّص في مدينة ومقاطعة دنفر، ولدينا تأمين المسؤولية العامة وتعويضات العمّال. الشهادات متاحة عند الطلب.", "إيه. حنا مقاول عام مرخّص ف المدينة والعمالة ديال دنڤر، وعندنا تأمين المسؤولية المدنية وحوادث الشغل. الشواهد إلا طلبتيهم.")],
  [L("Which areas do you cover?", "Quels secteurs couvrez-vous ?", "ما المناطق التي تغطونها؟", "فين كتخدمو؟"), L("Denver and the nearby suburbs: Aurora, Lakewood, Englewood, Littleton, Arvada, Wheat Ridge and Edgewater.", "Denver et sa proche banlieue : Aurora, Lakewood, Englewood, Littleton, Arvada, Wheat Ridge et Edgewater.", "دنفر والضواحي القريبة: أورورا وليكوود وإنغلوود وليتلتون وأرفادا وويت ريدج وإدجووتر.", "دنڤر والضواحي اللي قراب: أورورا، ليكوود، إنغلوود، ليتلتون، أرفادا، ويت ريدج وإدجووتر.")],
  [L("Do you offer a warranty?", "Proposez-vous une garantie ?", "هل تقدّمون ضمانًا؟", "واش عندكم ضمانة؟"), L("Two years on workmanship, plus the manufacturers' warranties on materials, which we register for you.", "Deux ans sur la main-d’œuvre, plus les garanties fabricants sur les matériaux, que nous enregistrons pour vous.", "سنتان على جودة التنفيذ، إضافة إلى ضمانات الشركات المصنّعة على المواد، التي نسجّلها لك.", "عامين على الخدمة، زايد الضمانات ديال المصانع على الماطيريال، اللي كنسجلوهم ليك.")],
];

/* ---------- visits ---------- */
export const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const parse = (s: string) => new Date(s + "T12:00:00");
export const addDays = (s: string, n: number) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
/** A YYYY-MM-DD day in the page's language. */
export const fmt = (i: I18n, s: string, o: Intl.DateTimeFormatOptions = { weekday: "short", month: "short", day: "numeric" }) => i.date(s, { ...o, timeZone: "UTC" });
/** Visit windows, stored by these keys. */
export const WINDOWS = ["8–10am", "10am–12pm", "1–3pm", "3–5pm"];
const WINDOW_TEXT: Record<string, Tx> = {
  "8–10am": { en: "8–10am", fr: "8 h – 10 h", ar: `${ltr("8–10")} صباحًا`, da: `${ltr("8–10")} ديال الصباح` },
  "10am–12pm": { en: "10am–12pm", fr: "10 h – 12 h", ar: `${ltr("10–12")} ظهرًا`, da: `${ltr("10–12")} ديال الصباح` },
  "1–3pm": { en: "1–3pm", fr: "13 h – 15 h", ar: `${ltr("1–3")} بعد الظهر`, da: `${ltr("1–3")} ديال العشية` },
  "3–5pm": { en: "3–5pm", fr: "15 h – 17 h", ar: `${ltr("3–5")} بعد الظهر`, da: `${ltr("3–5")} ديال العشية` },
};
export const windowText = (i: I18n, w: string) => (WINDOW_TEXT[w] ? i.t(WINDOW_TEXT[w]) : w);
function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return ((h >>> 0) % 10000) / 10000;
}
export const windowFree = (day: string, w: string) => parse(day).getDay() !== 0 && !(parse(day).getDay() === 6 && w.includes("3–5")) && hash(day + w) > 0.38;
export const inArea = (zip: string) => /^80[0-2]\d\d$/.test(zip.trim());

export type Est = { id: string; kind: Kind; size: number; finish: FinishId; extras: string[]; low: number; high: number; createdAt: number };
export type Visit = { ref: string; est: Est; day: string; window: string; name: string; email: string; phone: string; address: string; zip: string; notes: string; status: "booked" | "cancelled"; createdAt: number };
