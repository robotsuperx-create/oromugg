"use client";
/**
 * The hero of the landing page: a working miniature of Ledgerly's money flow. A timer ticks into
 * billable hours, the hours drop into a draft invoice, and sending it starts a reminder schedule
 * (day 0, +7, +14) whose polite emails can be read. Totals update as it goes. It plays itself while
 * on screen until the visitor touches it; with reduced motion it stays still and waits for clicks.
 */
import { useI18n } from "@orom/saas-kit";
import { useCallback, useEffect, useRef, useState } from "react";
import { fmtMoney, useFmt } from "@/lib/fmt";
import { IconCheck, IconPlay, IconSend, IconStop } from "@/lib/icons";
import { mail, phrase, type MailKind } from "@/lib/sample";
import { Money, Qty } from "@/lib/ui";
import { C } from "./copy";

const RATE = 9500; // cents an hour
const TASKS = ["Component library", "Responsive fixes", "Accessibility pass", "Design review call"];
const START_LINES = [{ id: 1, desc: "Homepage redesign", min: 390 }, { id: 2, desc: "Design review call", min: 60 }];
const BASE_SECONDS = 1 * 3600 + 47 * 60 + 12;
const STEPS: { day: number; kind: MailKind }[] = [{ day: 0, kind: "invoice" }, { day: 7, kind: "due" }, { day: 14, kind: "firm" }];

type Line = { id: number; desc: string; min: number; fresh?: boolean };
type Phase = "track" | "sent" | "paid";

