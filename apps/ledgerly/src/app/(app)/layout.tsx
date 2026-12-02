"use client";
import { AppShell, NoWorkspace, planOf, Tour, txAll, useAuth, useI18n, useToast, type PaletteItem, type TourStep } from "@orom/saas-kit";
import { usePathname } from "next/navigation";
import { useMemo, type ReactNode } from "react";
import { APP, AUTH_COPY, canWrite, changed, db, DEFAULT_PLAN, exportInvoices, exportTime, friendlyError, LedgerProvider, PLANS, searchLedger, useLedger } from "@/lib/data";
import { plural } from "@/lib/fmt";
import { IconBoard, IconBolt, IconChart, IconClock, IconDownload, IconGauge, IconGear, IconHome, IconPlus, IconReceipt, IconUser, IconUsers, Logo } from "@/lib/icons";
import { TimerProvider, TimerWidget } from "@/lib/timer";
import { N, W } from "@/lib/words";

const TOUR: TourStep[] = [
  {
    path: "/dashboard", target: ".kpis",
    title: { en: "Where your money is", fr: "Où en est votre argent", ar: "أين أموالك", da: "فين وصلو الفلوس ديالك" },
    body: { en: "What is waiting to be paid, what is overdue, what came in this month and the hours you tracked.", fr: "Ce qui attend d’être payé, ce qui est en retard, ce qui est rentré ce mois-ci et les heures saisies.", ar: "ما ينتظر الدفع، وما تأخّر، وما دخل هذا الشهر، والساعات التي سجّلتها.", da: "شنو كيتسنى الخلاص، شنو تعطّل، شنو دخل هاد الشهر، والسوايع اللي سجّلتي." },
  },
  {
    path: "/dashboard", target: ".timerbar",
    title: { en: "Track time from anywhere", fr: "Saisissez votre temps partout", ar: "سجّل وقتك من أي مكان", da: "سجّل الوقت من أي بلاصة" },
    body: { en: "Pick a project and start the timer. Tracked hours turn into invoice lines later.", fr: "Choisissez un projet et lancez le chrono. Les heures saisies deviennent ensuite des lignes de facture.", ar: "اختر مشروعًا وشغّل المؤقّت. تتحوّل الساعات المسجّلة لاحقًا إلى بنود في الفاتورة.", da: "ختار مشروع وشعّل الكرونو. السوايع اللي تسجّلو كيوليو من بعد سطور فالفاكتورة." },
  },
  {
    path: "/pipeline", target: ".board",
    title: { en: "Deals, stage by stage", fr: "Vos affaires, étape par étape", ar: "الصفقات مرحلةً بمرحلة", da: "الصفقات، مرحلة بمرحلة" },
    body: { en: "Drag a card when a deal moves. Won deals become projects with a budget.", fr: "Glissez une carte quand une affaire avance. Les affaires gagnées deviennent des projets avec un budget.", ar: "اسحب البطاقة عندما تتقدّم الصفقة. تتحوّل الصفقات الرابحة إلى مشاريع بميزانية.", da: "جرّ الكارطة ملي الصفقة كتزيد لقدّام. الصفقات اللي ربحتي كيوليو مشاريع بميزانية." },
  },
  {
    path: "/invoices", target: ".seg-tabs",
    title: { en: "Invoices that chase themselves", fr: "Des factures qui se relancent toutes seules", ar: "فواتير تتابع نفسها بنفسها", da: "فاكتورات كيتبّعو راسهم بوحدهم" },
    body: { en: "Overdue invoices get a friendly, then firm, then final reminder on the schedule you set.", fr: "Les factures en retard reçoivent une relance courtoise, puis ferme, puis finale, selon votre calendrier.", ar: "تتلقى الفواتير المتأخرة تذكيرًا ودّيًا ثم حازمًا ثم أخيرًا، وفق الجدول الذي تحدّده.", da: "الفاكتورات المتعطّلة كيوصلها تفكير بلطف، من بعد بجدية، من بعد الأخير، على حساب الأيام اللي ختاريتي." },
  },
];

const L = {
  newInvoice: W.newInvoice,
  newDeal: W.newDeal,
  addClient: { en: "Add a client", fr: "Ajouter un client", ar: "إضافة عميل", da: "زيد كليان" },
  logTime: W.logTime,
  check: { en: "Check for overdue invoices now", fr: "Vérifier les factures en retard maintenant", ar: "التحقق من الفواتير المتأخرة الآن", da: "شوف الفاكتورات المتعطّلة دابا" },
  expInvoices: { en: "Export invoices as CSV", fr: "Exporter les factures en CSV", ar: "تصدير الفواتير بصيغة CSV", da: "صدّر الفاكتورات ب CSV" },
  expTime: { en: "Export time entries as CSV", fr: "Exporter le temps en CSV", ar: "تصدير سجلات الوقت بصيغة CSV", da: "صدّر الوقت ب CSV" },
  reminders: { en: "Reminders and billing defaults", fr: "Relances et facturation", ar: "التذكيرات وإعدادات الفوترة", da: "التفكيرات وإعدادات الفوترة" },
  remindersShort: { en: "Reminders and billing", fr: "Relances et facturation", ar: "التذكيرات والفوترة", da: "التفكيرات والفوترة" },
  team: { en: "Team", fr: "Équipe", ar: "الفريق", da: "الفرقة" },
  plan: { en: "Plan and usage", fr: "Offre et utilisation", ar: "الخطة والاستخدام", da: "الباقة والاستعمال" },
  profile: { en: "Your profile", fr: "Votre profil", ar: "ملفك الشخصي", da: "البروفايل ديالك" },
  actions: { en: "Actions", fr: "Actions", ar: "إجراءات", da: "أفعال" },
  search: { en: "Search clients, invoices, projects and deals…", fr: "Rechercher clients, factures, projets et affaires…", ar: "ابحث في العملاء والفواتير والمشاريع والصفقات…", da: "قلّب فالكليان والفاكتورات والمشاريع والصفقات…" },
  workspace: { en: "workspace", fr: "espace de travail", ar: "مساحة عمل", da: "مساحة ديال الخدمة" },
};

