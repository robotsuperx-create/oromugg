"use client";
import { AuthDialog, Button, Faq, LanguageSwitcher, PricingCards, SiteFooter, useAuth, useI18n, type TxObj } from "@orom/saas-kit";
import { SITE } from "@orom/ui";
import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { AUTH_COPY, LANES, PLANS } from "@/lib/data";
import { IconCalendar, IconCheck, IconFile, IconGauge, IconLock, IconReceipt, IconX, Logo } from "@/lib/icons";
import { contactUrl, TopStrip } from "@/lib/TopStrip";
import { FileDemo, HeroSchedule, InvoiceDemo } from "./landing-demos";
import "./landing.css";

/* ------------------------------------------------------------------ words */
const L = {
  sections: { en: "Sections", fr: "Sections", ar: "الأقسام", da: "الأقسام" },
  nav: {
    file: { en: "Patient file", fr: "Dossier patient", ar: "ملف المريض", da: "ملف المريض" },
    billing: { en: "Billing", fr: "Facturation", ar: "الفوترة", da: "الفاكتورات" },
    roles: { en: "Roles", fr: "Rôles", ar: "الأدوار", da: "الأدوار" },
    pricing: { en: "Pricing", fr: "Tarifs", ar: "الأسعار", da: "الأثمنة" },
    faq: { en: "FAQ", fr: "FAQ", ar: "الأسئلة", da: "الأسئلة" },
  },
  signIn: { en: "Sign in", fr: "Se connecter", ar: "تسجيل الدخول", da: "دخول" },
  tryIt: { en: "Try it", fr: "Essayer", ar: "جرّبه", da: "جرّب" },
  openYours: { en: "Open your clinic", fr: "Ouvrir votre cabinet", ar: "افتح عيادتك", da: "حلّ العيادة ديالك" },
  kicker: { en: "Scheduling and billing for small clinics", fr: "Agenda et facturation pour petits cabinets", ar: "المواعيد والفواتير للعيادات الصغيرة", da: "المواعد والفاكتورات للعيادات الصغار" },
  h1a: { en: "A calm front desk,", fr: "Un accueil serein,", ar: "استقبال هادئ", da: "استقبال هاني" },
  h1b: { en: "all day long.", fr: "toute la journée.", ar: "طوال اليوم.", da: "النهار كامل." },
  lede: {
    en: "Book every practitioner on one drag-and-drop day, keep clinical notes away from the front desk, and turn a finished session into an invoice with one click.",
    fr: "Planifiez tous les praticiens sur une même journée en glisser-déposer, gardez les notes cliniques hors de portée de l’accueil et transformez une séance terminée en facture d’un seul clic.",
    ar: "نظّم مواعيد جميع المعالجين في يوم واحد بالسحب والإفلات، وأبقِ الملاحظات السريرية بعيدًا عن الاستقبال، وحوّل الجلسة المنتهية إلى فاتورة بنقرة واحدة.",
    da: "نظّم المواعد ديال كاع المعالجين ف نهار واحد غير بالسحب، خلّي الملاحظات الطبية بعيد على الاستقبال، وردّ الحصة اللي سالات فاكتورة بكليكة وحدة.",
  },
  cta: { en: "Open a ready-made clinic", fr: "Ouvrir un cabinet prêt à l’emploi", ar: "افتح عيادة جاهزة", da: "حلّ عيادة واجدة" },
  ctaBusy: { en: "Preparing your clinic", fr: "Préparation de votre cabinet", ar: "جارٍ تجهيز عيادتك", da: "كنوجدو ليك العيادة" },
  ctaBack: { en: "Continue to your clinic", fr: "Continuer vers votre cabinet", ar: "تابع إلى عيادتك", da: "كمّل للعيادة ديالك" },
  ctaNote: {
    en: "No sign-up. A physiotherapy clinic with a month of history, yours for 24 hours.",
    fr: "Sans inscription. Un cabinet de kinésithérapie avec un mois d’historique, à vous pendant 24 heures.",
    ar: "دون تسجيل. عيادة علاج طبيعي فيها سجل شهر كامل، تبقى لك 24 ساعة.",
    da: "بلا تسجيل. عيادة ديال الترويض فيها شهر ديال الخدمة، ديالك لمدة 24 ساعة.",
  },
  own: { en: "Ready to run your own clinic?", fr: "Prêt à gérer votre propre cabinet ?", ar: "مستعد لإدارة عيادتك الخاصة؟", da: "واجد تسيّر العيادة ديالك؟" },
  create: { en: "Create an account", fr: "Créer un compte", ar: "أنشئ حسابًا", da: "صايب حساب" },
  facts: [
    { big: { en: "0", fr: "0", ar: "0", da: "0" }, label: { en: "double bookings", fr: "double réservation", ar: "حجز مزدوج", da: "حتى موعد مكرّر" }, body: { en: "The database refuses a second appointment for the same practitioner, even from two desks at once.", fr: "La base de données refuse un second rendez-vous pour le même praticien, même depuis deux postes à la fois.", ar: "ترفض قاعدة البيانات موعدًا ثانيًا للمعالج نفسه، حتى لو حُجز من مكتبين في اللحظة ذاتها.", da: "قاعدة البيانات كترفض موعد تاني لنفس المعالج، واخا يتحجز من جوج بلايص ف نفس الوقت." } },
    { big: { en: "3", fr: "3", ar: "3", da: "3" }, label: { en: "roles, enforced", fr: "rôles appliqués", ar: "أدوار مُطبَّقة", da: "أدوار مضبوطين" }, body: { en: "Owner, practitioner and front desk each get exactly what their work needs, and nothing more.", fr: "Titulaire, praticien et accueil ont chacun exactement ce dont leur travail a besoin, rien de plus.", ar: "المالك والمعالج والاستقبال، لكلٍّ منهم ما يحتاجه عمله بالضبط، لا أكثر.", da: "مول العيادة، المعالج والاستقبال، كل واحد عندو غير داكشي اللي كتحتاجو الخدمة ديالو." } },
    { big: { en: "1", fr: "1", ar: "1", da: "1" }, label: { en: "click to bill", fr: "clic pour facturer", ar: "نقرة للفوترة", da: "كليكة باش تفوتري" }, body: { en: "A finished session already knows its service and price, so the invoice writes itself.", fr: "Une séance terminée connaît déjà sa prestation et son prix : la facture se rédige toute seule.", ar: "الجلسة المنتهية تعرف خدمتها وسعرها، فتُكتب الفاتورة من تلقاء نفسها.", da: "الحصة اللي سالات عارفة الخدمة والثمن ديالها، إذن الفاكتورة كتكتب راسها." } },
  ],
  fileKicker: { en: "Patient file", fr: "Dossier patient", ar: "ملف المريض", da: "الملف ديال المريض" },
  fileH: { en: "One file per patient.", fr: "Un dossier par patient.", ar: "ملف واحد لكل مريض.", da: "ملف واحد لكل مريض." },
  fileHem: { en: "Notes only clinicians can open.", fr: "Des notes que seuls les soignants ouvrent.", ar: "وملاحظات لا يفتحها إلا المعالجون.", da: "وملاحظات ما كيحلّهمش غير المعالجين." },
  fileP: {
    en: "Visits, invoices and clinical notes sit together. The front desk books and bills; the database simply never returns notes to that role. Switch the role above the file to see it.",
    fr: "Visites, factures et notes cliniques au même endroit. L’accueil réserve et facture ; la base de données ne renvoie tout simplement jamais les notes à ce rôle. Changez de rôle au-dessus du dossier pour le voir.",
    ar: "الزيارات والفواتير والملاحظات السريرية في مكان واحد. يحجز الاستقبال ويُصدر الفواتير، أما الملاحظات فلا تُرسلها قاعدة البيانات إلى هذا الدور أبدًا. غيّر الدور فوق الملف لترى ذلك.",
    da: "الزيارات والفاكتورات والملاحظات الطبية ف بلاصة وحدة. الاستقبال كيحجز وكيفوتري، والملاحظات قاعدة البيانات عمرها ما كتعطيهم لهاد الدور. بدّل الدور فوق الملف وشوف بعينيك.",
  },
  filePoints: [
    { en: "Every visit, past and upcoming, with who saw the patient", fr: "Chaque visite, passée ou à venir, avec le praticien qui a reçu le patient", ar: "كل زيارة، سابقة أو قادمة، ومن استقبل المريض فيها", da: "كل زيارة، اللي فاتت واللي جاية، وشكون اللي شاف المريض" },
    { en: "Clinical notes after each session, signed and dated", fr: "Des notes cliniques après chaque séance, signées et datées", ar: "ملاحظات سريرية بعد كل جلسة، موقّعة ومؤرّخة", da: "ملاحظات طبية من بعد كل حصة، بالسمية والتاريخ" },
    { en: "Invoices, and what is still owed", fr: "Les factures, et ce qui reste dû", ar: "الفواتير وما تبقّى مستحقًا", da: "الفاكتورات وشحال باقي ما تخلّصش" },
  ],
  billKicker: { en: "Billing", fr: "Facturation", ar: "الفوترة", da: "الفاكتورات" },
  billH: { en: "From finished session", fr: "De la séance terminée", ar: "من الجلسة المنتهية", da: "من الحصة اللي سالات" },
  billHem: { en: "to invoice, in one click.", fr: "à la facture, en un clic.", ar: "إلى الفاتورة بنقرة واحدة.", da: "للفاكتورة بكليكة وحدة." },
  billP: {
    en: "The service and its price are already on the session, so the invoice writes itself: numbered in sequence, with your clinic’s details and payment terms. Print it or save it as a PDF.",
    fr: "La prestation et son prix figurent déjà sur la séance : la facture se rédige seule, numérotée à la suite, avec les coordonnées du cabinet et vos conditions de paiement. Imprimez-la ou enregistrez-la en PDF.",
    ar: "الخدمة وسعرها مسجّلان في الجلسة، فتُكتب الفاتورة تلقائيًا: مرقّمة بالتسلسل، وعليها بيانات عيادتك وشروط الدفع. اطبعها أو احفظها بصيغة PDF.",
    da: "الخدمة والثمن ديالها ديجا ف الحصة، إذن الفاكتورة كتكتب راسها: بنمرة متسلسلة، فيها المعلومات ديال العيادة وشروط الخلاص. طبعها ولا سجّلها PDF.",
  },
  billPoints: [
    { en: "Numbered in sequence, with no gaps", fr: "Numérotées à la suite, sans trou", ar: "مرقّمة بالتسلسل دون فجوات", da: "النمرات متسلسلين بلا ما يطيح حتى واحد" },
    { en: "Overdue invoices flagged on the front desk board", fr: "Les retards signalés sur le tableau de l’accueil", ar: "تنبيه بالفواتير المتأخرة في لوحة الاستقبال", da: "الفاكتورات اللي فاتهم الوقت كيبانو ف اللوحة ديال الاستقبال" },
    { en: "Marked paid when the money arrives", fr: "Marquées payées à réception du règlement", ar: "تُحدَّد كمدفوعة عند وصول المال", da: "كتعلّمها بلي تخلّصات ملي يوصل الفلوس" },
  ],
  rolesKicker: { en: "Roles", fr: "Rôles", ar: "الأدوار", da: "الأدوار" },
  rolesH: { en: "Three roles,", fr: "Trois rôles,", ar: "ثلاثة أدوار،", da: "تلاتة ديال الأدوار،" },
  rolesHem: { en: "each with the right keys.", fr: "chacun ses clés.", ar: "ولكلٍّ مفاتيحه.", da: "كل واحد بالساروت ديالو." },
  rolesP: { en: "Permissions are enforced by the database, not just hidden on the screen.", fr: "Les droits sont appliqués par la base de données, pas seulement masqués à l’écran.", ar: "تُطبِّق قاعدة البيانات الصلاحيات، ولا تكتفي بإخفائها على الشاشة.", da: "الصلاحيات كتطبّقهم قاعدة البيانات، ماشي غير كتخبّيهم ف الشاشة." },
  pricingH: { en: "One price per clinic,", fr: "Un prix par cabinet,", ar: "سعر واحد لكل عيادة،", da: "ثمن واحد لكل عيادة،" },
  pricingHem: { en: "not per patient.", fr: "pas par patient.", ar: "لا لكل مريض.", da: "ماشي على كل مريض." },
  pricingSub: { en: "Every plan includes the schedule, patient files, clinical notes and invoices.", fr: "Chaque formule comprend l’agenda, les dossiers patients, les notes cliniques et les factures.", ar: "تشمل كل باقة الجدول وملفات المرضى والملاحظات السريرية والفواتير.", da: "كل باقة فيها الأجندة، الملفات ديال المرضى، الملاحظات الطبية والفاكتورات." },
  pricingCta: { en: "Create your clinic", fr: "Créer votre cabinet", ar: "أنشئ عيادتك", da: "صايب العيادة ديالك" },
  pricingNote: {
    en: "Example pricing for this concept product: there is no billing, and new clinics start on Clinic. The ready-made clinic includes everything in Clinic too.",
    fr: "Tarifs d’exemple pour ce produit concept : rien n’est facturé et les nouveaux cabinets démarrent sur la formule Cabinet. Le cabinet prêt à l’emploi comprend aussi tout ce qu’offre Cabinet.",
    ar: "أسعار توضيحية لهذا المنتج النموذجي: لا يوجد أي دفع، وتبدأ العيادات الجديدة بباقة «عيادة». والعيادة الجاهزة تتضمن كذلك كل ما في باقة «عيادة».",
    da: "أثمنة غير مثال لهاد المنتج: ما كاين حتى خلاص، والعيادات الجداد كيبداو بباقة «عيادة». والعيادة الواجدة فيها حتى هي كلشي اللي ف «عيادة».",
  },
  faqH: { en: "Questions clinics", fr: "Les questions que les cabinets", ar: "أسئلة تطرحها العيادات", da: "الأسئلة اللي كتسولها العيادات" },
  faqHem: { en: "ask first.", fr: "posent d’abord.", ar: "أولًا.", da: "الأولين." },
  endH: { en: "Open a clinic and", fr: "Ouvrez un cabinet et", ar: "افتح عيادة", da: "حلّ عيادة" },
  endHem: { en: "live through a whole day.", fr: "vivez toute une journée.", ar: "وعِش يومًا كاملًا فيها.", da: "وعيش فيها نهار كامل." },
  endP: {
    en: "Three practitioners, a front desk and a month of history open in your browser. Nothing to install, nothing to configure.",
    fr: "Trois praticiens, un accueil et un mois d’historique s’ouvrent dans votre navigateur. Rien à installer, rien à configurer.",
    ar: "ثلاثة معالجين وموظف استقبال وسجل شهر كامل، يُفتح كل ذلك في متصفحك. لا شيء لتثبيته أو إعداده.",
    da: "تلاتة ديال المعالجين، الاستقبال وشهر ديال الخدمة كيتحلّو ف البراوزر ديالك. ما كاين ما تيليشارجي ولا ما تريگل.",
  },
  imgAlt: { en: "A calm treatment room with a padded table, plants and warm morning light", fr: "Une salle de soins calme : table de massage, plantes et lumière chaude du matin", ar: "غرفة علاج هادئة فيها سرير فحص ونباتات وضوء صباحي دافئ", da: "بيت ديال العلاج هانية فيها طابلة، نباتات وضو الصباح" },
  tagline: { en: "Scheduling, patient files and invoicing for small clinics, with roles the database enforces.", fr: "Agenda, dossiers patients et facturation pour petits cabinets, avec des rôles appliqués par la base de données.", ar: "المواعيد وملفات المرضى والفوترة للعيادات الصغيرة، مع أدوار تفرضها قاعدة البيانات.", da: "المواعد، الملفات ديال المرضى والفاكتورات للعيادات الصغار، بأدوار كتفرضهم قاعدة البيانات." },
  owner: { en: "OROM UGG", fr: "OROM UGG", ar: "OROM UGG", da: "OROM UGG" },
} satisfies Record<string, unknown>;