const clock = (s: number) => `${Math.floor(s / 3600)}:${String(Math.floor((s % 3600) / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
const lineCents = (min: number) => Math.round((min / 60) * RATE);

export function MoneyFlow() {
  const { tx, lang } = useI18n();
  const f = useFmt();
  const [lines, setLines] = useState<Line[]>(START_LINES);
  const [phase, setPhase] = useState<Phase>("track");
  const [day, setDay] = useState(0); // simulated days since the invoice went out
  const [paidDay, setPaidDay] = useState<number | null>(null);
  const [view, setView] = useState(0); // which email is open
  const [task, setTask] = useState(0);
  const [startAt, setStartAt] = useState(() => Date.now() - BASE_SECONDS * 1000);
  const [, setTick] = useState(0);
  const [still, setStill] = useState(false);
  const [manual, setManual] = useState(false);
  const [visible, setVisible] = useState(false);
  const [status, setStatus] = useState("");
  const [mounted, setMounted] = useState(false);
  const root = useRef<HTMLElement>(null);
  const frozen = useRef(BASE_SECONDS);

  useEffect(() => {
    setMounted(true);
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setStill(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);
  useEffect(() => {
    const el = root.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  // the clock ticks once a second while the hero is on screen
  useEffect(() => {
    if (still || !visible) return;
    const id = setInterval(() => setTick((x) => x + 1), 1000);
    return () => clearInterval(id);
  }, [still, visible]);

  // the static page is rendered ahead of time: until it runs in the browser, show the starting time and no dates
  const seconds = still || !mounted ? frozen.current : Math.max(0, Math.floor((Date.now() - startAt) / 1000));
  const total = lines.reduce((s, l) => s + lineCents(l.min), 0);
  const trackedMin = lines.reduce((s, l) => s + l.min, 0) + (phase === "track" ? seconds / 60 : 0);

  const add = useCallback(() => {
    if (phase !== "track" || lines.length >= 5) return;
    const min = Math.max(15, Math.round(seconds / 60));
    setLines((ls) => [...ls.map((l) => ({ ...l, fresh: false })), { id: Date.now(), desc: TASKS[task % TASKS.length], min, fresh: true }]);
    setTask((t) => t + 1);
    frozen.current = 0;
    setStartAt(Date.now());
    setStatus(tx(C.flow.added, { h: f.hours(min, 2) }));
  }, [phase, lines.length, seconds, task, tx, f]);
  const send = useCallback(() => {
    if (phase !== "track") return;
    setPhase("sent"); setDay(0); setView(0);
    setStatus(tx(C.flow.sentNote));
  }, [phase, tx]);
  const later = useCallback(() => {
    if (phase !== "sent" || day >= 14) return;
    const d = day + 7;
    setDay(d); setView(STEPS.findIndex((s) => s.day === d));
  }, [phase, day]);
  const pay = useCallback(() => {
    if (phase !== "sent") return;
    const d = day === 0 ? 5 : day === 7 ? 9 : 16;
    setPhase("paid"); setPaidDay(d);
    setStatus(tx(C.flow.paidNote));
  }, [phase, day, tx]);
  const reset = useCallback(() => {
    setLines(START_LINES); setPhase("track"); setDay(0); setPaidDay(null); setView(0); setTask(0);
    frozen.current = BASE_SECONDS;
    setStartAt(Date.now() - BASE_SECONDS * 1000);
  }, []);

  // plays itself while visible, until the visitor clicks anything inside
  const script = useRef({ add, send, later, pay, reset });
  script.current = { add, send, later, pay, reset };
  useEffect(() => {
    if (manual || still || !visible) return;
    const next = phase === "track" ? (lines.length < 3 ? ["add", 4200] : ["send", 2600])
      : phase === "sent" ? (day < 14 ? ["later", 3000] : ["pay", 3000])
      : ["reset", 6000];
    const id = setTimeout(() => (script.current[next[0] as keyof typeof script.current])(), next[1] as number);
    return () => clearTimeout(id);
  }, [manual, still, visible, phase, lines.length, day]);

  const takeOver = () => { if (!manual) setManual(true); };
  const stepState = (d: number) => phase === "track" ? "planned" : paidDay != null && d > paidDay ? "cancelled" : d <= day || (paidDay != null && d <= paidDay) ? "done" : "planned";
  const now = new Date();
  const dayDate = (d: number) => (mounted ? f.day(new Date(now.getTime() + d * 86_400_000)) : "");
  const email = phase === "track" ? null : (() => {
    const s = STEPS[view];
    return mail(s.kind, {
      name: "Megan", number: "NL-0143", amount: fmtMoney(total, "USD", lang),
      due: f.date(new Date(now.getTime() + 7 * 86_400_000), { month: "long", day: "numeric" }), days: 7, business: "Northlight Studio",
    }, lang);
  })();
  const current = TASKS[task % TASKS.length];

  return (
    <section ref={root} className="flow" aria-label={tx(C.flow.aria)} onPointerDown={takeOver} onKeyDown={takeOver} data-phase={phase}>
      {/* 1: the timer */}
      <div className="flow-col flow-timer" data-running={phase === "track" || undefined}>
        <p className="flow-step"><span className="flow-n">1</span>{tx(C.flow.step[0])}<span className="flow-rec">{phase === "track" && !still ? <><i aria-hidden />{tx(C.flow.recording)}</> : tx(C.flow.paused)}</span></p>
        <p className="flow-clock" dir="ltr" aria-hidden>{clock(seconds)}</p>
        <p className="flow-task"><strong>{phrase(current, lang)}</strong><span>Fernwood website refresh</span></p>
        <dl className="flow-rate">
          <div><dt>{tx(C.flow.rate, { rate: f.money(RATE, "USD") })}</dt></div>
          <div><dt>{tx(C.flow.worth)}</dt><dd className="num">{f.money(Math.round((seconds / 3600) * RATE), "USD", { cents: true })}</dd></div>
        </dl>
        <button type="button" className="flow-btn flow-btn-signal" onClick={add} disabled={phase !== "track" || lines.length >= 5}>
          <IconStop />{tx(C.flow.stop)}
        </button>
        <p className="flow-hint">{phase !== "track" ? tx(C.flow.nextInvoice) : lines.length >= 5 ? tx(C.flow.full) : " "}</p>
      </div>

      {/* 2: the invoice */}
      <div className="flow-col flow-invoice">
        <p className="flow-step"><span className="flow-n">2</span>{tx(C.flow.step[1])}<span className="flow-no mono" dir="ltr">NL-0143</span></p>
        <p className="flow-client"><strong><bdi>{C.flow.client}</bdi></strong><span className={`tag tag-${phase === "track" ? "draft" : phase === "sent" ? "sent" : "paid"}`}>{phase === "paid" && <IconCheck />}{tx(phase === "track" ? C.flow.draft : phase === "sent" ? C.flow.sent : C.flow.paid)}</span></p>
        <table className="flow-lines">
          <thead><tr><th>{tx(C.s3.desc)}</th><th className="num">{tx(C.flow.hours)}</th><th className="num">{tx(C.flow.amount)}</th></tr></thead>
          <tbody>
            {lines.map((l) => (
              <tr key={l.id} data-fresh={l.fresh || undefined}>
                <td>{phrase(l.desc, lang)}</td>
                <td className="num">{f.num(l.min / 60, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                <td className="num">{f.money(lineCents(l.min), "USD", { cents: true })}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flow-total" key={total}>
          <span>{tx(C.flow.total)}</span>
          <Money cents={total} cur="USD" />
        </div>
        <button type="button" className="flow-btn" onClick={send} disabled={phase !== "track"}>
          <IconSend />{tx(C.flow.send)}
        </button>
      </div>

      {/* 3: the reminders */}
      <div className="flow-col flow-remind">
        <p className="flow-step"><span className="flow-n">3</span>{tx(C.flow.step[2])}<span className="flow-terms">{tx(C.flow.terms)}</span></p>
        <ol className="flow-sched" role="tablist" aria-label={tx(C.flow.step[2])}>
          {STEPS.map((s, i) => {
            const st = stepState(s.day);
            return (
              <li key={s.day} data-state={st}>
                <button type="button" role="tab" aria-selected={phase !== "track" && view === i} disabled={phase === "track" || st === "cancelled"} onClick={() => setView(i)}>
                  <span className="fs-day">{s.day === 0 ? tx(C.flow.day, { n: 0 }) : tx(C.flow.dayPlus, { n: s.day })}</span>
                  <span className="fs-kind">{tx(C.flow.kinds[i])}</span>
                  <span className="fs-date">{dayDate(s.day)}</span>
                  <span className="fs-state">{tx(st === "done" ? C.flow.done : st === "cancelled" ? C.flow.cancelled : C.flow.planned)}</span>
                </button>
              </li>
            );
          })}
        </ol>
        <div className="flow-mail" role="tabpanel" aria-live={manual ? "polite" : "off"}>
          {phase === "track" || !email ? <p className="flow-mail-wait">{tx(C.flow.waiting)}</p> : (
            <>
              <p className="flow-mail-to" dir="auto">{tx(C.flow.to)}</p>
              <p className="flow-mail-subject">{email.subject}</p>
              <p className="flow-mail-body">{email.body}</p>
            </>
          )}
          {phase === "paid" && <p className="flow-stamp"><IconCheck />{tx(C.flow.paidOn, { n: paidDay ?? 0 })}</p>}
        </div>
        <div className="flow-actions">
          {phase === "paid" ? (
            <button type="button" className="flow-btn" onClick={() => { setManual(true); reset(); }}><IconPlay />{tx(C.flow.again)}</button>
          ) : (
            <>
              <button type="button" className="flow-btn" onClick={later} disabled={phase !== "sent" || day >= 14}>{tx(C.flow.nextWeek)}</button>
              <button type="button" className="flow-btn flow-btn-ink" onClick={pay} disabled={phase !== "sent"}><IconCheck />{tx(C.flow.record)}</button>
            </>
          )}
        </div>
      </div>

      {/* the totals */}
      <dl className="flow-tally" aria-label={tx(C.flow.tally)}>
        <div><dt>{tx(C.flow.tracked)}</dt><dd><Qty value={f.num(trackedMin / 60, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} unit={f.hourUnit} /></dd></div>
        <div><dt>{tx(C.flow.invoiced)}</dt><dd><Money cents={phase === "track" ? 0 : total} cur="USD" /></dd></div>
        <div data-alert={phase === "sent" && day >= 14 || undefined}><dt>{tx(C.flow.outstanding)}</dt><dd><Money cents={phase === "sent" ? total : 0} cur="USD" /></dd></div>
        <div data-good={phase === "paid" || undefined}><dt>{tx(C.flow.collected)}</dt><dd><Money cents={phase === "paid" ? total : 0} cur="USD" /></dd></div>
      </dl>
      <p className="sr-only" role="status">{manual ? status : ""}</p>
    </section>
  );
}
