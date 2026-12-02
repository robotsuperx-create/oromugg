"use client";
import { AppShell, NoWorkspace, planOf, Tour, useAuth, useI18n, useToast, type PaletteItem, type TourStep, type TxObj } from "@orom/saas-kit";
import { useMemo, useState, type ReactNode } from "react";
import { APP, AUTH_COPY, ClinicProvider, DEFAULT_PLAN, exportInvoices, exportPatients, markDone, PLANS, searchClinic, useClinic, type Role } from "@/lib/data";
import { IconCalendar, IconChart, IconDownload, IconGauge, IconGear, IconPlus, IconReceipt, IconSun, IconUser, IconUsers, Logo } from "@/lib/icons";
import { ROLE_IN_SENTENCE, ROLE_TX } from "@/lib/words";

const W = {
  previewAs: { en: "Preview the app as", fr: "Voir l’application en tant que", ar: "معاينة التطبيق بصفة", da: "شوف التطبيق بحال" },
  enforced: { en: "Permissions are enforced by the database, not just hidden on the screen.", fr: "Les droits sont appliqués par la base de données, pas seulement masqués à l’écran.", ar: "تُطبِّق قاعدة البيانات الصلاحيات، ولا تكتفي بإخفائها على الشاشة.", da: "الصلاحيات كتطبّقهم قاعدة البيانات، ماشي غير كتخبّيهم ف الشاشة." },
  nowAs: { en: "You are now viewing ClinicFlow as {role}", fr: "Vous voyez maintenant ClinicFlow en tant que {role}", ar: "أنت الآن تعرض ClinicFlow بصفة {role}", da: "دابا كتشوف ClinicFlow بحال {role}" },
  roleFailed: { en: "The role could not be changed. Try again.", fr: "Impossible de changer de rôle. Réessayez.", ar: "تعذّر تغيير الدور. حاول مرة أخرى.", da: "ما تبدّلش الدور. عاود جرّب." },
  nav: {
    today: { en: "Today", fr: "Aujourd’hui", ar: "اليوم", da: "اليوم" },
    schedule: { en: "Schedule", fr: "Agenda", ar: "الجدول", da: "الأجندة" },
    patients: { en: "Patients", fr: "Patients", ar: "المرضى", da: "المرضى" },
    invoices: { en: "Invoices", fr: "Factures", ar: "الفواتير", da: "الفاكتورات" },
    reports: { en: "Reports", fr: "Rapports", ar: "التقارير", da: "التقارير" },
    settings: { en: "Settings", fr: "Réglages", ar: "الإعدادات", da: "الإعدادات" },
  },
  cmd: {
    book: { en: "Book an appointment", fr: "Prendre un rendez-vous", ar: "حجز موعد", da: "حجز موعد" },
    patient: { en: "Add a patient", fr: "Ajouter un patient", ar: "إضافة مريض", da: "زيد مريض" },
    overdue: { en: "Show overdue invoices", fr: "Voir les factures en retard", ar: "عرض الفواتير المتأخرة", da: "وريني الفاكتورات اللي فاتهم الوقت" },
    expP: { en: "Export patients as CSV", fr: "Exporter les patients en CSV", ar: "تصدير المرضى بصيغة CSV", da: "صدّر المرضى ب CSV" },
    expI: { en: "Export invoices as CSV", fr: "Exporter les factures en CSV", ar: "تصدير الفواتير بصيغة CSV", da: "صدّر الفاكتورات ب CSV" },
    clinic: { en: "Clinic details and services", fr: "Cabinet et prestations", ar: "بيانات العيادة والخدمات", da: "المعلومات ديال العيادة والخدمات" },
    team: { en: "Team and roles", fr: "Équipe et rôles", ar: "الفريق والأدوار", da: "الفرقة والأدوار" },
    plan: { en: "Plan and usage", fr: "Formule et utilisation", ar: "الباقة والاستخدام", da: "الباقة والاستعمال" },
    profile: { en: "Your profile", fr: "Votre profil", ar: "ملفك الشخصي", da: "البروفايل ديالك" },
  },
  actions: { en: "Actions", fr: "Actions", ar: "إجراءات", da: "إجراءات" },
  settings: { en: "Settings", fr: "Réglages", ar: "الإعدادات", da: "الإعدادات" },
  exportedP: { en: "Patients exported as CSV", fr: "Patients exportés en CSV", ar: "تم تصدير المرضى بصيغة CSV", da: "المرضى تصدّرو ب CSV" },
  exportedI: { en: "Invoices exported as CSV", fr: "Factures exportées en CSV", ar: "تم تصدير الفواتير بصيغة CSV", da: "الفاكتورات تصدّرو ب CSV" },
  exportFailed: { en: "The export failed. Try again.", fr: "L’export a échoué. Réessayez.", ar: "فشل التصدير. حاول مرة أخرى.", da: "التصدير ما نجحش. عاود جرّب." },
  search: { en: "Search patients, invoice numbers and pages…", fr: "Chercher un patient, un numéro de facture, une page…", ar: "ابحث عن مريض أو رقم فاتورة أو صفحة…", da: "قلّب على مريض، نمرة فاكتورة ولا صفحة…" },
  clinicNoun: { en: "clinic", fr: "cabinet", ar: "عيادة", da: "عيادة" },
} satisfies Record<string, TxObj | Record<string, TxObj>>;