const ROLES: { key: string; icon: ReactNode; color: string; name: TxObj; what: TxObj; can: [TxObj, boolean][] }[] = [
  {
    key: "owner", icon: <IconGauge />, color: LANES[0],
    name: { en: "Owner", fr: "Titulaire", ar: "المالك", da: "مول العيادة" },
    what: { en: "Runs the clinic and sees the whole picture.", fr: "Dirige le cabinet et voit l’ensemble.", ar: "يدير العيادة ويرى الصورة كاملة.", da: "كيسيّر العيادة وكيشوف كلشي." },
    can: [
      [{ en: "Book, move and check in", fr: "Réserver, déplacer, accueillir", ar: "الحجز والنقل وتسجيل الوصول", da: "يحجز، يبدّل ويسجّل الوصول" }, true],
      [{ en: "Read and write clinical notes", fr: "Lire et écrire les notes cliniques", ar: "قراءة الملاحظات السريرية وكتابتها", da: "يقرا ويكتب الملاحظات الطبية" }, true],
      [{ en: "Revenue reports", fr: "Rapports de recettes", ar: "تقارير الإيرادات", da: "تقارير المدخول" }, true],
      [{ en: "Clinic details, services, team and plan", fr: "Cabinet, prestations, équipe et formule", ar: "بيانات العيادة والخدمات والفريق والباقة", da: "معلومات العيادة، الخدمات، الفرقة والباقة" }, true],
    ],
  },
  {
    key: "practitioner", icon: <IconFile />, color: LANES[1],
    name: { en: "Practitioner", fr: "Praticien", ar: "المعالِج", da: "المعالج" },
    what: { en: "Treats patients and keeps the clinical record.", fr: "Soigne les patients et tient le dossier clinique.", ar: "يعالج المرضى ويحفظ السجل السريري.", da: "كيعالج المرضى وكيكتب الملف الطبي." },
    can: [
      [{ en: "Book, move and check in", fr: "Réserver, déplacer, accueillir", ar: "الحجز والنقل وتسجيل الوصول", da: "يحجز، يبدّل ويسجّل الوصول" }, true],
      [{ en: "Read and write clinical notes", fr: "Lire et écrire les notes cliniques", ar: "قراءة الملاحظات السريرية وكتابتها", da: "يقرا ويكتب الملاحظات الطبية" }, true],
      [{ en: "Bill finished sessions", fr: "Facturer les séances terminées", ar: "فوترة الجلسات المنتهية", da: "يفوتري الحصص اللي سالاو" }, true],
      [{ en: "Revenue reports and clinic settings", fr: "Recettes et réglages du cabinet", ar: "تقارير الإيرادات وإعدادات العيادة", da: "تقارير المدخول والإعدادات ديال العيادة" }, false],
    ],
  },
  {
    key: "front_desk", icon: <IconCalendar />, color: LANES[2],
    name: { en: "Front desk", fr: "Accueil", ar: "الاستقبال", da: "الاستقبال" },
    what: { en: "Keeps the day moving, from first call to last payment.", fr: "Fait avancer la journée, du premier appel au dernier paiement.", ar: "يُبقي اليوم يسير بسلاسة، من أول اتصال حتى آخر دفعة.", da: "كيخلّي النهار ماشي مزيان، من أول تيليفون حتى آخر خلاص." },
    can: [
      [{ en: "Book, move and check in", fr: "Réserver, déplacer, accueillir", ar: "الحجز والنقل وتسجيل الوصول", da: "يحجز، يبدّل ويسجّل الوصول" }, true],
      [{ en: "Invoices and payments", fr: "Factures et paiements", ar: "الفواتير والمدفوعات", da: "الفاكتورات والخلاص" }, true],
      [{ en: "Clinical notes", fr: "Notes cliniques", ar: "الملاحظات السريرية", da: "الملاحظات الطبية" }, false],
      [{ en: "Revenue reports", fr: "Rapports de recettes", ar: "تقارير الإيرادات", da: "تقارير المدخول" }, false],
    ],
  },
];
const CAN = { yes: { en: "Allowed", fr: "Autorisé", ar: "مسموح", da: "مسموح" }, no: { en: "Not allowed", fr: "Non autorisé", ar: "غير مسموح", da: "ماشي مسموح" } };

