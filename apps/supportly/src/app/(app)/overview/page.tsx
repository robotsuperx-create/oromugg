"use client";
import { Button, Empty, GettingStarted, PageHead, Skeleton, useAuth, useI18n, useLocalStore, useShell, useToast } from "@orom/saas-kit";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { C, PL } from "@/lib/copy";
import { APP, canManage, db, exportConversations, useWorkspace, type Conversation, type Message } from "@/lib/data";
import { Avatar, IconDownload, IconPen } from "@/lib/icons";
import { priorityOf, sentimentOf } from "@/lib/insight";

type Row = Conversation & { sp_messages: Pick<Message, "role" | "sources" | "content" | "created_at">[] };
type Day = { date: Date; bot: number; agent: number; open: number };
const RANGES = [7, 14, 30] as const;

const T = {
  sub: { en: "Customer conversations over the last {days}, not counting your test chats.", fr: "Conversations clients sur les {days} écoulés, hors chats de test.", ar: "محادثات العملاء خلال آخر {days}، دون محادثات الاختبار.", da: "المحادثات ديال الكليان فآخر {days}، بلا الشاتات ديال التجربة." },
  range: { en: "Date range", fr: "Période", ar: "الفترة", da: "المدة" },
  numbers: { en: "Key numbers", fr: "Chiffres clés", ar: "الأرقام الرئيسية", da: "الأرقام المهمة" },
  kAiD: { en: "{a} of {n} resolved conversations", fr: "{a} des {n} conversations résolues", ar: "{a} من أصل {n} محادثة محلولة", da: "{a} من {n} محادثات اللي تحلّو" },
  kConv: { en: "Conversations", fr: "Conversations", ar: "المحادثات", da: "المحادثات" },
  kConvD: { en: "{w} website chat, {e} email", fr: "{w} chat du site, {e} e-mail", ar: "{w} عبر دردشة الموقع، {e} عبر البريد", da: "{w} فالشات، {e} فالإيميل" },
  kTeam: { en: "Handed to the team", fr: "Confiées à l’équipe", ar: "حُوّلت إلى الفريق", da: "تدوّزات للفريق" },
  kRate: { en: "Average rating", fr: "Note moyenne", ar: "متوسط التقييم", da: "المعدل ديال التقييم" },
  kRateD: { en: "Out of 5, from {ratings}", fr: "Sur 5, d’après {ratings}", ar: "من 5، بناءً على {ratings}", da: "من 5، على حساب {ratings}" },
  kRateNone: { en: "No ratings in this period", fr: "Aucune note sur la période", ar: "لا تقييمات في هذه الفترة", da: "حتى تقييم فهاد المدة" },
  kWait: { en: "Waiting now", fr: "En attente", ar: "بانتظار الرد الآن", da: "كيتسناو دابا" },
  kWaitYes: { en: "Reply from the inbox", fr: "Répondez depuis la boîte de réception", ar: "رد من صندوق الوارد", da: "جاوب من البواط" },
  kWaitNo: { en: "Nobody is waiting", fr: "Personne n’attend", ar: "لا أحد ينتظر", da: "حتى واحد ما كيتسنى" },
  chart: { en: "Conversations per day", fr: "Conversations par jour", ar: "المحادثات يوميًا", da: "المحادثات فكل نهار" },
  open: { en: "Still open", fr: "Encore ouvertes", ar: "ما زالت مفتوحة", da: "مازال مفتوحين" },
  chartLabel: { en: "Stacked bar chart of conversations per day. Use the arrow keys to move between days.", fr: "Histogramme empilé des conversations par jour. Utilisez les flèches pour passer d’un jour à l’autre.", ar: "مخطط أعمدة مكدّسة للمحادثات يوميًا. استخدم مفاتيح الأسهم للتنقل بين الأيام.", da: "مبيان ديال المحادثات فكل نهار. خدم بالفليشات باش تدوز من نهار لنهار." },
  readout: { en: "{date}: {a} by AI, {t} by the team, {o} open", fr: "{date} : {a} par l’IA, {t} par l’équipe, {o} ouvertes", ar: "{date}: {a} بالذكاء الاصطناعي، {t} من الفريق، {o} مفتوحة", da: "{date}: {a} بالذكاء الاصطناعي، {t} من الفريق، {o} مفتوحين" },
  total: { en: "{n} in total", fr: "{n} au total", ar: "{n} في المجموع", da: "{n} فالمجموع" },
  passed: { en: "Questions the AI passed on", fr: "Questions transmises par l’IA", ar: "أسئلة حوّلها الذكاء الاصطناعي", da: "الأسئلة اللي دوّزها الذكاء الاصطناعي" },
  passedSub: { en: "Turn them into help articles so it can answer them next time.", fr: "Transformez-les en articles d’aide pour qu’il puisse y répondre la prochaine fois.", ar: "حوّلها إلى مقالات مساعدة ليتمكن من الإجابة عنها في المرة القادمة.", da: "ردّهم مقالات ديال المساعدة باش يقدر يجاوب عليهم المرة الجاية." },
  nothing: { en: "Nothing to cover", fr: "Rien à couvrir", ar: "لا شيء ينقص", da: "ما خاص حتى حاجة" },
  nothingB: { en: "Every question in this period was answered from your articles.", fr: "Toutes les questions de la période ont trouvé réponse dans vos articles.", ar: "أُجيب عن كل أسئلة هذه الفترة من مقالاتك.", da: "كاع الأسئلة فهاد المدة تجاوبو من المقالات ديالك." },
  write: { en: "Write an article", fr: "Rédiger un article", ar: "اكتب مقالًا", da: "كتب مقال" },
  openConv: { en: "Open conversation", fr: "Ouvrir la conversation", ar: "افتح المحادثة", da: "حلّ المحادثة" },
  stillOpen: { en: "Open", fr: "Ouverte", ar: "مفتوحة", da: "مفتوحة" },
  waiting: { en: "Waiting for a teammate", fr: "En attente d’un membre de l’équipe", ar: "بانتظار أحد الفريق", da: "كيتسناو واحد من الفريق" },
  caught: { en: "All caught up", fr: "Tout est à jour", ar: "لا شيء متأخر", da: "كلشي مجاوب" },
  caughtB: { en: "When the assistant hands off a conversation it appears here.", fr: "Quand l’assistant passe la main, la conversation apparaît ici.", ar: "عندما يحوّل المساعد محادثة، تظهر هنا.", da: "ملي المساعد يدوّز شي محادثة، كتبان هنا." },
  top: { en: "Most cited articles", fr: "Articles les plus cités", ar: "أكثر المقالات استشهادًا", da: "المقالات اللي تستعملو كثر" },
  topNone: { en: "No cited articles in this period.", fr: "Aucun article cité sur la période.", ar: "لا مقالات مستشهد بها في هذه الفترة.", da: "حتى مقال ما تستعمل فهاد المدة." },
  inbox: { en: "Open the inbox", fr: "Ouvrir la boîte", ar: "افتح صندوق الوارد", da: "حلّ البواط" },
};

