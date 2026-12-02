import { ltr, type I18n, type Tx } from "@/kit/i18n/core";

export const BASE = "/forge";
export const ADDRESS = "410 Mill Street, Austin, TX 78702";
export const PHONE = "(512) 555-0177";
export const EMAIL = "coach@forgefitness.example";
export const CAP = 12;
export const LATE_CANCEL_HOURS = 2;

const L = (en: string, fr: string, ar: string, da: string): Tx => ({ en, fr, ar, da });

/* ---------- numbers and words in each language ---------- */
/** Whole dollars: "$129". Cents only when there are some: "$16.13". */
export const usd = (i: I18n, n: number) => i.money(n, "USD", Number.isInteger(n) ? { minimumFractionDigits: 0, maximumFractionDigits: 0 } : { minimumFractionDigits: 2, maximumFractionDigits: 2 });
/** Always with cents: "$0.00". */
export const usd2 = (i: I18n, n: number) => i.money(n, "USD", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
/** "60 min". */
export const mins = (i: I18n, n: number) => i.t({ en: `${n} min`, fr: `${n} min`, ar: `${n} دقيقة`, da: `${n} دقيقة` });
/** A clock time from "18:45": "6:45pm", "18 h 45", "18:45". */
export const clock = (i: I18n, t: string) => {
  const [h, m] = t.split(":").map(Number);
  if (i.lang === "en") return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")}${h < 12 ? "am" : "pm"}`;
  if (i.lang === "fr") return m ? `${h} h ${String(m).padStart(2, "0")}` : `${h} h`;
  return `${h}:${String(m).padStart(2, "0")}`;
};
/** An hour on its own: "6am", "6 h", "6:00". */
export const hourText = (i: I18n, h: number) => (i.lang === "en" ? `${((h + 11) % 12) + 1}${h < 12 ? "am" : "pm"}` : clock(i, `${h}:00`));
/** A YYYY-MM-DD day in the page's language. */
export const fmt = (i: I18n, s: string, o: Intl.DateTimeFormatOptions = { weekday: "short", month: "short", day: "numeric" }) => i.date(s, { ...o, timeZone: "UTC" });
/** "→" or "←", the way the page reads. */
export const arrow = (i: I18n) => (i.rtl ? "←" : "→");
/** "3 times a week" etc. */
export const timesWeek = (i: I18n, n: number) => i.t({ en: `${n} times a week`, fr: `${n} fois par semaine`, ar: `${n} مرات أسبوعيًا`, da: `${n} مرات ف السيمانة` });
/** "4 a week". */
export const aWeek = (i: I18n, n: number) => i.t({ en: `${n} a week`, fr: `${n} par semaine`, ar: `${n} أسبوعيًا`, da: `${n} ف السيمانة` });
/** "Intensity 3 of 5". */
export const ofFive = (i: I18n, n: number) => i.t({ en: `${n} of 5`, fr: `${n} sur 5`, ar: `${n} من 5`, da: `${n} من 5` });

export const W = {
  home: L("Home", "Accueil", "الرئيسية", "الرئيسية"),
  schedule: L("Schedule", "Planning", "الجدول", "البرنامج"),
  classes: L("Classes", "Cours", "الحصص", "الحصص"),
  coaches: L("Coaches", "Coachs", "المدرّبون", "الكوتشات"),
  membership: L("Membership", "Abonnements", "الاشتراك", "الاشتراك"),
  visit: L("Visit", "Venir", "الزيارة", "الزيارة"),
  myForge: L("My Forge", "Mon Forge", "حسابي في Forge", "Forge ديالي"),
  trial: L("Free trial class", "Cours d’essai gratuit", "حصة تجريبية مجانية", "حصة تجريبية بلاش"),
  firstFree: L("First class free", "1er cours offert", "الحصة الأولى مجانًا", "أول حصة بلاش"),
  join: L("Join Forge", "Rejoindre Forge", "انضم إلى Forge", "دخل لـForge"),
  hours: L("Hours and directions", "Horaires et accès", "المواعيد والطريق", "الأوقات والطريق"),
  pickFree: L("Pick your free class", "Choisir votre cours offert", "اختر حصتك المجانية", "ختار الحصة ديالك اللي بلاش"),
  book: L("Book", "Réserver", "احجز", "حجز"),
  bookFree: L("Book free", "Réserver gratuitement", "احجز مجانًا", "حجز بلاش"),
  bookFreeClass: L("Book free class", "Réserver le cours offert", "احجز الحصة المجانية", "حجز الحصة اللي بلاش"),
  cancel: L("Cancel", "Annuler", "إلغاء", "لغي"),
  leave: L("Leave", "Quitter", "مغادرة", "خرج"),
  booked: L("Booked ✓", "Réservé ✓", "محجوز ✓", "محجوز ✓"),
  finished: L("Finished", "Terminé", "انتهت", "سالات"),
  full: L("Full", "Complet", "ممتلئة", "عامرة"),
  name: L("Name", "Nom", "الاسم", "السمية"),
  email: L("Email", "E-mail", "البريد الإلكتروني", "الإيميل"),
  today: L("Today", "Aujourd’hui", "اليوم", "اليوم"),
  tomorrow: L("Tomorrow", "Demain", "غدًا", "غدّا"),
  intensity: L("Intensity", "Intensité", "الشدّة", "الشدة"),
  coachedBy: L("Coached by", "Coaché par", "بإشراف", "مع الكوتش"),
  liftsTools: L("Lifts and tools", "Mouvements et matériel", "الرفعات والأدوات", "الرفعات والأدوات"),
  firstFreeLine: L("Your first class is free. Where should we send the details?", "Votre premier cours est offert. Où envoyer les détails ?", "حصتك الأولى مجانية. إلى أين نرسل التفاصيل؟", "أول حصة ديالك بلاش. فين نصيفطو ليك التفاصيل؟"),
  questions: L("Questions", "Questions", "أسئلة", "أسئلة"),
} satisfies Record<string, Tx>;
/** "N of 12 left". */
export const leftOf = (i: I18n, n: number) => i.t({ en: `${n} of ${CAP} left`, fr: `${n} sur ${CAP} restantes`, ar: `${n} من ${CAP} متاحة`, da: `${n} من ${CAP} باقيين` });
export const leftN = (i: I18n, n: number) => i.t({ en: `${n} left`, fr: `${n} restantes`, ar: `${n} متاحة`, da: `${n} باقيين` });

export type Kind = "strength" | "hiit" | "mobility";
export const KIND_LABEL: Record<Kind, Tx> = { strength: L("Strength", "Force", "القوة", "القوة"), hiit: L("Conditioning", "Conditionnement", "اللياقة", "اللياقة"), mobility: L("Mobility", "Mobilité", "المرونة", "المرونة") };

/** Photo flags. Flip one to true when its file exists in /public/img/forge; until then the designed fallback is used. */
export const PHOTOS = { nia: true, marcus: true, ivy: true, dev: true, kettlebells: true, chalk: true };
export const IMG = "/img/forge";

/** Classes are colour-coded like the plates: red is the hardest session, white the easiest. */
export type Tone = "red" | "blue" | "yellow" | "green" | "white";
export const TONE_PLATE: Record<Tone, string> = { red: "25 kg", blue: "20 kg", yellow: "15 kg", green: "10 kg", white: "5 kg" };
export const TONE_NAME: Record<Tone, Tx> = { red: L("red", "rouge", "الأحمر", "الحمر"), blue: L("blue", "bleu", "الأزرق", "الزرق"), yellow: L("yellow", "jaune", "الأصفر", "الصفر"), green: L("green", "vert", "الأخضر", "الخضر"), white: L("white", "blanc", "الأبيض", "البيض") };
export type Level = "Beginner" | "All levels" | "Intermediate";
export const LEVEL: Record<Level, Tx> = { Beginner: L("Beginner", "Débutant", "مبتدئ", "مبتدئ"), "All levels": L("All levels", "Tous niveaux", "كل المستويات", "كاع المستويات"), Intermediate: L("Intermediate", "Intermédiaire", "متوسط", "متوسط") };
export type ClassType = {
  id: string; slug: string; name: string; kind: Kind; level: Level; mins: number; short: Tx; long: Tx; expect: Tx[]; bring: Tx[]; intensity: number;
  tone: Tone; work: Tx[]; blocks: [label: Tx, mins: number][]; who: Tx;
};
const SQUAT = L("Back squat", "Squat arrière", "القرفصاء الخلفي", "السكوات اللور");
const DEAD = L("Deadlift", "Soulevé de terre", "الرفعة الميتة", "الديدليفت");
const PRESS = L("Overhead press", "Développé militaire", "الضغط فوق الرأس", "الدفع فوق الراس");
const BENCH = L("Bench press", "Développé couché", "ضغط البنش", "البنش پريس");
export const CLASSES: ClassType[] = [
  { id: "basics", slug: "barbell-basics", name: "Barbell Basics", kind: "strength", level: "Beginner", mins: 60, intensity: 2, tone: "green",
    work: [SQUAT, DEAD, PRESS, L("Barbell row", "Rowing barre", "التجديف بالبار", "الرووينگ بالبار")],
    blocks: [[L("Warm-up", "Échauffement", "الإحماء", "التسخين"), 10], [L("Main lift", "Mouvement principal", "الرفعة الرئيسية", "الرفعة الكبيرة"), 30], [L("Accessories", "Accessoires", "تمارين مساعدة", "التمارين المساعدة"), 15], [L("Notes", "Notes", "الملاحظات", "الملاحظات"), 5]],
    who: L("New to barbells, or back after a long break.", "Nouveau à la barre, ou de retour après une longue pause.", "جديد على البار، أو عائد بعد انقطاع طويل.", "جديد مع البار، ولا راجع من بعد مدة طويلة."),
    short: L("Learn the squat, hinge, press and pull with a coach at your shoulder.", "Apprenez le squat, la charnière de hanche, la poussée et le tirage avec un coach à vos côtés.", "تعلّم القرفصاء والانثناء من الورك والدفع والسحب ومدرّبك بجانبك.", "تعلم السكوات، الانحناء من الورك، الدفع والجبيد والكوتش حداك."),
    long: L("The class to start with. Each session focuses on one lift: we break it down, drill it with light weight and build it up in sets you can actually do with good form. By week four most people are lifting more than they thought they would.", "Le cours pour commencer. Chaque séance se concentre sur un mouvement : on le décompose, on le répète à charge légère et on le construit en séries réalisables avec une bonne technique. À la quatrième semaine, la plupart soulèvent plus qu’ils ne l’imaginaient.", "الحصة التي تبدأ بها. تركّز كل حصة على رفعة واحدة: نفكّكها، ونتدرّب عليها بوزن خفيف، ونبنيها في مجموعات تستطيع أداءها بأسلوب صحيح. وبحلول الأسبوع الرابع يرفع معظم الناس أكثر مما توقّعوا.", "هادي هي الحصة اللي كتبدا بيها. كل حصة كتركز على رفعة وحدة: كنفككوها، كنعاودوها بوزن خفيف وكنبنيوها ف سيريات تقدر تديرها بطريقة صحيحة. ف السيمانة الرابعة أغلب الناس كيهزو كثر مما كانو كيتسناو."),
    expect: [L("10-minute warm-up and mobility", "Échauffement et mobilité de 10 minutes", "إحماء ومرونة لمدة 10 دقائق", "10 دقايق ديال التسخين والمرونة"), L("One main lift, coached in small groups", "Un mouvement principal, coaché en petits groupes", "رفعة رئيسية واحدة بإشراف في مجموعات صغيرة", "رفعة وحدة كبيرة، مع الكوتش ف مجموعات صغار"), L("Accessory work for the muscles that lift uses", "Travail accessoire pour les muscles sollicités", "تمارين مساعدة للعضلات التي تستخدمها تلك الرفعة", "تمارين مساعدة للعضلات اللي كتخدم ف داك الرفعة"), L("Notes in the app for next time", "Des notes dans l’appli pour la prochaine fois", "ملاحظات في التطبيق للمرة القادمة", "ملاحظات ف التطبيق للمرة الجاية")],
    bring: [L("Flat shoes or bare feet", "Chaussures plates ou pieds nus", "حذاء مسطّح أو حافي القدمين", "صباط مبسط ولا حافي"), L("Water", "De l’eau", "ماء", "الما"), L("Nothing else: we have the rest", "Rien d’autre : on a le reste", "لا شيء آخر: لدينا الباقي", "والو آخر: الباقي عندنا")] },
  { id: "heavy", slug: "heavy-day", name: "Heavy Day", kind: "strength", level: "Intermediate", mins: 60, intensity: 4, tone: "blue",
    work: [SQUAT, BENCH, DEAD],
    blocks: [[L("Ramp-up", "Montée en charge", "التدرّج", "الطلوع بالوزن"), 12], [L("Main lift", "Mouvement principal", "الرفعة الرئيسية", "الرفعة الكبيرة"), 28], [L("Supplemental", "Complémentaire", "تمارين تكميلية", "تمارين مكمّلة"), 15], [L("Log", "Carnet", "التسجيل", "التسجيل"), 5]],
    who: L("You know the three lifts and want numbers that go up on purpose.", "Vous connaissez les trois mouvements et voulez que vos charges montent pour de bon.", "تعرف الرفعات الثلاث وتريد أرقامًا ترتفع عن قصد.", "كتعرف التلاتة ديال الرفعات وبغيتي الأرقام ديالك يطلعو بنية."),
    short: L("Strength cycles built around the big three, with tracked numbers.", "Des cycles de force autour des trois grands mouvements, avec suivi des charges.", "دورات قوة مبنية حول الرفعات الثلاث الكبرى، مع أرقام مسجّلة.", "دورات ديال القوة على التلاتة الكبار، والأرقام متبوعين."),
    long: L("For people who know the lifts and want to get stronger on purpose. Heavy Day runs in eight-week cycles on squat, bench and deadlift, with percentages from your one-rep max and a test week at the end.", "Pour ceux qui maîtrisent les mouvements et veulent devenir plus forts, méthodiquement. Heavy Day fonctionne en cycles de huit semaines sur squat, développé couché et soulevé de terre, avec des pourcentages de votre maximum et une semaine de test à la fin.", "لمن يعرف الرفعات ويريد أن يصبح أقوى عن قصد. تسير Heavy Day في دورات من ثمانية أسابيع على القرفصاء والبنش والرفعة الميتة، بنسب من أقصى رفعة لك وأسبوع اختبار في النهاية.", "للناس اللي كيعرفو الرفعات وبغاو يوليو أقوى بنية. Heavy Day كتمشي ف دورات ديال تمنية سيمانات على السكوات، البنش والديدليفت، بنسب من الماكس ديالك وسيمانة ديال الاختبار ف الأخير."),
    expect: [L("Ramp-up sets to your working weight", "Séries de montée jusqu’à votre charge de travail", "مجموعات تدرّج حتى وزن العمل", "سيريات ديال الطلوع حتى لوزن الخدمة"), L("Main lift by percentage", "Mouvement principal au pourcentage", "الرفعة الرئيسية بالنسبة المئوية", "الرفعة الكبيرة بالنسبة"), L("Supplemental and accessory work", "Travail complémentaire et accessoire", "تمارين تكميلية ومساعدة", "تمارين مكمّلة ومساعدة"), L("A logged result every session", "Un résultat noté à chaque séance", "نتيجة مسجّلة في كل حصة", "نتيجة مسجلة ف كل حصة")],
    bring: [L("Lifting shoes if you have them", "Chaussures d’haltérophilie si vous en avez", "حذاء رفع الأثقال إن كان لديك", "صباط ديال الرفع إلا عندك"), L("Belt optional", "Ceinture facultative", "الحزام اختياري", "السمطة اختيارية"), L("Your numbers, or use our max calculator", "Vos charges, ou notre calculateur de max", "أرقامك، أو استخدم حاسبة الحد الأقصى", "الأرقام ديالك، ولا خدم بالحاسبة ديال الماكس")] },
  { id: "engine", slug: "engine-30", name: "Engine 30", kind: "hiit", level: "All levels", mins: 30, intensity: 5, tone: "red",
    work: [L("Rower", "Rameur", "جهاز التجديف", "الرامور"), L("Air bike", "Air bike", "الدراجة الهوائية", "البيكالة ديال الهوا"), L("Sled", "Traîneau", "الزلاجة", "الزلاجة")],
    blocks: [[L("Warm-up", "Échauffement", "الإحماء", "التسخين"), 5], [L("Intervals", "Intervalles", "فترات متقطعة", "الفترات"), 20], [L("Cool-down", "Retour au calme", "التهدئة", "التبريد"), 5]],
    who: L("Anyone with half an hour and a desk to get back to.", "Quiconque a une demi-heure et un bureau à retrouver.", "لكل من لديه نصف ساعة ومكتب ينتظر عودته.", "لأي واحد عندو نص ساعة وبيرو خاصو يرجع ليه."),
    short: L("Thirty minutes of rowers, bikes and sleds. Lunch-break friendly.", "Trente minutes de rameurs, de vélos et de traîneaux. Idéal à la pause déjeuner.", "ثلاثون دقيقة من التجديف والدراجات والزلاجات. تناسب استراحة الغداء.", "تلاتين دقيقة ديال الرامور، البيكالات والزلاجات. مناسبة لوقت الغدا."),
    long: L("Short, hard and scalable. Intervals on rowers, air bikes and sleds, with every effort scaled to you. You'll be out of breath and back at your desk in under 45 minutes, showered.", "Court, intense et adaptable. Des intervalles sur rameurs, air bikes et traîneaux, chaque effort adapté à vous. Vous serez essoufflé et de retour au bureau en moins de 45 minutes, douché.", "قصيرة وشاقة وقابلة للتكييف. فترات على أجهزة التجديف والدراجات الهوائية والزلاجات، وكل مجهود مكيّف لك. ستنقطع أنفاسك وتعود إلى مكتبك في أقل من 45 دقيقة، بعد الاستحمام.", "قصيرة، صعيبة وكتتعدل على قدك. فترات على الرامور، البيكالات ديال الهوا والزلاجات، وكل مجهود على قدك. غادي يتقطع ليك النفس وترجع للبيرو ف أقل من 45 دقيقة، ودوشتي."),
    expect: [L("5-minute warm-up", "Échauffement de 5 minutes", "إحماء لمدة 5 دقائق", "5 دقايق ديال التسخين"), L("20 minutes of intervals", "20 minutes d’intervalles", "20 دقيقة من الفترات المتقطعة", "20 دقيقة ديال الفترات"), L("A cool-down and stretch", "Retour au calme et étirements", "تهدئة وتمدّد", "تبريد وتمطيط"), L("Your scores on the board", "Vos scores au tableau", "نتائجك على اللوحة", "النتائج ديالك ف اللوحة")],
    bring: [L("Trainers", "Baskets", "حذاء رياضي", "سبرديلة"), L("A towel", "Une serviette", "منشفة", "فوطة"), L("Water", "De l’eau", "ماء", "الما")] },
  { id: "kettle", slug: "kettlebell-flow", name: "Kettlebell Flow", kind: "hiit", level: "All levels", mins: 45, intensity: 3, tone: "yellow",
    work: [L("Swing", "Swing", "التأرجح", "السوينگ"), L("Clean", "Épaulé", "السحب إلى الكتف", "الكلين"), L("Press", "Développé", "الدفع", "الدفع"), L("Loaded carry", "Marche chargée", "المشي بالأثقال", "المشي بالتقل")],
    blocks: [[L("Technique", "Technique", "التقنية", "التقنية"), 12], [L("Circuits", "Circuits", "الدوائر", "الدورات"), 25], [L("Carries", "Marches chargées", "المشي بالأثقال", "المشي بالتقل"), 8]],
    who: L("Strength and conditioning in one session, without a barbell.", "Force et conditionnement en une séance, sans barre.", "القوة واللياقة في حصة واحدة، بلا بار.", "القوة واللياقة ف حصة وحدة، بلا بار."),
    short: L("Swings, cleans and carries in flowing circuits. Strength meets cardio.", "Swings, épaulés et marches chargées en circuits fluides. La force rencontre le cardio.", "تأرجحات وسحب ومشي بالأثقال في دوائر متصلة. القوة تلتقي بالتحمّل.", "سوينگ، كلين ومشي بالتقل ف دورات متصلين. القوة مع الكارديو."),
    long: L("Kettlebells build strength and fitness at the same time. We teach the swing properly, then link movements into circuits that keep your heart rate up without hammering your joints.", "Les kettlebells développent force et forme en même temps. Nous enseignons correctement le swing, puis enchaînons les mouvements en circuits qui maintiennent le cœur élevé sans malmener les articulations.", "تبني الكيتلبل القوة واللياقة في آن واحد. نعلّمك التأرجح كما يجب، ثم نربط الحركات في دوائر تُبقي نبضك مرتفعًا دون أن ترهق مفاصلك.", "الكيتلبل كيبني القوة واللياقة ف نفس الوقت. كنعلموك السوينگ مزيان، ومن بعد كنربطو الحركات ف دورات كيخليو القلب طالع بلا ما يتعبو المفاصل."),
    expect: [L("Technique block on one movement", "Bloc technique sur un mouvement", "جزء تقني على حركة واحدة", "جزء ديال التقنية على حركة وحدة"), L("Two or three circuits", "Deux ou trois circuits", "دائرتان أو ثلاث", "جوج ولا تلت دورات"), L("Loaded carries to finish", "Marches chargées pour finir", "مشي بالأثقال في الختام", "المشي بالتقل ف الأخير"), L("Weights chosen with a coach", "Charges choisies avec un coach", "أوزان تُختار مع المدرّب", "الأوزان كتختارهم مع الكوتش")],
    bring: [L("Flat shoes", "Chaussures plates", "حذاء مسطّح", "صباط مبسط"), L("Water", "De l’eau", "ماء", "الما")] },
  { id: "unlock", slug: "unlock-mobility", name: "Unlock", kind: "mobility", level: "All levels", mins: 45, intensity: 1, tone: "white",
    work: [L("Hips", "Hanches", "الوركان", "الورك"), L("Ankles", "Chevilles", "الكاحلان", "الكعبة"), L("Shoulders", "Épaules", "الكتفان", "الكتاف"), L("Upper back", "Haut du dos", "أعلى الظهر", "الفوق ديال الظهر")],
    blocks: [[L("Breath and prep", "Respiration et préparation", "التنفّس والتحضير", "التنفس والتوجاد"), 8], [L("Flows", "Enchaînements", "تسلسلات حركية", "حركات متصلة"), 17], [L("Long holds", "Postures tenues", "ثبات طويل", "ثبات طويل"), 10], [L("Quiet", "Calme", "هدوء", "الهدوء"), 10]],
    who: L("Stiff from sitting, or stuck at the bottom of your squat.", "Raide à force d’être assis, ou bloqué en bas du squat.", "متيبّس من الجلوس، أو عالق في أسفل القرفصاء.", "مشدود من الگلسة، ولا محصور ف التحت ديال السكوات."),
    short: L("Mobility and recovery for hips, shoulders and backs that sit all day.", "Mobilité et récupération pour les hanches, épaules et dos assis toute la journée.", "مرونة واستشفاء للأوراك والأكتاف والظهور التي تجلس طوال اليوم.", "مرونة وراحة للورك، الكتاف والظهر اللي گالسين النهار كامل."),
    long: L("A slower class that makes the rest of your training better. Joint-by-joint mobility, breathing and long holds, with a focus on the positions you need for squatting and pressing overhead.", "Un cours plus lent qui améliore tout le reste de votre entraînement. Mobilité articulation par articulation, respiration et postures tenues, en insistant sur les positions du squat et du développé au-dessus de la tête.", "حصة أهدأ تحسّن بقية تدريبك. مرونة مفصلًا بمفصل، وتنفّس، وثبات طويل، مع التركيز على الأوضاع التي تحتاجها للقرفصاء والدفع فوق الرأس.", "حصة بالشوية كتحسن الباقي ديال التدريب ديالك. مرونة مفصل بمفصل، تنفس وثبات طويل، مع التركيز على الوضعيات اللي خاصاك ف السكوات والدفع فوق الراس."),
    expect: [L("Breathing and joint prep", "Respiration et préparation articulaire", "التنفّس وتحضير المفاصل", "التنفس وتوجاد المفاصل"), L("Guided mobility flows", "Enchaînements de mobilité guidés", "تسلسلات مرونة موجّهة", "حركات ديال المرونة مع الكوتش"), L("Long holds with props", "Postures tenues avec accessoires", "ثبات طويل بأدوات مساعدة", "ثبات طويل بالأدوات"), L("Ten quiet minutes at the end", "Dix minutes de calme à la fin", "عشر دقائق هادئة في النهاية", "عشر دقايق ديال الهدوء ف الأخير")],
    bring: [L("Comfortable clothes", "Des vêtements confortables", "ملابس مريحة", "حوايج مريحين"), L("Socks", "Des chaussettes", "جوارب", "تقاشر")] },
];
export const classById = (id: string) => CLASSES.find((c) => c.id === id);
export const classBySlug = (s: string) => CLASSES.find((c) => c.slug === s);

export type Coach = { id: "nia" | "marcus" | "ivy" | "dev"; slug: string; name: Tx; first: Tx; rest: Tx; role: Tx; certs: Tx[]; bio: Tx; teaches: string[]; since: number; lift: Tx; num: string; unit: string; numLabel: Tx; fixes: Tx };
const C = (s: string): Tx => L(s, s, s, s);
export const COACHES: Coach[] = [
  { id: "nia", slug: "nia-okafor", num: "190", unit: "kg", since: 2016, teaches: ["basics", "heavy"],
    name: L("Nia Okafor", "Nia Okafor", "نيا أوكافور", "نيا أوكافور"), first: L("Nia", "Nia", "نيا", "نيا"), rest: L("Okafor", "Okafor", "أوكافور", "أوكافور"),
    numLabel: L("Deadlift", "Soulevé de terre", "الرفعة الميتة", "الديدليفت"), fixes: L("Your squat depth and your bar path. Usually in that order.", "La profondeur de votre squat et la trajectoire de la barre. En général dans cet ordre.", "عمق قرفصائك ومسار البار. وغالبًا بهذا الترتيب.", "العمق ديال السكوات ديالك والطريق ديال البار. غالبا بهاد الترتيب."),
    role: L("Head coach · strength", "Coach principale · force", "المدرّبة الرئيسية · القوة", "الكوتش الرئيسية · القوة"), certs: [C("CSCS"), C("USA Weightlifting L1")],
    lift: L("Deadlift 190 kg", "Soulevé de terre 190 kg", "الرفعة الميتة 190 kg", "الديدليفت 190 kg"),
    bio: L("Nia opened Forge to coach strength properly in small groups. Former competitive powerlifter; patient with beginners, strict about depth.", "Nia a ouvert Forge pour coacher la force correctement, en petits groupes. Ancienne powerlifteuse de compétition ; patiente avec les débutants, intransigeante sur la profondeur.", "افتتحت نيا Forge لتدريب القوة كما يجب في مجموعات صغيرة. رافعة أثقال سابقة في المنافسات؛ صبورة مع المبتدئين، وصارمة في العمق.", "نيا حلات Forge باش تدرب القوة مزيان ف مجموعات صغار. كانت كتشارك ف مسابقات الپاورليفتينگ؛ صبورة مع المبتدئين، وقاصحة ف العمق.") },
  { id: "marcus", slug: "marcus-hale", num: "6:31", unit: "", since: 2018, teaches: ["engine", "kettle"],
    name: L("Marcus Hale", "Marcus Hale", "ماركوس هيل", "ماركوس هيل"), first: L("Marcus", "Marcus", "ماركوس", "ماركوس"), rest: L("Hale", "Hale", "هيل", "هيل"),
    numLabel: L("2,000 m row", "2 000 m au rameur", "تجديف 2,000 م", "2000 متر ف الرامور"), fixes: L("Your pacing. Most people start a 500 too fast and pay for it at 300.", "Votre allure. La plupart partent trop vite sur un 500 et le paient à 300.", "إيقاعك. معظم الناس يبدؤون الـ500 بسرعة زائدة ويدفعون الثمن عند الـ300.", "الريتم ديالك. أغلب الناس كيبداو الـ500 بالزربة وكيخلصوها ف الـ300."),
    role: L("Conditioning coach", "Coach conditionnement", "مدرّب اللياقة", "كوتش اللياقة"), certs: [C("CPT"), C("Precision Nutrition L1")],
    lift: L("2k row 6:31", "2 000 m au rameur en 6:31", "تجديف 2 كم في 6:31", "2 كلم ف الرامور ف 6:31"),
    bio: L("Marcus programs every Engine 30 session and knows exactly how hard to push you. Ex-rower who still holds the gym's 2k record.", "Marcus programme chaque séance d’Engine 30 et sait exactement jusqu’où vous pousser. Ancien rameur, il détient toujours le record du club sur 2 000 m.", "يبرمج ماركوس كل حصص Engine 30 ويعرف تمامًا إلى أي حد يدفعك. مجدّف سابق ما زال يحمل رقم النادي في الألفي متر.", "ماركوس هو اللي كيبرمج كل حصة ديال Engine 30 وكيعرف بالضبط شحال يدفعك. كان كيجدف وباقي عندو الريكور ديال الصالة ف 2 كلم.") },
  { id: "ivy", slug: "ivy-chen", num: "0", unit: "cm", since: 2019, teaches: ["unlock", "basics"],
    name: L("Ivy Chen", "Ivy Chen", "آيفي تشن", "آيفي تشن"), first: L("Ivy", "Ivy", "آيفي", "آيفي"), rest: L("Chen", "Chen", "تشن", "تشن"),
    numLabel: L("Nose to floor, pancake stretch", "Nez au sol, étirement en grand écart facial", "الأنف على الأرض، تمدّد الفتح", "النيف ف الأرض، تمطيط الفتح"), fixes: L("The ankles and hips that stop your squat before your strength does.", "Les chevilles et les hanches qui bloquent votre squat avant votre force.", "الكاحلان والوركان اللذان يوقفان قرفصاءك قبل أن تنفد قوتك.", "الكعبة والورك اللي كيحبسو السكوات ديالك قبل ما تسالي القوة ديالك."),
    role: L("Mobility & recovery", "Mobilité et récupération", "المرونة والاستشفاء", "المرونة والراحة"), certs: [L("Physical therapist assistant", "Assistante kinésithérapeute", "مساعدة معالج فيزيائي", "مساعدة ف الترويض الطبي"), C("FRC mobility specialist")],
    lift: L("Pancake stretch, nose to floor", "Grand écart facial, nez au sol", "تمدّد الفتح، الأنف على الأرض", "تمطيط الفتح، النيف ف الأرض"),
    bio: L("Ivy spent six years in physical therapy clinics before joining Forge. She'll find the reason your squat is stuck, and it's usually your ankles.", "Ivy a passé six ans en cabinet de kinésithérapie avant de rejoindre Forge. Elle trouvera pourquoi votre squat bloque, et ce sont souvent vos chevilles.", "قضت آيفي ست سنوات في عيادات العلاج الفيزيائي قبل أن تنضم إلى Forge. ستجد سبب تعثّر قرفصائك، وغالبًا ما يكون الكاحلين.", "آيفي دازت ستة سنين ف عيادات الترويض قبل ما تجي لـForge. غادي تلقى علاش السكوات ديالك محصور، وغالبا الكعبة.") },
  { id: "dev", slug: "dev-patel", num: "2×32", unit: "kg", since: 2021, teaches: ["kettle", "heavy", "engine"],
    name: L("Dev Patel", "Dev Patel", "ديف باتيل", "ديف باتيل"), first: L("Dev", "Dev", "ديف", "ديف"), rest: L("Patel", "Patel", "باتيل", "باتيل"),
    numLabel: L("Clean and press, 10 reps", "Épaulé-développé, 10 répétitions", "سحب ودفع، 10 تكرارات", "كلين ودفع، 10 مرات"), fixes: L("Your kettlebell swing, and a plan for the days you train alone.", "Votre swing au kettlebell, et un plan pour les jours où vous vous entraînez seul.", "تأرجحك بالكيتلبل، وخطة للأيام التي تتدرّب فيها وحدك.", "السوينگ ديالك بالكيتلبل، وخطة للأيام اللي كتدرب فيهم بوحدك."),
    role: L("Coach · kettlebells & open gym", "Coach · kettlebells et accès libre", "مدرّب · الكيتلبل والصالة المفتوحة", "كوتش · الكيتلبل والصالة الحرة"), certs: [C("StrongFirst SFG I"), C("CPT")],
    lift: L("Two 32 kg bells, 10 clean & press", "Deux kettlebells de 32 kg, 10 épaulés-développés", "كيتلبلان بوزن 32 kg، 10 سحب ودفع", "جوج كيتلبلات ديال 32 kg، 10 كلين ودفع"),
    bio: L("Dev runs early mornings and open gym. He'll write you a program for the days you train alone, and check it actually happened.", "Dev s’occupe des matins tôt et de l’accès libre. Il vous écrira un programme pour les jours où vous vous entraînez seul, et vérifiera qu’il a bien été fait.", "يتولّى ديف الصباحات الباكرة والصالة المفتوحة. سيكتب لك برنامجًا للأيام التي تتدرّب فيها وحدك، ويتحقق من أنك نفّذته فعلًا.", "ديف هو اللي كيدير الصباح بكري والصالة الحرة. غادي يكتب ليك برنامج للأيام اللي كتدرب فيهم بوحدك، ويتأكد بلي درتيه بصح.") },
];
export const coachById = (id: string) => COACHES.find((c) => c.id === id);
export const coachBySlug = (s: string) => COACHES.find((c) => c.slug === s);

/** Weekly timetable: weekday (0 = Monday) → [time, class, coach]. */
export const TIMETABLE: Record<number, [string, string, string][]> = {
  0: [["06:00", "heavy", "dev"], ["07:15", "engine", "marcus"], ["12:15", "engine", "marcus"], ["17:30", "basics", "nia"], ["18:45", "heavy", "nia"], ["20:00", "unlock", "ivy"]],
  1: [["06:00", "kettle", "dev"], ["07:15", "basics", "ivy"], ["12:15", "kettle", "marcus"], ["17:30", "engine", "marcus"], ["18:45", "basics", "nia"], ["20:00", "unlock", "ivy"]],
  2: [["06:00", "heavy", "dev"], ["07:15", "engine", "marcus"], ["12:15", "engine", "dev"], ["17:30", "basics", "nia"], ["18:45", "heavy", "nia"], ["20:00", "unlock", "ivy"]],
  3: [["06:00", "kettle", "dev"], ["07:15", "basics", "ivy"], ["12:15", "kettle", "marcus"], ["17:30", "engine", "marcus"], ["18:45", "basics", "nia"], ["20:00", "unlock", "ivy"]],
  4: [["06:00", "heavy", "dev"], ["07:15", "engine", "marcus"], ["12:15", "engine", "marcus"], ["17:30", "kettle", "dev"], ["18:45", "heavy", "nia"]],
  5: [["08:00", "basics", "nia"], ["09:15", "engine", "marcus"], ["10:30", "kettle", "dev"], ["11:45", "unlock", "ivy"]],
  6: [["09:00", "unlock", "ivy"], ["10:15", "basics", "nia"]],
};
/** Weekday names, Monday first, in each language. */
export const DAY_NAMES: Tx<string[]> = {
  en: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  fr: ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"],
  ar: ["الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت", "الأحد"],
  da: ["التنين", "التلات", "لاربع", "الخميس", "الجمعة", "السبت", "الحد"],
};
export const CLASSES_PER_WEEK = Object.values(TIMETABLE).reduce((n, d) => n + d.length, 0);

/** Open gym, by weekday (0 = Monday): [opens, closes] in hours. */
export const OPEN_GYM: Record<number, [number, number]> = { 0: [5, 23], 1: [5, 23], 2: [5, 23], 3: [5, 23], 4: [5, 23], 5: [7, 20], 6: [7, 20] };
export type HourGroup = "Classes" | "Open gym" | "Front desk";
export const HOUR_GROUP: Record<HourGroup, Tx> = { Classes: L("Classes", "Cours", "الحصص", "الحصص"), "Open gym": L("Open gym", "Accès libre", "الصالة المفتوحة", "الصالة الحرة"), "Front desk": L("Front desk", "Accueil", "الاستقبال", "الاستقبال") };
const MF = L("Mon to Fri", "Du lundi au vendredi", "من الاثنين إلى الجمعة", "من التنين حتى للجمعة");
export const HOURS: [HourGroup, Tx, Tx][] = [
  ["Classes", MF, L("6am to 9pm", "6 h – 21 h", "6:00 – 21:00", "6:00 – 21:00")], ["Classes", L("Saturday", "Samedi", "السبت", "السبت"), L("8am to 12:30pm", "8 h – 12 h 30", "8:00 – 12:30", "8:00 – 12:30")], ["Classes", L("Sunday", "Dimanche", "الأحد", "الحد"), L("9am to 11:15am", "9 h – 11 h 15", "9:00 – 11:15", "9:00 – 11:15")],
  ["Open gym", MF, L("5am to 11pm", "5 h – 23 h", "5:00 – 23:00", "5:00 – 23:00")], ["Open gym", L("Sat and Sun", "Samedi et dimanche", "السبت والأحد", "السبت والحد"), L("7am to 8pm", "7 h – 20 h", "7:00 – 20:00", "7:00 – 20:00")],
  ["Front desk", MF, L("7am to 8pm", "7 h – 20 h", "7:00 – 20:00", "7:00 – 20:00")], ["Front desk", L("Saturday", "Samedi", "السبت", "السبت"), L("8am to 1pm", "8 h – 13 h", "8:00 – 13:00", "8:00 – 13:00")],
];

/** What is on the floor. Six racks, two lifters each: that is where twelve comes from. */
export const FLOOR: [n: Tx, unit: string, label: Tx, note: Tx][] = [
  [C("6"), "", L("Power racks", "Racks de force", "أقفاص القوة", "الراكات"), L("Two lifters to a rack. That is where twelve comes from.", "Deux pratiquants par rack. D’où le chiffre douze.", "رافعان في كل قفص. ومن هنا جاء الرقم اثنا عشر.", "جوج ف كل راك. ومن هنا جا الرقم تناش.")],
  [C("4"), "", L("Deadlift platforms", "Plateformes de soulevé", "منصات الرفعة الميتة", "پلاتفورمات ديال الديدليفت"), L("Plywood and rubber. Chalk is allowed, and swept up nightly.", "Contreplaqué et caoutchouc. La magnésie est autorisée, et balayée chaque soir.", "خشب رقائقي ومطاط. المغنيسيا مسموحة، وتُكنس كل ليلة.", "خشب وكاوتشو. المانيزي مسموحة، وكتتشطب كل ليلة.")],
  [C("16"), "", L("Barbells", "Barres", "البارات", "البارات"), L("Ten at 20 kg, four at 15 kg, two 7 kg technique bars.", "Dix de 20 kg, quatre de 15 kg, deux barres techniques de 7 kg.", "عشرة بوزن 20 kg، وأربعة بوزن 15 kg، واثنان تقنيان بوزن 7 kg.", "عشرة ديال 20 kg، ربعة ديال 15 kg، وجوج ديال التقنية ديال 7 kg.")],
  [L("1.25 to 25", "1,25 à 25", "1.25 إلى 25", "1.25 حتى 25"), "kg", L("Plates", "Disques", "الأقراص", "الصيكان"), L("Colour-coded bumpers and change plates, in pairs.", "Disques bumper codés par couleur et petits disques, par paires.", "أقراص ملوّنة وأقراص صغيرة للتعديل، أزواجًا.", "صيكان ملونين وصيكان صغار، جوج بجوج.")],
  [L("4 to 32", "4 à 32", "4 إلى 32", "4 حتى 32"), "kg", L("Kettlebells", "Kettlebells", "الكيتلبل", "الكيتلبلات"), L("In pairs. Two kilos apart up to 16, four apart after.", "Par paires. De deux en deux kilos jusqu’à 16, puis de quatre en quatre.", "أزواجًا. بفارق كيلوغرامين حتى 16، ثم أربعة بعدها.", "جوج بجوج. بجوج كيلو حتى لـ16، ومن بعد بربعة.")],
  [C("14"), "", L("Rowers", "Rameurs", "أجهزة التجديف", "الرامورات"), L("Air-resistance rowers. Damper set by your coach, not by ego.", "Rameurs à air. Résistance réglée par votre coach, pas par votre ego.", "أجهزة تجديف بمقاومة الهواء. يضبط المدرّب المقاومة، لا الغرور.", "رامورات بالهوا. الكوتش هو اللي كيضبط المقاومة، ماشي الغرور.")],
  [C("10"), "", L("Air bikes", "Air bikes", "الدراجات الهوائية", "البيكالات ديال الهوا"), L("The fan gets harder the harder you push.", "Le ventilateur résiste d’autant plus que vous poussez fort.", "تزداد مقاومة المروحة كلما ضغطت أكثر.", "كل ما دفعتي كثر، المروحة كتقصح كثر.")],
  [C("20"), "m", L("Sled lane", "Piste de traîneau", "مسار الزلاجة", "الطريق ديال الزلاجة"), L("Two sleds on turf, loaded from 20 kg.", "Deux traîneaux sur gazon, chargés dès 20 kg.", "زلاجتان على عشب صناعي، تُحمّلان ابتداءً من 20 kg.", "جوج زلاجات على العشب، كيتعمرو من 20 kg.")],
];

/** The first month, as it is actually run. Eight classes: it fits inside Core. */
export const FIRST_FOUR: { title: Tx; sessions: Tx; load: Tx; body: Tx }[] = [
  { title: L("Assessment", "Évaluation", "التقييم", "التقييم"), sessions: L("1 class, free", "1 cours, offert", "حصة واحدة، مجانية", "حصة وحدة، بلاش"), load: L("Empty bar, 20 kg", "Barre à vide, 20 kg", "البار فارغًا، 20 kg", "البار خاوي، 20 kg"), body: L("Your free class. Arrive ten minutes early: a coach checks your squat, hinge, press and overhead reach, then writes down your starting weights.", "Votre cours offert. Arrivez dix minutes en avance : un coach vérifie votre squat, votre charnière, votre développé et votre mobilité au-dessus de la tête, puis note vos charges de départ.", "حصتك المجانية. احضر قبل عشر دقائق: يفحص المدرّب قرفصاءك وانثناءك ودفعك ومدى ذراعيك فوق الرأس، ثم يدوّن أوزانك الأولى.", "الحصة ديالك اللي بلاش. جي عشر دقايق قبل: الكوتش كيشوف السكوات، الانحناء، الدفع وشحال كتوصل فوق راسك، ومن بعد كيكتب الأوزان اللولين ديالك.") },
  { title: L("Squat and press", "Squat et développé", "القرفصاء والدفع", "السكوات والدفع"), sessions: L("2 × Barbell Basics", "2 × Barbell Basics", "2 × Barbell Basics", "2 × Barbell Basics"), load: L("Light, 2.5 kg jumps", "Léger, par paliers de 2,5 kg", "خفيف، بزيادات 2.5 kg", "خفيف، بزيادة 2.5 kg"), body: L("Depth before load. We build your squat up from the empty bar and teach you to press without leaning back.", "La profondeur avant la charge. Nous construisons votre squat à partir de la barre à vide et vous apprenons à pousser sans vous cambrer.", "العمق قبل الوزن. نبني قرفصاءك من البار الفارغ ونعلّمك الدفع دون أن تميل إلى الخلف.", "العمق قبل الوزن. كنبنيو السكوات ديالك من البار الخاوي وكنعلموك تدفع بلا ما تميل لور.") },
  { title: L("Hinge and pull", "Charnière et tirage", "الانثناء والسحب", "الانحناء والجبيد"), sessions: L("2 × Basics, 1 × Unlock", "2 × Basics, 1 × Unlock", "2 × Basics، 1 × Unlock", "2 × Basics، 1 × Unlock"), load: L("First working sets", "Premières séries de travail", "أولى مجموعات العمل", "أول سيريات ديال الخدمة"), body: L("Bracing, the hinge and your first deadlifts, from blocks if your hips need it. One Unlock class for ankles and hips.", "Le gainage, la charnière et vos premiers soulevés de terre, sur cales si vos hanches en ont besoin. Un cours Unlock pour les chevilles et les hanches.", "شدّ الجذع، والانثناء، وأولى رفعاتك الميتة، من فوق مكعبات إن احتاج وركاك ذلك. وحصة Unlock للكاحلين والوركين.", "شد الكرش، الانحناء وأول ديدليفت ديالك، من فوق البلوكات إلا كان الورك ديالك محتاج. وحصة Unlock للكعبة والورك.") },
  { title: L("First tested lifts", "Premiers tests", "أول رفعات مختبَرة", "أول رفعات مجربين"), sessions: L("2 × Barbell Basics", "2 × Barbell Basics", "2 × Barbell Basics", "2 × Barbell Basics"), load: L("A coached set of five", "Une série de cinq, coachée", "مجموعة من خمس تكرارات بإشراف", "سيري ديال خمسة مع الكوتش"), body: L("A coached set of five on squat, press and deadlift. The numbers go in your log and your coach plans the next eight weeks from them.", "Une série de cinq coachée au squat, au développé et au soulevé de terre. Les charges vont dans votre carnet et votre coach planifie les huit semaines suivantes à partir d’elles.", "مجموعة من خمس تكرارات بإشراف على القرفصاء والدفع والرفعة الميتة. تُسجَّل الأرقام في سجلّك ويخطط مدرّبك للأسابيع الثمانية التالية بناءً عليها.", "سيري ديال خمسة مع الكوتش ف السكوات، الدفع والديدليفت. الأرقام كتدخل للسجل ديالك والكوتش كيخطط بيهم التمنية سيمانات الجايين.") },
];

export type PlanId = "drop" | "pack" | "core" | "unl";
export const PLANS: { id: PlanId; name: Tx; price: number; per: Tx; lines: Tx[]; recurring: boolean; classes: number | null; pop?: boolean }[] = [
  { id: "drop", name: L("Drop-in", "Séance à l’unité", "حصة منفردة", "حصة بوحدها"), price: 25, per: L("class", "cours", "للحصة", "للحصة"), recurring: false, classes: 1, lines: [L("Any one class", "Un cours au choix", "أي حصة واحدة", "أي حصة وحدة"), L("No commitment", "Sans engagement", "دون التزام", "بلا التزام"), L("Pay at the desk", "Paiement à l’accueil", "الدفع عند الاستقبال", "تخلص ف الاستقبال")] },
  { id: "pack", name: L("10-class pack", "Carnet de 10 cours", "باقة 10 حصص", "باقة ديال 10 حصص"), price: 210, per: L("pack", "carnet", "للباقة", "للباقة"), recurring: false, classes: 10, lines: [L("Ten classes", "Dix cours", "عشر حصص", "عشرة ديال الحصص"), L("Valid for three months", "Valable trois mois", "صالحة لثلاثة أشهر", "صالحة تلت شهور"), L("Share with a friend", "À partager avec un ami", "شاركها مع صديق", "قسمها مع صاحبك")] },
  { id: "core", name: L("Core", "Core", "Core", "Core"), price: 129, per: L("month", "mois", "شهريًا", "ف الشهر"), recurring: true, classes: 8, lines: [L("8 classes a month", "8 cours par mois", "8 حصص في الشهر", "8 حصص ف الشهر"), L("Open gym 5am – 11pm", "Accès libre 5 h – 23 h", "الصالة المفتوحة 5:00 – 23:00", "الصالة الحرة 5:00 – 23:00"), L("Free body composition scan", "Analyse de composition corporelle offerte", "تحليل مجاني لتركيب الجسم", "تحليل ديال الجسم بلاش")], pop: true },
  { id: "unl", name: L("Unlimited", "Illimité", "غير محدود", "بلا حدود"), price: 189, per: L("month", "mois", "شهريًا", "ف الشهر"), recurring: true, classes: null, lines: [L("Every class, every day", "Tous les cours, tous les jours", "كل الحصص، كل يوم", "كاع الحصص، كل نهار"), L("Open gym 5am – 11pm", "Accès libre 5 h – 23 h", "الصالة المفتوحة 5:00 – 23:00", "الصالة الحرة 5:00 – 23:00"), L("Personal program in the app", "Programme personnel dans l’appli", "برنامج شخصي في التطبيق", "برنامج خاص بيك ف التطبيق")] },
];
export const planById = (id: string) => PLANS.find((p) => p.id === id);
export const DROP_IN = 25;
/** What a plan costs in a four-week month at a given number of classes a week. Core covers eight; extra classes are drop-ins. */
export function monthlyCost(id: PlanId, perWeek: number) {
  const n = perWeek * 4;
  if (id === "drop") return n * DROP_IN;
  if (id === "pack") return n * 21;
  if (id === "core") return 129 + Math.max(0, n - 8) * DROP_IN;
  return 189;
}
export const PLAN_FACTS: Record<PlanId, { gym: boolean; terms: Tx }> = {
  drop: { gym: false, terms: L("Pay at the desk. Nothing to cancel.", "Paiement à l’accueil. Rien à résilier.", "الدفع عند الاستقبال. لا شيء لإلغائه.", "تخلص ف الاستقبال. ما كاين ما تلغي.") },
  pack: { gym: false, terms: L("Valid three months. Share it with a friend.", "Valable trois mois. À partager avec un ami.", "صالحة ثلاثة أشهر. شاركها مع صديق.", "صالحة تلت شهور. قسمها مع صاحبك.") },
  core: { gym: true, terms: L("Monthly. Stop with 30 days' notice.", "Mensuel. Résiliable avec 30 jours de préavis.", "شهري. يتوقف بإشعار قبل 30 يومًا.", "بالشهر. توقفو بإشعار قبل 30 يوم.") },
  unl: { gym: true, terms: L("Monthly. Stop with 30 days' notice.", "Mensuel. Résiliable avec 30 jours de préavis.", "شهري. يتوقف بإشعار قبل 30 يومًا.", "بالشهر. توقفو بإشعار قبل 30 يوم.") },
};

/** The short terms printed under the plans. */
export const TERMS: [Tx, Tx][] = [
  [L("$0", "0 $", "0 دولار", "0 دولار"), L("Joining fee. There is not one.", "De frais d’inscription. Il n’y en a pas.", "رسوم الانضمام. لا توجد أي رسوم.", "خلاص التسجيل. ما كاينش.")],
  [L("30 days", "30 jours", "30 يومًا", "30 يوم"), L("Notice to stop a monthly plan, from your account.", "De préavis pour arrêter une formule mensuelle, depuis votre compte.", "مهلة الإشعار لإيقاف خطة شهرية، من حسابك.", "الإشعار باش توقف الاشتراك الشهري، من الحساب ديالك.")],
  [L("3 months", "3 mois", "3 أشهر", "3 شهور"), L("The longest freeze, twice a year. Travel and injuries happen.", "La suspension la plus longue, deux fois par an. Voyages et blessures arrivent.", "أطول مدة تجميد، مرتين في السنة. السفر والإصابات أمور تحدث.", "أطول تجميد، جوج مرات ف العام. السفر والإصابات كيوقعو.")],
  [L(`${LATE_CANCEL_HOURS} hours`, `${LATE_CANCEL_HOURS} heures`, "ساعتان", "جوج سوايع"), L("Cancel a class this far ahead and it does not count.", "Annulez un cours au moins aussi tôt et il n’est pas décompté.", "ألغِ الحصة قبل موعدها بهذه المدة ولن تُحتسب.", "لغي الحصة قبل هاد المدة وما كتتحسبش.")],
  [L("15% off", "-15 %", "خصم 15%", "تخفيض 15%"), L("Core and Unlimited for students, teachers, nurses and first responders.", "Sur Core et Illimité pour étudiants, enseignants, infirmiers et secouristes.", "على Core وغير المحدود للطلاب والمعلمين والممرضين وفرق الإسعاف.", "على Core وبلا حدود للطلبة، الأساتذة، الفرملية وفرق الإسعاف.")],
];

/** Questions, tagged by where they are answered: "money" on Membership, "visit" on Visit. */
export const FAQ: [Tx, Tx, "money" | "visit"][] = [
  [L("I've never lifted. Is that OK?", "Je n’ai jamais soulevé de poids. Est-ce un problème ?", "لم أرفع أثقالًا من قبل. هل هذا مقبول؟", "عمري ما هزيت التقل. واش ماشي مشكل؟"), L("Most of our members hadn't when they started. Book Barbell Basics or your free trial class; the coach will scale everything to you.", "La plupart de nos membres non plus au début. Réservez Barbell Basics ou votre cours d’essai gratuit ; le coach adaptera tout à vous.", "معظم أعضائنا لم يفعلوا حين بدؤوا. احجز Barbell Basics أو حصتك التجريبية المجانية، وسيكيّف المدرّب كل شيء لك.", "أغلب الأعضاء ديالنا حتى هوما ما كانوش كيهزو ملي بداو. حجز Barbell Basics ولا الحصة التجريبية اللي بلاش؛ الكوتش غادي يعدل كلشي على قدك."), "visit"],
  [L("Is there a joining fee or a contract?", "Y a-t-il des frais d’inscription ou un contrat ?", "هل هناك رسوم انضمام أو عقد؟", "واش كاين شي خلاص ديال التسجيل ولا عقد؟"), L("No joining fee and no annual contract. Monthly plans renew each month and can be cancelled with 30 days' notice.", "Ni frais d’inscription ni contrat annuel. Les formules mensuelles se renouvellent chaque mois et se résilient avec 30 jours de préavis.", "لا رسوم انضمام ولا عقد سنوي. تتجدد الخطط الشهرية كل شهر ويمكن إلغاؤها بإشعار قبل 30 يومًا.", "لا خلاص ديال التسجيل لا عقد ديال العام. الاشتراكات الشهرية كتجدد كل شهر وتقدر تلغيها بإشعار قبل 30 يوم."), "money"],
  [L("Can I pause my membership?", "Puis-je suspendre mon abonnement ?", "هل يمكنني إيقاف اشتراكي مؤقتًا؟", "واش نقدر نوقف الاشتراك ديالي شوية؟"), L("Yes. Freeze for one to three months, twice a year, from your account. Travel and injuries happen.", "Oui. Suspendez-le d’un à trois mois, deux fois par an, depuis votre compte. Voyages et blessures arrivent.", "نعم. جمّده من شهر إلى ثلاثة أشهر، مرتين في السنة، من حسابك. السفر والإصابات أمور تحدث.", "إيه. جمّدو من شهر حتى لتلت شهور، جوج مرات ف العام، من الحساب ديالك. السفر والإصابات كيوقعو."), "money"],
  [L("What's the cancellation policy for classes?", "Quelle est la règle d’annulation des cours ?", "ما سياسة إلغاء الحصص؟", "شنو هي القاعدة ديال إلغاء الحصص؟"), L(`Cancel up to ${LATE_CANCEL_HOURS} hours before class and it doesn't count. Later than that, or a no-show, uses the class.`, `Annulez jusqu’à ${LATE_CANCEL_HOURS} heures avant le cours et il n’est pas décompté. Plus tard, ou en cas d’absence, le cours est utilisé.`, `ألغِ الحصة حتى ساعتين قبل موعدها ولن تُحتسب. وبعد ذلك، أو عند الغياب، تُحتسب الحصة.`, `لغي حتى لجوج سوايع قبل الحصة وما كتتحسبش. من بعد، ولا إلا ما جيتيش، كتتحسب.`), "money"],
  [L("Do you have showers and parking?", "Avez-vous des douches et un parking ?", "هل لديكم حمّامات ومواقف؟", "واش عندكم الدوش والباركينگ؟"), L("Two showers, lockers and towels. Free parking behind the building, and bike racks out front.", "Deux douches, des casiers et des serviettes. Parking gratuit derrière le bâtiment, et arceaux à vélos devant.", "دُشّان وخزائن ومناشف. موقف مجاني خلف المبنى، وحوامل للدراجات في الأمام.", "جوج دوشات، خزانات وفوطات. باركينگ بلاش مور البني، وبلايص للبشكليطات قدام."), "visit"],
  [L("How does the free trial work?", "Comment fonctionne l’essai gratuit ?", "كيف تعمل التجربة المجانية؟", "كيفاش خدامة الحصة التجريبية؟"), L("Your first class is free, no card needed. Choose any Barbell Basics, Engine 30, Kettlebell Flow or Unlock class.", "Votre premier cours est offert, sans carte bancaire. Choisissez n’importe quel cours Barbell Basics, Engine 30, Kettlebell Flow ou Unlock.", "حصتك الأولى مجانية، دون بطاقة. اختر أي حصة Barbell Basics أو Engine 30 أو Kettlebell Flow أو Unlock.", "أول حصة ديالك بلاش، بلا كارطة. ختار أي حصة Barbell Basics، Engine 30، Kettlebell Flow ولا Unlock."), "money"],
];

/* ---------- dates & sessions ---------- */
export const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const parse = (s: string) => new Date(s + "T12:00:00");
export const addDays = (s: string, n: number) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
export const weekday = (s: string) => (parse(s).getDay() + 6) % 7;
export const mondayOf = (s: string) => addDays(s, -weekday(s));

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return ((h >>> 0) % 10000) / 10000;
}

