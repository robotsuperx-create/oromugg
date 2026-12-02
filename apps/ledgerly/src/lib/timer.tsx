"use client";
import { Button, txAll, useI18n, useToast } from "@orom/saas-kit";
import { createContext, useCallback, useContext, useEffect, useId, useState, type ReactNode } from "react";
import { db, friendlyError, markDone, useLedger, type Project } from "./data";
import { t, useFmt } from "./fmt";
import { IconPlay, IconStop } from "./icons";
import { phrase } from "./sample";
import { W } from "./words";

type Running = { project_id: string; description: string; started: number };
type Ctx = { running: Running | null; start: (r: Omit<Running, "started">) => void; stop: () => Promise<void>; projects: Project[]; tick: number };
const C = createContext<Ctx>({ running: null, start: () => {}, stop: async () => {}, projects: [], tick: 0 });
export const useTimer = () => useContext(C);
const KEY = "ledgerly-timer";

const T = {
  logged: { en: "Logged {n} min", fr: "{n} min enregistrées", ar: "سُجّلت {n} دقيقة", da: "تسجّلو {n} دقيقة" },
  tracking: { en: "Tracking", fr: "En cours", ar: "قيد التسجيل", da: "كيتسجّل" },
  tracker: { en: "Time tracker", fr: "Chrono", ar: "مؤقّت الوقت", da: "الكرونو" },
  what: { en: "What are you working on?", fr: "Sur quoi travaillez-vous ?", ar: "على ماذا تعمل؟", da: "فاش خدّام؟" },
  stopLog: { en: "Stop and log", fr: "Arrêter et enregistrer", ar: "إيقاف وتسجيل", da: "وقّف وسجّل" },
  noProject: { en: "Create a project to start tracking.", fr: "Créez un projet pour lancer le chrono.", ar: "أنشئ مشروعًا لتبدأ التسجيل.", da: "دير مشروع باش تبدا تسجّل." },
  billable: { en: "{amount} billable so far", fr: "{amount} facturables pour l’instant", ar: "{amount} قابلة للفوترة حتى الآن", da: "{amount} ديال الخدمة لحد دابا" },
  idle: { en: "Not tracking", fr: "Chrono arrêté", ar: "لا يوجد تسجيل", da: "الكرونو واقف" },
};

/** A running timer survives page changes and reloads (stored per browser). Stopping it writes a time entry. */
export function TimerProvider({ children }: { children: ReactNode }) {
  const { ws } = useLedger();
  const toast = useToast();
  const [running, setRunning] = useState<Running | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    try { const raw = localStorage.getItem(KEY); if (raw) setRunning(JSON.parse(raw)); } catch { /* storage unavailable */ }
  }, []);
  useEffect(() => {
    if (!ws) return;
    const load = () => db().from("lg_projects").select("*").eq("status", "active").order("name").then(({ data }) => setProjects((data as Project[]) ?? []));
    load();
    // new projects and status changes elsewhere in the app refresh the list
    addEventListener("ledgerly:projects", load);
    addEventListener("ledgerly:changed", load);
    return () => { removeEventListener("ledgerly:projects", load); removeEventListener("ledgerly:changed", load); };
  }, [ws]);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setTick((x) => x + 1), 1000);
    return () => clearInterval(id);
  }, [running]);

  const start = useCallback((r: Omit<Running, "started">) => {
    const v = { ...r, started: Date.now() };
    setRunning(v);
    try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* ignore */ }
  }, []);
  const stop = useCallback(async () => {
    if (!running || !ws) return;
    const minutes = Math.max(1, Math.round((Date.now() - running.started) / 60000));
    const { error } = await db().from("lg_time_entries").insert({
      workspace_id: ws.id, project_id: running.project_id, description: running.description.trim() || "Work session",
      started_at: new Date(running.started).toISOString(), minutes, billable: true,
    });
    if (error) { toast(friendlyError(error), "bad"); return; }
    setRunning(null);
    try { localStorage.removeItem(KEY); } catch { /* ignore */ }
    markDone("time");
    toast(txAll((l) => t(T.logged, l, { n: minutes })), "good");
    window.dispatchEvent(new Event("ledgerly:time"));
  }, [running, ws, toast]);

  return <C.Provider value={{ running, start, stop, projects, tick }}>{children}</C.Provider>;
}

