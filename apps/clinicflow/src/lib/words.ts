/**
 * ClinicFlow's shared words in four languages (en, fr, ar = Modern Standard Arabic, da = Moroccan
 * Darija in Arabic script), and the sample clinic's content: service names, job titles and clinical
 * notes are stored in English in the database, so the ones the sample clinic ships with are shown in
 * the viewer's language. Anything a clinic typed itself is shown exactly as typed.
 */
import { translate, type Lang, type TxObj } from "@orom/saas-kit";

export type Role = "owner" | "practitioner" | "front_desk";
export type ApptStatus = "booked" | "confirmed" | "arrived" | "completed" | "no_show" | "cancelled";

export const ROLE_TX: Record<Role, TxObj> = {
  owner: { en: "Owner", fr: "Titulaire", ar: "المالك", da: "مول العيادة" },
  practitioner: { en: "Practitioner", fr: "Praticien", ar: "المعالِج", da: "المعالج" },
  front_desk: { en: "Front desk", fr: "Accueil", ar: "الاستقبال", da: "الاستقبال" },
};
/** The role inside a sentence ("viewing ClinicFlow as front desk"). */
export const ROLE_IN_SENTENCE: Record<Role, TxObj> = {
  owner: { en: "owner", fr: "titulaire", ar: "المالك", da: "مول العيادة" },
  practitioner: { en: "practitioner", fr: "praticien", ar: "المعالِج", da: "المعالج" },
  front_desk: { en: "front desk", fr: "accueil", ar: "موظف الاستقبال", da: "الاستقبال" },
};

export const STATUS_TX: Record<ApptStatus, TxObj> = {
  booked: { en: "Booked", fr: "Réservé", ar: "محجوز", da: "محجوز" },
  confirmed: { en: "Confirmed", fr: "Confirmé", ar: "مؤكَّد", da: "متأكد" },
  arrived: { en: "Checked in", fr: "Arrivé", ar: "حاضر", da: "وصل" },
  completed: { en: "Completed", fr: "Terminé", ar: "مكتمل", da: "سالا" },
  no_show: { en: "No-show", fr: "Absent", ar: "لم يحضر", da: "ما جاش" },
  cancelled: { en: "Cancelled", fr: "Annulé", ar: "ملغى", da: "تلغى" },
};
/** The status after a name in a toast: "Maya Lin: checked in". */
export const STATUS_DONE_TX: Record<ApptStatus, TxObj> = {
  booked: { en: "booked", fr: "réservé", ar: "تم الحجز", da: "تحجز" },
  confirmed: { en: "confirmed", fr: "confirmé", ar: "تم التأكيد", da: "تأكد" },
  arrived: { en: "checked in", fr: "arrivée enregistrée", ar: "تم تسجيل الوصول", da: "تسجل الوصول ديالو" },
  completed: { en: "session completed", fr: "séance terminée", ar: "اكتملت الجلسة", da: "سالات الحصة" },
  no_show: { en: "marked as a no-show", fr: "noté absent", ar: "سُجّل غيابه", da: "تسجل بلي ما جاش" },
  cancelled: { en: "appointment cancelled", fr: "rendez-vous annulé", ar: "أُلغي الموعد", da: "تلغى الموعد" },
};

export const NEXT_TX: Partial<Record<ApptStatus, { to: ApptStatus; label: TxObj }[]>> = {
  booked: [{ to: "confirmed", label: { en: "Mark confirmed", fr: "Confirmer", ar: "تأكيد الموعد", da: "أكّد الموعد" } }, { to: "arrived", label: { en: "Check in", fr: "Noter l’arrivée", ar: "تسجيل الوصول", da: "سجّل الوصول" } }],
  confirmed: [{ to: "arrived", label: { en: "Check in", fr: "Noter l’arrivée", ar: "تسجيل الوصول", da: "سجّل الوصول" } }],
  arrived: [{ to: "completed", label: { en: "Complete session", fr: "Terminer la séance", ar: "إنهاء الجلسة", da: "سالي الحصة" } }],
};

