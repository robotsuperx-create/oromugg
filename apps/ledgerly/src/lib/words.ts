/** Words Ledgerly uses on several pages, in English, French, Arabic and Moroccan Darija. Page-only text lives in the page. */
import type { Tx } from "@orom/saas-kit";
import type { Forms } from "./fmt";

export const W = {
  // invoice states
  draft: { en: "Draft", fr: "Brouillon", ar: "مسودة", da: "مسودة" },
  awaiting: { en: "Awaiting payment", fr: "En attente de paiement", ar: "بانتظار الدفع", da: "كتسنى الخلاص" },
  paid: { en: "Paid", fr: "Payée", ar: "مدفوعة", da: "تخلّصات" },
  void: { en: "Void", fr: "Annulée", ar: "ملغاة", da: "ملغية" },
  overdue: { en: "Overdue", fr: "En retard", ar: "متأخرة", da: "متعطّلة" },
  // project states
  active: { en: "Active", fr: "En cours", ar: "نشط", da: "خدّام" },
  paused: { en: "Paused", fr: "En pause", ar: "متوقف مؤقتًا", da: "واقف" },
  done: { en: "Done", fr: "Terminé", ar: "منتهٍ", da: "سالا" },
  // reminder tones
  gentle: { en: "Friendly", fr: "Courtois", ar: "ودّي", da: "بلطف" },
  firm: { en: "Firm", fr: "Ferme", ar: "حازم", da: "بجدية" },
  final: { en: "Final", fr: "Dernier", ar: "أخير", da: "الأخير" },
  // pipeline stages
  lead: { en: "Lead", fr: "Piste", ar: "فرصة", da: "فرصة" },
  qualified: { en: "Qualified", fr: "Qualifié", ar: "مؤهَّلة", da: "جدّية" },
  proposal: { en: "Proposal sent", fr: "Devis envoyé", ar: "أُرسل العرض", da: "تصيفط الدوفي" },
  won: { en: "Won", fr: "Gagné", ar: "رابحة", da: "ربحناها" },
  lost: { en: "Lost", fr: "Perdu", ar: "خاسرة", da: "مشات" },
  // roles
  owner: { en: "Owner", fr: "Propriétaire", ar: "المالك", da: "مول الحساب" },
  collaborator: { en: "Collaborator", fr: "Collaborateur", ar: "متعاون", da: "متعاون" },
  accountant: { en: "Accountant", fr: "Comptable", ar: "محاسب", da: "كونطابل" },
  // common
  save: { en: "Save", fr: "Enregistrer", ar: "حفظ", da: "سجّل" },
  saveChanges: { en: "Save changes", fr: "Enregistrer", ar: "حفظ التغييرات", da: "سجّل التبديلات" },
  delete: { en: "Delete", fr: "Supprimer", ar: "حذف", da: "مسح" },
  edit: { en: "Edit", fr: "Modifier", ar: "تعديل", da: "بدّل" },
  export: { en: "Export", fr: "Exporter", ar: "تصدير", da: "صدّر" },
  client: { en: "Client", fr: "Client", ar: "العميل", da: "الكليان" },
  clients: { en: "Clients", fr: "Clients", ar: "العملاء", da: "الكليان" },
  project: { en: "Project", fr: "Projet", ar: "المشروع", da: "المشروع" },
  projects: { en: "Projects", fr: "Projets", ar: "المشاريع", da: "المشاريع" },
  invoices: { en: "Invoices", fr: "Factures", ar: "الفواتير", da: "الفاكتورات" },
  invoice: { en: "Invoice", fr: "Facture", ar: "فاتورة", da: "فاكتورة" },
  pipeline: { en: "Pipeline", fr: "Pipeline", ar: "الصفقات", da: "الصفقات" },
  reports: { en: "Reports", fr: "Rapports", ar: "التقارير", da: "التقارير" },
  dashboard: { en: "Dashboard", fr: "Tableau de bord", ar: "لوحة المتابعة", da: "لوحة القيادة" },
  settings: { en: "Settings", fr: "Paramètres", ar: "الإعدادات", da: "الإعدادات" },
  projectsTime: { en: "Projects & time", fr: "Projets et temps", ar: "المشاريع والوقت", da: "المشاريع والوقت" },
  noClientYet: { en: "No client yet", fr: "Pas encore de client", ar: "بلا عميل بعد", da: "ما زال بلا كليان" },
  aClient: { en: "a client", fr: "un client", ar: "عميل", da: "كليان" },
  workSession: { en: "Work session", fr: "Session de travail", ar: "جلسة عمل", da: "وقت ديال الخدمة" },
  logTime: { en: "Log time", fr: "Saisir du temps", ar: "تسجيل الوقت", da: "سجّل الوقت" },
  startTimer: { en: "Start timer", fr: "Lancer le chrono", ar: "تشغيل المؤقّت", da: "شعّل الكرونو" },
  newInvoice: { en: "New invoice", fr: "Nouvelle facture", ar: "فاتورة جديدة", da: "فاكتورة جديدة" },
  newDeal: { en: "New deal", fr: "Nouvelle affaire", ar: "صفقة جديدة", da: "صفقة جديدة" },
  addClient: { en: "Add client", fr: "Ajouter un client", ar: "إضافة عميل", da: "زيد كليان" },
  newProject: { en: "New project", fr: "Nouveau projet", ar: "مشروع جديد", da: "مشروع جديد" },
  exportFailed: { en: "The export failed. Try again.", fr: "L’export a échoué. Réessayez.", ar: "فشل التصدير. حاول مرة أخرى.", da: "التصدير ما خدمش. عاود جرّب." },
  invoicesExported: { en: "Invoices exported as CSV", fr: "Factures exportées en CSV", ar: "صُدّرت الفواتير بصيغة CSV", da: "الفاكتورات تصدّرو ب CSV" },
  timeExported: { en: "Time entries exported as CSV", fr: "Temps exporté en CSV", ar: "صُدّرت سجلات الوقت بصيغة CSV", da: "الوقت تصدّر ب CSV" },
  clientsExported: { en: "Clients exported as CSV", fr: "Clients exportés en CSV", ar: "صُدّر العملاء بصيغة CSV", da: "الكليان تصدّرو ب CSV" },
  perHour: { en: "{rate}/h", fr: "{rate}/h", ar: "{rate}/ساعة", da: "{rate} للساعة" },
  noReminders: { en: "No reminders were due today. Every overdue client is up to date.", fr: "Aucune relance n’était prévue aujourd’hui. Tous les clients en retard sont à jour.", ar: "لا تذكيرات مستحقة اليوم. كل العملاء المتأخرين تلقّوا ما يلزم.", da: "حتى تفكير ما كان خاصو يتصيفط اليوم. كاع الكليان المتعطّلين وصلهم اللي خاصهم." },
  allClients: { en: "All clients", fr: "Tous les clients", ar: "كل العملاء", da: "كاع الكليان" },
  allProjects: { en: "All projects", fr: "Tous les projets", ar: "كل المشاريع", da: "كاع المشاريع" },
  allInvoices: { en: "All invoices", fr: "Toutes les factures", ar: "كل الفواتير", da: "كاع الفاكتورات" },
  dash: { en: "–" },
} satisfies Record<string, Tx>;