const STEPS = {
  test: { label: { en: "Ask the assistant a question", fr: "Poser une question à l’assistant", ar: "اطرح سؤالًا على المساعد", da: "سوّل المساعد شي سؤال" }, detail: { en: "See it search your articles and cite its source.", fr: "Voyez-le chercher dans vos articles et citer sa source.", ar: "شاهده يبحث في مقالاتك ويستشهد بمصدره.", da: "شوفو كيقلّب فالمقالات ديالك وكيعطي المصدر ديالو." }, cta: { en: "Try it", fr: "Essayer", ar: "جرّبه", da: "جرّب" } },
  reply: { label: { en: "Reply to a handed-off chat", fr: "Répondre à un chat transmis", ar: "رد على محادثة محوّلة", da: "جاوب على شات تدوّز ليك" }, detail: { en: "Pick up a conversation the assistant passed on.", fr: "Reprenez une conversation que l’assistant vous a passée.", ar: "تولَّ محادثة حوّلها إليك المساعد.", da: "شد شي محادثة دوّزها ليك المساعد." }, cta: { en: "Open the inbox", fr: "Ouvrir la boîte", ar: "افتح صندوق الوارد", da: "حلّ البواط" } },
  article: { label: { en: "Add or edit a help article", fr: "Ajouter ou modifier un article", ar: "أضف مقال مساعدة أو عدّله", da: "زيد ولا بدّل شي مقال" }, detail: { en: "Its answers change as soon as you save.", fr: "Ses réponses changent dès l’enregistrement.", ar: "تتغير إجاباته بمجرد الحفظ.", da: "الأجوبة ديالو كيتبدّلو غير تسجّل." }, cta: { en: "Open knowledge", fr: "Ouvrir la base", ar: "افتح قاعدة المعرفة", da: "حلّ قاعدة المعرفة" } },
  tune: { label: { en: "Tune when it hands off", fr: "Régler le relais", ar: "اضبط متى يحوّل المحادثة", da: "ظبط إمتى يدوّز للفريق" }, detail: { en: "Pick a tone and a confidence level.", fr: "Choisissez un ton et un seuil de confiance.", ar: "اختر النبرة ومستوى الثقة.", da: "ختار الطريقة ديال الهضرة ومستوى الثقة." }, cta: { en: "Open settings", fr: "Ouvrir les paramètres", ar: "افتح الإعدادات", da: "حلّ الإعدادات" } },
  search: { label: { en: "Search everything", fr: "Tout rechercher", ar: "ابحث في كل شيء", da: "قلّب فكلشي" }, detail: { en: "Press ⌘K or Ctrl K to find customers, messages and articles.", fr: "Appuyez sur ⌘K ou Ctrl K pour trouver clients, messages et articles.", ar: "اضغط ⌘K أو Ctrl K للعثور على العملاء والرسائل والمقالات.", da: "ورك على ⌘K ولا Ctrl K باش تلقا الكليان والميساجات والمقالات." }, cta: { en: "Open search", fr: "Ouvrir la recherche", ar: "افتح البحث", da: "حلّ البحث" } },
};