/* ---------- the sample clinic's content ---------- */
const SERVICES: Record<string, TxObj> = {
  "Initial assessment": { en: "Initial assessment", fr: "Bilan initial", ar: "تقييم أولي", da: "الفحص الأول" },
  "Follow-up session": { en: "Follow-up session", fr: "Séance de suivi", ar: "جلسة متابعة", da: "حصة ديال المتابعة" },
  "Follow-up treatment": { en: "Follow-up treatment", fr: "Soin de suivi", ar: "علاج متابعة", da: "علاج ديال المتابعة" },
  "Sports massage": { en: "Sports massage", fr: "Massage sportif", ar: "تدليك رياضي", da: "ماساج رياضي" },
  "Dry needling": { en: "Dry needling", fr: "Dry needling", ar: "الإبر الجافة", da: "الإبر الناشفة" },
  "Post-surgery rehab": { en: "Post-surgery rehab", fr: "Rééducation post-opératoire", ar: "تأهيل ما بعد الجراحة", da: "الترويض من بعد العملية" },
  "Telehealth check-in": { en: "Telehealth check-in", fr: "Suivi en téléconsultation", ar: "متابعة عن بُعد", da: "متابعة بالفيديو" },
  "Video consultation": { en: "Video consultation", fr: "Téléconsultation", ar: "استشارة بالفيديو", da: "استشارة بالفيديو" },
  "Initial consultation": { en: "Initial consultation", fr: "Première consultation", ar: "استشارة أولى", da: "أول استشارة" },
  "Follow-up visit": { en: "Follow-up visit", fr: "Visite de suivi", ar: "زيارة متابعة", da: "زيارة ديال المتابعة" },
};
const TITLES: Record<string, TxObj> = {
  "Physiotherapist, clinic owner": { en: "Physiotherapist, clinic owner", fr: "Kinésithérapeute, titulaire du cabinet", ar: "أخصائي علاج طبيعي، مالك العيادة", da: "كينيزي، مول العيادة" },
  "Physiotherapist": { en: "Physiotherapist", fr: "Kinésithérapeute", ar: "أخصائي علاج طبيعي", da: "كينيزي" },
  "Sports physiotherapist": { en: "Sports physiotherapist", fr: "Kinésithérapeute du sport", ar: "أخصائي علاج طبيعي رياضي", da: "كينيزي ديال الرياضة" },
  "Massage therapist": { en: "Massage therapist", fr: "Masseur", ar: "معالج بالتدليك", da: "مختص فالماساج" },
  "Front desk": { en: "Front desk", fr: "Accueil", ar: "الاستقبال", da: "الاستقبال" },
  "Clinic owner": { en: "Clinic owner", fr: "Titulaire du cabinet", ar: "مالك العيادة", da: "مول العيادة" },
  "Practitioner": { en: "Practitioner", fr: "Praticien", ar: "معالِج", da: "معالج" },
};
const NOTES: Record<string, TxObj> = {
  "S: Lower back pain improving, 4/10 this week. O: Lumbar flexion full, mild tenderness L4-L5. A: Responding well. P: Continue core program, review in 2 weeks.": {
    en: "S: Lower back pain improving, 4/10 this week. O: Lumbar flexion full, mild tenderness L4-L5. A: Responding well. P: Continue core program, review in 2 weeks.",
    fr: "S : lombalgie en amélioration, 4/10 cette semaine. O : flexion lombaire complète, légère sensibilité L4-L5. A : bonne réponse au traitement. P : poursuivre le gainage, revoir dans 2 semaines.",
    ar: "الشكوى: ألم أسفل الظهر يتحسن، 4/10 هذا الأسبوع. الفحص: انثناء قطني كامل مع ألم خفيف عند L4-L5. التقييم: استجابة جيدة. الخطة: متابعة تمارين الجذع والمراجعة بعد أسبوعين.",
    da: "الشكوى: الضهر ولّا حسن، 4/10 هاد السيمانة. الفحص: كيحني الضهر مزيان، شوية ديال الوجع ف L4-L5. التقييم: كيتجاوب مزيان. الخطة: يكمل تمارين الكور، نشوفوه من هنا جوج سيمانات.",
  },
  "S: Right knee stiff after running 10 km. O: Mild effusion, ROM 0-125. A: Patellofemoral irritation. P: Reduce mileage 30%, quad strengthening, ice after runs.": {
    en: "S: Right knee stiff after running 10 km. O: Mild effusion, ROM 0-125. A: Patellofemoral irritation. P: Reduce mileage 30%, quad strengthening, ice after runs.",
    fr: "S : genou droit raide après 10 km de course. O : léger épanchement, amplitude 0-125. A : irritation fémoro-patellaire. P : réduire le kilométrage de 30 %, renforcement du quadriceps, glace après la course.",
    ar: "الشكوى: تيبّس في الركبة اليمنى بعد جري 10 كم. الفحص: انصباب خفيف، مدى الحركة 0-125. التقييم: تهيج رضفي فخذي. الخطة: تقليل المسافة 30%، تقوية عضلة الفخذ، ثلج بعد الجري.",
    da: "الشكوى: الركبة اليمنى كتقصح من بعد ما جرا 10 كيلو. الفحص: شوية ديال الما، الحركة 0-125. التقييم: تهيّج ف الرضفة. الخطة: ينقّص الجري ب 30%، يقوّي الفخذ، والثلج من بعد كل جرية.",
  },
  "S: Neck pain from desk work, headaches twice a week. O: Reduced rotation left, upper trap trigger points. A: Postural strain. P: Soft tissue, ergonomic advice, chin tucks daily.": {
    en: "S: Neck pain from desk work, headaches twice a week. O: Reduced rotation left, upper trap trigger points. A: Postural strain. P: Soft tissue, ergonomic advice, chin tucks daily.",
    fr: "S : cervicalgie liée au travail de bureau, céphalées deux fois par semaine. O : rotation gauche diminuée, points gâchettes du trapèze supérieur. A : surcharge posturale. P : travail des tissus mous, conseils d’ergonomie, rétractions du menton chaque jour.",
    ar: "الشكوى: ألم في الرقبة بسبب العمل المكتبي، وصداع مرتين في الأسبوع. الفحص: نقص في الدوران لليسار، نقاط زناد في العضلة شبه المنحرفة العلوية. التقييم: إجهاد وضعي. الخطة: علاج الأنسجة الرخوة، نصائح لتحسين وضعية العمل، تمارين سحب الذقن يوميًا.",
    da: "الشكوى: وجع ف الرقبة من خدمة البيرو، والراس كيضرو جوج مرات ف السيمانة. الفحص: ما كيدورش مزيان لليسر، عقد ف العضلة الفوقانية. التقييم: الجلسة ديال الخدمة. الخطة: ماساج للعضلات، نصايح على الجلسة قدام البيرو، وتمرين الدقن كل نهار.",
  },
  "S: 6 weeks post ACL reconstruction, no swelling. O: ROM 0-120, quad lag resolved. A: On track. P: Progress to closed-chain strengthening, start stationary bike.": {
    en: "S: 6 weeks post ACL reconstruction, no swelling. O: ROM 0-120, quad lag resolved. A: On track. P: Progress to closed-chain strengthening, start stationary bike.",
    fr: "S : 6 semaines après reconstruction du LCA, pas de gonflement. O : amplitude 0-120, déficit d’extension active résolu. A : évolution conforme. P : passer au renforcement en chaîne fermée, débuter le vélo d’appartement.",
    ar: "الشكوى: بعد 6 أسابيع من إعادة بناء الرباط الصليبي، لا يوجد تورّم. الفحص: مدى الحركة 0-120، زال ضعف المدّ النشط. التقييم: التعافي يسير كما هو مخطط. الخطة: الانتقال إلى تقوية السلسلة المغلقة وبدء الدراجة الثابتة.",
    da: "الشكوى: 6 سيمانات من بعد عملية الليغامون، ما كاين حتى نفخ. الفحص: الحركة 0-120، والركبة ولّات كتمدّ مزيان. التقييم: ماشي مزيان. الخطة: نزيدو تمارين التقوية، ويبدا البيسكليت ديال الدار.",
  },
  "S: Shoulder pain overhead, worse at night. O: Painful arc 80-120, positive Hawkins. A: Rotator cuff tendinopathy. P: Load management, isometrics, review in 1 week.": {
    en: "S: Shoulder pain overhead, worse at night. O: Painful arc 80-120, positive Hawkins. A: Rotator cuff tendinopathy. P: Load management, isometrics, review in 1 week.",
    fr: "S : douleur d’épaule bras levé, pire la nuit. O : arc douloureux 80-120, Hawkins positif. A : tendinopathie de la coiffe des rotateurs. P : gestion de la charge, isométrie, revoir dans 1 semaine.",
    ar: "الشكوى: ألم في الكتف عند رفع الذراع، يشتد ليلًا. الفحص: قوس مؤلم 80-120، اختبار هوكينز إيجابي. التقييم: اعتلال أوتار الكفة المدوّرة. الخطة: ضبط الحمل، تمارين متساوية القياس، المراجعة بعد أسبوع.",
    da: "الشكوى: الكتف كيوجعو ملي كيهز يدّو، وكيزيد ف الليل. الفحص: الوجع بين 80 و120، تيست هوكينز بوزيتيف. التقييم: الأوتار ديال الكتف ملتهبين. الخطة: ينقّص التقل، تمارين ثابتين، نشوفوه من هنا سيمانة.",
  },
  "S: Ankle sprain 10 days ago, walking without crutches. O: Swelling reduced, balance 15 s single leg. A: Grade 2 sprain, recovering. P: Proprioception drills, return-to-run plan.": {
    en: "S: Ankle sprain 10 days ago, walking without crutches. O: Swelling reduced, balance 15 s single leg. A: Grade 2 sprain, recovering. P: Proprioception drills, return-to-run plan.",
    fr: "S : entorse de la cheville il y a 10 jours, marche sans béquilles. O : œdème diminué, équilibre unipodal 15 s. A : entorse de grade 2 en voie de guérison. P : exercices de proprioception, plan de reprise de la course.",
    ar: "الشكوى: التواء في الكاحل منذ 10 أيام، يمشي دون عكازات. الفحص: انخفاض التورم، توازن على رجل واحدة لمدة 15 ثانية. التقييم: التواء من الدرجة الثانية في طور التعافي. الخطة: تمارين الحس العميق وخطة للعودة إلى الجري.",
    da: "الشكوى: تفدع ف الكعب هادي 10 أيام، ولّا كيمشي بلا عكاكز. الفحص: النفخ نقص، كيوقف على رجل وحدة 15 ثانية. التقييم: تفداع درجة 2 وكيبرا. الخطة: تمارين ديال التوازن، وبرنامج باش يرجع يجري.",
  },
  "Range of motion improved since last visit. Continue home exercises twice a day; review in two weeks.": {
    en: "Range of motion improved since last visit. Continue home exercises twice a day; review in two weeks.",
    fr: "Amplitude améliorée depuis la dernière visite. Poursuivre les exercices à domicile deux fois par jour ; revoir dans deux semaines.",
    ar: "تحسّن مدى الحركة منذ الزيارة الأخيرة. يواصل التمارين المنزلية مرتين في اليوم، والمراجعة بعد أسبوعين.",
    da: "الحركة تحسنات من آخر زيارة. يكمل التمارين ف الدار جوج مرات ف النهار، ونشوفوه من هنا جوج سيمانات.",
  },
};

const look = (dict: Record<string, TxObj>) => (text: string | null | undefined, lang: Lang) => (text && dict[text] ? translate(dict[text], lang) : text ?? "");
/** A service name in the viewer's language (the sample clinic's services), else as the clinic typed it. */
export const serviceName = look(SERVICES);
/** A staff member's job title, translated when it is one of the sample clinic's. */
export const jobTitle = look(TITLES);
/** A clinical note, translated when it is one of the sample clinic's. */
export const noteText = look(NOTES);
