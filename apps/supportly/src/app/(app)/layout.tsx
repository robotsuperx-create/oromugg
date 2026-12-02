"use client";
import { AppShell, NoWorkspace, planOf, Tour, useAuth, useI18n, useToast, type PaletteItem, type TourStep } from "@orom/saas-kit";
import Link from "next/link";
import { useMemo, type ReactNode } from "react";
import { C } from "@/lib/copy";
import { APP, AUTH_COPY, canManage, DEFAULT_PLAN, exportConversations, PLANS, searchWorkspace, WorkspaceProvider, useWorkspace } from "@/lib/data";
import { IconBook, IconChat, IconDownload, IconGauge, IconInbox, IconOverview, IconPlus, IconSliders, IconUser, IconUsers, Logo } from "@/lib/icons";

const TOUR: TourStep[] = [
  {
    path: "/overview", target: ".ov-kpi-ai",
    title: { en: "Most questions answer themselves", fr: "La plupart des questions se règlent seules", ar: "معظم الأسئلة تُحلّ تلقائيًا", da: "أغلب الأسئلة كتحلّ بوحدها" },
    body: { en: "This is the share of conversations the assistant closed on its own, from your help articles only.", fr: "C’est la part des conversations que l’assistant a clôturées seul, à partir de vos seuls articles d’aide.", ar: "هذه نسبة المحادثات التي أغلقها المساعد بنفسه، اعتمادًا على مقالات المساعدة لديك فقط.", da: "هادي هي النسبة ديال المحادثات اللي سدّها المساعد بوحدو، غير من المقالات ديال المساعدة ديالك." },
  },
  {
    path: "/playground", target: ".pg-widget",
    title: { en: "Ask it anything a customer would", fr: "Posez-lui ce qu’un client demanderait", ar: "اسأله أي شيء قد يسأله عميل", da: "سوّلو أي حاجة يقدر يسوّلها كليان" },
    body: { en: "Try a question. You will watch it search your articles, then answer with the source it used.", fr: "Essayez une question : vous le verrez chercher dans vos articles, puis répondre avec la source utilisée.", ar: "جرّب سؤالًا. ستراه يبحث في مقالاتك، ثم يجيب مع المصدر الذي استخدمه.", da: "جرّب شي سؤال. غادي تشوفو كيقلّب فالمقالات ديالك، ومن بعد كيجاوب مع المصدر اللي خدم بيه." },
  },
  {
    path: "/playground", target: ".pg-why",
    title: { en: "Every answer shows its evidence", fr: "Chaque réponse montre ses preuves", ar: "كل إجابة تُظهر أدلتها", da: "كل جواب كيورّي الدليل ديالو" },
    body: { en: "Which passages matched, how closely, and why it answered or handed off. Nothing is a black box.", fr: "Quels passages correspondent, à quel point, et pourquoi il a répondu ou passé la main. Rien n’est opaque.", ar: "أي المقاطع تطابقت، وبأي درجة، ولماذا أجاب أو حوّل المحادثة. لا شيء غامض.", da: "شمن مقاطع تطابقو، بشحال، وعلاش جاوب ولا دوّز للفريق. والو مخبّي." },
  },
  {
    path: "/inbox", target: ".ib-list",
    title: { en: "Unsure? It hands off to you", fr: "Un doute ? Il vous passe la main", ar: "غير متأكد؟ يحوّلها إليك", da: "ما متأكدش؟ كيدوّزها ليك" },
    body: { en: "Low-confidence questions land here with the whole conversation and a suggested reply, ready for a teammate.", fr: "Les questions à faible confiance arrivent ici avec toute la conversation et une suggestion de réponse, prêtes pour l’équipe.", ar: "تصل الأسئلة ذات الثقة المنخفضة إلى هنا مع المحادثة كاملة ورد مقترح، جاهزة لأحد أعضاء الفريق.", da: "الأسئلة اللي الثقة فيها قليلة كيوصلو لهنا مع المحادثة كاملة وجواب مقترح، واجدين لواحد من الفريق." },
  },
  {
    path: "/inbox", target: ".k-search",
    title: { en: "Find anything with ⌘K", fr: "Trouvez tout avec ⌘K", ar: "اعثر على أي شيء باختصار ⌘K", da: "لقا أي حاجة ب ⌘K" },
    body: { en: "Search customers, what they wrote and your articles, or jump to any page without the mouse.", fr: "Cherchez des clients, leurs messages et vos articles, ou allez sur n’importe quelle page sans la souris.", ar: "ابحث في العملاء وما كتبوه ومقالاتك، أو انتقل إلى أي صفحة دون استخدام الفأرة.", da: "قلّب فالكليان، فداكشي اللي كتبو، وفالمقالات ديالك، ولا سير لأي صفحة بلا فأرة." },
  },
];

const AGENT = {
  live: { en: "Answering", fr: "En ligne", ar: "يجيب الآن", da: "خدّام دابا" },
  week: { en: "Last 7 days", fr: "7 derniers jours", ar: "آخر 7 أيام", da: "آخر 7 أيام" },
  share: { en: "{a} of {n} resolved conversations closed by the AI", fr: "{a} conversations résolues sur {n} clôturées par l’IA", ar: "{a} من {n} محادثة محلولة أغلقها الذكاء الاصطناعي", da: "{a} من {n} محادثات محلولة سدّهم الذكاء الاصطناعي" },
  none: { en: "Nothing resolved this week yet.", fr: "Rien de résolu cette semaine.", ar: "لا محادثات محلولة هذا الأسبوع بعد.", da: "مازال حتى محادثة ما تحلّات هاد السيمانة." },
  test: { en: "Test it", fr: "Le tester", ar: "اختبره", da: "جرّبو" },
  label: { en: "AI assistant", fr: "Assistant IA", ar: "المساعد الذكي", da: "المساعد بالذكاء الاصطناعي" },
};