const FAQ: { q: TxObj; a: TxObj }[] = [
  {
    q: { en: "Can two patients be booked into the same slot?", fr: "Peut-on réserver deux patients sur le même créneau ?", ar: "هل يمكن حجز مريضين في الموعد نفسه؟", da: "واش يقدرو يتحجزو جوج مرضى ف نفس الوقت؟" },
    a: { en: "No. The database refuses a second appointment for the same practitioner at an overlapping time, even when two people book at the same moment from different desks.", fr: "Non. La base de données refuse un second rendez-vous qui chevauche le premier pour le même praticien, même quand deux personnes réservent au même instant depuis deux postes.", ar: "لا. ترفض قاعدة البيانات موعدًا ثانيًا يتداخل مع الأول للمعالج نفسه، حتى لو حجز شخصان في اللحظة ذاتها من مكتبين مختلفين.", da: "لا. قاعدة البيانات كترفض موعد تاني كيدخل ف الأول لنفس المعالج، واخا جوج ديال الناس يحجزو ف نفس اللحظة من جوج بلايص." },
  },
  {
    q: { en: "Who can read clinical notes?", fr: "Qui peut lire les notes cliniques ?", ar: "من يستطيع قراءة الملاحظات السريرية؟", da: "شكون يقدر يقرا الملاحظات الطبية؟" },
    a: { en: "Practitioners and the clinic owner. The front desk can book, check patients in and bill, but the database never returns clinical notes to that role, so there is nothing to hide on the screen.", fr: "Les praticiens et le titulaire. L’accueil peut réserver, enregistrer les arrivées et facturer, mais la base de données ne lui renvoie jamais les notes cliniques : il n’y a rien à masquer à l’écran.", ar: "المعالجون ومالك العيادة. يستطيع الاستقبال الحجز وتسجيل وصول المرضى وإصدار الفواتير، لكن قاعدة البيانات لا تُرسل الملاحظات السريرية إلى هذا الدور أبدًا، فلا شيء يحتاج إلى إخفاء على الشاشة.", da: "المعالجين ومول العيادة. الاستقبال يقدر يحجز، يسجّل الوصول ويفوتري، ولكن قاعدة البيانات عمرها ما كتعطيه الملاحظات الطبية، إذن ما كاين ما يتخبّى ف الشاشة." },
  },
  {
    q: { en: "How does a session become an invoice?", fr: "Comment une séance devient-elle une facture ?", ar: "كيف تتحول الجلسة إلى فاتورة؟", da: "كيفاش الحصة كتولّي فاكتورة؟" },
    a: { en: "When a session is marked complete, one click creates an invoice with the service and its price, numbered in sequence. Mark it paid when the money arrives, or print it as a PDF.", fr: "Quand une séance est terminée, un clic crée la facture avec la prestation et son prix, numérotée à la suite. Marquez-la payée à réception du règlement, ou imprimez-la en PDF.", ar: "عندما تُحدَّد الجلسة كمكتملة، تُنشئ نقرة واحدة فاتورة بالخدمة وسعرها، مرقّمة بالتسلسل. حدّدها كمدفوعة عند وصول المال، أو اطبعها بصيغة PDF.", da: "ملي كتسالي الحصة، كليكة وحدة كتصايب فاكتورة فيها الخدمة والثمن، بنمرة متسلسلة. علّمها بلي تخلّصات ملي يوصلو الفلوس، ولا طبعها PDF." },
  },
  {
    q: { en: "Does it handle time zones?", fr: "Gère-t-il les fuseaux horaires ?", ar: "هل يراعي المناطق الزمنية؟", da: "واش كيحسب الفرق ديال الساعة؟" },
    a: { en: "Yes. The schedule is laid out in the clinic’s own time zone, so everyone sees the same day and the same times on any device.", fr: "Oui. L’agenda suit le fuseau horaire du cabinet : tout le monde voit la même journée et les mêmes heures, quel que soit l’appareil.", ar: "نعم. يُعرض الجدول بالمنطقة الزمنية للعيادة، فيرى الجميع اليوم نفسه والأوقات نفسها على أي جهاز.", da: "إيه. الأجندة كتمشي بالساعة ديال العيادة، إذن كلشي كيشوف نفس النهار ونفس الأوقات ف أي جهاز." },
  },
  {
    q: { en: "Can I see what each role sees?", fr: "Puis-je voir ce que voit chaque rôle ?", ar: "هل يمكنني رؤية ما يراه كل دور؟", da: "واش نقدر نشوف داكشي اللي كيشوفو كل دور؟" },
    a: { en: "Yes. In the ready-made clinic you can switch between owner, practitioner and front desk from the sidebar, and watch notes and reports appear or lock.", fr: "Oui. Dans le cabinet prêt à l’emploi, passez de titulaire à praticien ou accueil depuis la barre latérale, et regardez les notes et rapports apparaître ou se verrouiller.", ar: "نعم. في العيادة الجاهزة يمكنك التبديل بين المالك والمعالج والاستقبال من الشريط الجانبي، ومشاهدة الملاحظات والتقارير وهي تظهر أو تُقفل.", da: "إيه. ف العيادة الواجدة تقدر تبدّل بين مول العيادة، المعالج والاستقبال من الجنب، وتشوف الملاحظات والتقارير كيبانو ولا كيتسدّو." },
  },
  {
    q: { en: "Which languages does it speak?", fr: "Quelles langues parle-t-il ?", ar: "ما اللغات التي يدعمها؟", da: "شمن لغات كيهضر؟" },
    a: { en: "English, French, Arabic and Moroccan Darija, with Arabic and Darija laid out right to left. Each person picks their own, and dates, times and amounts follow.", fr: "Anglais, français, arabe et darija marocaine, avec l’arabe et la darija de droite à gauche. Chacun choisit la sienne, et dates, heures et montants suivent.", ar: "الإنجليزية والفرنسية والعربية والدارجة المغربية، مع عرض العربية والدارجة من اليمين إلى اليسار. يختار كل شخص لغته، وتتبعها التواريخ والأوقات والمبالغ.", da: "الإنجليزية، الفرنسية، العربية والدارجة المغربية، والعربية والدارجة من اليمين لليسر. كل واحد كيختار اللغة ديالو، والتواريخ والساعات والمبالغ كيتبعوها." },
  },
  {
    q: { en: "Can I enter real patients?", fr: "Puis-je saisir de vrais patients ?", ar: "هل يمكنني إدخال مرضى حقيقيين؟", da: "واش نقدر ندخّل مرضى حقيقيين؟" },
    a: { en: "No. ClinicFlow is an example product and is not set up for real health information. Please never enter details about real patients.", fr: "Non. ClinicFlow est un produit d’exemple, qui n’est pas prévu pour de vraies données de santé. N’y saisissez jamais d’informations sur de vrais patients.", ar: "لا. ClinicFlow منتج نموذجي وغير مُعدّ لمعلومات صحية حقيقية. من فضلك لا تُدخل أبدًا بيانات عن مرضى حقيقيين.", da: "لا. ClinicFlow منتج غير مثال، وماشي موجود للمعلومات الصحية الحقيقية. عافاك عمرك ما تدخّل معلومات على مرضى حقيقيين." },
  },
];