export default function Overview() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [tests, setTests] = useState<number | null>(null);
  const [range, setRange] = useLocalStore<(typeof RANGES)[number]>(`${APP}-overview-range`, 14);
  const toast = useToast();
  const { tx, plural, num, ago, lang } = useI18n();
  const admin = canManage(useWorkspace().role);

  useEffect(() => {
    const since = new Date(Date.now() - 30 * 86_400_000).toISOString();
    db().from("sp_conversations")
      .select("*, sp_messages(role, sources, content, created_at)")
      .gte("created_at", since).neq("channel", "playground")
      .order("updated_at", { ascending: false })
      .then(({ data }) => setRows((data as Row[]) ?? []));
    db().from("sp_conversations").select("id", { count: "exact", head: true }).eq("channel", "playground").then(({ count }) => setTests(count ?? 0));
  }, []);

  const stats = useMemo(() => {
    if (!rows) return null;
    const from = Date.now() - range * 86_400_000;
    const inRange = rows.filter((r) => new Date(r.created_at).getTime() >= from);
    const resolved = inRange.filter((r) => r.status === "resolved");
    const byBot = resolved.filter((r) => r.resolved_by === "bot").length;
    const rated = inRange.filter((r) => r.csat != null);
    const csat = rated.length ? rated.reduce((a, r) => a + (r.csat ?? 0), 0) / rated.length : null;
    const team = inRange.filter((r) => r.status === "needs_human" || r.status === "human" || r.resolved_by === "agent").length;
    const customerText = (r: Row) => r.sp_messages.filter((m) => m.role === "customer").map((m) => m.content).join(" ");
    const waiting = rows.filter((r) => r.status === "needs_human").map((r) => ({ ...r, prio: priorityOf(r.status, sentimentOf(customerText(r), r.csat), r.updated_at) }))
      .sort((a, b) => (a.prio === b.prio ? a.updated_at.localeCompare(b.updated_at) : a.prio === "urgent" ? -1 : 1));

    const start = new Date(); start.setHours(0, 0, 0, 0); start.setDate(start.getDate() - (range - 1));
    const days: Day[] = Array.from({ length: range }, (_, i) => {
      const d = new Date(start); d.setDate(start.getDate() + i);
      return { date: d, bot: 0, agent: 0, open: 0 };
    });
    for (const r of inRange) {
      const idx = Math.floor((new Date(r.created_at).getTime() - start.getTime()) / 86_400_000);
      const b = days[idx]; if (!b) continue;
      if (r.status === "resolved" && r.resolved_by === "bot") b.bot++;
      else if (r.status === "resolved") b.agent++;
      else b.open++;
    }

    const topics = new Map<string, number>();
    for (const r of inRange) for (const m of r.sp_messages) for (const s of m.sources ?? []) topics.set(s.title, (topics.get(s.title) ?? 0) + 1);
    const topicList = [...topics.entries()].sort((a, b) => b[1] - a[1]);

    const first = (r: Row) => [...r.sp_messages].sort((a, b) => a.created_at.localeCompare(b.created_at)).find((m) => m.role === "customer")?.content ?? "";
    const passed = rows.filter((r) => r.status === "needs_human" || r.status === "human" || r.resolved_by === "agent")
      .map((r) => ({ id: r.id, name: r.customer_name, channel: r.channel, q: first(r), at: r.updated_at, open: r.status !== "resolved" }))
      .filter((x) => x.q).slice(0, 5);

    return {
      total: inRange.length, chat: inRange.filter((r) => r.channel === "widget").length, email: inRange.filter((r) => r.channel === "email").length,
      byBot, resolved: resolved.length, team, rate: resolved.length ? Math.round((byBot / resolved.length) * 100) : 0,
      teamRate: inRange.length ? Math.round((team / inRange.length) * 100) : 0,
      csat, rated: rated.length, waiting, days, topicList, passed,
    };
  }, [rows, range]);

  return (
    <>
      <PageHead
        title={C.overview}
        sub={tx(T.sub, { days: plural(range, PL.days) })}
        actions={<>
          <div className="seg-mini" role="radiogroup" aria-label={tx(T.range)}>
            {RANGES.map((r) => <button key={r} type="button" role="radio" aria-checked={range === r} onClick={() => setRange(r)}>{plural(r, PL.days)}</button>)}
          </div>
          <Button onClick={async () => { const ok = await exportConversations(lang, range); toast(ok ? C.exported : C.exportFailed, ok ? "good" : "bad"); }}><IconDownload size={16} />{tx(C.export)}</Button>
        </>}
      />
      <Checklist rows={rows} tests={tests} />
      {!stats ? (
        <div className="ov-skel"><Skeleton h={104} /><Skeleton h={320} /></div>
      ) : (
        <>
          <section className="kpis" aria-label={tx(T.numbers)}>
            <div className="kpi kpi-ai ov-kpi-ai">
              <p className="kpi-k"><i className="dot dot-ai" aria-hidden />{tx(C.byAi)}</p>
              <p className="kpi-v">{num(stats.rate)}<small>%</small></p>
              <span className="kpi-bar" aria-hidden><span style={{ width: `${stats.rate}%` }} /></span>
              <p className="kpi-d">{tx(T.kAiD, { a: stats.byBot, n: stats.resolved })}</p>
            </div>
            <div className="kpi">
              <p className="kpi-k">{tx(T.kConv)}</p>
              <p className="kpi-v">{num(stats.total)}</p>
              <p className="kpi-d">{tx(T.kConvD, { w: stats.chat, e: stats.email })}</p>
            </div>
            <div className="kpi">
              <p className="kpi-k">{tx(T.kTeam)}</p>
              <p className="kpi-v">{num(stats.teamRate)}<small>%</small></p>
              <p className="kpi-d">{plural(stats.team, PL.conversations)}</p>
            </div>
            <div className="kpi">
              <p className="kpi-k">{tx(T.kRate)}</p>
              <p className="kpi-v">{stats.csat ? num(stats.csat, { minimumFractionDigits: 1, maximumFractionDigits: 1 }) : "–"}{stats.csat ? <small>/5</small> : null}</p>
              <p className="kpi-d">{stats.rated ? tx(T.kRateD, { ratings: plural(stats.rated, PL.ratings) }) : tx(T.kRateNone)}</p>
            </div>
            <Link href="/inbox?f=needs_human" className="kpi kpi-link" data-alert={stats.waiting.length ? "" : undefined}>
              <p className="kpi-k">{stats.waiting.length > 0 && <i className="dot dot-urgent" aria-hidden />}{tx(T.kWait)}</p>
              <p className="kpi-v">{num(stats.waiting.length)}</p>
              <p className="kpi-d">{tx(stats.waiting.length ? T.kWaitYes : T.kWaitNo)}</p>
            </Link>
          </section>

          <div className="ov-cols">
            <div className="ov-main">
              <section className="k-panel ov-chart">
                <header className="panel-head">
                  <h2>{tx(T.chart)}</h2>
                  <ul className="legend">
                    <li><i className="sw sw-bot" />{tx(C.byAi)}</li>
                    <li><i className="sw sw-agent" />{tx(C.byTeam)}</li>
                    <li><i className="sw sw-open" />{tx(T.open)}</li>
                  </ul>
                </header>
                <DayChart days={stats.days} />
              </section>
              <section className="k-panel">
                <header className="panel-head">
                  <div>
                    <h2>{tx(T.passed)}</h2>
                    <p className="panel-sub">{tx(T.passedSub)}</p>
                  </div>
                </header>
                {stats.passed.length === 0 ? <Empty title={T.nothing} body={tx(T.nothingB)} /> : (
                  <ul className="gap-list">
                    {stats.passed.map((p) => (
                      <li key={p.id}>
                        <Avatar name={p.name} channel={p.channel} size={30} />
                        <span className="gap-main">
                          <span className="gap-q" dir="auto">“{p.q}”</span>
                          <span className="gap-meta"><b>{p.name}</b><time>{ago(p.at)}</time>{p.open && <em className="tag">{tx(T.stillOpen)}</em>}</span>
                        </span>
                        <span className="gap-actions">
                          {admin && <Link href={`/knowledge?new=1&title=${encodeURIComponent(p.q.slice(0, 80))}`} className="k-btn k-btn-secondary k-btn-sm"><IconPen size={14} />{tx(T.write)}</Link>}
                          <Link href={`/inbox?c=${p.id}`} className="k-btn k-btn-ghost k-btn-sm">{tx(T.openConv)}</Link>
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </div>

            <aside className="ov-side">
              <section className="k-panel">
                <header className="panel-head"><h2>{tx(T.waiting)}</h2>{stats.waiting.length > 0 && <Link className="panel-link" href="/inbox?f=needs_human">{tx(T.inbox)}</Link>}</header>
                {stats.waiting.length === 0 ? (
                  <Empty title={T.caught} body={tx(T.caughtB)} />
                ) : (
                  <ul className="wait-list">
                    {stats.waiting.map((c) => (
                      <li key={c.id} data-prio={c.prio}>
                        <Link href={`/inbox?c=${c.id}`}>
                          <Avatar name={c.customer_name} channel={c.channel} size={30} />
                          <span className="wait-main">
                            <strong>{c.customer_name}</strong>
                            <span dir="auto">{c.sp_messages.find((m) => m.role === "customer")?.content}</span>
                          </span>
                          <time>{ago(c.updated_at, "short")}</time>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
              <section className="k-panel">
                <header className="panel-head"><h2>{tx(T.top)}</h2></header>
                {stats.topicList.length === 0 ? (
                  <p className="muted pad">{tx(T.topNone)}</p>
                ) : (
                  <ul className="topic-list">
                    {stats.topicList.slice(0, 6).map(([t, n]) => (
                      <li key={t}>
                        <span className="topic-t">{t}</span>
                        <span className="topic-n">{num(n)}</span>
                        <span className="topic-bar" aria-hidden><span style={{ width: `${(n / stats.topicList[0][1]) * 100}%` }} /></span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </aside>
          </div>
        </>
      )}
    </>
  );
}

function Checklist({ rows, tests }: { rows: Row[] | null; tests: number | null }) {
  const { profile } = useAuth();
  const admin = canManage(useWorkspace().role);
  const { openPalette } = useShell();
  const [palette] = useLocalStore<boolean>(`${APP}-palette-used`, false);
  const [article] = useLocalStore<boolean>(`${APP}-done-article`, false);
  const [tuned] = useLocalStore<boolean>(`${APP}-done-settings`, false);
  const [replied, setReplied] = useState(false);
  useEffect(() => {
    if (!profile) return;
    db().from("sp_messages").select("id", { count: "exact", head: true }).eq("role", "agent").gt("created_at", profile.createdAt).then(({ count }) => setReplied((count ?? 0) > 0));
  }, [profile, rows]);
  if (!rows || tests === null) return null;
  return (
    <GettingStarted
      app={APP}
      steps={[
        { id: "test", ...STEPS.test, done: tests > 0, href: "/playground" },
        { id: "reply", ...STEPS.reply, done: replied, href: "/inbox?f=needs_human" },
        ...(admin ? [
          { id: "article", ...STEPS.article, done: article, href: "/knowledge" },
          { id: "tune", ...STEPS.tune, done: tuned, href: "/settings" },
        ] : []),
        { id: "search", ...STEPS.search, done: palette, action: openPalette },
      ]}
    />
  );
}

/** Stacked columns per day (AI-resolved in green, team-resolved in indigo, open in grey), with a readout that follows the pointer or the arrow keys. */
function DayChart({ days }: { days: Day[] }) {
  const { tx, date, plural } = useI18n();
  const [active, setActive] = useState<number | null>(null);
  const svg = useRef<SVGSVGElement>(null);
  const max = Math.max(3, ...days.map((d) => d.bot + d.agent + d.open));
  const W = 720, H = 236, padL = 30, padR = 6, padB = 26, padT = 12;
  const gap = days.length > 20 ? 5 : days.length > 10 ? 8 : 14;
  const bw = (W - padL - padR - gap * (days.length - 1)) / days.length;
  const y = (v: number) => padT + (H - padB - padT) * (1 - v / max);
  const ticks = [0, Math.round(max / 2), max];
  const every = days.length > 20 ? 5 : days.length > 10 ? 2 : 1;
  const label = (d: Date) => date(d, { month: "short", day: "numeric" });
  const cur = active != null ? days[active] : null;
  const pick = (clientX: number) => {
    const r = svg.current?.getBoundingClientRect();
    if (!r) return;
    const x = ((clientX - r.left) / r.width) * W - padL;
    setActive(Math.max(0, Math.min(days.length - 1, Math.floor(x / (bw + gap)))));
  };
  return (
    <div className="chart-wrap">
      <p className="chart-readout" aria-live="polite">
        {cur
          ? tx(T.readout, { date: label(cur.date), a: cur.bot, t: cur.agent, o: cur.open })
          : tx(T.total, { n: plural(days.reduce((a, d) => a + d.bot + d.agent + d.open, 0), PL.conversations) })}
      </p>
      <svg ref={svg} viewBox={`0 0 ${W} ${H}`} className="chart" role="img" tabIndex={0}
        aria-label={tx(T.chartLabel)}
        onMouseMove={(e) => pick(e.clientX)} onMouseLeave={() => setActive(null)} onBlur={() => setActive(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            const d = e.key === "ArrowRight" ? 1 : -1;
            setActive((a) => Math.max(0, Math.min(days.length - 1, (a ?? (d > 0 ? -1 : days.length)) + d)));
          }
        }}>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={padL} x2={W - padR} y1={y(t)} y2={y(t)} className="grid" />
            <text x={padL - 8} y={y(t) + 4} className="tick" textAnchor="end">{t}</text>
          </g>
        ))}
        {days.map((d, i) => {
          const x = padL + i * (bw + gap);
          let acc = 0;
          const parts = (["bot", "agent", "open"] as const).map((k) => {
            const v = d[k]; const top = y(acc + v); const h = y(acc) - top; acc += v;
            return v ? <rect key={k} x={x} y={top + 1} width={bw} height={Math.max(h - 1.5, 0)} rx={2.5} className={`bar bar-${k}`} /> : null;
          });
          const last = i === days.length - 1;
          return (
            <g key={i} className="col" data-active={active === i || undefined}>
              <rect x={x - gap / 2} y={padT} width={bw + gap} height={H - padB - padT} className="col-hit" />
              {d.bot + d.agent + d.open === 0 && <rect x={x} y={y(0) - 2} width={bw} height={2} rx={1} className="bar bar-zero" />}
              {parts}
              {(last || (days.length - 1 - i) % every === 0) && (!last ? days.length - 1 - i >= every / 2 : true) && (
                <text x={x + bw / 2} y={H - 7} className="tick" textAnchor="middle">{last ? tx(C.today) : label(d.date)}</text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