export const N = {
  daysLate: { en: { one: "{n} day late", other: "{n} days late" }, fr: { one: "{n} jour de retard", other: "{n} jours de retard" }, ar: { one: "متأخرة يومًا واحدًا", two: "متأخرة يومين", few: "متأخرة {n} أيام", other: "متأخرة {n} يومًا" }, da: { one: "متعطّلة نهار", two: "متعطّلة يومين", few: "متعطّلة {n} أيام", other: "متعطّلة {n} يوم" } },
  days: { en: { one: "{n} day", other: "{n} days" }, fr: { one: "{n} jour", other: "{n} jours" }, ar: { one: "يوم واحد", two: "يومان", few: "{n} أيام", other: "{n} يومًا" }, da: { one: "نهار", two: "يومين", few: "{n} أيام", other: "{n} يوم" } },
  /** after "since"/"for": منذ يومين، هادي يومين */
  sinceDays: { en: { one: "{n} day", other: "{n} days" }, fr: { one: "{n} jour", other: "{n} jours" }, ar: { one: "يوم", two: "يومين", few: "{n} أيام", other: "{n} يومًا" }, da: { one: "نهار", two: "يومين", few: "{n} أيام", other: "{n} يوم" } },
  invoices: { en: { one: "{n} invoice", other: "{n} invoices" }, fr: { one: "{n} facture", other: "{n} factures" }, ar: { one: "فاتورة واحدة", two: "فاتورتان", few: "{n} فواتير", other: "{n} فاتورة" }, da: { one: "فاكتورة وحدة", two: "جوج فاكتورات", few: "{n} فاكتورات", other: "{n} فاكتورة" } },
  deals: { en: { one: "{n} deal", other: "{n} deals" }, fr: { one: "{n} affaire", other: "{n} affaires" }, ar: { one: "صفقة واحدة", two: "صفقتان", few: "{n} صفقات", other: "{n} صفقة" }, da: { one: "صفقة وحدة", two: "جوج صفقات", few: "{n} صفقات", other: "{n} صفقة" } },
  clients: { en: { one: "{n} client", other: "{n} clients" }, fr: { one: "{n} client", other: "{n} clients" }, ar: { one: "عميل واحد", two: "عميلان", few: "{n} عملاء", other: "{n} عميلًا" }, da: { one: "كليان واحد", two: "جوج كليان", few: "{n} كليان", other: "{n} كليان" } },
  payments: { en: { one: "{n} payment", other: "{n} payments" }, fr: { one: "{n} paiement", other: "{n} paiements" }, ar: { one: "دفعة واحدة", two: "دفعتان", few: "{n} دفعات", other: "{n} دفعة" }, da: { one: "خلصة وحدة", two: "جوج خلصات", few: "{n} خلصات", other: "{n} خلصة" } },
  reminders: { en: { one: "{n} reminder sent", other: "{n} reminders sent" }, fr: { one: "{n} relance envoyée", other: "{n} relances envoyées" }, ar: { one: "أُرسل تذكير واحد", two: "أُرسل تذكيران", few: "أُرسلت {n} تذكيرات", other: "أُرسل {n} تذكيرًا" }, da: { one: "تصيفط تفكير واحد", two: "تصيفطو جوج تفكيرات", few: "تصيفطو {n} تفكيرات", other: "تصيفطو {n} تفكير" } },
} satisfies Record<string, Forms>;

export const STATUS_WORD = { draft: W.draft, sent: W.awaiting, paid: W.paid, void: W.void } as const;
export const PROJECT_WORD = { active: W.active, paused: W.paused, done: W.done } as const;
export const TONE_WORD = { gentle: W.gentle, firm: W.firm, final: W.final } as const;
