"use client";
import { Button, Empty, Field, kitText, Modal, PageHead, Skeleton, txAll, useHotkeys, useI18n, useToast } from "@orom/saas-kit";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { canWrite, changed, db, exportTime, friendlyError, markDone, todayIso, useLedger, type Project, type TimeEntry } from "@/lib/data";
import { fmtHours, t, useFmt } from "@/lib/fmt";
import { IconBack, IconDownload, IconPlay, IconPlus } from "@/lib/icons";
import { phrase } from "@/lib/sample";
import { useTimer } from "@/lib/timer";
import { Money, Qty } from "@/lib/ui";
import { PROJECT_WORD, W } from "@/lib/words";

export default function ProjectsPage() {
  return <Suspense fallback={null}><Projects /></Suspense>;
}

type LogDraft = { id?: string; project_id: string; description: string; date: string; h: number; m: number; billable: boolean };
type ProjectDraft = { client_id: string; name: string; rate: number; budget: number | "" };

const T = {
  sub: { en: "Budgets, tracked hours and what is ready to invoice.", fr: "Budgets, heures saisies et ce qui est prêt à facturer.", ar: "الميزانيات والساعات المسجّلة وما هو جاهز للفوترة.", da: "الميزانيات، السوايع المسجّلة، واللي واجد يتفاكتورا." },
  exportTime: { en: "Export time", fr: "Exporter le temps", ar: "تصدير الوقت", da: "صدّر الوقت" },
  firstProject: { en: "Create a project first, then log time against it.", fr: "Créez d’abord un projet, puis saisissez du temps dessus.", ar: "أنشئ مشروعًا أولًا، ثم سجّل الوقت عليه.", da: "دير مشروع الأول، من بعد سجّل عليه الوقت." },
  list: { en: "Projects", fr: "Projets", ar: "المشاريع", da: "المشاريع" },
  none: { en: "No projects yet", fr: "Pas encore de projet", ar: "لا مشاريع بعد", da: "ما زال ما كاين حتى مشروع" },
  noneBody: { en: "Win a deal in the pipeline, or start a project here.", fr: "Gagnez une affaire dans le pipeline, ou lancez un projet ici.", ar: "اربح صفقة من قائمة الصفقات، أو ابدأ مشروعًا من هنا.", da: "ربح شي صفقة، ولا بدا مشروع من هنا." },
  ofBudget: { en: "{used} of {budget}", fr: "{used} sur {budget}", ar: "{used} من {budget}", da: "{used} من {budget}" },
  ready: { en: "{h} ready to invoice, {amount}", fr: "{h} prêtes à facturer, {amount}", ar: "{h} جاهزة للفوترة، {amount}", da: "{h} واجدين يتفاكتوراو، {amount}" },
  details: { en: "Project details", fr: "Détails du projet", ar: "تفاصيل المشروع", da: "التفاصيل ديال المشروع" },
  select: { en: "Select a project", fr: "Choisissez un projet", ar: "اختر مشروعًا", da: "ختار مشروع" },
  selectBody: { en: "See its hours, log time and invoice what is unbilled.", fr: "Consultez ses heures, saisissez du temps et facturez ce qui ne l’est pas encore.", ar: "اطّلع على ساعاته، وسجّل الوقت، وفوتر ما لم يُفوتر بعد.", da: "شوف السوايع ديالو، سجّل الوقت، وفاكتوري اللي ما زال ما تفاكتوراش." },
  editEntry: { en: "Edit time entry", fr: "Modifier la saisie", ar: "تعديل سجل الوقت", da: "بدّل الوقت المسجّل" },
  what: { en: "What did you work on?", fr: "Sur quoi avez-vous travaillé ?", ar: "على ماذا عملت؟", da: "فاش خدمتي؟" },
  whatPh: { en: "Homepage layout", fr: "Mise en page de l’accueil", ar: "تخطيط الصفحة الرئيسية", da: "تصميم الصفحة الرئيسية" },
  date: { en: "Date", fr: "Date", ar: "التاريخ", da: "التاريخ" },
  hours: { en: "Hours", fr: "Heures", ar: "الساعات", da: "السوايع" },
  minutes: { en: "Minutes", fr: "Minutes", ar: "الدقائق", da: "الدقايق" },
  billableTo: { en: "Billable to the client", fr: "Facturable au client", ar: "قابل للفوترة على العميل", da: "كيتخلّص من عند الكليان" },
  howLong: { en: "Enter how long you worked.", fr: "Indiquez combien de temps vous avez travaillé.", ar: "أدخل المدة التي عملتها.", da: "كتب شحال خدمتي." },
  entryUpdated: { en: "Time entry updated", fr: "Saisie mise à jour", ar: "حُدّث سجل الوقت", da: "الوقت تبدّل" },
  logged: { en: "Logged {h}", fr: "{h} enregistrées", ar: "سُجّلت {h}", da: "تسجّلو {h}" },
  entryDeleted: { en: "Time entry deleted", fr: "Saisie supprimée", ar: "حُذف سجل الوقت", da: "الوقت تمسح" },
  started: { en: "Project “{name}” started", fr: "Projet « {name} » lancé", ar: "بدأ مشروع «{name}»", da: "المشروع «{name}» بدا" },
  name: { en: "Project name", fr: "Nom du projet", ar: "اسم المشروع", da: "سمية المشروع" },
  namePh: { en: "Website redesign", fr: "Refonte du site", ar: "إعادة تصميم الموقع", da: "تجديد السيت" },
  rate: { en: "Hourly rate ({cur})", fr: "Taux horaire ({cur})", ar: "سعر الساعة ({cur})", da: "تمن الساعة ({cur})" },
  budget: { en: "Budget (hours, optional)", fr: "Budget (heures, facultatif)", ar: "الميزانية (ساعات، اختياري)", da: "الميزانية (سوايع، إلا بغيتي)" },
  start: { en: "Start project", fr: "Lancer le projet", ar: "بدء المشروع", da: "بدا المشروع" },
  draftFor: { en: "Draft invoice created for {h}", fr: "Brouillon de facture créé pour {h}", ar: "أُنشئت مسودة فاتورة لـ{h}", da: "تصاوبات مسودة فاكتورة ديال {h}" },
  marked: { en: "Project marked {status}", fr: "Projet marqué « {status} »", ar: "صار المشروع «{status}»", da: "المشروع ولّى «{status}»" },
  perHourLong: { en: "{rate} per hour", fr: "{rate} de l’heure", ar: "{rate} للساعة", da: "{rate} للساعة" },
  status: { en: "Project status", fr: "Statut du projet", ar: "حالة المشروع", da: "الحالة ديال المشروع" },
  tracked: { en: "Tracked", fr: "Saisi", ar: "المسجّل", da: "المسجّل" },
  ofBudgetLabel: { en: "of {budget} budget", fr: "sur un budget de {budget}", ar: "من ميزانية {budget}", da: "من ميزانية {budget}" },
  noBudget: { en: "No hour budget", fr: "Pas de budget d’heures", ar: "بلا ميزانية ساعات", da: "بلا ميزانية ديال السوايع" },
  notInvoiced: { en: "Not invoiced", fr: "Non facturé", ar: "غير مفوتر", da: "ما تفاكتوراش" },
  readyBill: { en: "Ready to bill", fr: "Prêt à facturer", ar: "جاهز للفوترة", da: "واجد يتفاكتورا" },
  invoiceUnbilled: { en: "Invoice {h} of unbilled time", fr: "Facturer {h} non facturées", ar: "فوترة {h} غير مفوترة", da: "فاكتوري {h} اللي ما تفاكتوراوش" },
  log: { en: "Time log", fr: "Journal de temps", ar: "سجل الوقت", da: "سجل الوقت" },
  noTime: { en: "No time logged yet.", fr: "Aucun temps saisi pour l’instant.", ar: "لم يُسجّل أي وقت بعد.", da: "ما زال ما تسجّل حتى وقت." },
  editThis: { en: "Edit this entry", fr: "Modifier cette saisie", ar: "عدّل هذا السجل", da: "بدّل هاد الوقت" },
  invoiced: { en: "Invoiced", fr: "Facturé", ar: "مفوتر", da: "تفاكتورا" },
  notBillable: { en: "Not billable", fr: "Non facturable", ar: "غير قابل للفوترة", da: "ما كيتخلّصش" },
  locked: { en: "Select an entry to edit it. Invoiced entries are locked.", fr: "Sélectionnez une saisie pour la modifier. Les saisies facturées sont verrouillées.", ar: "اختر سجلًا لتعديله. السجلات المفوترة مقفلة.", da: "ختار شي وقت باش تبدّلو. اللي تفاكتورا مسدود." },
  budgetUsed: { en: "Budget used", fr: "Budget consommé", ar: "الميزانية المستهلكة", da: "الميزانية اللي تكلات" },
};