function RoleSwitch() {
  const { role, switchRole } = useClinic();
  const { tx } = useI18n();
  const toast = useToast();
  const [busy, setBusy] = useState(false);
  if (!role) return null;
  return (
    <div className="role-switch">
      <label htmlFor="role">{tx(W.previewAs)}</label>
      <div className="role-select">
        <select
          id="role" value={role} disabled={busy}
          onChange={async (e) => {
            const next = e.target.value as Role; // read before awaiting: the controlled select resets
            setBusy(true);
            try {
              await switchRole(next);
              markDone("role");
              toast(tx(W.nowAs, { role: tx(ROLE_IN_SENTENCE[next]) }), "good");
            } catch {
              toast(W.roleFailed, "bad");
            } finally { setBusy(false); }
          }}
        >
          {(Object.keys(ROLE_TX) as Role[]).map((r) => <option key={r} value={r}>{tx(ROLE_TX[r])}</option>)}
        </select>
      </div>
      <p>{tx(W.enforced)}</p>
    </div>
  );
}

const TOUR: TourStep[] = [
  { path: "/today", target: ".agenda", title: { en: "The front desk board", fr: "Le tableau de l’accueil", ar: "لوحة الاستقبال", da: "اللوحة ديال الاستقبال" }, body: { en: "Everyone booked today, in order. Check patients in, finish sessions and bill them right from this list.", fr: "Tous les rendez-vous du jour, dans l’ordre. Enregistrez les arrivées, terminez les séances et facturez depuis cette liste.", ar: "كل مواعيد اليوم بالترتيب. سجّل وصول المرضى وأنهِ الجلسات وأصدر فواتيرها من هذه القائمة مباشرة.", da: "كاع المواعد ديال اليوم بالترتيب. سجّل الوصول، سالي الحصص وفوتريهم من هاد اللائحة نيشان." } },
  { path: "/schedule", target: ".cal-grid", title: { en: "Every practitioner, side by side", fr: "Tous les praticiens, côte à côte", ar: "كل المعالجين جنبًا إلى جنب", da: "كاع المعالجين حدا بعضياتهم" }, body: { en: "Drag an appointment to move it, or click an empty slot to book. Double bookings are refused by the database.", fr: "Glissez un rendez-vous pour le déplacer, ou cliquez sur un créneau libre pour réserver. La base de données refuse les doubles réservations.", ar: "اسحب موعدًا لنقله، أو انقر على وقت فارغ للحجز. ترفض قاعدة البيانات الحجز المزدوج.", da: "جرّ شي موعد باش تبدّلو، ولا كليكي على وقت خاوي باش تحجز. قاعدة البيانات كترفض الحجز المكرّر." } },
  { path: "/schedule", target: ".role-switch", title: { en: "See it as anyone on the team", fr: "Voyez-le comme chaque membre de l’équipe", ar: "شاهده كما يراه أي فرد في الفريق", da: "شوفو كيف كيشوفو أي واحد ف الفرقة" }, body: { en: "Switch to front desk or practitioner. Clinical notes and reports disappear for roles that should not see them.", fr: "Passez en accueil ou en praticien : les notes cliniques et les rapports disparaissent pour les rôles qui ne doivent pas les voir.", ar: "بدّل إلى الاستقبال أو المعالج، وستختفي الملاحظات السريرية والتقارير عن الأدوار التي لا يحق لها رؤيتها.", da: "بدّل للاستقبال ولا للمعالج، والملاحظات الطبية والتقارير كيختفيو على الأدوار اللي ما خاصهمش يشوفوهم." } },
  { path: "/invoices", target: ".seg-tabs", title: { en: "From session to invoice", fr: "De la séance à la facture", ar: "من الجلسة إلى الفاتورة", da: "من الحصة للفاكتورة" }, body: { en: "Finished appointments become invoices. Mark them paid or print them in one click.", fr: "Les séances terminées deviennent des factures. Marquez-les payées ou imprimez-les en un clic.", ar: "تتحول المواعيد المنتهية إلى فواتير. حدّدها كمدفوعة أو اطبعها بنقرة واحدة.", da: "المواعد اللي سالاو كيوليو فاكتورات. علّمهم بلي تخلّصو ولا طبعهم بكليكة وحدة." } },
];