/** The assistant's own card in the sidebar: its name, that it is on, and its last 7 days in one line. */
function AgentCard() {
  const { ws, pulse } = useWorkspace();
  const { tx, num } = useI18n();
  const pct = pulse && pulse.resolved ? Math.round((pulse.byAi / pulse.resolved) * 100) : 0;
  return (
    <section className="agent" aria-label={tx(AGENT.label)}>
      <div className="agent-top">
        <span className="agent-av" aria-hidden>AI</span>
        <span className="agent-who"><strong>{ws?.bot_name ?? tx(C.assistantFallback)}</strong><small><i aria-hidden />{tx(AGENT.live)}</small></span>
        <Link href="/playground" className="agent-test">{tx(AGENT.test)}</Link>
      </div>
      <div className="agent-stat">
        <span className="agent-k">{tx(AGENT.week)}</span>
        <b dir="ltr">{pulse ? `${num(pct)}%` : "–"}</b>
      </div>
      <span className="agent-bar" aria-hidden><span style={{ width: `${pct}%` }} /></span>
      <p className="agent-note">{pulse ? (pulse.resolved ? tx(AGENT.share, { a: pulse.byAi, n: pulse.resolved }) : tx(AGENT.none)) : " "}</p>
    </section>
  );
}

function Shell({ children }: { children: ReactNode }) {
  const { ws, waiting, notices, role } = useWorkspace();
  const { lang } = useI18n();
  const toast = useToast();
  const plan = planOf(PLANS, ws?.plan, DEFAULT_PLAN);
  const admin = canManage(role);

  const commands = useMemo<PaletteItem[]>(() => [
    ...(admin ? [{ id: "act:article", label: C.aAddArticle, group: C.gActions, href: "/knowledge?new=1", icon: <IconPlus />, keywords: "new create knowledge doc faq article ajouter مقال" }] : []),
    { id: "act:test", label: C.aTest, group: C.gActions, href: "/playground", icon: <IconChat />, keywords: "try playground chat tester جرّب" },
    { id: "act:waiting", label: C.aWaiting, group: C.gActions, href: "/inbox?f=needs_human", icon: <IconInbox />, keywords: "handoff needs human queue relais" },
    {
      id: "act:export", label: C.exportCsv, group: C.gActions, icon: <IconDownload />, keywords: "download spreadsheet report csv",
      run: async () => { const ok = await exportConversations(lang); toast(ok ? C.exported : C.exportFailed, ok ? "good" : "bad"); },
    },
    ...(admin ? [{ id: "act:invite", label: C.aInvite, group: C.gActions, href: "/settings/team?invite=1", icon: <IconUsers />, keywords: "team member seat add inviter" }] : []),
    { id: "set:team", label: C.team, group: C.gSettings, href: "/settings/team", icon: <IconUsers />, keywords: "teammates roles admin équipe" },
    { id: "set:plan", label: C.planUsage, group: C.gSettings, href: "/settings/plan", icon: <IconGauge />, keywords: "billing upgrade subscription offre" },
    { id: "set:profile", label: C.yourProfile, group: C.gSettings, href: "/settings/profile", icon: <IconUser />, keywords: "name account profil" },
  ], [toast, admin, lang]);

  return (
    <AppShell
      app={APP}
      brand={<Logo size={24} />}
      workspace={ws?.name}
      workspaceNote={plan.name}
      nav={[
        { href: "/overview", label: C.overview, icon: <IconOverview />, shortcut: "g o" },
        { href: "/inbox", label: C.inbox, icon: <IconInbox />, count: waiting, shortcut: "g i" },
        { href: "/knowledge", label: C.knowledge, icon: <IconBook />, shortcut: "g k" },
        { href: "/playground", label: C.playground, icon: <IconChat />, shortcut: "g t" },
        { href: "/settings", label: C.settings, icon: <IconSliders />, shortcut: "g s" },
      ]}
      sideExtra={<AgentCard />}
      commands={commands}
      search={searchWorkspace}
      searchPlaceholder={C.searchPlaceholder}
      notices={notices}
      accountLinks={[
        { href: "/settings/profile", label: C.yourProfile },
        { href: "/settings/team", label: C.team },
        { href: "/settings/plan", label: C.planUsage },
      ]}
    >
      {children}
      <Tour steps={TOUR} storageKey="supportly-tour-v1" />
    </AppShell>
  );
}

const NOUN = { en: "workspace", fr: "espace de travail", ar: "مساحة عمل", da: "مساحة" };

/** Signed in but without a workspace (access removed, or the workspace was deleted): offer to start one. */
function Gate({ children }: { children: ReactNode }) {
  const { ws, loaded, refreshWs } = useWorkspace();
  const { session } = useAuth();
  if (session && loaded && !ws) return <NoWorkspace product="Supportly" brand={<Logo />} noun={NOUN} copy={AUTH_COPY} onCreated={refreshWs} />;
  return <Shell>{children}</Shell>;
}

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <WorkspaceProvider>
      <Gate>{children}</Gate>
    </WorkspaceProvider>
  );
}
