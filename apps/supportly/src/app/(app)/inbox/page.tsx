"use client";
import { Button, Empty, Field, Keys, Modal, Popover, Skeleton, useHotkeys, useI18n, useLocalStore, useToast } from "@orom/saas-kit";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Confidence } from "@/lib/Confidence";
import { C, CHANNEL, STATUS } from "@/lib/copy";
import { APP, canManage, db, exportConversations, useWorkspace, type Conversation, type ConvStatus, type Doc, type Message } from "@/lib/data";
import { Avatar, ChannelGlyph, IconLayers, IconBack, IconDownload, IconFile, IconHand, IconInfo, IconPanel, IconPen, IconReply, IconSearch, IconSend, IconSpark, IconStar, IconX } from "@/lib/icons";
import { draftFrom, PRIORITY_RANK, priorityOf, sentimentOf, textDir, type Article, type Priority, type Sentiment } from "@/lib/insight";
import { DEFAULT_REPLIES, I, type Saved } from "./copy";

type Queue = "all" | ConvStatus;
type Chan = "all" | "widget" | "email";
type Row = Conversation & { last?: string; lastRole?: Message["role"]; prio: Priority; mood: Sentiment };
const QUEUES: Queue[] = ["needs_human", "human", "bot", "resolved", "all"];
const isQueue = (v: string | null): v is Queue => !!v && (QUEUES as string[]).includes(v);
const PRIO_TX = { urgent: C.pr_urgent, high: C.pr_high, normal: C.pr_normal, low: C.pr_low } as const;
const MOOD_TX = { frustrated: C.se_frustrated, neutral: C.se_neutral, happy: C.se_happy } as const;

export default function InboxPage() {
  return <Suspense fallback={null}><Inbox /></Suspense>;
}

