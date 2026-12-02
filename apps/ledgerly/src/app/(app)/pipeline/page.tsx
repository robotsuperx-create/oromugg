"use client";
import { Button, Field, kitText, Modal, PageHead, Skeleton, txAll, useHotkeys, useI18n, useToast } from "@orom/saas-kit";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { canWrite, changed, db, friendlyError, markDone, STAGES, useLedger, type Deal, type Stage } from "@/lib/data";
import { t, useFmt } from "@/lib/fmt";
import { IconPlus } from "@/lib/icons";
import { Money } from "@/lib/ui";
import { N, W } from "@/lib/words";

type Draft = Partial<Deal> & { stage: Stage };

const T = {
  open: { en: "Open", fr: "En cours", ar: "مفتوحة", da: "مفتوحين" },
  weighted: { en: "Weighted by stage", fr: "Pondéré par étape", ar: "مرجّحة حسب المرحلة", da: "محسوبة على حساب المرحلة" },
  wonQuarter: { en: "Won", fr: "Gagné", ar: "رابحة", da: "ربحناهم" },
  stageAria: { en: "{stage}, {deals}", fr: "{stage}, {deals}", ar: "{stage}، {deals}", da: "{stage}، {deals}" },
  odds: { en: "{pct} likely", fr: "probabilité {pct}", ar: "احتمال {pct}", da: "احتمال {pct}" },
  editX: { en: "Edit {title}", fr: "Modifier {title}", ar: "تعديل {title}", da: "بدّل {title}" },
  close: { en: "Close {date}", fr: "Clôture {date}", ar: "الإغلاق {date}", da: "تتسدّ {date}" },
  moveX: { en: "Move {title} to stage", fr: "Déplacer {title} vers l’étape", ar: "نقل {title} إلى مرحلة", da: "حرّك {title} لشي مرحلة" },
  drop: { en: "Drop a deal here", fr: "Déposez une affaire ici", ar: "أفلت صفقة هنا", da: "حطّ صفقة هنا" },
  none: { en: "No deals", fr: "Aucune affaire", ar: "لا صفقات", da: "ما كاين حتى صفقة" },
  addLead: { en: "Add a lead", fr: "Ajouter une piste", ar: "إضافة فرصة", da: "زيد فرصة" },
  hintWrite: { en: "Drag cards between stages, or use the stage menu on each card.", fr: "Glissez les cartes d’une étape à l’autre, ou utilisez le menu de chaque carte.", ar: "اسحب البطاقات بين المراحل، أو استخدم قائمة المرحلة في كل بطاقة.", da: "جرّ الكارطات بين المراحل، ولا ستعمل اللائحة اللي فكل كارطة." },
  hintRead: { en: "You can see the pipeline. Only the owner and collaborators can change deals.", fr: "Vous pouvez consulter le pipeline. Seuls le propriétaire et les collaborateurs peuvent modifier les affaires.", ar: "يمكنك الاطلاع على الصفقات. وحدهم المالك والمتعاونون يمكنهم تعديلها.", da: "تقدر تشوف الصفقات. غير مول الحساب والمتعاونين اللي يقدرو يبدّلوها." },
  moved: { en: "{title} moved to {stage}", fr: "{title} déplacé vers « {stage} »", ar: "نُقلت «{title}» إلى «{stage}»", da: "«{title}» تحرّكات ل «{stage}»" },
  updated: { en: "Deal updated", fr: "Affaire mise à jour", ar: "حُدّثت الصفقة", da: "الصفقة تبدّلات" },
  added: { en: "Deal added", fr: "Affaire ajoutée", ar: "أُضيفت الصفقة", da: "الصفقة تزادت" },
  deleted: { en: "Deal deleted", fr: "Affaire supprimée", ar: "حُذفت الصفقة", da: "الصفقة تمسحات" },
  editDeal: { en: "Edit deal", fr: "Modifier l’affaire", ar: "تعديل الصفقة", da: "بدّل الصفقة" },
  addDeal: { en: "Add deal", fr: "Ajouter l’affaire", ar: "إضافة الصفقة", da: "زيد الصفقة" },
  title: { en: "Title", fr: "Intitulé", ar: "العنوان", da: "العنوان" },
  titlePh: { en: "Website redesign", fr: "Refonte du site", ar: "إعادة تصميم الموقع", da: "تجديد السيت" },
  value: { en: "Value ({cur})", fr: "Montant ({cur})", ar: "القيمة ({cur})", da: "القيمة ({cur})" },
  stage: { en: "Stage", fr: "Étape", ar: "المرحلة", da: "المرحلة" },
  expected: { en: "Expected close", fr: "Clôture prévue", ar: "الإغلاق المتوقع", da: "إمتى غادي تتسدّ" },
  wonTitle: { en: "Deal won. Start the project?", fr: "Affaire gagnée. Lancer le projet ?", ar: "ربحت الصفقة. هل تبدأ المشروع؟", da: "ربحتي الصفقة. نبداو المشروع؟" },
  notNow: { en: "Not now", fr: "Plus tard", ar: "ليس الآن", da: "ماشي دابا" },
  create: { en: "Create project", fr: "Créer le projet", ar: "إنشاء المشروع", da: "دير المشروع" },
  wonBody: { en: "Create a project for {client} so you can track hours and invoice them later.", fr: "Créez un projet pour {client} afin de saisir des heures et de les facturer ensuite.", ar: "أنشئ مشروعًا لـ{client} لتسجّل الساعات وتفوترها لاحقًا.", da: "دير مشروع ل {client} باش تسجّل السوايع وتفاكتوريهم من بعد." },
  rate: { en: "Hourly rate ({cur})", fr: "Taux horaire ({cur})", ar: "سعر الساعة ({cur})", da: "تمن الساعة ({cur})" },
  budget: { en: "Budget (hours)", fr: "Budget (heures)", ar: "الميزانية (ساعات)", da: "الميزانية (سوايع)" },
  budgetHint: { en: "Estimated from the deal value", fr: "Estimé à partir du montant de l’affaire", ar: "مقدّرة من قيمة الصفقة", da: "محسوبة من القيمة ديال الصفقة" },
  noClient: { en: "Add a client to this deal first, then you can start a project from it.", fr: "Ajoutez d’abord un client à cette affaire, puis lancez un projet.", ar: "أضف عميلًا إلى هذه الصفقة أولًا، ثم يمكنك بدء مشروع منها.", da: "زيد كليان لهاد الصفقة الأول، من بعد تقدر تبدا منها مشروع." },
  started: { en: "Project “{name}” started. Track time against it from the sidebar.", fr: "Projet « {name} » lancé. Saisissez du temps depuis la barre latérale.", ar: "بدأ مشروع «{name}». سجّل الوقت عليه من الشريط الجانبي.", da: "المشروع «{name}» بدا. سجّل عليه الوقت من الجنب." },
};