export type Session = { id: string; date: string; time: string; classId: string; coach: string; taken: number };
export function sessionsOn(date: string): Session[] {
  return (TIMETABLE[weekday(date)] ?? []).map(([time, classId, coach]) => {
    const h = hash(date + time + classId);
    const peak = time >= "17:00" && time <= "19:00" ? 3 : 0;
    return { id: `${date}_${time}_${classId}`, date, time, classId, coach, taken: Math.min(CAP, Math.floor(h * 10) + peak) };
  });
}
export const sessionById = (id: string) => { const [date] = id.split("_"); return sessionsOn(date).find((s) => s.id === id); };
export const startsAt = (s: { date: string; time: string }) => new Date(`${s.date}T${s.time}:00`).getTime();

export type Booking = { id: string; session: string; status: "booked" | "waitlist" | "cancelled" | "late"; kind: "trial" | "dropin" | "pack" | "member"; createdAt: number; position?: number };
export type Account = { name: string; email: string; phone: string; plan: PlanId | null; since: string; renews: string | null; packLeft: number; trialUsed: boolean; frozenUntil: string | null; cancelOn: string | null };
export type PR = { lift: string; oneRm: number; date: string; unit?: "kg" | "lb" };
/** Lifts are stored by their English name; this is how they read. */
export const LIFT_NAME: Record<string, Tx> = { "Back squat": SQUAT, "Bench press": BENCH, Deadlift: DEAD };
export const liftName = (i: I18n, l: string) => (LIFT_NAME[l] ? i.t(LIFT_NAME[l]) : l);