/* ------------------------------------------------------------------ page */
export default function Landing() {
  const { session, ready, starting, error, startDemo } = useAuth();
  const { tx, lang } = useI18n();
  const router = useRouter();
  const [auth, setAuth] = useState<"signin" | "signup" | null>(null);
  async function open() {
    if (session || (await startDemo())) router.push("/today");
  }
  const cta = tx(starting ? L.ctaBusy : session ? L.ctaBack : L.cta);
  const nav = [["#file", L.nav.file], ["#billing", L.nav.billing], ["#roles", L.nav.roles], ["#pricing", L.nav.pricing], ["#faq", L.nav.faq]] as const;
  const head = (a: TxObj, b: TxObj) => <>{tx(a)} <em>{tx(b)}</em></>;

  return (
    <div className="cf">
      <TopStrip />
      <header className="cf-top">
        <a href="#top" className="cf-home" aria-label="ClinicFlow"><Logo /></a>
        <nav aria-label={tx(L.sections)}>{nav.map(([href, label]) => <a key={href} href={href}>{tx(label)}</a>)}</nav>
        <div className="cf-top-end">
          <LanguageSwitcher className="cf-lang" />
          {ready && !session && <button type="button" className="cf-signin" onClick={() => setAuth("signin")}>{tx(L.signIn)}</button>}
          <Button variant="secondary" className="cf-try" onClick={open} busy={starting} disabled={!ready}>{tx(session ? L.openYours : L.tryIt)}</Button>
        </div>
      </header>

      <main id="top">
        <section className="cf-hero" aria-labelledby="hero-title">
          <div className="cf-hero-copy">
            <p className="cf-kicker">{tx(L.kicker)}</p>
            <h1 id="hero-title">{tx(L.h1a)} <em>{tx(L.h1b)}</em></h1>
            <p className="cf-lede">{tx(L.lede)}</p>
            <div className="cf-cta">
              <Button variant="primary" onClick={open} busy={starting} disabled={!ready}>{cta}</Button>
              <p>{tx(L.ctaNote)}</p>
            </div>
            {ready && !session && <p className="cf-own">{tx(L.own)} <button type="button" className="k-link" onClick={() => setAuth("signup")}>{tx(L.create)}</button></p>}
            {error && <p className="cf-error" role="alert">{error}</p>}
          </div>
          <div className="cf-hero-stage">
            <span className="cf-arch-back" aria-hidden />
            <HeroSchedule />
          </div>
        </section>

        <section className="cf-facts" aria-label={tx(L.kicker)}>
          {L.facts.map((f, i) => (
            <article key={i}>
              <p className="cf-fact-big"><b>{tx(f.big)}</b><span>{tx(f.label)}</span></p>
              <p>{tx(f.body)}</p>
            </article>
          ))}
        </section>

        <section className="cf-file" id="file" aria-labelledby="file-title">
          <div className="cf-file-in">
            <div className="cf-copy">
              <p className="cf-kicker">{tx(L.fileKicker)}</p>
              <h2 id="file-title">{head(L.fileH, L.fileHem)}</h2>
              <p className="cf-p">{tx(L.fileP)}</p>
              <ul className="cf-points">{L.filePoints.map((p, i) => <li key={i}><IconCheck />{tx(p)}</li>)}</ul>
            </div>
            <FileDemo />
          </div>
        </section>

        <section className="cf-bill" id="billing" aria-labelledby="bill-title">
          <InvoiceDemo />
          <div className="cf-copy">
            <p className="cf-kicker">{tx(L.billKicker)}</p>
            <h2 id="bill-title">{head(L.billH, L.billHem)}</h2>
            <p className="cf-p">{tx(L.billP)}</p>
            <ul className="cf-points">{L.billPoints.map((p, i) => <li key={i}><IconReceipt />{tx(p)}</li>)}</ul>
          </div>
        </section>

        <section className="cf-roles" id="roles" aria-labelledby="roles-title">
          <header className="cf-sec-head">
            <p className="cf-kicker">{tx(L.rolesKicker)}</p>
            <h2 id="roles-title">{head(L.rolesH, L.rolesHem)}</h2>
            <p className="cf-p">{tx(L.rolesP)}</p>
          </header>
          <div className="cf-role-grid">
            {ROLES.map((r) => (
              <article key={r.key} className="cf-role" style={{ ["--c" as string]: r.color }}>
                <div className="cf-role-arch" aria-hidden>{r.icon}</div>
                <h3>{tx(r.name)}</h3>
                <p>{tx(r.what)}</p>
                <ul>
                  {r.can.map(([label, ok], i) => (
                    <li key={i} data-ok={ok || undefined}>
                      {ok ? <IconCheck /> : <IconLock />}
                      <span>{tx(label)}</span>
                      <span className="k-sr">{tx(ok ? CAN.yes : CAN.no)}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="cf-pricing" id="pricing" aria-labelledby="pricing-title">
          <header className="cf-sec-head">
            <h2 id="pricing-title">{head(L.pricingH, L.pricingHem)}</h2>
            <p className="cf-p">{tx(L.pricingSub)}</p>
          </header>
          <PricingCards plans={PLANS} cta={session ? L.ctaBack : L.pricingCta} onCta={() => (session ? router.push("/today") : setAuth("signup"))} busy={!ready} note={tx(L.pricingNote)} />
        </section>

        <section className="cf-faq" id="faq" aria-labelledby="faq-title">
          <header className="cf-sec-head">
            <h2 id="faq-title">{head(L.faqH, L.faqHem)}</h2>
          </header>
          <Faq items={FAQ.map((f) => ({ q: f.q, a: <p>{tx(f.a)}</p> }))} />
        </section>

        <section className="cf-end" aria-labelledby="end-title">
          <div className="cf-end-art">
            <img src="/img/treatment-room.webp" alt={tx(L.imgAlt)} width={1200} height={674} loading="lazy" />
          </div>
          <div className="cf-end-copy">
            <h2 id="end-title">{head(L.endH, L.endHem)}</h2>
            <p className="cf-p">{tx(L.endP)}</p>
            <div className="cf-cta">
              <Button variant="primary" onClick={open} busy={starting} disabled={!ready}>{cta}</Button>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter
        brand={<Logo />}
        tagline={L.tagline}
        product={[{ href: "#file", label: L.nav.file }, { href: "#billing", label: L.nav.billing }, { href: "#roles", label: L.nav.roles }, { href: "#pricing", label: L.nav.pricing }, { href: "#faq", label: L.nav.faq }]}
        owner={lang === "en" || lang === "fr" ? SITE.ownerName : L.owner}
        contactHref={contactUrl(lang)}
      />
      <AuthDialog open={!!auth} mode={auth ?? "signup"} onMode={setAuth} onClose={() => setAuth(null)} onDone={() => router.push("/today")} copy={AUTH_COPY} onDemo={open} />
    </div>
  );
}
