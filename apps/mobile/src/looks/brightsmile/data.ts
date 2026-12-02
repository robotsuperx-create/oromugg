import type { Tx } from "@/kit/i18n";

/* ------------------------------------------------------------------ clinic data */
export type ServiceId = "checkup" | "whitening" | "aligners" | "emergency";
export const SERVICES: { id: ServiceId; name: Tx; mins: number; price: number | null; note: Tx }[] = [
  { id: "checkup", name: { en: "Checkup & clean", fr: "Contrôle et détartrage", ar: "فحص وتنظيف", da: "فحص ونقاية" }, mins: 45, price: 95, note: { en: "Exam, X-rays if due, polish", fr: "Examen, radios si besoin, polissage", ar: "فحص، وأشعة عند الحاجة، وتلميع", da: "فحص، راديو إلا خاصّ، وتلميع" } },
  { id: "whitening", name: { en: "Whitening", fr: "Blanchiment", ar: "تبييض الأسنان", da: "تبياض السنان" }, mins: 60, price: 320, note: { en: "In-chair, one visit", fr: "Au fauteuil, en une séance", ar: "في العيادة، في زيارة واحدة", da: "فالعيادة، فزيارة وحدة" } },
  { id: "aligners", name: { en: "Aligner review", fr: "Suivi des aligneurs", ar: "مراجعة التقويم الشفاف", da: "مراجعة ديال التقويم الشفاف" }, mins: 30, price: null, note: { en: "Fit check and next trays", fr: "Ajustement et gouttières suivantes", ar: "التحقق من الملاءمة وتسليم القوالب التالية", da: "نشوفو واش مقادّين ونعطيوك القوالب الجايين" } },
  { id: "emergency", name: { en: "Emergency", fr: "Urgence", ar: "حالة طارئة", da: "حالة مستعجلة" }, mins: 30, price: 120, note: { en: "Same-day slots every morning", fr: "Créneaux le jour même chaque matin", ar: "مواعيد في اليوم نفسه كل صباح", da: "مواعيد فنفس النهار كل صباح" } },
];
export const DENTISTS: { id: string; name: Tx; role: Tx; initials: string; tint: string }[] = [
  { id: "okafor", name: { en: "Dr. Amara Okafor", fr: "Dr Amara Okafor", ar: "د. أمارا أوكافور" }, role: { en: "General & family", fr: "Soins généraux et famille", ar: "طب الأسنان العام والعائلي", da: "طب السنان العام وللعائلة" }, initials: "AO", tint: "#dcefeb" },
  { id: "lindqvist", name: { en: "Dr. Erik Lindqvist", fr: "Dr Erik Lindqvist", ar: "د. إريك ليندكفيست" }, role: { en: "Cosmetic & aligners", fr: "Esthétique et aligneurs", ar: "التجميل والتقويم الشفاف", da: "التجميل والتقويم الشفاف" }, initials: "EL", tint: "#e6e9f3" },
  { id: "reyes", name: { en: "Dr. Sofia Reyes", fr: "Dr Sofia Reyes", ar: "د. صوفيا رييس" }, role: { en: "Children & anxious patients", fr: "Enfants et patients anxieux", ar: "الأطفال والمرضى القلقون", da: "الدراري واللي كيخافو من طبيب السنان" }, initials: "SR", tint: "#f6e6df" },
];
export const TIMES = ["08:30", "09:15", "10:00", "11:30", "13:00", "14:15", "15:30", "16:45"];
export const PAST: { date: string; service: Tx; dentist: string; note: Tx; paid: Tx }[] = [
  { date: "2026-03-14", service: SERVICES[0].name, dentist: "okafor",
    note: { en: "No cavities. Slight gum inflammation lower left — floss there daily.", fr: "Aucune carie. Légère inflammation de la gencive en bas à gauche : passez le fil à cet endroit chaque jour.", ar: "لا تسوّس. التهاب خفيف في اللثة أسفل اليسار — استعمل خيط الأسنان هناك يوميًا.", da: "ما كاين حتى سوسة. شوية ديال الالتهاب فاللثة لتحت على اليسر — دوّز الخيط تمّا كل نهار." },
    paid: { en: "$0 after insurance", fr: "0 $ après assurance", ar: "0 $ بعد التأمين", da: "0 $ من بعد التأمين" } },
  { date: "2025-09-02", service: { en: "Aligner start", fr: "Pose des aligneurs", ar: "بدء التقويم الشفاف", da: "بداية التقويم الشفاف" }, dentist: "lindqvist",
    note: { en: "Trays 1–3 fitted. Wear 22 hours a day.", fr: "Gouttières 1 à 3 posées. À porter 22 heures par jour.", ar: "تم تركيب القوالب 1–3. يُلبس 22 ساعة يوميًا.", da: "ركّبنا القوالب من 1 حتى 3. لبسهم 22 ساعة فالنهار." },
    paid: { en: "$450 deposit", fr: "Acompte de 450 $", ar: "عربون 450 $", da: "تسبيق 450 $" } },
];
export const CLINIC = { address: "214 Larch Street, Portland", phone: "(503) 555-0142" };

/* ------------------------------------------------------------------ tooth chart (universal numbering 1–32, patient's right on the viewer's left) */
export type ToothKind = "m3" | "m2" | "m1" | "p2" | "p1" | "c" | "i2" | "i1";
export type ToothStatus = "healthy" | "treated" | "watch" | "removed";
const QUAD: ToothKind[] = ["m3", "m2", "m1", "p2", "p1", "c", "i2", "i1"];
/** kind of tooth n (1–32) */
export const kindOf = (n: number): ToothKind => (n <= 8 ? QUAD[n - 1] : n <= 16 ? QUAD[16 - n] : n <= 24 ? QUAD[n - 17] : QUAD[32 - n]);
export const jawOf = (n: number) => (n <= 16 ? "upper" : "lower") as "upper" | "lower";
/** the patient's side */
export const sideOf = (n: number) => (n <= 8 || n >= 25 ? "right" : "left") as "right" | "left";