/** The next session that has not started yet and still has room, looking up to a week ahead. */
export function nextSession(today: string, ms: number, bookings: Booking[] = []) {
  for (let i = 0; i < 8; i++) {
    const hit = sessionsOn(addDays(today, i)).find((s) => startsAt(s) > ms && spotsLeft(s, bookings) > 0);
    if (hit) return hit;
  }
  return null;
}
export const toMin = (t: string) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
export const initials = (name: string) => name.split(" ").map((x) => x[0]).join("");

export function spotsLeft(s: Session, bookings: Booking[]) {
  return CAP - s.taken - bookings.filter((b) => b.session === s.id && b.status === "booked").length;
}
/** "in 2 h 05 min". */
export function away(i: I18n, ms: number) {
  const m = Math.round(ms / 6e4);
  if (m < 60) { const n = Math.max(1, m); return i.t({ en: `in ${n} min`, fr: `dans ${n} min`, ar: `بعد ${n} دقيقة`, da: `من دابا ${n} دقيقة` }); }
  if (m < 24 * 60) { const h = Math.floor(m / 60), mm = String(m % 60).padStart(2, "0"); return i.t({ en: `in ${h} h ${mm} min`, fr: `dans ${h} h ${mm}`, ar: `بعد ${h} س ${mm} د`, da: `من دابا ${h} س ${mm} د` }); }
  const d = Math.round(m / 1440);
  return i.t({ en: `in ${d} days`, fr: `dans ${d} jours`, ar: `بعد ${d} أيام`, da: `من دابا ${d} أيام` });
}
export { ltr };