/** "1:02:03", always read left to right. */
export function elapsed(started: number) {
  const s = Math.max(0, Math.floor((Date.now() - started) / 1000));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  return `${h}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

function useTimerForm() {
  const { running, start, stop, projects } = useTimer();
  useTimer().tick; // re-render every second while running
  const [project, setProject] = useState("");
  const [desc, setDesc] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => { if (!project && projects[0]) setProject(projects[0].id); }, [projects, project]);
  const p = running ? projects.find((x) => x.id === running.project_id) : undefined;
  return {
    running, projects, project, setProject, desc, setDesc, busy, current: p,
    submit: () => { if (project) start({ project_id: project, description: desc }); setDesc(""); },
    stop: async () => { setBusy(true); await stop(); setBusy(false); },
  };
}

/** Compact timer for the sidebar. */
export function TimerWidget() {
  const { tx, lang } = useI18n();
  const f = useTimerForm();
  const id = useId();
  if (f.running) {
    return (
      <div className="timer" data-running>
        <span className="timer-label"><i className="rec" aria-hidden />{tx(T.tracking)}</span>
        <strong className="timer-clock" dir="ltr" aria-live="off">{elapsed(f.running.started)}</strong>
        <span className="timer-what">{phrase(f.running.description, lang) || tx(W.workSession)}<br /><b>{f.current?.name ?? tx(W.project)}</b></span>
        <Button size="sm" variant="primary" busy={f.busy} onClick={f.stop}><IconStop />{tx(T.stopLog)}</Button>
      </div>
    );
  }
  return (
    <form className="timer" onSubmit={(e) => { e.preventDefault(); f.submit(); }}>
      <label className="timer-label" htmlFor={`${id}-p`}>{tx(T.tracker)}</label>
      {f.projects.length === 0 ? <p className="timer-empty">{tx(T.noProject)}</p> : (
        <select id={`${id}-p`} value={f.project} onChange={(e) => f.setProject(e.target.value)}>
          {f.projects.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
      )}
      <label className="sr-only" htmlFor={`${id}-d`}>{tx(T.what)}</label>
      <input id={`${id}-d`} placeholder={tx(T.what)} maxLength={300} value={f.desc} onChange={(e) => f.setDesc(e.target.value)} />
      <Button size="sm" type="submit" disabled={!f.project}><IconPlay />{tx(W.startTimer)}</Button>
    </form>
  );
}

/** The wide timer at the top of the dashboard: the clock, the project and what the session is worth so far. */
export function TimerBar() {
  const { tx, lang } = useI18n();
  const fmt = useFmt();
  const { ws } = useLedger();
  const f = useTimerForm();
  const id = useId();
  if (f.running) {
    const secs = (Date.now() - f.running.started) / 1000;
    const worth = Math.round((secs / 3600) * (f.current?.hourly_rate_cents ?? 0));
    return (
      <section className="timerbar" data-running aria-label={tx(T.tracker)}>
        <span className="timerbar-state"><i className="rec" aria-hidden />{tx(T.tracking)}</span>
        <strong className="timerbar-clock" dir="ltr">{elapsed(f.running.started)}</strong>
        <span className="timerbar-what">
          <b>{phrase(f.running.description, lang) || tx(W.workSession)}</b>
          <span>{f.current?.name ?? tx(W.project)}</span>
        </span>
        <span className="timerbar-worth">{tx(T.billable, { amount: fmt.money(worth, ws?.currency ?? "USD", { cents: true }) })}</span>
        <Button variant="primary" busy={f.busy} onClick={f.stop}><IconStop />{tx(T.stopLog)}</Button>
      </section>
    );
  }
  return (
    <form className="timerbar" aria-label={tx(T.tracker)} onSubmit={(e) => { e.preventDefault(); f.submit(); }}>
      <span className="timerbar-state">{tx(T.idle)}</span>
      <strong className="timerbar-clock" dir="ltr" aria-hidden>0:00:00</strong>
      <label className="sr-only" htmlFor={`${id}-p`}>{tx(W.project)}</label>
      {f.projects.length === 0 ? <p className="timerbar-empty">{tx(T.noProject)}</p> : (
        <select id={`${id}-p`} className="timerbar-select" value={f.project} onChange={(e) => f.setProject(e.target.value)}>
          {f.projects.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
      )}
      <label className="sr-only" htmlFor={`${id}-d`}>{tx(T.what)}</label>
      <input id={`${id}-d`} className="timerbar-input" placeholder={tx(T.what)} maxLength={300} value={f.desc} onChange={(e) => f.setDesc(e.target.value)} />
      <Button variant="primary" type="submit" disabled={!f.project}><IconPlay />{tx(W.startTimer)}</Button>
    </form>
  );
}