function Shell({ children }: { children: ReactNode }) {
  const { ws, clients, notices, role } = useLedger();
  const { lang } = useI18n();
  const toast = useToast();
  const path = usePathname();
  const plan = planOf(PLANS, ws?.plan, DEFAULT_PLAN);
  const cur = ws?.currency ?? "USD";
  const write = canWrite(role);
  const tour = useMemo(() => (write ? TOUR : TOUR.filter((t) => t.target !== ".timerbar")), [write]);

  const commands = useMemo<PaletteItem[]>(() => [
    ...(write ? [
      { id: "act:invoice", label: L.newInvoice, group: L.actions, href: "/invoices?new=1", icon: <IconPlus />, keywords: "create bill draft facture فاتورة فاكتورة" },
      { id: "act:deal", label: L.newDeal, group: L.actions, href: "/pipeline?new=1", icon: <IconBoard />, keywords: "lead opportunity pipeline affaire صفقة" },
      { id: "act:client", label: L.addClient, group: L.actions, href: "/clients?new=1", icon: <IconUsers />, keywords: "new customer company client عميل كليان" },
      { id: "act:log", label: L.logTime, group: L.actions, href: "/projects?log=1", icon: <IconClock />, keywords: "log time hours timesheet entry temps وقت" },
      {
        id: "act:remind", label: L.check, group: L.actions, icon: <IconBolt />, keywords: "reminders chase late relance تذكير",
        run: async () => {
          if (!ws) return;
          const { data, error } = await db().rpc("lg_run_reminders", { ws: ws.id });
          if (error) return toast(friendlyError(error), "bad");
          changed();
          toast(data ? txAll((l) => plural(Number(data), N.reminders, l)) : W.noReminders, "good");
        },
      },
    ] : []),
    { id: "act:exp-i", label: L.expInvoices, group: L.actions, icon: <IconDownload />, keywords: "download accountant spreadsheet", run: async () => { const ok = await exportInvoices(cur, clients, lang); toast(ok ? W.invoicesExported : W.exportFailed, ok ? "good" : "bad"); } },
    { id: "act:exp-t", label: L.expTime, group: L.actions, icon: <IconDownload />, keywords: "download timesheet hours", run: async () => { const ok = await exportTime(clients, lang); toast(ok ? W.timeExported : W.exportFailed, ok ? "good" : "bad"); } },
    { id: "set:reminders", label: L.reminders, group: W.settings, href: "/settings", icon: <IconGear />, keywords: "payment terms rate currency" },
    { id: "set:team", label: L.team, group: W.settings, href: "/settings/team", icon: <IconUsers />, keywords: "collaborator accountant invite" },
    { id: "set:plan", label: L.plan, group: W.settings, href: "/settings/plan", icon: <IconGauge />, keywords: "billing upgrade subscription" },
    { id: "set:profile", label: L.profile, group: W.settings, href: "/settings/profile", icon: <IconUser />, keywords: "name account language" },
  ], [ws, clients, cur, toast, write, lang]);

  return (
    <AppShell
      app={APP}
      brand={<Logo />}
      workspace={ws?.name}
      workspaceNote={plan.name}
      sideExtra={write && path !== "/dashboard" ? <TimerWidget /> : undefined}
      nav={[
        { href: "/dashboard", label: W.dashboard, icon: <IconHome />, shortcut: "g d" },
        { href: "/pipeline", label: W.pipeline, icon: <IconBoard />, shortcut: "g p" },
        { href: "/clients", label: W.clients, icon: <IconUsers />, shortcut: "g c" },
        { href: "/projects", label: W.projectsTime, icon: <IconClock />, shortcut: "g t" },
        { href: "/invoices", label: W.invoices, icon: <IconReceipt />, shortcut: "g i" },
        { href: "/reports", label: W.reports, icon: <IconChart />, shortcut: "g r" },
        { href: "/settings", label: W.settings, icon: <IconGear /> },
      ]}
      commands={commands}
      search={searchLedger}
      searchPlaceholder={L.search}
      notices={notices}
      accountLinks={[
        { href: "/settings/profile", label: L.profile },
        { href: "/settings", label: L.remindersShort },
        { href: "/settings/team", label: L.team },
        { href: "/settings/plan", label: L.plan },
      ]}
    >
      {children}
      <Tour steps={tour} storageKey="ledgerly-tour-v1" />
    </AppShell>
  );
}

/** Signed in but without a workspace (access removed, or the workspace was deleted): offer to start one. */
function Gate({ children }: { children: ReactNode }) {
  const { ws, loaded, reloadWs, reloadClients } = useLedger();
  const { session } = useAuth();
  if (session && loaded && !ws) return <NoWorkspace product="Ledgerly" brand={<Logo />} noun={L.workspace} copy={AUTH_COPY} onCreated={async () => { await reloadWs(); await reloadClients(); }} />;
  return <Shell>{children}</Shell>;
}

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <LedgerProvider>
      <TimerProvider>
        <Gate>{children}</Gate>
      </TimerProvider>
    </LedgerProvider>
  );
}