export const KIND: Record<ToothKind, { en: string; fr: string; ar: string; da: string }> = {
  m3: { en: "wisdom tooth", fr: "Dent de sagesse", ar: "ضرس العقل", da: "ضرسة العقل" },
  m2: { en: "second molar", fr: "Deuxième molaire", ar: "الضرس الثاني", da: "الضرسة التانية" },
  m1: { en: "first molar", fr: "Première molaire", ar: "الضرس الأول", da: "الضرسة اللولة" },
  p2: { en: "second premolar", fr: "Deuxième prémolaire", ar: "الضاحك الثاني", da: "الضرسة الصغيرة التانية" },
  p1: { en: "first premolar", fr: "Première prémolaire", ar: "الضاحك الأول", da: "الضرسة الصغيرة اللولة" },
  c: { en: "canine", fr: "Canine", ar: "الناب", da: "الناب" },
  i2: { en: "side incisor", fr: "Incisive latérale", ar: "القاطع الجانبي", da: "السنّة اللي جنب اللقدامية" },
  i1: { en: "front incisor", fr: "Incisive centrale", ar: "القاطع المركزي", da: "السنّة اللقدامية" },
};
const POS = {
  upper: { right: { en: "Upper right", fr: "supérieure droite", ar: "العلوي الأيمن", da: "ديال الفوق على اليمين" }, left: { en: "Upper left", fr: "supérieure gauche", ar: "العلوي الأيسر", da: "ديال الفوق على اليسر" } },
  lower: { right: { en: "Lower right", fr: "inférieure droite", ar: "السفلي الأيمن", da: "ديال التحت على اليمين" }, left: { en: "Lower left", fr: "inférieure gauche", ar: "السفلي الأيسر", da: "ديال التحت على اليسر" } },
};
/** "Lower left first molar" in each language. */
export const toothName = (n: number): Tx => {
  const k = KIND[kindOf(n)];
  const p = POS[jawOf(n)][sideOf(n)];
  return { en: `${p.en} ${k.en}`, fr: `${k.fr} ${p.fr}`, ar: `${k.ar} ${p.ar}`, da: `${k.da} ${p.da}` };
};

export type ToothEvent = { date: string; what: Tx };
export type ToothInfo = { status: ToothStatus; events: ToothEvent[]; next: Tx };
const CHECKED: ToothEvent = { date: "2026-03-14", what: { en: "Healthy at your last checkup", fr: "En bonne santé au dernier contrôle", ar: "سليم في آخر فحص", da: "مزيانة فآخر فحص" } };
const NEXT_RECALL: Tx = { en: "Looked at during your next checkup and clean.", fr: "Contrôlée lors de votre prochain détartrage.", ar: "يُفحص في موعد الفحص والتنظيف القادم.", da: "غادي نشوفوها فالفحص والنقاية الجايين." };
const ALIGNER: ToothEvent = { date: "2025-09-02", what: { en: "Aligners moving it into line — tray 6 of 18", fr: "Les aligneurs la remettent en place — gouttière 6 sur 18", ar: "التقويم الشفاف يعيده إلى مكانه — القالب 6 من 18", da: "التقويم كيرجّعها لبلاصتها — القالب 6 من 18" } };
const SPECIAL: Record<number, ToothInfo> = {
  1: { status: "removed", events: [{ date: "2019-06-20", what: { en: "Removed (wisdom tooth)", fr: "Extraite (dent de sagesse)", ar: "خُلع (ضرس العقل)", da: "تقلعات (ضرسة العقل)" } }], next: { en: "Nothing to do.", fr: "Rien à prévoir.", ar: "لا شيء مطلوب.", da: "ما خاصّ والو." } },
  16: { status: "removed", events: [{ date: "2019-06-20", what: { en: "Removed (wisdom tooth)", fr: "Extraite (dent de sagesse)", ar: "خُلع (ضرس العقل)", da: "تقلعات (ضرسة العقل)" } }], next: { en: "Nothing to do.", fr: "Rien à prévoir.", ar: "لا شيء مطلوب.", da: "ما خاصّ والو." } },
  3: { status: "treated", events: [{ date: "2022-06-08", what: { en: "Tooth-coloured filling", fr: "Obturation couleur dent", ar: "حشوة بلون السن", da: "حشوة بلون السنّة" } }, CHECKED], next: { en: "Filling checked at each clean. No action needed.", fr: "Obturation vérifiée à chaque détartrage. Rien à faire.", ar: "تُفحص الحشوة في كل تنظيف. لا حاجة لأي إجراء.", da: "كنشوفو الحشوة فكل نقاية. ما خاصّ تدير والو." } },
  14: { status: "treated", events: [{ date: "2021-01-19", what: { en: "Porcelain crown fitted", fr: "Couronne en céramique posée", ar: "تركيب تاج خزفي", da: "تركّبات ليها كورونا ديال البورسلين" } }, CHECKED], next: { en: "Crown checked once a year, at your recall.", fr: "Couronne contrôlée une fois par an, au rappel.", ar: "يُفحص التاج مرة في السنة خلال موعد المتابعة.", da: "الكورونا كنشوفوها مرة فالعام فموعد المتابعة." } },
  19: { status: "watch", events: [{ date: "2026-03-14", what: { en: "Slight gum inflammation", fr: "Légère inflammation de la gencive", ar: "التهاب خفيف في اللثة", da: "شوية ديال الالتهاب فاللثة" } }], next: { en: "Floss here every evening. We re-check it at your next clean.", fr: "Passez le fil ici chaque soir. Nous revérifions au prochain détartrage.", ar: "استعمل خيط الأسنان هنا كل مساء. سنعيد الفحص في التنظيف القادم.", da: "دوّز الخيط هنا كل عشية. غادي نعاودو نشوفوها فالنقاية الجاية." } },
  20: { status: "watch", events: [{ date: "2026-03-14", what: { en: "Slight gum inflammation", fr: "Légère inflammation de la gencive", ar: "التهاب خفيف في اللثة", da: "شوية ديال الالتهاب فاللثة" } }], next: { en: "Floss here every evening. We re-check it at your next clean.", fr: "Passez le fil ici chaque soir. Nous revérifions au prochain détartrage.", ar: "استعمل خيط الأسنان هنا كل مساء. سنعيد الفحص في التنظيف القادم.", da: "دوّز الخيط هنا كل عشية. غادي نعاودو نشوفوها فالنقاية الجاية." } },
};
export function toothInfo(n: number): ToothInfo {
  if (SPECIAL[n]) return SPECIAL[n];
  const front = (n >= 6 && n <= 11) || (n >= 22 && n <= 27);
  return front ? { status: "healthy", events: [ALIGNER, CHECKED], next: { en: "Keep wearing your trays 22 hours a day.", fr: "Continuez à porter vos gouttières 22 heures par jour.", ar: "واصل ارتداء القوالب 22 ساعة يوميًا.", da: "بقا لابس القوالب 22 ساعة فالنهار." } }
    : { status: "healthy", events: [CHECKED], next: NEXT_RECALL };
}