function Projects() {
  const { ws, clients, role } = useLedger();
  const { tx, lang } = useI18n();
  const f = useFmt();
  const write = canWrite(role);
  const toast = useToast();
  const router = useRouter();
  const params = useSearchParams();
  const cur = ws?.currency ?? "USD";
  const selected = params.get("p");
  const [projects, setProjects] = useState<Project[] | null>(null);
  const [time, setTime] = useState<TimeEntry[]>([]);
  const [log, setLog] = useState<LogDraft | null>(null);
  const [newProject, setNewProject] = useState<ProjectDraft | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  const load = useCallback(async () => {
    const [p, tm] = await Promise.all([
      db().from("lg_projects").select("*").order("created_at", { ascending: false }),
      db().from("lg_time_entries").select("*").order("started_at", { ascending: false }),
    ]);
    setProjects((p.data as Project[]) ?? []);
    setTime((tm.data as TimeEntry[]) ?? []);
  }, []);
  useEffect(() => { if (ws) load(); }, [ws, load]);
  useEffect(() => { const h = () => load(); window.addEventListener("ledgerly:time", h); return () => window.removeEventListener("ledgerly:time", h); }, [load]);

  const active = useMemo(() => (projects ?? []).filter((p) => p.status === "active"), [projects]);
  const openLog = useCallback((project_id?: string) => {
    const pid = project_id ?? selected ?? active[0]?.id ?? projects?.[0]?.id;
    if (!pid) return toast(T.firstProject, "bad");
    setLog({ project_id: pid, description: "", date: todayIso(), h: 1, m: 0, billable: true });
  }, [selected, active, projects, toast]);
  const openNewProject = useCallback(() => setNewProject({ client_id: clients[0]?.id ?? "", name: "", rate: Math.round((ws?.default_rate_cents ?? 9500) / 100), budget: "" }), [clients, ws]);

  // ?log=1 from the command palette
  useEffect(() => {
    if (params.get("log") !== "1" || !projects || !role) return;
    if (write) openLog();
    router.replace(selected ? `/projects?p=${selected}` : "/projects");
  }, [params, projects, openLog, router, selected, write, role]);
  useHotkeys(write ? [
    { keys: "l", label: W.logTime, group: W.projects, run: () => openLog() },
    { keys: "c", label: W.newProject, group: W.projects, run: () => openNewProject() },
  ] : []);

  const stats = useMemo(() => {
    const m = new Map<string, { used: number; unbilled: number }>();
    for (const e of time) {
      const s = m.get(e.project_id) ?? { used: 0, unbilled: 0 };
      s.used += e.minutes;
      if (e.billable && !e.invoice_id) s.unbilled += e.minutes;
      m.set(e.project_id, s);
    }
    return m;
  }, [time]);
  const order = { active: 0, paused: 1, done: 2 };
  const sorted = [...(projects ?? [])].sort((a, b) => order[a.status] - order[b.status]);
  const current = projects?.find((p) => p.id === selected) ?? null;
  const client = (id: string) => clients.find((c) => c.id === id)?.name ?? tx(W.client);

  async function saveLog() {
    if (!ws || !log) return;
    const minutes = log.h * 60 + log.m;
    if (minutes < 1) return toast(T.howLong, "bad");
    setBusy("log");
    const row = { project_id: log.project_id, description: log.description.trim() || "Work session", started_at: new Date(log.date + "T09:00:00").toISOString(), minutes, billable: log.billable };
    const { error } = log.id
      ? await db().from("lg_time_entries").update(row).eq("id", log.id)
      : await db().from("lg_time_entries").insert({ ...row, workspace_id: ws.id });
    setBusy(null);
    if (error) return toast(friendlyError(error), "bad");
    markDone("time");
    toast(log.id ? T.entryUpdated : txAll((l) => t(T.logged, l, { h: fmtHours(minutes, l) })), "good");
    setLog(null);
    changed();
    load();
  }
  async function deleteLog() {
    if (!log?.id) return;
    setBusy("del");
    const { error } = await db().from("lg_time_entries").delete().eq("id", log.id);
    setBusy(null);
    if (error) return toast(friendlyError(error), "bad");
    toast(T.entryDeleted, "good");
    setLog(null);
    changed();
    load();
  }
  async function createProject() {
    if (!ws || !newProject?.name.trim() || !newProject.client_id) return;
    setBusy("project");
    const { data, error } = await db().from("lg_projects").insert({
      workspace_id: ws.id, client_id: newProject.client_id, name: newProject.name.trim(), status: "active",
      hourly_rate_cents: Math.round(newProject.rate * 100), budget_hours: newProject.budget === "" ? null : Number(newProject.budget),
    }).select("id").single();
    setBusy(null);
    if (error || !data) return toast(friendlyError(error), "bad");
    const name = newProject.name.trim();
    toast(txAll((l) => t(T.started, l, { name })), "good");
    setNewProject(null);
    await load();
    window.dispatchEvent(new Event("ledgerly:projects"));
    router.push(`/projects?p=${data.id}`);
  }

  return (
    <>
      <PageHead title={W.projectsTime} sub={tx(T.sub)}
        actions={<>
          <Button onClick={async () => { const ok = await exportTime(clients, lang); toast(ok ? W.timeExported : W.exportFailed, ok ? "good" : "bad"); }}><IconDownload />{tx(T.exportTime)}</Button>
          {write && <Button onClick={() => openLog()}><IconPlus />{tx(W.logTime)}</Button>}
          {write && <Button variant="primary" onClick={openNewProject}><IconPlus />{tx(W.newProject)}</Button>}
        </>} />
      <div className="split" data-open={selected ? "" : undefined}>
        <section className="list-panel" aria-label={tx(T.list)}>
          {!projects ? <div className="pad stack"><Skeleton h={60} /><Skeleton h={60} /></div> : projects.length === 0 ? <Empty title={T.none} body={tx(T.noneBody)} /> : (
            <ul className="rowlist projlist">
              {sorted.map((p) => {
                const s = stats.get(p.id) ?? { used: 0, unbilled: 0 };
                const pct = p.budget_hours ? (s.used / 60) / p.budget_hours : 0;
                return (
                  <li key={p.id} data-status={p.status}>
                    <Link href={`/projects?p=${p.id}`} aria-current={p.id === selected ? "true" : undefined}>
                      <span className="proj-top"><strong>{p.name}</strong><span className={`tag tag-p-${p.status}`}>{tx(PROJECT_WORD[p.status])}</span></span>
                      <span className="proj-client"><bdi>{client(p.client_id)}</bdi></span>
                      {p.budget_hours ? (
                        <span className="burn" data-over={pct > 1 || undefined} data-warn={pct > 0.85 || undefined}>
                          <span className="burn-track"><i style={{ width: `${Math.min(100, pct * 100)}%` }} /></span>
                          <small className="num">{tx(T.ofBudget, { used: f.hours(s.used), budget: f.hours(p.budget_hours * 60) })}</small>
                        </span>
                      ) : null}
                      {s.unbilled > 0 && <span className="proj-unbilled">{tx(T.ready, { h: f.hours(s.unbilled), amount: f.money(Math.round((s.unbilled / 60) * p.hourly_rate_cents), cur) })}</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
        <section className="detail-panel" aria-label={tx(T.details)}>
          {current ? (
            <ProjectDetail key={current.id} p={current} entries={time.filter((e) => e.project_id === current.id)} onChanged={load}
              onLog={() => openLog(current.id)}
              onEdit={(e) => { const d = new Date(e.started_at); setLog({ id: e.id, project_id: e.project_id, description: e.description, date: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`, h: Math.floor(e.minutes / 60), m: e.minutes % 60, billable: e.billable }); }} />
          ) : <div className="detail-empty"><Empty title={T.select} body={tx(T.selectBody)} /></div>}
        </section>
      </div>

      <Modal open={!!log} onClose={() => setLog(null)} title={log?.id ? T.editEntry : W.logTime}
        footer={<>
          {log?.id && <Button variant="danger" busy={busy === "del"} onClick={deleteLog}>{tx(W.delete)}</Button>}
          <span style={{ flex: 1 }} />
          <Button variant="ghost" onClick={() => setLog(null)}>{tx(kitText.cancel)}</Button>
          <Button variant="primary" busy={busy === "log"} onClick={saveLog}>{tx(log?.id ? W.saveChanges : W.logTime)}</Button>
        </>}>
        <Field label={W.project}>
          <select className="k-select" value={log?.project_id ?? ""} onChange={(e) => setLog((l) => l && { ...l, project_id: e.target.value })}>
            {(projects ?? []).filter((p) => p.status !== "done" || p.id === log?.project_id).map((p) => <option key={p.id} value={p.id}>{p.name}, {client(p.client_id)}</option>)}
          </select>
        </Field>
        <Field label={T.what}><input className="k-input" maxLength={300} value={log?.description ?? ""} onChange={(e) => setLog((l) => l && { ...l, description: e.target.value })} placeholder={tx(T.whatPh)} /></Field>
        <div className="form-row form-row-3">
          <Field label={T.date}><input className="k-input" type="date" max={todayIso()} value={log?.date ?? ""} onChange={(e) => setLog((l) => l && { ...l, date: e.target.value })} /></Field>
          <Field label={T.hours}><input className="k-input" type="number" dir="ltr" min={0} max={23} value={log?.h ?? 0} onChange={(e) => setLog((l) => l && { ...l, h: Math.max(0, Math.min(23, Number(e.target.value))) })} /></Field>
          <Field label={T.minutes}><input className="k-input" type="number" dir="ltr" min={0} max={59} step={5} value={log?.m ?? 0} onChange={(e) => setLog((l) => l && { ...l, m: Math.max(0, Math.min(59, Number(e.target.value))) })} /></Field>
        </div>
        <label className="check"><input type="checkbox" checked={log?.billable ?? true} onChange={(e) => setLog((l) => l && { ...l, billable: e.target.checked })} />{tx(T.billableTo)}</label>
      </Modal>

      <Modal open={!!newProject} onClose={() => setNewProject(null)} title={W.newProject}
        footer={<><Button variant="ghost" onClick={() => setNewProject(null)}>{tx(kitText.cancel)}</Button><Button variant="primary" busy={busy === "project"} disabled={!newProject?.name.trim() || !newProject?.client_id} onClick={createProject}>{tx(T.start)}</Button></>}>
        <Field label={T.name}><input className="k-input" maxLength={160} value={newProject?.name ?? ""} onChange={(e) => setNewProject((x) => x && { ...x, name: e.target.value })} placeholder={tx(T.namePh)} /></Field>
        <Field label={W.client}>
          <select className="k-select" value={newProject?.client_id ?? ""} onChange={(e) => setNewProject((x) => x && { ...x, client_id: e.target.value })}>
            {clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </Field>
        <div className="form-row">
          <Field label={txAll((l) => t(T.rate, l, { cur }))}><input className="k-input" type="number" dir="ltr" min={0} value={newProject?.rate ?? 0} onChange={(e) => setNewProject((x) => x && { ...x, rate: Math.max(0, Number(e.target.value)) })} /></Field>
          <Field label={T.budget}><input className="k-input" type="number" dir="ltr" min={1} value={newProject?.budget ?? ""} onChange={(e) => setNewProject((x) => x && { ...x, budget: e.target.value === "" ? "" : Math.max(1, Number(e.target.value)) })} /></Field>
        </div>
      </Modal>
    </>
  );
}

function ProjectDetail({ p, entries, onChanged, onLog, onEdit }: { p: Project; entries: TimeEntry[]; onChanged: () => void; onLog: () => void; onEdit: (e: TimeEntry) => void }) {
  const { ws, clients, role } = useLedger();
  const { tx, lang, date } = useI18n();
  const f = useFmt();
  const write = canWrite(role);
  const { running, start } = useTimer();
  const toast = useToast();
  const router = useRouter();
  const cur = ws?.currency ?? "USD";
  const [busy, setBusy] = useState<string | null>(null);
  const used = entries.reduce((s, e) => s + e.minutes, 0);
  const unbilled = entries.filter((e) => e.billable && !e.invoice_id);
  const unbilledMin = unbilled.reduce((s, e) => s + e.minutes, 0);
  const client = clients.find((c) => c.id === p.client_id);
  const pct = p.budget_hours ? used / 60 / p.budget_hours : null;

  const byDay = useMemo(() => {
    const m = new Map<string, TimeEntry[]>();
    for (const e of entries.slice(0, 80)) {
      const d = new Date(e.started_at);
      const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      m.set(k, [...(m.get(k) ?? []), e]);
    }
    return [...m.entries()];
  }, [entries]);

  async function invoiceTime() {
    setBusy("invoice");
    const { data, error } = await db().rpc("lg_invoice_from_time", { p_project: p.id });
    setBusy(null);
    if (error) return toast(friendlyError(error), "bad");
    toast(txAll((l) => t(T.draftFor, l, { h: fmtHours(unbilledMin, l) })), "good");
    changed();
    router.push(`/invoices?i=${data}`);
  }
  async function setStatus(status: Project["status"]) {
    const { error } = await db().from("lg_projects").update({ status }).eq("id", p.id);
    if (error) return toast(friendlyError(error), "bad");
    toast(txAll((l) => t(T.marked, l, { status: t(PROJECT_WORD[status], l).toLowerCase() })), "good");
    changed();
    onChanged();
  }

  return (
    <article className="detail">
      <Link href="/projects" className="back-link"><IconBack />{tx(W.allProjects)}</Link>
      <header className="detail-head">
        <div>
          <h2>{p.name}</h2>
          <p className="detail-meta">
            {client && <Link href={`/clients?c=${client.id}`}><bdi>{client.name}</bdi></Link>}
            <span>{tx(T.perHourLong, { rate: f.money(p.hourly_rate_cents, cur) })}</span>
          </p>
        </div>
        {write ? (
          <label className="proj-status">
            <span className="sr-only">{tx(T.status)}</span>
            <select className="k-select" value={p.status} onChange={(e) => setStatus(e.target.value as Project["status"])}>
              <option value="active">{tx(W.active)}</option><option value="paused">{tx(W.paused)}</option><option value="done">{tx(W.done)}</option>
            </select>
          </label>
        ) : <span className={`tag tag-p-${p.status}`}>{tx(PROJECT_WORD[p.status])}</span>}
      </header>
      <dl className="facts3">
        <div>
          <dt>{tx(T.tracked)}</dt>
          <dd><Qty value={f.hourValue(used)} unit={f.hourUnit} /></dd>
          <small>{p.budget_hours ? tx(T.ofBudgetLabel, { budget: f.hours(p.budget_hours * 60) }) : tx(T.noBudget)}</small>
        </div>
        <div><dt>{tx(T.notInvoiced)}</dt><dd><Qty value={f.hourValue(unbilledMin)} unit={f.hourUnit} /></dd></div>
        <div><dt>{tx(T.readyBill)}</dt><dd><Money cents={Math.round((unbilledMin / 60) * p.hourly_rate_cents)} cur={cur} /></dd></div>
      </dl>
      {pct != null && (
        <div className="burn burn-lg" data-over={pct > 1 || undefined} data-warn={pct > 0.85 || undefined}>
          <span className="burn-track"><i style={{ width: `${Math.min(100, pct * 100)}%` }} /></span>
          <small>{tx(T.budgetUsed)} <b className="num">{f.num(pct, { style: "percent" })}</b></small>
        </div>
      )}
      {write && (
        <div className="detail-cta">
          <Button variant="primary" busy={busy === "invoice"} disabled={unbilledMin === 0} onClick={invoiceTime}>{tx(T.invoiceUnbilled, { h: f.hours(unbilledMin) })}</Button>
          <Button onClick={onLog}><IconPlus />{tx(W.logTime)}</Button>
          {!running && p.status === "active" && <Button variant="ghost" onClick={() => start({ project_id: p.id, description: "" })}><IconPlay />{tx(W.startTimer)}</Button>}
        </div>
      )}

      <section className="sub entries">
        <h3>{tx(T.log)}</h3>
        {byDay.length === 0 ? <p className="muted">{tx(T.noTime)}</p> : byDay.map(([day, list]) => (
          <div key={day} className="entry-day">
            <h4><span>{date(day + "T12:00:00", { weekday: "long", month: "short", day: "numeric" })}</span><b className="num">{f.hours(list.reduce((s, e) => s + e.minutes, 0))}</b></h4>
            <ul>
              {list.map((e) => (
                <li key={e.id}>
                  {e.invoice_id || !write ? <span>{phrase(e.description, lang)}</span> : <button type="button" className="entry-edit" onClick={() => onEdit(e)} title={tx(T.editThis)}>{phrase(e.description, lang)}</button>}
                  {e.invoice_id ? <Link href={`/invoices?i=${e.invoice_id}`} className="entry-tag">{tx(T.invoiced)}</Link> : !e.billable ? <span className="entry-tag">{tx(T.notBillable)}</span> : <span />}
                  <b className="num">{f.hours(e.minutes)}</b>
                </li>
              ))}
            </ul>
          </div>
        ))}
        {byDay.length > 0 && write && <p className="muted small">{tx(T.locked)}</p>}
      </section>
    </article>
  );
}