function Shell({ children }: { children: ReactNode }) {
  const { clinic, role, notices } = useClinic();
  const { profile } = useAuth();
  const { lang } = useI18n();
  const toast = useToast();
  const plan = planOf(PLANS, clinic?.plan, DEFAULT_PLAN);
  const cur = clinic?.currency ?? "USD";
  const demo = !!profile?.demo;
  const tour = useMemo(() => (demo ? TOUR : TOUR.filter((s) => s.target !== ".role-switch")), [demo]);

  const commands = useMemo<PaletteItem[]>(() => [
    { id: "act:book", label: W.cmd.book, group: W.actions, href: "/schedule?new=1", icon: <IconPlus />, keywords: "new appointment session calendar schedule rendez-vous موعد" },
    { id: "act:patient", label: W.cmd.patient, group: W.actions, href: "/patients?new=1", icon: <IconUsers />, keywords: "new patient create record مريض" },
    { id: "act:overdue", label: W.cmd.overdue, group: W.actions, href: "/invoices?f=overdue", icon: <IconReceipt />, keywords: "unpaid late billing collect retard" },
    { id: "act:exp-p", label: W.cmd.expP, group: W.actions, icon: <IconDownload />, keywords: "download spreadsheet list", run: async () => { const ok = await exportPatients(lang); toast(ok ? W.exportedP : W.exportFailed, ok ? "good" : "bad"); } },
    { id: "act:exp-i", label: W.cmd.expI, group: W.actions, icon: <IconDownload />, keywords: "download spreadsheet accounting", run: async () => { const ok = await exportInvoices(cur, lang); toast(ok ? W.exportedI : W.exportFailed, ok ? "good" : "bad"); } },
    { id: "set:clinic", label: W.cmd.clinic, group: W.settings, href: "/settings", icon: <IconGear />, keywords: "hours prices services" },
    { id: "set:team", label: W.cmd.team, group: W.settings, href: "/settings/team", icon: <IconUsers />, keywords: "staff practitioners invite permissions" },
    { id: "set:plan", label: W.cmd.plan, group: W.settings, href: "/settings/plan", icon: <IconGauge />, keywords: "billing upgrade subscription" },
    { id: "set:profile", label: W.cmd.profile, group: W.settings, href: "/settings/profile", icon: <IconUser />, keywords: "name account language" },
  ], [toast, cur, lang]);

  return (
    <AppShell
      app={APP}
      brand={<Logo />}
      workspace={clinic?.name}
      workspaceNote={plan.name}
      sideExtra={demo ? <RoleSwitch /> : undefined}
      nav={[
        { href: "/today", label: W.nav.today, icon: <IconSun />, shortcut: "g t" },
        { href: "/schedule", label: W.nav.schedule, icon: <IconCalendar />, shortcut: "g s" },
        { href: "/patients", label: W.nav.patients, icon: <IconUsers />, shortcut: "g p" },
        { href: "/invoices", label: W.nav.invoices, icon: <IconReceipt />, shortcut: "g i" },
        ...(role === "owner" ? [{ href: "/reports", label: W.nav.reports, icon: <IconChart />, shortcut: "g r" }] : []),
        { href: "/settings", label: W.nav.settings, icon: <IconGear /> },
      ]}
      commands={commands}
      search={searchClinic}
      searchPlaceholder={W.search}
      notices={notices}
      accountLinks={[
        { href: "/settings/profile", label: W.cmd.profile },
        { href: "/settings/team", label: W.cmd.team },
        { href: "/settings/plan", label: W.cmd.plan },
      ]}
    >
      {children}
      <Tour steps={tour} storageKey="clinicflow-tour-v1" />
    </AppShell>
  );
}

/** Signed in but without a clinic (access removed, or the clinic was deleted): offer to start one. */
function Gate({ children }: { children: ReactNode }) {
  const { clinic, loaded, reload } = useClinic();
  const { session } = useAuth();
  if (session && loaded && !clinic) return <NoWorkspace product="ClinicFlow" brand={<Logo />} noun={W.clinicNoun} copy={AUTH_COPY} onCreated={reload} />;
  return <Shell>{children}</Shell>;
}

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <ClinicProvider>
      <Gate>{children}</Gate>
    </ClinicProvider>
  );
}