/* ------------------------------------------------------------------ strings */
export const S = {
  clinic: { en: "Brightsmile Dental", fr: "Cabinet Brightsmile", ar: "عيادة Brightsmile لطب الأسنان", da: "عيادة Brightsmile ديال السنان" },
  // intro
  ob1t: { en: "Book a visit in under a minute", fr: "Prenez rendez-vous en moins d'une minute", ar: "احجز موعدك في أقل من دقيقة", da: "خود الموعد فأقل من دقيقة" },
  ob1b: { en: "Pick the treatment, the dentist you like and a time that suits you. Open slots update as you choose.", fr: "Choisissez le soin, le dentiste qui vous convient et l'horaire qui vous arrange. Les créneaux libres se mettent à jour au fil de vos choix.", ar: "اختر العلاج والطبيب الذي تفضّله والوقت المناسب لك. تتحدّث المواعيد المتاحة مع كل اختيار.", da: "ختار العلاج، والطبيب اللي كيعجبك، والوقت اللي مناسبك. المواعيد الخاوية كيتبدلو مع كل اختيار." },
  ob2t: { en: "Your teeth, one by one", fr: "Vos dents, une par une", ar: "أسنانك، واحدًا تلو الآخر", da: "السنان ديالك، وحدة بوحدة" },
  ob2b: { en: "A simple chart of your mouth: tap any tooth to see what was done and what comes next.", fr: "Un schéma simple de votre bouche : touchez une dent pour voir ce qui a été fait et la suite.", ar: "مخطط بسيط لفمك: اضغط على أي سن لترى ما أُنجز وما هو قادم.", da: "رسمة ساهلة ديال فمك: ورّك على أي سنّة وشوف شنو تدار ليها وشنو اللي جاي." },
  ob3t: { en: "Reminders that actually help", fr: "Des rappels vraiment utiles", ar: "تذكيرات مفيدة فعلًا", da: "تفكيرات اللي كتنفع بصح" },
  ob3b: { en: "A text the day before, a nudge when it is time to change trays, and your six-month recall.", fr: "Un SMS la veille, un rappel pour changer de gouttière et votre contrôle tous les six mois.", ar: "رسالة قبل الموعد بيوم، وتنبيه عند موعد تغيير القوالب، وتذكير بفحص كل ستة أشهر.", da: "ميساج نهار قبل، تفكير ملي يجي وقت تبدّل القوالب، والفحص ديال كل ستة شهور." },
  obCta: { en: "Get started", fr: "Commencer", ar: "ابدأ", da: "يلاه نبداو" },
  // nav
  navHome: { en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" },
  navSmile: { en: "Smile", fr: "Sourire", ar: "ابتسامتك", da: "الضحكة" },
  navBook: { en: "Book", fr: "Réserver", ar: "احجز", da: "حجز" },
  navVisits: { en: "Visits", fr: "Visites", ar: "الزيارات", da: "الزيارات" },
  navYou: { en: "You", fr: "Profil", ar: "أنت", da: "نتا" },
  bookVisit: { en: "Book a visit", fr: "Prendre rendez-vous", ar: "احجز زيارة", da: "خود موعد" },
  visitsN: { en: "Visits, {n} booked", fr: "Visites, {n} prévues", ar: "الزيارات، {n} محجوزة", da: "الزيارات، {n} محجوزين" },
  // home
  morning: { en: "Good morning, {name}", fr: "Bonjour, {name}", ar: "صباح الخير يا {name}", da: "صباح الخير آ {name}" },
  afternoon: { en: "Good afternoon, {name}", fr: "Bon après-midi, {name}", ar: "مساء الخير يا {name}", da: "مسا الخير آ {name}" },
  evening: { en: "Good evening, {name}", fr: "Bonsoir, {name}", ar: "مساء الخير يا {name}", da: "مسا الخير آ {name}" },
  profile: { en: "Your profile", fr: "Votre profil", ar: "ملفك الشخصي", da: "البروفيل ديالك" },
  nextVisit: { en: "Next visit", fr: "Prochaine visite", ar: "زيارتك القادمة", da: "الزيارة الجاية" },
  today: { en: "Today", fr: "Aujourd'hui", ar: "اليوم", da: "اليوم" },
  tomorrow: { en: "Tomorrow", fr: "Demain", ar: "غدًا", da: "غدّا" },
  inDays: { en: "In {n} days", fr: "Dans {n} jours", ar: "بعد {n} أيام", da: "من دابا {n} أيام" },
  atTime: { en: "{day} · {time}", fr: "{day} · {time}", ar: "{day} · {time}", da: "{day} · {time}" },
  addCal: { en: "Add to calendar", fr: "Ajouter au calendrier", ar: "أضف إلى التقويم", da: "زيدو للأجندة" },
  addedCal: { en: "Added to your calendar", fr: "Ajouté à votre calendrier", ar: "أُضيف إلى تقويمك", da: "تزاد للأجندة ديالك" },
  reschedule: { en: "Reschedule", fr: "Déplacer", ar: "تغيير الموعد", da: "بدّل الموعد" },
  recallDue: { en: "Checkup due", fr: "Contrôle à prévoir", ar: "حان موعد الفحص", da: "وقت الفحص" },
  recallTitle: { en: "Time for your six-month checkup", fr: "C'est l'heure de votre contrôle semestriel", ar: "حان وقت فحصك نصف السنوي", da: "وصل وقت الفحص ديال ستة شهور" },
  recallBody: { en: "Your last clean was on {date}. Booking takes under a minute.", fr: "Votre dernier détartrage date du {date}. La réservation prend moins d'une minute.", ar: "كان آخر تنظيف في {date}. الحجز يستغرق أقل من دقيقة.", da: "آخر نقاية كانت ف {date}. الحجز ما كياخدش دقيقة." },
  bookNow: { en: "Book now", fr: "Réserver", ar: "احجز الآن", da: "حجز دابا" },
  careToday: { en: "Today's care", fr: "Soins du jour", ar: "عناية اليوم", da: "العناية ديال اليوم" },
  careDone: { en: "{n} of {m} done", fr: "{n} sur {m} faits", ar: "أُنجز {n} من {m}", da: "دارو {n} من {m}" },
  careAll: { en: "All done for today. Nice work.", fr: "Tout est fait pour aujourd'hui. Bravo.", ar: "أنجزت كل شيء لليوم. أحسنت.", da: "كمّلتي كلشي ديال اليوم. تبارك الله عليك." },
  careBrushAm: { en: "Brush, two minutes", fr: "Brossage, deux minutes", ar: "نظّف أسنانك دقيقتين", da: "غسل سنانك دقيقتين" },
  careBrushAmSub: { en: "Morning", fr: "Matin", ar: "صباحًا", da: "فالصباح" },
  careFloss: { en: "Floss the lower left", fr: "Fil dentaire en bas à gauche", ar: "خيط الأسنان أسفل اليسار", da: "دوّز الخيط لتحت على اليسر" },
  careFlossSub: { en: "Gum care, from your last visit", fr: "Soin des gencives, suite à votre dernière visite", ar: "عناية باللثة، من زيارتك الأخيرة", da: "عناية باللثة، من الزيارة اللخرة" },
  careTray: { en: "Aligner in, 22 hours", fr: "Gouttière portée 22 heures", ar: "ارتدِ القالب 22 ساعة", da: "لبس القالب 22 ساعة" },
  careTraySub: { en: "Tray 6 of 18", fr: "Gouttière 6 sur 18", ar: "القالب 6 من 18", da: "القالب 6 من 18" },
  careBrushPm: { en: "Brush before bed", fr: "Brossage avant le coucher", ar: "نظّف أسنانك قبل النوم", da: "غسل سنانك قبل ما تنعس" },
  careBrushPmSub: { en: "Evening", fr: "Soir", ar: "مساءً", da: "فالعشية" },
  careMark: { en: "{item}, mark as done", fr: "{item}, marquer comme fait", ar: "{item}، ضع علامة منجز", da: "{item}، علّم بلي ديرتيها" },
  bookTitle: { en: "Book a visit", fr: "Prendre rendez-vous", ar: "احجز زيارة", da: "خود موعد" },
  bookSub: { en: "Choose what you need — we show open times right after.", fr: "Choisissez le soin, les créneaux libres s'affichent juste après.", ar: "اختر ما تحتاجه — وسنعرض المواعيد المتاحة مباشرة.", da: "ختار شنو محتاج — ومن بعد غادي نوريوك المواعيد الخاوية." },
  smileCard: { en: "Your smile", fr: "Votre sourire", ar: "ابتسامتك", da: "الضحكة ديالك" },
  smileScore: { en: "Smile score", fr: "Score sourire", ar: "مؤشر الابتسامة", da: "نقطة الضحكة" },
  ofHundred: { en: "of 100", fr: "sur 100", ar: "من 100", da: "من 100" },
  upFour: { en: "Up 4 since your last visit", fr: "+4 depuis votre dernière visite", ar: "ارتفع 4 نقاط منذ زيارتك الأخيرة", da: "طلع ب4 من الزيارة اللخرة" },
  alignerPlan: { en: "Aligner plan", fr: "Traitement par aligneurs", ar: "خطة التقويم الشفاف", da: "برنامج التقويم الشفاف" },
  trayOf: { en: "Tray {n} of {m}", fr: "Gouttière {n} sur {m}", ar: "القالب {n} من {m}", da: "القالب {n} من {m}" },
  nextTrays: { en: "Next trays at your review visit", fr: "Prochaines gouttières lors du suivi", ar: "القوالب التالية في زيارة المراجعة", da: "القوالب الجايين فزيارة المراجعة" },
  openSmile: { en: "Open your smile and tooth chart", fr: "Ouvrir votre sourire et le schéma dentaire", ar: "افتح ابتسامتك ومخطط الأسنان", da: "حلّ الضحكة والرسمة ديال السنان" },
  needHelp: { en: "Need us?", fr: "Besoin de nous ?", ar: "تحتاجنا؟", da: "محتاجنا؟" },
  emergency: { en: "Dental emergency", fr: "Urgence dentaire", ar: "طارئ في الأسنان", da: "مشكل مستعجل فالسنان" },
  emergencySub: { en: "Call now — same-day slots every morning", fr: "Appelez maintenant — créneaux le jour même chaque matin", ar: "اتصل الآن — مواعيد في اليوم نفسه كل صباح", da: "عيّط دابا — مواعيد فنفس النهار كل صباح" },
  message: { en: "Message the front desk", fr: "Écrire à l'accueil", ar: "راسل الاستقبال", da: "كتب للاستقبال" },
  messageSub: { en: "We reply within the hour", fr: "Réponse dans l'heure", ar: "نردّ خلال ساعة", da: "كنجاوبو فساعة" },
  messageSent: { en: "Message sent to the front desk", fr: "Message envoyé à l'accueil", ar: "أُرسلت الرسالة إلى الاستقبال", da: "الميساج وصل للاستقبال" },
  invoices: { en: "Invoices", fr: "Factures", ar: "الفواتير", da: "الفاتورات" },
  invoicesSub: { en: "Every visit, after insurance", fr: "Chaque visite, après assurance", ar: "كل زيارة، بعد التأمين", da: "كل زيارة، من بعد التأمين" },
  calling: { en: "Calling {phone}", fr: "Appel du {phone}", ar: "جارٍ الاتصال بـ {phone}", da: "كنعيّطو لـ {phone}" },
  openToday: { en: "Open today 8:00–18:00 · free parking behind", fr: "Ouvert aujourd'hui 8:00–18:00 · parking gratuit derrière", ar: "مفتوح اليوم 8:00–18:00 · موقف مجاني في الخلف", da: "محلول اليوم 8:00–18:00 · پاركينغ فابور اللور" },
  directions: { en: "Directions", fr: "Itinéraire", ar: "الاتجاهات", da: "الطريق" },
  openingDirections: { en: "Opening directions", fr: "Ouverture de l'itinéraire", ar: "جارٍ فتح الاتجاهات", da: "كنحلّو الطريق" },
  // smile tab
  smileTitle: { en: "Your smile", fr: "Votre sourire", ar: "ابتسامتك", da: "الضحكة ديالك" },
  smileSub: { en: "From your checkup on {date}", fr: "D'après votre contrôle du {date}", ar: "من فحصك بتاريخ {date}", da: "من الفحص ديال {date}" },
  scoreLabel: { en: "Smile score {n} out of 100, up 4 since your last visit", fr: "Score sourire de {n} sur 100, +4 depuis votre dernière visite", ar: "مؤشر الابتسامة {n} من 100، ارتفع 4 نقاط منذ زيارتك الأخيرة", da: "نقطة الضحكة {n} من 100، طلعات ب4 من الزيارة اللخرة" },
  gums: { en: "Gums", fr: "Gencives", ar: "اللثة", da: "اللثة" },
  gumsV: { en: "Good", fr: "Bien", ar: "جيدة", da: "مزيانة" },
  plaque: { en: "Plaque", fr: "Plaque", ar: "البلاك", da: "الجير" },
  plaqueV: { en: "Low", fr: "Faible", ar: "منخفض", da: "قليل" },
  cavities: { en: "Cavities", fr: "Caries", ar: "التسوّس", da: "السوسة" },
  cavitiesV: { en: "None", fr: "Aucune", ar: "لا يوجد", da: "والو" },
  chart: { en: "Tooth chart", fr: "Schéma dentaire", ar: "مخطط الأسنان", da: "الرسمة ديال السنان" },
  chartHint: { en: "Tap a tooth to see its history and next care.", fr: "Touchez une dent pour voir son historique et les prochains soins.", ar: "اضغط على أي سن لترى سجله والعناية القادمة.", da: "ورّك على شي سنّة باش تشوف التاريخ ديالها وشنو اللي جاي." },
  upper: { en: "Upper", fr: "Haut", ar: "الفك العلوي", da: "الفوق" },
  lower: { en: "Lower", fr: "Bas", ar: "الفك السفلي", da: "التحت" },
  right: { en: "Right", fr: "Droite", ar: "اليمين", da: "اليمين" },
  left: { en: "Left", fr: "Gauche", ar: "اليسار", da: "اليسر" },
  sHealthy: { en: "Healthy", fr: "Saine", ar: "سليم", da: "مزيانة" },
  sTreated: { en: "Treated", fr: "Soignée", ar: "معالَج", da: "متعالجة" },
  sWatch: { en: "Keep an eye on", fr: "À surveiller", ar: "تحت المراقبة", da: "خاصها تتبّع" },
  sRemoved: { en: "Removed", fr: "Extraite", ar: "مخلوع", da: "مقلوعة" },
  toothLabel: { en: "Tooth {n}, {name}, {status}", fr: "Dent {n}, {name}, {status}", ar: "السن {n}، {name}، {status}", da: "السنّة {n}، {name}، {status}" },
  toothNo: { en: "Tooth {n}", fr: "Dent {n}", ar: "السن رقم {n}", da: "السنّة رقم {n}" },
  history: { en: "History", fr: "Historique", ar: "السجل", da: "التاريخ" },
  nextCare: { en: "Next care", fr: "Prochain soin", ar: "العناية القادمة", da: "شنو اللي جاي" },
  askAbout: { en: "Ask about this tooth", fr: "Poser une question sur cette dent", ar: "اسأل عن هذا السن", da: "سوّل على هاد السنّة" },
  askSent: { en: "Question sent — Dr. Okafor will reply here", fr: "Question envoyée — le Dr Okafor vous répondra ici", ar: "أُرسل سؤالك — ستردّ د. أوكافور هنا", da: "السؤال تصيفط — الدكتورة أوكافور غادي تجاوبك هنا" },
  trays: { en: "Trays", fr: "Gouttières", ar: "القوالب", da: "القوالب" },
  traysLabel: { en: "Tray {n} of {m} in progress", fr: "Gouttière {n} sur {m} en cours", ar: "القالب {n} من {m} قيد الاستعمال", da: "القالب {n} من {m} دابا" },
  trayNext: { en: "Change to tray 7 on {date}", fr: "Passez à la gouttière 7 le {date}", ar: "انتقل إلى القالب 7 يوم {date}", da: "بدّل للقالب 7 نهار {date}" },
  // book
  stepOf: { en: "Step {i} of 3", fr: "Étape {i} sur 3", ar: "الخطوة {i} من 3", da: "الخطوة {i} من 3" },
  stepNames: { en: "Treatment · Dentist · Time", fr: "Soin · Dentiste · Horaire", ar: "العلاج · الطبيب · الموعد", da: "العلاج · الطبيب · الوقت" },
  back: { en: "Back", fr: "Retour", ar: "رجوع", da: "رجع" },
  t0: { en: "What do you need?", fr: "De quoi avez-vous besoin ?", ar: "ماذا تحتاج؟", da: "شنو محتاج؟" },
  t1: { en: "Who would you like to see?", fr: "Qui souhaitez-vous voir ?", ar: "مَن تفضّل أن يعالجك؟", da: "شكون بغيتي يشوفك؟" },
  t2: { en: "Pick a day and time", fr: "Choisissez le jour et l'heure", ar: "اختر اليوم والوقت", da: "ختار النهار والوقت" },
  t2r: { en: "Pick a new day and time", fr: "Choisissez un nouveau créneau", ar: "اختر يومًا ووقتًا جديدين", da: "ختار نهار ووقت جداد" },
  minutes: { en: "{n} min", fr: "{n} min", ar: "{n} دقيقة", da: "{n} دقيقة" },
  included: { en: "Included", fr: "Inclus", ar: "مشمول", da: "داخل" },
  choose: { en: "{name}, {note}, {mins}, {price}", fr: "{name}, {note}, {mins}, {price}", ar: "{name}، {note}، {mins}، {price}", da: "{name}، {note}، {mins}، {price}" },
  morningSlots: { en: "Morning", fr: "Matin", ar: "صباحًا", da: "الصباح" },
  afternoonSlots: { en: "Afternoon", fr: "Après-midi", ar: "بعد الظهر", da: "من بعد الظهر" },
  satHours: { en: "Saturdays: mornings only", fr: "Samedi : le matin uniquement", ar: "السبت: الفترة الصباحية فقط", da: "السبت: غير فالصباح" },
  unavailable: { en: "{t}, unavailable", fr: "{t}, indisponible", ar: "{t}، غير متاح", da: "{t}، ماشي خاوي" },
  chooseDay: { en: "Choose a day to see open times.", fr: "Choisissez un jour pour voir les créneaux libres.", ar: "اختر يومًا لترى المواعيد المتاحة.", da: "ختار نهار باش تشوف المواعيد الخاوية." },
  review: { en: "Review booking", fr: "Vérifier la réservation", ar: "راجع الحجز", da: "راجع الحجز" },
  confirm: { en: "Confirm your visit", fr: "Confirmez votre visite", ar: "أكّد زيارتك", da: "أكّد الزيارة ديالك" },
  treatment: { en: "Treatment", fr: "Soin", ar: "العلاج", da: "العلاج" },
  dentist: { en: "Dentist", fr: "Dentiste", ar: "الطبيب", da: "الطبيب" },
  when: { en: "When", fr: "Quand", ar: "الموعد", da: "إمتى" },
  cost: { en: "Cost", fr: "Prix", ar: "التكلفة", da: "الثمن" },
  where: { en: "Where", fr: "Où", ar: "المكان", da: "فين" },
  yourNote: { en: "Your note", fr: "Votre note", ar: "ملاحظتك", da: "الملاحظة ديالك" },
  notePh: { en: "Anything we should know? (optional)", fr: "Quelque chose à nous signaler ? (facultatif)", ar: "هل هناك ما يجب أن نعرفه؟ (اختياري)", da: "كاين شي حاجة خاصنا نعرفوها؟ (إلا بغيتي)" },
  noteA11y: { en: "Note for the clinic", fr: "Note pour le cabinet", ar: "ملاحظة للعيادة", da: "ملاحظة للعيادة" },
  move: { en: "Move my visit", fr: "Déplacer ma visite", ar: "انقل زيارتي", da: "بدّل الموعد ديالي" },
  bookIt: { en: "Book appointment", fr: "Réserver le rendez-vous", ar: "احجز الموعد", da: "حجز الموعد" },
  moved: { en: "Visit moved", fr: "Visite déplacée", ar: "تم نقل الزيارة", da: "الموعد تبدّل" },
  booked: { en: "You're booked", fr: "C'est réservé", ar: "تم الحجز", da: "صافي، تحجز ليك" },
  bookedAt: { en: "{date} at {time}.", fr: "{date} à {time}.", ar: "{date} على الساعة {time}.", da: "{date} مع {time}." },
  remindText: { en: "We'll text a reminder the day before.", fr: "Nous vous enverrons un SMS la veille.", ar: "سنرسل لك رسالة تذكير قبل الموعد بيوم.", da: "غادي نصيفطو ليك ميساج نهار قبل." },
  seeVisits: { en: "See my visits", fr: "Voir mes visites", ar: "عرض زياراتي", da: "شوف الزيارات ديالي" },
  // visits
  visitsTitle: { en: "Your visits", fr: "Vos visites", ar: "زياراتك", da: "الزيارات ديالك" },
  upcoming: { en: "Upcoming", fr: "À venir", ar: "القادمة", da: "الجايين" },
  past: { en: "Past", fr: "Passées", ar: "السابقة", da: "اللي فاتو" },
  nothingBooked: { en: "Nothing booked yet", fr: "Aucune visite prévue", ar: "لا توجد حجوزات بعد", da: "مازال ما حجزتي والو" },
  checkupDue: { en: "Your next checkup is due.", fr: "Votre prochain contrôle est à prévoir.", ar: "حان موعد فحصك القادم.", da: "وصل وقت الفحص الجاي." },
  manage: { en: "Manage", fr: "Gérer", ar: "إدارة", da: "تحكّم" },
  manageLabel: { en: "Manage {service} on {date}", fr: "Gérer {service} le {date}", ar: "إدارة {service} يوم {date}", da: "تحكّم ف{service} نهار {date}" },
  invoice: { en: "Invoice", fr: "Facture", ar: "الفاتورة", da: "الفاتورة" },
  cancelVisit: { en: "Cancel visit", fr: "Annuler la visite", ar: "إلغاء الزيارة", da: "لغي الزيارة" },
  cancelQ: { en: "Cancel this visit?", fr: "Annuler cette visite ?", ar: "هل تلغي هذه الزيارة؟", da: "نلغيو هاد الزيارة؟" },
  cancelBody: { en: "{service} on {date} at {time}. Cancelling more than 24 hours ahead is free.", fr: "{service} le {date} à {time}. L'annulation est gratuite plus de 24 heures avant.", ar: "{service} يوم {date} على الساعة {time}. الإلغاء مجاني قبل الموعد بأكثر من 24 ساعة.", da: "{service} نهار {date} مع {time}. الإلغاء فابور إلا كان قبل 24 ساعة." },
  yesCancel: { en: "Yes, cancel visit", fr: "Oui, annuler", ar: "نعم، ألغِ الزيارة", da: "إيه، لغيها" },
  keepIt: { en: "Keep it", fr: "La garder", ar: "احتفظ بها", da: "خليها" },
  cancelled: { en: "Appointment cancelled", fr: "Rendez-vous annulé", ar: "أُلغي الموعد", da: "الموعد تلغى" },
  // you
  you: { en: "You", fr: "Profil", ar: "ملفك", da: "البروفيل ديالك" },
  patientSince: { en: "Patient since 2023 · Brightsmile Dental", fr: "Patient depuis 2023 · Cabinet Brightsmile", ar: "مريض منذ 2023 · عيادة Brightsmile", da: "مريض عندنا من 2023 · عيادة Brightsmile" },
  edit: { en: "Edit", fr: "Modifier", ar: "تعديل", da: "بدّل" },
  editName: { en: "Edit your name", fr: "Modifier votre nom", ar: "عدّل اسمك", da: "بدّل السمية ديالك" },
  reminders: { en: "Reminders", fr: "Rappels", ar: "التذكيرات", da: "التفكيرات" },
  remindersFoot: { en: "Texts go to the mobile number on your file.", fr: "Les SMS sont envoyés au numéro de mobile de votre dossier.", ar: "تُرسل الرسائل إلى رقم الهاتف المسجّل في ملفك.", da: "الميساجات كيمشيو للنمرة اللي عندنا فالملف ديالك." },
  dayBefore: { en: "Text me the day before", fr: "SMS la veille", ar: "أرسلوا لي رسالة قبل الموعد بيوم", da: "صيفطو ليا ميساج نهار قبل" },
  trayRem: { en: "Aligner tray reminders", fr: "Rappels de gouttières", ar: "تذكيرات قوالب التقويم", da: "تفكير بالقوالب ديال التقويم" },
  trayRemSub: { en: "Every two weeks, in the morning", fr: "Toutes les deux semaines, le matin", ar: "كل أسبوعين، صباحًا", da: "كل جوج سيمانات، فالصباح" },
  recall: { en: "Six-month recall", fr: "Rappel semestriel", ar: "تذكير الفحص كل ستة أشهر", da: "الفحص ديال كل ستة شهور" },
  recallSub: { en: "We remind you when a checkup is due", fr: "Nous vous prévenons quand un contrôle est dû", ar: "نذكّرك عندما يحين موعد الفحص", da: "كنفكروك ملي يوصل وقت الفحص" },
  insurance: { en: "Insurance", fr: "Assurance", ar: "التأمين", da: "التأمين" },
  addInsurance: { en: "Add your insurance", fr: "Ajouter votre assurance", ar: "أضف تأمينك", da: "زيد التأمين ديالك" },
  insuranceSub: { en: "We check your cover before each visit", fr: "Nous vérifions votre couverture avant chaque visite", ar: "نتحقق من تغطيتك قبل كل زيارة", da: "كنشوفو التغطية ديالك قبل كل زيارة" },
  memberId: { en: "Member ID {id}", fr: "N° d'adhérent {id}", ar: "رقم العضوية {id}", da: "رقم الانخراط {id}" },
  yourClinic: { en: "Your clinic", fr: "Votre cabinet", ar: "عيادتك", da: "العيادة ديالك" },
  parking: { en: "Free parking behind the building", fr: "Parking gratuit derrière le bâtiment", ar: "موقف مجاني خلف المبنى", da: "پاركينغ فابور اللور ديال البني" },
  hours: { en: "Opening hours", fr: "Horaires", ar: "ساعات العمل", da: "أوقات الخدمة" },
  hoursSub: { en: "Mon to Fri 8:00–18:00 · Sat 9:00–12:30", fr: "Lun. au ven. 8:00–18:00 · sam. 9:00–12:30", ar: "الاثنين إلى الجمعة 8:00–18:00 · السبت 9:00–12:30", da: "من التنين للجمعة 8:00–18:00 · السبت 9:00–12:30" },
  callDesk: { en: "Call the front desk", fr: "Appeler l'accueil", ar: "اتصل بالاستقبال", da: "عيّط للاستقبال" },
  app: { en: "App", fr: "Application", ar: "التطبيق", da: "التطبيق" },
  privacy: { en: "Privacy and data", fr: "Confidentialité et données", ar: "الخصوصية والبيانات", da: "الخصوصية والمعطيات" },
  privacyFoot: { en: "This is an example app. What you enter stays on this device, and bookings reset each day.", fr: "Ceci est une application exemple. Vos saisies restent sur cet appareil et les réservations repartent à zéro chaque jour.", ar: "هذا تطبيق نموذجي. ما تدخله يبقى على هذا الجهاز، وتُعاد الحجوزات إلى البداية كل يوم.", da: "هادا تطبيق نموذج. اللي دخّلتي كيبقى فهاد التيليفون، والحجوزات كيرجعو من الصفر كل نهار." },
  startOver: { en: "Start the app over", fr: "Repartir de zéro", ar: "إعادة التطبيق إلى البداية", da: "رجّع التطبيق من الصفر" },
  startOverQ: { en: "Start over?", fr: "Repartir de zéro ?", ar: "هل تبدأ من جديد؟", da: "نرجعو من الصفر؟" },
  startOverB: { en: "Your bookings, reminder choices, insurance card and name go back to how the app started.", fr: "Vos réservations, rappels, carte d'assurance et nom reviennent à leur état de départ.", ar: "ستعود حجوزاتك وخيارات التذكير وبطاقة التأمين واسمك إلى حالتها الأولى.", da: "الحجوزات، التفكيرات، كارطة التأمين والسمية غادي يرجعو كيف كانو فالبداية." },
  resetAll: { en: "Reset everything", fr: "Tout réinitialiser", ar: "أعد ضبط كل شيء", da: "رجّع كلشي" },
  keepData: { en: "Keep my data", fr: "Garder mes données", ar: "احتفظ ببياناتي", da: "خلّي المعطيات ديالي" },
  resetDone: { en: "Everything is back to the start", fr: "Tout est revenu au départ", ar: "عاد كل شيء إلى البداية", da: "كلشي رجع للبداية" },
  version: { en: "Brightsmile 1.0.0", ar: "Brightsmile 1.0.0" },
  yourName: { en: "Your name", fr: "Votre nom", ar: "اسمك", da: "سميتك" },
  fullName: { en: "Full name", fr: "Nom complet", ar: "الاسم الكامل", da: "السمية كاملة" },
  nameUpdated: { en: "Name updated", fr: "Nom mis à jour", ar: "تم تحديث الاسم", da: "السمية تبدلات" },
  insCard: { en: "Insurance card", fr: "Carte d'assurance", ar: "بطاقة التأمين", da: "كارطة التأمين" },
  provider: { en: "Insurance provider", fr: "Assureur", ar: "شركة التأمين", da: "شركة التأمين" },
  providerPh: { en: "Provider name", fr: "Nom de l'assureur", ar: "اسم الشركة", da: "سمية الشركة" },
  member: { en: "Member ID", fr: "N° d'adhérent", ar: "رقم العضوية", da: "رقم الانخراط" },
  memberPh: { en: "As printed on your card", fr: "Tel qu'imprimé sur votre carte", ar: "كما هو مطبوع على بطاقتك", da: "كيف مكتوب فالكارطة ديالك" },
  saveCard: { en: "Save card", fr: "Enregistrer la carte", ar: "حفظ البطاقة", da: "سجّل الكارطة" },
  removeCard: { en: "Remove card", fr: "Retirer la carte", ar: "إزالة البطاقة", da: "حيّد الكارطة" },
  insSaved: { en: "Insurance saved", fr: "Assurance enregistrée", ar: "تم حفظ التأمين", da: "التأمين تسجّل" },
  insRemoved: { en: "Insurance removed", fr: "Assurance retirée", ar: "أُزيل التأمين", da: "التأمين تحيّد" },
} satisfies Record<string, Tx>;