export default function PipelinePage() {
  return <Suspense fallback={null}><Pipeline /></Suspense>;
}

function Pipeline() {
  const { ws, clients, role } = useLedger();
  const { tx, plural, num } = useI18n();
  const f = useFmt();
  const write = canWrite(role);
  const params = useSearchParams();
  const router = useRouter();
  const toast = useToast();
  const cur = ws?.currency ?? "USD";
  const [deals, setDeals] = useState<Deal[] | null>(null);
  const [dragId, setDragId] = useState<string | null>(null);
  const [over, setOver] = useState<{ stage: Stage; before: string | null } | null>(null);
  const [edit, setEdit] = useState<Draft | null>(null);
  const [won, setWon] = useState<Deal | null>(null);

  const load = useCallback(async () => {
    const { data } = await db().from("lg_deals").select("*").order("position");
    setDeals((data as Deal[]) ?? []);
  }, []);
  useEffect(() => { if (ws) load(); }, [ws, load]);
  // Deep links from the command palette and notifications: ?new=1 or ?d=<deal id>
  useEffect(() => {
    if (!role) return;
    const isNew = params.get("new") === "1";
    const id = params.get("d");
    if (isNew) { if (write) setEdit({ stage: "lead", value_cents: 0 }); router.replace("/pipeline"); return; }
    if (id && deals) { const d = deals.find((x) => x.id === id); if (d && write) setEdit({ ...d }); router.replace("/pipeline"); }
  }, [params, deals, router, write, role]);
  useHotkeys(write ? [{ keys: "c", label: W.newDeal, group: W.pipeline, run: () => setEdit({ stage: "lead", value_cents: 0 }) }] : []);

  const cols = useMemo(() => STAGES.map((s) => {
    const list = (deals ?? []).filter((d) => d.stage === s.key).sort((a, b) => a.position - b.position);
    return { ...s, list, sum: list.reduce((x, d) => x + d.value_cents, 0) };
  }), [deals]);
  const client = (id: string | null) => clients.find((c) => c.id === id)?.name;

  async function move(id: string, stage: Stage, before: string | null) {
    const d = deals?.find((x) => x.id === id);
    if (!d) return;
    const target = (deals ?? []).filter((x) => x.stage === stage && x.id !== id).sort((a, b) => a.position - b.position);
    const idx = before ? target.findIndex((x) => x.id === before) : target.length;
    const prev = target[idx - 1]?.position, next = target[idx]?.position;
    const position = prev == null && next == null ? 1 : prev == null ? next! - 1 : next == null ? prev + 1 : (prev + next) / 2;
    if (d.stage === stage && d.position === position) return;
    const before_ = deals;
    setDeals((xs) => xs?.map((x) => (x.id === id ? { ...x, stage, position } : x)) ?? null);
    const { error } = await db().from("lg_deals").update({ stage, position }).eq("id", id);
    if (error) { setDeals(before_); toast(friendlyError(error), "bad"); return; }
    if (stage !== d.stage) {
      markDone("deal");
      changed();
      const label = STAGES.find((s) => s.key === stage)!.label;
      toast(txAll((l) => t(T.moved, l, { title: d.title, stage: t(label, l) })), "good");
      if (stage === "won") setWon({ ...d, stage });
    }
  }

  async function save() {
    if (!ws || !edit?.title?.trim()) return;
    const row = {
      title: edit.title.trim(), value_cents: Math.round(Number(edit.value_cents ?? 0)), client_id: edit.client_id || null,
      expected_close: edit.expected_close || null, stage: edit.stage,
    };
    const q = edit.id
      ? db().from("lg_deals").update(row).eq("id", edit.id)
      : db().from("lg_deals").insert({ ...row, workspace_id: ws.id, position: Math.max(0, ...(deals ?? []).filter((d) => d.stage === edit.stage).map((d) => d.position)) + 1 });
    const { error } = await q;
    if (error) return toast(friendlyError(error), "bad");
    toast(edit.id ? T.updated : T.added, "good");
    setEdit(null);
    load();
  }
  async function remove() {
    if (!edit?.id) return;
    const { error } = await db().from("lg_deals").delete().eq("id", edit.id);
    if (error) return toast(friendlyError(error), "bad");
    toast(T.deleted, "good");
    setEdit(null);
    load();
  }

  const openSum = cols.filter((c) => c.key !== "won" && c.key !== "lost").reduce((s, c) => s + c.sum, 0);
  const weighted = cols.reduce((s, c) => s + (c.key === "won" ? 0 : c.sum * c.odds), 0);
  const wonSum = cols.find((c) => c.key === "won")?.sum ?? 0;

  return (
    <>
      <PageHead title={W.pipeline}
        actions={write ? <Button variant="primary" onClick={() => setEdit({ stage: "lead", value_cents: 0 })}><IconPlus />{tx(W.newDeal)}</Button> : undefined} />
      {deals && (
        <dl className="sum-row">
          <div><dt>{tx(T.open)}</dt><dd><Money cents={openSum} cur={cur} /></dd></div>
          <div><dt>{tx(T.weighted)}</dt><dd><Money cents={weighted} cur={cur} /></dd></div>
          <div><dt>{tx(T.wonQuarter)}</dt><dd><Money cents={wonSum} cur={cur} /></dd></div>
        </dl>
      )}
      {!deals ? <Skeleton h={420} /> : (
        <div className="board-wrap">
          <div className="board" onDragEnd={() => { setDragId(null); setOver(null); }}>
            {cols.map((c) => (
              <section
                key={c.key} className="col" data-stage={c.key} data-over={over?.stage === c.key || undefined} aria-label={tx(T.stageAria, { stage: tx(c.label), deals: plural(c.list.length, N.deals) })}
                onDragOver={(e) => { if (!dragId) return; e.preventDefault(); if (over?.stage !== c.key || (e.target as HTMLElement).classList.contains("col-list")) setOver({ stage: c.key, before: over?.stage === c.key ? over.before : null }); }}
                onDrop={(e) => { e.preventDefault(); if (dragId) move(dragId, c.key, over?.before ?? null); setDragId(null); setOver(null); }}
              >
                <header className="col-head">
                  <h2>{tx(c.label)}<span className="col-n">{num(c.list.length)}</span></h2>
                  <Money cents={c.sum} cur={cur} compact className="col-sum" />
                  {c.key !== "won" && c.key !== "lost" && <small className="col-odds">{tx(T.odds, { pct: f.num(c.odds, { style: "percent" }) })}</small>}
                </header>
                <ol className="col-list">
                  {c.list.map((d) => (
                    <li
                      key={d.id} className="deal" draggable={write} data-dragging={dragId === d.id || undefined}
                      data-drop-before={over?.stage === c.key && over.before === d.id && dragId !== d.id || undefined}
                      onDragStart={(e) => { if (!write) return; setDragId(d.id); e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", d.id); }}
                      onDragOver={(e) => { if (!dragId) return; e.preventDefault(); e.stopPropagation(); const r = (e.currentTarget as HTMLElement).getBoundingClientRect(); const after = e.clientY > r.top + r.height / 2; const i = c.list.findIndex((x) => x.id === d.id); setOver({ stage: c.key, before: after ? c.list[i + 1]?.id ?? null : d.id }); }}
                    >
                      <button className="deal-open" onClick={() => write && setEdit({ ...d })} aria-label={write ? tx(T.editX, { title: d.title }) : d.title} aria-disabled={!write || undefined}>
                        <strong>{d.title}</strong>
                        <span className="deal-client"><bdi>{client(d.client_id) ?? tx(W.noClientYet)}</bdi></span>
                        <span className="deal-foot">
                          <b className="num">{f.money(d.value_cents, cur)}</b>
                          {d.expected_close && <span>{tx(T.close, { date: f.day(d.expected_close) })}</span>}
                        </span>
                      </button>
                      {write && (
                        <label className="deal-move">
                          <span className="sr-only">{tx(T.moveX, { title: d.title })}</span>
                          <select value={d.stage} onChange={(e) => move(d.id, e.target.value as Stage, null)}>
                            {STAGES.map((s) => <option key={s.key} value={s.key}>{tx(s.label)}</option>)}
                          </select>
                        </label>
                      )}
                    </li>
                  ))}
                  {c.list.length === 0 && <li className="col-empty">{tx(write ? T.drop : T.none)}</li>}
                </ol>
                {write && c.key === "lead" && <button className="col-add" onClick={() => setEdit({ stage: "lead", value_cents: 0 })}><IconPlus />{tx(T.addLead)}</button>}
              </section>
            ))}
          </div>
        </div>
      )}
      <p className="hint">{tx(write ? T.hintWrite : T.hintRead)}</p>

      <Modal open={!!edit} onClose={() => setEdit(null)} title={edit?.id ? T.editDeal : W.newDeal}
        footer={<>
          {edit?.id && <Button variant="danger" onClick={remove}>{tx(W.delete)}</Button>}
          <span style={{ flex: 1 }} />
          <Button variant="ghost" onClick={() => setEdit(null)}>{tx(kitText.cancel)}</Button>
          <Button variant="primary" onClick={save} disabled={!edit?.title?.trim()}>{tx(edit?.id ? W.save : T.addDeal)}</Button>
        </>}>
        <Field label={T.title}><input className="k-input" maxLength={160} value={edit?.title ?? ""} onChange={(e) => setEdit((x) => x && { ...x, title: e.target.value })} placeholder={tx(T.titlePh)} /></Field>
        <div className="form-row">
          <Field label={W.client}>
            <select className="k-select" value={edit?.client_id ?? ""} onChange={(e) => setEdit((x) => x && { ...x, client_id: e.target.value || null })}>
              <option value="">{tx(W.noClientYet)}</option>
              {clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </Field>
          <Field label={txAll((l) => t(T.value, l, { cur }))}>
            <input className="k-input" type="number" dir="ltr" min={0} step={100} value={edit ? Math.round((edit.value_cents ?? 0) / 100) : 0} onChange={(e) => setEdit((x) => x && { ...x, value_cents: Math.max(0, Number(e.target.value)) * 100 })} />
          </Field>
        </div>
        <div className="form-row">
          <Field label={T.stage}>
            <select className="k-select" value={edit?.stage ?? "lead"} onChange={(e) => setEdit((x) => x && { ...x, stage: e.target.value as Stage })}>
              {STAGES.map((s) => <option key={s.key} value={s.key}>{tx(s.label)}</option>)}
            </select>
          </Field>
          <Field label={T.expected}><input className="k-input" type="date" value={edit?.expected_close ?? ""} onChange={(e) => setEdit((x) => x && { ...x, expected_close: e.target.value })} /></Field>
        </div>
      </Modal>

      {won && <WonModal deal={won} onClose={() => setWon(null)} />}
    </>
  );
}

function WonModal({ deal, onClose }: { deal: Deal; onClose: () => void }) {
  const { ws, clients } = useLedger();
  const { tx } = useI18n();
  const toast = useToast();
  const [rate, setRate] = useState(Math.round((ws?.default_rate_cents ?? 9500) / 100));
  const [budget, setBudget] = useState(Math.max(1, Math.round(deal.value_cents / (ws?.default_rate_cents ?? 9500))));
  const [busy, setBusy] = useState(false);
  const client = clients.find((c) => c.id === deal.client_id);
  const cur = ws?.currency ?? "USD";
  async function create() {
    if (!ws || !deal.client_id) return;
    setBusy(true);
    const { error } = await db().from("lg_projects").insert({ workspace_id: ws.id, client_id: deal.client_id, name: deal.title, status: "active", hourly_rate_cents: rate * 100, budget_hours: budget });
    setBusy(false);
    if (error) return toast(friendlyError(error), "bad");
    window.dispatchEvent(new Event("ledgerly:projects"));
    toast(txAll((l) => t(T.started, l, { name: deal.title })), "good");
    onClose();
  }
  return (
    <Modal open onClose={onClose} title={T.wonTitle}
      footer={<><Button variant="ghost" onClick={onClose}>{tx(T.notNow)}</Button><Button variant="primary" busy={busy} disabled={!deal.client_id} onClick={create}>{tx(T.create)}</Button></>}>
      {deal.client_id ? (
        <>
          <p>{tx(T.wonBody, { client: client?.name ?? "" })}</p>
          <div className="form-row">
            <Field label={txAll((l) => t(T.rate, l, { cur }))}><input className="k-input" type="number" dir="ltr" min={0} value={rate} onChange={(e) => setRate(Math.max(0, Number(e.target.value)))} /></Field>
            <Field label={T.budget} hint={tx(T.budgetHint)}><input className="k-input" type="number" dir="ltr" min={1} value={budget} onChange={(e) => setBudget(Math.max(1, Number(e.target.value)))} /></Field>
          </div>
        </>
      ) : <p>{tx(T.noClient)}</p>}
    </Modal>
  );
}