function Inbox() {
  const params = useSearchParams();
  const router = useRouter();
  const toast = useToast();
  const { tx, num, ago, lang } = useI18n();
  const selected = params.get("c");
  const initial = params.get("f");
  const [queue, setQueue] = useState<Queue>(isQueue(initial) ? initial : "all");
  const [chan, setChan] = useState<Chan>("all");
  const [sort, setSort] = useLocalStore<"priority" | "newest">(`${APP}-inbox-sort`, "priority");
  const [q, setQ] = useState("");
  const [rows, setRows] = useState<Row[] | null>(null);
  const [docs, setDocs] = useState<Article[]>([]);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => { if (isQueue(initial)) setQueue(initial); }, [initial]);

  const load = useCallback(async () => {
    const { data } = await db().from("sp_conversations")
      .select("*, sp_messages(content, created_at, role)")
      .order("updated_at", { ascending: false })
      .order("created_at", { referencedTable: "sp_messages", ascending: false })
      .limit(6, { referencedTable: "sp_messages" })
      .limit(100);
    setRows(((data ?? []) as (Conversation & { sp_messages: Pick<Message, "content" | "role" | "created_at">[] })[]).map((c) => {
      const mood = sentimentOf(c.sp_messages.filter((m) => m.role === "customer").map((m) => m.content).join(" "), c.csat);
      return { ...c, last: c.sp_messages[0]?.content, lastRole: c.sp_messages[0]?.role, mood, prio: priorityOf(c.status, mood, c.updated_at) };
    }));
  }, []);

  useEffect(() => {
    load();
    db().from("sp_documents").select("id, title, content").eq("status", "ready").then(({ data }) => setDocs((data as Pick<Doc, "id" | "title" | "content">[]) ?? []));
    const ch = db().channel("inbox-list")
      .on("postgres_changes", { event: "*", schema: "public", table: "sp_conversations" }, () => load())
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "sp_messages" }, () => load())
      .subscribe();
    return () => { db().removeChannel(ch); };
  }, [load]);

  const visible = useMemo(() => {
    const s = q.trim().toLowerCase();
    const list = (rows ?? []).filter((r) => (queue === "all" || r.status === queue) && (chan === "all" || r.channel === chan)
      && (!s || `${r.customer_name} ${r.customer_email ?? ""} ${r.last ?? ""}`.toLowerCase().includes(s)));
    return sort === "priority" ? [...list].sort((a, b) => PRIORITY_RANK[a.prio] - PRIORITY_RANK[b.prio] || b.updated_at.localeCompare(a.updated_at)) : list;
  }, [rows, queue, chan, q, sort]);
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: 0, widget: 0, email: 0, urgent: 0, byAi: 0 };
    for (const r of rows ?? []) {
      if (chan !== "all" && r.channel !== chan) continue;
      c.all++;
      c[r.status] = (c[r.status] ?? 0) + 1;
      if (r.status === "needs_human" && r.prio === "urgent") c.urgent++;
      if (r.status === "resolved" && r.resolved_by === "bot") c.byAi++;
    }
    for (const r of rows ?? []) if (r.channel === "widget" || r.channel === "email") c[r.channel]++;
    return c;
  }, [rows, chan]);
  const current = rows?.find((r) => r.id === selected) ?? null;
  const go = useCallback((id: string | null, replace = false) => {
    const sp = new URLSearchParams();
    if (queue !== "all") sp.set("f", queue);
    if (id) sp.set("c", id);
    const url = `/inbox${sp.size ? `?${sp}` : ""}`;
    if (replace) router.replace(url); else router.push(url);
  }, [queue, router]);

  // On wide screens open the first conversation instead of an empty pane.
  useEffect(() => {
    if (!rows || selected || !visible.length) return;
    if (matchMedia("(min-width: 1100px)").matches) go(visible[0].id, true);
  }, [rows, selected, visible, go]);

  const step = (d: number) => {
    if (!visible.length) return;
    const i = visible.findIndex((r) => r.id === selected);
    const next = visible[Math.max(0, Math.min(visible.length - 1, i < 0 ? 0 : i + d))];
    if (next) go(next.id, true);
  };
  useHotkeys([
    { keys: "j", label: I.hkNext, group: I.hkGroup, run: () => step(1) },
    { keys: "k", label: I.hkPrev, group: I.hkGroup, run: () => step(-1) },
    { keys: "f", label: I.hkFilter, group: I.hkGroup, run: () => searchRef.current?.focus() },
  ]);

  const exportCsv = async () => { const ok = await exportConversations(lang); toast(ok ? C.exported : C.exportFailed, ok ? "good" : "bad"); };
  const queueLabel = (k: Queue) => (k === "all" ? tx(I.all) : tx(STATUS[k]));

  return (
    <div className="ib" data-open={selected ? "" : undefined}>
      <nav className="ib-queues" aria-label={tx(I.queues)}>
        <header className="ib-head">
          <h1>{tx(C.inbox)}</h1>
          <button type="button" className="k-icon-btn" title={tx(C.exportCsv)} aria-label={tx(C.exportCsv)} onClick={exportCsv}><IconDownload size={17} /></button>
        </header>
        <p className="ib-group">{tx(I.queues)}</p>
        <ul className="ib-qlist">
          {QUEUES.map((k) => (
            <li key={k}>
              <button type="button" className="ib-q" aria-pressed={queue === k} data-q={k} onClick={() => setQueue(k)}>
                <i className={`ib-qdot ib-qdot-${k}`} aria-hidden />
                <span className="ib-q-label">{queueLabel(k)}</span>
                <span className="ib-q-n">{num(counts[k] ?? 0)}</span>
                {k === "needs_human" && counts.urgent > 0 && <small className="ib-q-sub ib-q-urgent">{tx(I.urgentN, { n: counts.urgent })}</small>}
                {k === "resolved" && counts.byAi > 0 && <small className="ib-q-sub ib-q-ai">{tx(I.byAiN, { n: counts.byAi })}</small>}
              </button>
            </li>
          ))}
        </ul>
        <p className="ib-group">{tx(I.channels)}</p>
        <ul className="ib-qlist">
          {(["all", "widget", "email"] as const).map((k) => (
            <li key={k}>
              <button type="button" className="ib-q" aria-pressed={chan === k} onClick={() => setChan(k)}>
                <span className="ib-chan" aria-hidden>{k === "all" ? <IconLayers size={13} /> : <ChannelGlyph c={k} size={13} />}</span>
                <span className="ib-q-label">{k === "all" ? tx(I.allChannels) : tx(CHANNEL[k])}</span>
                {k !== "all" && <span className="ib-q-n">{num(counts[k] ?? 0)}</span>}
              </button>
            </li>
          ))}
        </ul>
        <dl className="ib-keys" aria-hidden>
          <div><dt><kbd>J</kbd><kbd>K</kbd></dt><dd>{tx(I.kMove)}</dd></div>
          <div><dt><kbd>E</kbd></dt><dd>{tx(I.kResolve)}</dd></div>
          <div><dt><kbd>R</kbd></dt><dd>{tx(I.kReply)}</dd></div>
          <div><dt><kbd>U</kbd></dt><dd>{tx(I.kDraft)}</dd></div>
        </dl>
      </nav>

      <section className="ib-list k-panel" aria-label={queueLabel(queue)}>
        <header className="ib-list-head">
          <div className="ib-list-title">
            <h2>{queueLabel(queue)}</h2>
            <span className="ib-count">{num(visible.length)}</span>
            <div className="seg-mini seg-xs" role="radiogroup" aria-label={tx(I.sort)}>
              <button type="button" role="radio" aria-checked={sort === "priority"} onClick={() => setSort("priority")}>{tx(C.priority)}</button>
              <button type="button" role="radio" aria-checked={sort === "newest"} onClick={() => setSort("newest")}>{tx(I.newest)}</button>
            </div>
          </div>
          <label className="ib-search">
            <IconSearch size={15} />
            <span className="sr-only">{tx(I.filterLabel)}</span>
            <input ref={searchRef} value={q} onChange={(e) => setQ(e.target.value)} placeholder={tx(I.filterPh)} onKeyDown={(e) => { if (e.key === "Escape") { setQ(""); e.currentTarget.blur(); } }} />
            <kbd aria-hidden>F</kbd>
          </label>
          <div className="ib-chips" role="group" aria-label={tx(I.queues)}>
            {QUEUES.map((k) => (
              <button key={k} type="button" aria-pressed={queue === k} onClick={() => setQueue(k)}>{queueLabel(k)}<span>{num(counts[k] ?? 0)}</span></button>
            ))}
          </div>
        </header>
        {!rows ? (
          <div className="pad stack"><Skeleton h={64} /><Skeleton h={64} /><Skeleton h={64} /></div>
        ) : visible.length === 0 ? (
          <Empty title={I.nothing} body={q ? tx(I.noMatch, { q }) : tx(I.emptyQueue)} />
        ) : (
          <ul className="ib-rows">
            {visible.map((c) => (
              <li key={c.id}>
                <Link href={`/inbox?${queue !== "all" ? `f=${queue}&` : ""}c=${c.id}`} className="ib-row" data-prio={c.prio} aria-current={c.id === selected ? "true" : undefined}>
                  <Avatar name={c.customer_name} channel={c.channel} size={34} />
                  <span className="ib-row-main">
                    <span className="ib-row-top">
                      <strong>{c.customer_name}</strong>
                      <time dateTime={c.updated_at}>{ago(c.updated_at, "short")}</time>
                    </span>
                    <span className="ib-row-msg" dir={textDir(c.last)}>{c.lastRole === "bot" && <b className="ib-ai-mark">{tx(C.ai)}</b>}{c.lastRole === "agent" && <IconReply size={12} />}{c.last}</span>
                    <span className="ib-tags">
                      {(c.prio === "urgent" || c.prio === "high") && <em className={`tag ${c.prio === "urgent" ? "tag-red" : "tag-orange"}`}>{tx(PRIO_TX[c.prio])}</em>}
                      {c.mood !== "neutral" && <em className={`tag ${c.mood === "frustrated" ? "tag-mood-bad" : "tag-mood-good"}`}>{tx(MOOD_TX[c.mood])}</em>}
                      {c.status === "resolved" && c.resolved_by === "bot" ? <em className="tag tag-ai"><IconSpark size={11} />{tx(C.byAi)}</em>
                        : queue === "all" ? <em className="tag">{tx(STATUS[c.status])}</em> : null}
                      {c.csat != null && <em className="ib-csat" title={tx(I.outOf5, { n: c.csat })}><IconStar size={11} />{num(c.csat)}</em>}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      {current ? (
        <Thread key={current.id} conv={current} docs={docs} onBack={() => go(null)} onChanged={load} />
      ) : (
        <section className="ib-thread k-panel ib-thread-empty">
          <Empty title={I.pick} body={tx(I.pickB)} />
        </section>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ one conversation */
function Thread({ conv, docs, onBack, onChanged }: { conv: Row; docs: Article[]; onBack: () => void; onChanged: () => void }) {
  const toast = useToast();
  const { tx, lang, date, num } = useI18n();
  const { ws, role } = useWorkspace();
  const [msgs, setMsgs] = useState<Message[] | null>(null);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const [savedOpen, setSavedOpen] = useState(false);
  const [manage, setManage] = useState(false);
  const [info, setInfo] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [stored, setStored] = useLocalStore<Saved[] | null>(`${APP}-replies`, null);
  const replies = stored ?? DEFAULT_REPLIES[lang];
  const savedBtn = useRef<HTMLButtonElement>(null);
  const box = useRef<HTMLTextAreaElement>(null);
  const end = useRef<HTMLDivElement>(null);

  const load = useCallback(async () => {
    const { data } = await db().from("sp_messages").select("*").eq("conversation_id", conv.id).order("created_at");
    setMsgs((data as Message[]) ?? []);
  }, [conv.id]);

  useEffect(() => {
    load();
    const ch = db().channel(`thread-${conv.id}`)
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "sp_messages", filter: `conversation_id=eq.${conv.id}` }, () => load())
      .subscribe();
    return () => { db().removeChannel(ch); };
  }, [conv.id, load]);
  useEffect(() => { end.current?.scrollIntoView({ block: "end" }); }, [msgs?.length]);

  async function setStatus(status: ConvStatus, label: typeof I.resolvedToast) {
    setBusy(status);
    const patch: Partial<Conversation> = { status };
    if (status === "resolved") patch.resolved_by = msgs?.some((m) => m.role === "agent") ? "agent" : "bot";
    const { error } = await db().from("sp_conversations").update(patch).eq("id", conv.id);
    setBusy(null);
    if (error) return toast(I.updateFailed, "bad");
    toast(label, "good");
    onChanged();
  }

  async function send(e?: React.FormEvent) {
    e?.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setBusy("send");
    const { error } = await db().from("sp_messages").insert({ conversation_id: conv.id, workspace_id: ws?.id, role: "agent", content: text });
    if (!error && conv.status !== "human") await db().from("sp_conversations").update({ status: "human" }).eq("id", conv.id);
    setBusy(null);
    if (error) return toast(I.sendFailed, "bad");
    setDraft("");
    load(); onChanged();
  }

  // The question still waiting for a person: the newest customer message after the last team reply.
  const pending = useMemo(() => {
    if (!msgs || (conv.status !== "needs_human" && conv.status !== "human")) return null;
    const lastAgent = msgs.reduce((i, m, k) => (m.role === "agent" ? k : i), -1);
    const after = msgs.slice(lastAgent + 1).filter((m) => m.role === "customer");
    return after.length ? after.map((m) => m.content).join(" ") : null;
  }, [msgs, conv.status]);
  const suggestion = useMemo(() => (pending ? draftFrom(pending, docs) : null), [pending, docs]);
  const applySuggestion = () => {
    if (!suggestion) return;
    setDraft((d) => (d.trim() ? `${d.trimEnd()}\n\n${suggestion.quote}` : suggestion.quote));
    setTimeout(() => box.current?.focus(), 30);
  };

  useHotkeys([
    { keys: "e", label: I.hkResolve, group: I.hkGroup, run: () => { if (conv.status !== "resolved") setStatus("resolved", I.resolvedToast); } },
    { keys: "r", label: I.hkReply, group: I.hkGroup, run: () => box.current?.focus() },
    { keys: "u", label: I.useDraftKey, group: I.hkGroup, run: () => applySuggestion() },
  ]);

  const firstName = conv.customer_name.split(/\s+/)[0];
  const insert = (s: Saved) => {
    const text = s.body.replace(/\{first_name\}/g, firstName);
    setDraft((d) => (d.trim() ? `${d.trimEnd()}\n\n${text}` : text));
    setSavedOpen(false);
    setTimeout(() => box.current?.focus(), 30);
  };

  const sources = useMemo(() => {
    const m = new Map<string, string>();
    for (const x of msgs ?? []) for (const s of x.sources ?? []) m.set(s.document_id, s.title);
    return [...m.entries()];
  }, [msgs]);
  const admin = canManage(role);
  const showCard = !!pending && !dismissed;

  return (
    <>
      <section className="ib-thread k-panel" aria-label={tx(I.with, { name: conv.customer_name })} data-info={info || undefined}>
        <header className="th-head">
          <button type="button" className="k-icon-btn th-back" onClick={onBack} aria-label={tx(I.back)}><IconBack /></button>
          <Avatar name={conv.customer_name} channel={conv.channel} size={34} />
          <div className="th-who">
            <h2>{conv.customer_name}</h2>
            <p>
              <span className={`th-status th-status-${conv.status}`}>{conv.status === "resolved" && conv.resolved_by === "bot" ? tx(C.byAi) : tx(STATUS[conv.status])}</span>
              {(conv.prio === "urgent" || conv.prio === "high") && <em className={`tag ${conv.prio === "urgent" ? "tag-red" : "tag-orange"}`}>{tx(PRIO_TX[conv.prio])}</em>}
              {conv.mood !== "neutral" && <em className={`tag ${conv.mood === "frustrated" ? "tag-mood-bad" : "tag-mood-good"}`}>{tx(MOOD_TX[conv.mood])}</em>}
            </p>
          </div>
          <div className="th-actions">
            {conv.status !== "resolved" && (
              <Button size="sm" variant="secondary" busy={busy === "resolved"} onClick={() => setStatus("resolved", I.resolvedToast)} title={`${tx(I.resolve)} (E)`}>{tx(I.resolve)}<kbd aria-hidden>E</kbd></Button>
            )}
            {(conv.status === "human" || conv.status === "needs_human") && (
              <Button size="sm" variant="ghost" busy={busy === "bot"} onClick={() => setStatus("bot", I.handBackToast)}><IconSpark size={15} />{tx(I.handBack)}</Button>
            )}
            {conv.status === "resolved" && (
              <Button size="sm" variant="ghost" busy={busy === "human"} onClick={() => setStatus("human", I.reopenToast)}>{tx(I.reopen)}</Button>
            )}
            <button type="button" className="k-icon-btn th-info-btn" aria-label={tx(I.details)} aria-expanded={info} onClick={() => setInfo((v) => !v)}><IconPanel size={17} /></button>
          </div>
        </header>

        <div className="th-body">
          <div className="th-msgs">
            {!msgs ? <div className="stack"><Skeleton h={48} w="60%" /><Skeleton h={64} w="70%" /></div> : msgs.map((m) => <Bubble key={m.id} m={m} botName={ws?.bot_name ?? tx(C.assistantFallback)} threshold={ws?.handoff_threshold} />)}
            <div ref={end} />
          </div>

          {showCard && (suggestion ? (
            <div className="draft" role="region" aria-label={tx(I.suggested)}>
              <header className="draft-head">
                <span className="draft-title"><IconSpark size={14} />{tx(I.suggested)}</span>
                <Link href={`/knowledge?d=${suggestion.doc.id}`} className="draft-src"><IconFile size={13} />{tx(I.from, { title: suggestion.doc.title })}</Link>
                <span className="draft-keys">{tx(I.keys, { f: suggestion.found.length, n: suggestion.asked.length })}</span>
                <button type="button" className="k-icon-btn draft-x" aria-label={tx(I.dismiss)} onClick={() => setDismissed(true)}><IconX size={14} /></button>
              </header>
              <blockquote className="draft-quote" dir="auto">{suggestion.quote}</blockquote>
              <footer className="draft-foot">
                <span className="draft-note">{tx(I.quoted)}</span>
                <Button size="sm" variant="primary" onClick={applySuggestion}><IconPen size={14} />{tx(I.useDraft)}<kbd aria-hidden>U</kbd></Button>
              </footer>
            </div>
          ) : (
            <div className="draft draft-none" role="note">
              <IconInfo size={16} />
              <p>{tx(I.noDraft)}</p>
              {admin && <Link className="k-btn k-btn-secondary k-btn-sm" href={`/knowledge?new=1&title=${encodeURIComponent((pending ?? "").slice(0, 80))}`}><IconPen size={14} />{tx(I.writeArticle)}</Link>}
              <button type="button" className="k-icon-btn draft-x" aria-label={tx(I.dismiss)} onClick={() => setDismissed(true)}><IconX size={14} /></button>
            </div>
          ))}

          <form className="composer" onSubmit={send}>
            <label className="sr-only" htmlFor="reply">{tx(I.replyTo, { name: conv.customer_name })}</label>
            <textarea
              id="reply" ref={box} rows={3} value={draft} maxLength={4000} dir="auto"
              placeholder={tx(conv.status === "needs_human" ? I.phHandoff : I.phReply)}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) send(e); }}
            />
            <div className="composer-bar">
              <button ref={savedBtn} type="button" className="composer-tool" aria-expanded={savedOpen} onClick={() => setSavedOpen((o) => !o)}><IconReply size={15} />{tx(I.saved)}</button>
              <span className="composer-hint"><Keys keys="mod+enter" /> {tx(I.toSend)}</span>
              <Button variant="primary" size="sm" type="submit" busy={busy === "send"} disabled={!draft.trim()}><IconSend size={15} className="k-flip" />{tx(I.send)}</Button>
            </div>
          </form>
        </div>
        <Popover anchor={savedBtn} open={savedOpen} onClose={() => setSavedOpen(false)} placement="top-start" label={tx(I.saved)} className="k-menu saved-pop" width={360}>
          {replies.length === 0 && <p className="muted pad">{tx(I.noSaved)}</p>}
          {replies.map((r) => (
            <button key={r.id} type="button" data-menuitem className="k-menu-item saved-item" onClick={() => insert(r)}>
              <strong>{r.title}</strong>
              <span dir="auto">{r.body.replace(/\{first_name\}/g, firstName)}</span>
            </button>
          ))}
          <div className="k-menu-sep" />
          <button type="button" data-menuitem className="k-menu-item" onClick={() => { setSavedOpen(false); setManage(true); }}>{tx(I.manage)}</button>
        </Popover>

        <aside className="th-info" aria-label={tx(I.details)}>
          <header className="th-info-head">
            <h3>{tx(C.customer)}</h3>
            <button type="button" className="k-icon-btn th-info-x" aria-label={tx(I.close)} onClick={() => setInfo(false)}><IconX size={15} /></button>
          </header>
          <dl className="th-facts">
            <div><dt>{tx(I.name)}</dt><dd>{conv.customer_name}</dd></div>
            <div><dt>{tx(I.email)}</dt><dd>{conv.customer_email ? <a href={`mailto:${conv.customer_email}`} dir="ltr">{conv.customer_email}</a> : tx(I.notShared)}</dd></div>
            <div><dt>{tx(I.channel)}</dt><dd className="th-chan"><ChannelGlyph c={conv.channel} size={13} />{tx(CHANNEL[conv.channel])}</dd></div>
            <div><dt>{tx(I.started)}</dt><dd>{date(conv.created_at, { dateStyle: "medium", timeStyle: "short" })}</dd></div>
            {conv.csat != null && <div><dt>{tx(I.rating)}</dt><dd>{tx(I.outOf5, { n: conv.csat })}</dd></div>}
            <div><dt>{tx(C.priority)}</dt><dd><span className="prio-line" data-prio={conv.prio}>{tx(PRIO_TX[conv.prio])}</span></dd></div>
            <div><dt>{tx(I.sentiment)}</dt><dd>{tx(MOOD_TX[conv.mood])}</dd></div>
            <div><dt>{tx(I.convId)}</dt><dd className="mono" dir="ltr">{conv.id.slice(0, 8)}</dd></div>
          </dl>
          <p className="th-est"><IconInfo size={13} />{tx(C.estimated)}</p>
          <h3>{tx(I.articles)}</h3>
          {sources.length ? (
            <ul className="src-list">{sources.map(([id, t]) => <li key={id}><Link href={`/knowledge?d=${id}`}><IconFile size={13} />{t}</Link></li>)}</ul>
          ) : <p className="muted small">{tx(I.noCite)}</p>}
          {msgs && <p className="th-count muted small">{num(msgs.length)} · {tx(C.csvMessages)}</p>}
        </aside>
      </section>
      <ManageReplies open={manage} onClose={() => setManage(false)} replies={replies} setReplies={setStored} />
    </>
  );
}

function ManageReplies({ open, onClose, replies, setReplies }: { open: boolean; onClose: () => void; replies: Saved[]; setReplies: (r: Saved[]) => void }) {
  const toast = useToast();
  const { tx } = useI18n();
  const [edit, setEdit] = useState<Saved | null>(null);
  const save = () => {
    if (!edit || !edit.title.trim() || !edit.body.trim()) return;
    const exists = replies.some((r) => r.id === edit.id);
    setReplies(exists ? replies.map((r) => (r.id === edit.id ? edit : r)) : [...replies, edit]);
    toast(exists ? I.savedUpdated : I.savedAdded, "good");
    setEdit(null);
  };
  return (
    <Modal open={open} onClose={() => { setEdit(null); onClose(); }} title={edit ? (replies.some((r) => r.id === edit.id) ? I.editSaved : I.newSaved) : I.saved}
      footer={edit
        ? <><Button variant="ghost" onClick={() => setEdit(null)}>{tx(I.goBack)}</Button><Button variant="primary" onClick={save} disabled={!edit.title.trim() || !edit.body.trim()}>{tx(I.saveReply)}</Button></>
        : <><Button variant="ghost" onClick={onClose}>{tx(I.done)}</Button><Button variant="primary" onClick={() => setEdit({ id: `${Date.now()}`, title: "", body: "" })}>{tx(I.newSaved)}</Button></>}>
      {edit ? (
        <>
          <Field label={I.replyName}><input className="k-input" maxLength={60} value={edit.title} onChange={(e) => setEdit({ ...edit, title: e.target.value })} placeholder={tx(I.replyNamePh)} /></Field>
          <Field label={I.message} hint={tx(I.firstNameHint)}>
            <textarea className="k-textarea" rows={5} maxLength={2000} value={edit.body} dir="auto" onChange={(e) => setEdit({ ...edit, body: e.target.value })} />
          </Field>
        </>
      ) : (
        <ul className="saved-manage">
          {replies.map((r) => (
            <li key={r.id}>
              <span><strong>{r.title}</strong><small>{r.body}</small></span>
              <button type="button" className="k-link" onClick={() => setEdit(r)}>{tx(I.edit)}</button>
              <button type="button" className="k-link" onClick={() => { setReplies(replies.filter((x) => x.id !== r.id)); toast(I.savedDeleted); }}>{tx(I.del)}</button>
            </li>
          ))}
          {replies.length === 0 && <li className="muted">{tx(I.noSavedLong)}</li>}
        </ul>
      )}
    </Modal>
  );
}

function Bubble({ m, botName, threshold }: { m: Message; botName: string; threshold?: number }) {
  const { tx, date } = useI18n();
  const who = m.role === "customer" ? tx(C.customer) : m.role === "bot" ? botName : m.role === "agent" ? tx(I.team) : tx(C.system);
  if (m.role === "system") return <p className="bubble bubble-system"><IconHand size={13} />{m.content}</p>;
  return (
    <div className={`bubble bubble-${m.role}`}>
      <span className="bubble-who">
        {m.role === "bot" && <b className="ib-ai-mark">{tx(C.ai)}</b>}
        <span>{who}</span>
        <time dateTime={m.created_at}>{date(m.created_at, { hour: "numeric", minute: "2-digit" })}</time>
      </span>
      <p dir="auto">{m.content}</p>
      {m.role === "bot" && m.confidence != null && (
        <span className="bubble-ev">
          <Confidence value={m.confidence} threshold={threshold} />
          {m.sources?.map((s) => <Link key={s.document_id} href={`/knowledge?d=${s.document_id}`} className="src-chip"><IconFile size={12} />{s.title}</Link>)}
        </span>
      )}
    </div>
  );
}
