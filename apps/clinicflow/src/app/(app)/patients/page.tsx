"use client";
import { Badge, Button, Empty, Field, Modal, PageHead, Skeleton, useHotkeys, useToast, type PluralTx, type TxObj } from "@orom/saas-kit";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { db, exportPatients, friendlyText, fullName, initialsOf, laneColor, LANES, STATUS_TONE, useClinic, useClinicFormat, type Appointment, type Invoice, type Note, type Patient } from "@/lib/data";
import { IconBack, IconCalendar, IconDownload, IconEdit, IconLock, IconPlus, IconSearch } from "@/lib/icons";
import { InvoiceBadge } from "@/lib/InvoiceBadge";
import { fmtDay } from "@/lib/time";
import { noteText } from "@/lib/words";

const W = {
  title: { en: "Patients", fr: "Patients", ar: "المرضى", da: "المرضى" },
  export: { en: "Export", fr: "Exporter", ar: "تصدير", da: "صدّر" },
  add: { en: "Add patient", fr: "Ajouter un patient", ar: "إضافة مريض", da: "زيد مريض" },
  exported: { en: "Patients exported as CSV", fr: "Patients exportés en CSV", ar: "تم تصدير المرضى بصيغة CSV", da: "المرضى تصدّرو ب CSV" },
  exportFailed: { en: "The export failed. Try again.", fr: "L’export a échoué. Réessayez.", ar: "فشل التصدير. حاول مرة أخرى.", da: "التصدير ما نجحش. عاود جرّب." },
  list: { en: "Patient list", fr: "Liste des patients", ar: "قائمة المرضى", da: "لائحة المرضى" },
  search: { en: "Search patients", fr: "Chercher un patient", ar: "ابحث عن مريض", da: "قلّب على مريض" },
  searchPh: { en: "Search by name, email or phone", fr: "Nom, e-mail ou téléphone", ar: "ابحث بالاسم أو البريد أو الهاتف", da: "قلّب بالسمية، الإيميل ولا التيليفون" },
  none: { en: "No patients found", fr: "Aucun patient trouvé", ar: "لم يُعثر على مرضى", da: "ما لقينا حتى مريض" },
  noneBody: { en: "Try a different spelling, or add the patient.", fr: "Essayez une autre orthographe, ou ajoutez le patient.", ar: "جرّب تهجئة أخرى، أو أضف المريض.", da: "جرّب كتابة أخرى، ولا زيد المريض." },
  file: { en: "Patient file", fr: "Dossier patient", ar: "ملف المريض", da: "الملف ديال المريض" },
  select: { en: "Select a patient", fr: "Choisissez un patient", ar: "اختر مريضًا", da: "ختار شي مريض" },
  selectBody: { en: "Their visits, notes and invoices, in one file.", fr: "Ses visites, ses notes et ses factures, dans un seul dossier.", ar: "زياراته وملاحظاته وفواتيره في ملف واحد.", da: "الزيارات والملاحظات والفاكتورات ديالو ف ملف واحد." },
  edit: { en: "Edit patient", fr: "Modifier le patient", ar: "تعديل بيانات المريض", da: "بدّل المعلومات ديال المريض" },
  cancel: { en: "Cancel", fr: "Annuler", ar: "إلغاء", da: "لغي" },
  saveChanges: { en: "Save changes", fr: "Enregistrer", ar: "حفظ التغييرات", da: "سجّل التبديلات" },
  first: { en: "First name", fr: "Prénom", ar: "الاسم", da: "السمية" },
  last: { en: "Last name", fr: "Nom", ar: "اسم العائلة", da: "الكنية" },
  email: { en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" },
  phone: { en: "Phone", fr: "Téléphone", ar: "الهاتف", da: "التيليفون" },
  dob: { en: "Date of birth", fr: "Date de naissance", ar: "تاريخ الميلاد", da: "تاريخ الزيادة" },
  badEmail: { en: "Check the email address format.", fr: "Vérifiez le format de l’adresse e-mail.", ar: "تحقق من صيغة البريد الإلكتروني.", da: "شوف واش الإيميل مكتوب مزيان." },
  saved: { en: "Patient details saved", fr: "Fiche patient enregistrée", ar: "حُفظت بيانات المريض", da: "تسجلو المعلومات ديال المريض" },
  added: { en: "Patient added", fr: "Patient ajouté", ar: "أُضيف المريض", da: "تزاد المريض" },
  all: { en: "All patients", fr: "Tous les patients", ar: "كل المرضى", da: "كاع المرضى" },
  age: { en: "{n} years old", fr: "{n} ans", ar: "{n} سنة", da: "{n} عام" },
  book: { en: "Book", fr: "Réserver", ar: "احجز", da: "حجز" },
  editShort: { en: "Edit", fr: "Modifier", ar: "تعديل", da: "بدّل" },
  visitsDone: { en: "Visits", fr: "Visites", ar: "الزيارات", da: "الزيارات" },
  upcoming: { en: "Upcoming", fr: "À venir", ar: "القادمة", da: "الجايين" },
  unpaid: { en: "Unpaid", fr: "Impayé", ar: "غير مدفوع", da: "ما تخلّصش" },
  next: { en: "Next visit", fr: "Prochaine visite", ar: "الزيارة القادمة", da: "الزيارة الجاية" },
  noNext: { en: "No upcoming appointment.", fr: "Aucun rendez-vous à venir.", ar: "لا موعد قادم.", da: "ما كاين حتى موعد جاي." },
  bookOne: { en: "Book one now", fr: "En réserver un", ar: "احجز واحدًا الآن", da: "حجز واحد دابا" },
  tabs: { en: "Patient file", fr: "Dossier patient", ar: "ملف المريض", da: "الملف ديال المريض" },
  tVisits: { en: "Visits", fr: "Visites", ar: "الزيارات", da: "الزيارات" },
  tNotes: { en: "Notes", fr: "Notes", ar: "الملاحظات", da: "الملاحظات" },
  tInvoices: { en: "Invoices", fr: "Factures", ar: "الفواتير", da: "الفاكتورات" },
  pastVisits: { en: "Past visits", fr: "Visites passées", ar: "الزيارات السابقة", da: "الزيارات اللي فاتو" },
  noPast: { en: "No past visits.", fr: "Aucune visite passée.", ar: "لا زيارات سابقة.", da: "ما كاين حتى زيارة فاتت." },
  at: { en: "{day} at {time}", fr: "{day} à {time}", ar: "{day} الساعة {time}", da: "{day} مع {time}" },
  withWho: { en: "{svc} with {who}", fr: "{svc} avec {who}", ar: "{svc} مع {who}", da: "{svc} مع {who}" },
  hidden: { en: "Hidden for the front desk role. The database did not return these notes to you.", fr: "Masquées pour le rôle accueil. La base de données ne vous a pas renvoyé ces notes.", ar: "مخفية عن دور الاستقبال. لم تُرسل قاعدة البيانات هذه الملاحظات إليك.", da: "مخبّيين على دور الاستقبال. قاعدة البيانات ما صيفطاتش ليك هاد الملاحظات." },
  privateLine: { en: "Private clinical notes: visible to the owner and practitioners only", fr: "Notes cliniques privées : visibles du titulaire et des praticiens uniquement", ar: "ملاحظات سريرية خاصة: يراها المالك والمعالجون فقط", da: "ملاحظات طبية خاصة: كيشوفهم غير مول العيادة والمعالجين" },
  noNotes: { en: "No clinical notes yet.", fr: "Aucune note clinique pour l’instant.", ar: "لا ملاحظات سريرية بعد.", da: "مازال ما كاين حتى ملاحظة طبية." },
  noteBy: { en: "{day} · {who}", fr: "{day} · {who}", ar: "{day} · {who}", da: "{day} · {who}" },
  noInvoices: { en: "No invoices.", fr: "Aucune facture.", ar: "لا فواتير.", da: "ما كاين حتى فاكتورة." },
  owed: { en: "{sum} still owed", fr: "{sum} restent dus", ar: "{sum} ما زالت مستحقة", da: "{sum} باقيين ما تخلّصوش" },
} satisfies Record<string, TxObj>;

const COUNT: PluralTx = {
  en: { one: "{n} patient on file", other: "{n} patients on file" },
  fr: { one: "{n} patient au dossier", other: "{n} patients au dossier" },
  ar: { zero: "لا مرضى في السجل", one: "مريض واحد في السجل", two: "مريضان في السجل", few: "{n} مرضى في السجل", other: "{n} مريضًا في السجل" },
  da: { zero: "حتى مريض ف الملفات", one: "مريض واحد ف الملفات", two: "جوج مرضى ف الملفات", few: "{n} مرضى ف الملفات", other: "{n} مريض ف الملفات" },
};

export default function PatientsPage() {
  return <Suspense fallback={null}><Patients /></Suspense>;
}

/** A soft avatar tint per patient, picked from the lane palette by name so it never changes. */
const tint = (p: Pick<Patient, "first_name" | "last_name">) => LANES[[...`${p.first_name}${p.last_name}`].reduce((s, c) => s + c.charCodeAt(0), 0) % LANES.length];

function Patients() {
  const { clinic } = useClinic();
  const f = useClinicFormat();
  const { tx, plural, lang } = f;
  const toast = useToast();
  const router = useRouter();
  const params = useSearchParams();
  const selected = params.get("p");
  const [list, setList] = useState<Patient[] | null>(null);
  const [q, setQ] = useState("");
  const [adding, setAdding] = useState<Partial<Patient> | null>(null);
  const [saving, setSaving] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (params.get("new") !== "1") return;
    setAdding({});
    router.replace(selected ? `/patients?p=${selected}` : "/patients");
  }, [params, router, selected]);
  useHotkeys([
    { keys: "c", label: W.add, group: W.title, run: () => setAdding({}) },
    { keys: "f", label: W.search, group: W.title, run: () => searchRef.current?.focus() },
  ]);

  const load = useCallback(async () => {
    const { data } = await db().from("cf_patients").select("*").order("last_name");
    setList((data as Patient[]) ?? []);
  }, []);
  useEffect(() => { if (clinic) load(); }, [clinic, load]);

  const groups = useMemo(() => {
    const s = q.trim().toLowerCase();
    const rows = (list ?? []).filter((p) => !s || `${p.first_name} ${p.last_name} ${p.email ?? ""} ${p.phone ?? ""}`.toLowerCase().includes(s));
    const out = new Map<string, Patient[]>();
    for (const p of rows) {
      const k = (p.last_name[0] ?? "#").toLocaleUpperCase();
      out.set(k, [...(out.get(k) ?? []), p]);
    }
    return [...out.entries()];
  }, [list, q]);
  const current = list?.find((p) => p.id === selected) ?? null;

  async function add() {
    if (!clinic || !adding?.first_name?.trim() || !adding.last_name?.trim()) return;
    setSaving(true);
    const row = {
      first_name: adding.first_name.trim(), last_name: adding.last_name.trim(),
      email: adding.email?.trim() || null, phone: adding.phone?.trim() || null, date_of_birth: adding.date_of_birth || null,
    };
    const { data, error } = adding.id
      ? await db().from("cf_patients").update(row).eq("id", adding.id).select("id").single()
      : await db().from("cf_patients").insert({ ...row, clinic_id: clinic.id }).select("id").single();
    setSaving(false);
    if (error || !data) return toast(error?.code === "23514" ? W.badEmail : friendlyText(error, lang), "bad");
    const edited = !!adding.id;
    setAdding(null);
    await load();
    router.push(`/patients?p=${data.id}`);
    toast(edited ? W.saved : W.added, "good");
  }

  return (
    <>
      <PageHead title={W.title} sub={list ? plural(list.length, COUNT) : undefined}
        actions={<>
          <Button onClick={async () => { const ok = await exportPatients(lang); toast(ok ? W.exported : W.exportFailed, ok ? "good" : "bad"); }}><IconDownload />{tx(W.export)}</Button>
          <Button variant="primary" onClick={() => setAdding({})}><IconPlus />{tx(W.add)}</Button>
        </>} />
      <div className="split" data-open={selected ? "" : undefined}>
        <section className="k-panel list-panel" aria-label={tx(W.list)}>
          <div className="search">
            <IconSearch />
            <label className="sr-only" htmlFor="q">{tx(W.search)}</label>
            <input id="q" ref={searchRef} placeholder={tx(W.searchPh)} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => { if (e.key === "Escape") { setQ(""); e.currentTarget.blur(); } }} />
          </div>
          {!list ? <div className="pad stack"><Skeleton h={44} /><Skeleton h={44} /><Skeleton h={44} /></div> : groups.length === 0 ? (
            <Empty title={W.none} body={tx(W.noneBody)} />
          ) : (
            <div className="plist">
              {groups.map(([letter, rows]) => (
                <section key={letter} className="plist-group" aria-label={letter}>
                  <h3 className="plist-letter" aria-hidden>{letter}</h3>
                  <ul>
                    {rows.map((p) => (
                      <li key={p.id}>
                        <Link href={`/patients?p=${p.id}`} aria-current={p.id === selected ? "true" : undefined}>
                          <span className="pav" style={{ ["--c" as string]: tint(p) }} aria-hidden>{initialsOf(p)}</span>
                          <span className="plist-text"><strong>{p.last_name}, {p.first_name}</strong><small dir="ltr">{p.phone ?? p.email}</small></span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          )}
        </section>
        <section className="k-panel detail-panel" aria-label={tx(W.file)}>
          {current ? <PatientRecord key={current.id} p={current} onEdit={() => setAdding({ ...current })} /> : <Empty title={W.select} body={tx(W.selectBody)} />}
        </section>
      </div>

      <Modal open={!!adding} onClose={() => !saving && setAdding(null)} title={adding?.id ? W.edit : W.add}
        footer={<><Button variant="ghost" onClick={() => setAdding(null)}>{tx(W.cancel)}</Button><Button variant="primary" busy={saving} onClick={add} disabled={!adding?.first_name?.trim() || !adding?.last_name?.trim()}>{tx(adding?.id ? W.saveChanges : W.add)}</Button></>}>
        <div className="form-row">
          <Field label={W.first}><input className="k-input" maxLength={80} value={adding?.first_name ?? ""} onChange={(e) => setAdding((a) => ({ ...a, first_name: e.target.value }))} /></Field>
          <Field label={W.last}><input className="k-input" maxLength={80} value={adding?.last_name ?? ""} onChange={(e) => setAdding((a) => ({ ...a, last_name: e.target.value }))} /></Field>
        </div>
        <div className="form-row">
          <Field label={W.email}><input className="k-input" type="email" dir="ltr" value={adding?.email ?? ""} onChange={(e) => setAdding((a) => ({ ...a, email: e.target.value }))} /></Field>
          <Field label={W.phone}><input className="k-input" type="tel" dir="ltr" value={adding?.phone ?? ""} onChange={(e) => setAdding((a) => ({ ...a, phone: e.target.value }))} /></Field>
        </div>
        <Field label={W.dob}><input className="k-input" type="date" value={adding?.date_of_birth ?? ""} onChange={(e) => setAdding((a) => ({ ...a, date_of_birth: e.target.value }))} /></Field>
      </Modal>
    </>
  );
}

type Tab = "visits" | "notes" | "invoices";

function PatientRecord({ p, onEdit }: { p: Patient; onEdit: () => void }) {
  const { role, members, services } = useClinic();
  const f = useClinicFormat();
  const { tx, lang, locale } = f;
  const [appts, setAppts] = useState<Appointment[] | null>(null);
  const [notes, setNotes] = useState<Note[] | null>(null);
  const [invoices, setInvoices] = useState<Invoice[] | null>(null);
  const [tab, setTab] = useState<Tab>("visits");
  const tabRefs = useRef<Partial<Record<Tab, HTMLButtonElement | null>>>({});
  const clinician = role === "owner" || role === "practitioner";

  useEffect(() => {
    db().from("cf_appointments").select("*").eq("patient_id", p.id).order("starts_at", { ascending: false }).then(({ data }) => setAppts((data as Appointment[]) ?? []));
    db().from("cf_invoices").select("*").eq("patient_id", p.id).order("issued_at", { ascending: false }).then(({ data }) => setInvoices((data as Invoice[]) ?? []));
    // Always ask the database: for front desk it returns nothing because of row-level security.
    db().from("cf_clinical_notes").select("*").eq("patient_id", p.id).order("created_at", { ascending: false }).then(({ data }) => setNotes((data as Note[]) ?? []));
  }, [p.id, role]);

  const now = Date.now();
  const upcoming = (appts ?? []).filter((a) => new Date(a.starts_at).getTime() > now && a.status !== "cancelled").reverse();
  const past = (appts ?? []).filter((a) => new Date(a.starts_at).getTime() <= now);
  const owed = (invoices ?? []).filter((i) => i.status === "sent").reduce((s, i) => s + i.total_cents, 0);
  const svc = (id: string) => f.svc(services.find((s) => s.id === id)?.name);
  const who = (id: string | null) => members.find((m) => m.id === id);
  const age = p.date_of_birth ? Math.floor((now - new Date(p.date_of_birth).getTime()) / (365.25 * 86_400_000)) : null;
  const next = upcoming[0];
  const tabs: Tab[] = ["visits", "notes", "invoices"];
  const counts: Record<Tab, number | null> = { visits: appts ? past.filter((a) => a.status === "completed").length + upcoming.length : null, notes: clinician && notes ? notes.length : null, invoices: invoices?.length ?? null };
  const label: Record<Tab, TxObj> = { visits: W.tVisits, notes: W.tNotes, invoices: W.tInvoices };

  const visitRow = (a: Appointment, withTime: boolean) => {
    const m = who(a.practitioner_id);
    return (
      <li key={a.id} style={{ ["--c" as string]: laneColor(m, members) }}>
        <span className="v-when">{withTime ? tx(W.at, { day: f.day(a.starts_at, { weekday: "short", month: "short", day: "numeric" }), time: f.time(a.starts_at) }) : f.day(a.starts_at, { month: "short", day: "numeric", year: "numeric" })}</span>
        <span className="v-what">{svc(a.service_id)}<small>{m?.name}</small></span>
        <Badge tone={STATUS_TONE[a.status]}>{f.status(a.status)}</Badge>
      </li>
    );
  };

  return (
    <article className="record">
      <Link href="/patients" className="back-link"><IconBack />{tx(W.all)}</Link>
      <header className="record-head">
        <span className="pav pav-lg" style={{ ["--c" as string]: tint(p) }} aria-hidden>{initialsOf(p)}</span>
        <div className="record-who">
          <h2>{fullName(p)}</h2>
          <p className="muted">
            {age != null && <span>{tx(W.age, { n: age })}</span>}
            {p.phone && <bdi dir="ltr">{p.phone}</bdi>}
            {p.email && <bdi dir="ltr">{p.email}</bdi>}
          </p>
        </div>
        <div className="record-actions">
          <Link href={`/schedule?new=1&patient=${p.id}`} className="k-btn k-btn-primary k-btn-sm"><IconCalendar />{tx(W.book)}</Link>
          <Button size="sm" onClick={onEdit}><IconEdit />{tx(W.editShort)}</Button>
        </div>
      </header>

      <div className="record-stats">
        <div><b>{appts ? f.num(past.filter((a) => a.status === "completed").length) : "–"}</b><span>{tx(W.visitsDone)}</span></div>
        <div><b>{appts ? f.num(upcoming.length) : "–"}</b><span>{tx(W.upcoming)}</span></div>
        <div data-alert={owed > 0 || undefined}><b>{invoices ? f.cents(owed) : "–"}</b><span>{tx(W.unpaid)}</span></div>
      </div>

      <div className="record-next" style={{ ["--c" as string]: laneColor(next ? who(next.practitioner_id) : undefined, members) }}>
        <span className="record-next-label">{tx(W.next)}</span>
        {next ? (
          <Link href={`/schedule?a=${next.id}`} className="record-next-body">
            <b>{f.day(next.starts_at, { weekday: "long", month: "long", day: "numeric" })} · {f.time(next.starts_at)}</b>
            <small>{tx(W.withWho, { svc: svc(next.service_id), who: who(next.practitioner_id)?.name ?? "" })}</small>
          </Link>
        ) : appts ? <span className="record-next-body muted">{tx(W.noNext)} <Link href={`/schedule?new=1&patient=${p.id}`}>{tx(W.bookOne)}</Link></span> : <Skeleton h={20} w={200} />}
      </div>

      <div className="file-tabs" role="tablist" aria-label={tx(W.tabs)}>
        {tabs.map((t, i) => (
          <button
            key={t} ref={(el) => { tabRefs.current[t] = el; }} type="button" role="tab" id={`tab-${t}`} aria-selected={tab === t} aria-controls={tab === t ? `panel-${t}` : undefined} tabIndex={tab === t ? 0 : -1}
            onClick={() => setTab(t)}
            onKeyDown={(e) => {
              const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
              if (!d) return;
              const j = (i + (f.rtl ? -d : d) + tabs.length) % tabs.length;
              setTab(tabs[j]); tabRefs.current[tabs[j]]?.focus();
            }}
          >
            {tx(label[t])}
            {t === "notes" && !clinician ? <span className="tab-lock" aria-hidden><IconLock /></span> : counts[t] != null && <span className="tab-count">{f.num(counts[t]!)}</span>}
          </button>
        ))}
      </div>

      <div className="file-panel" role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
        {tab === "visits" && (
          <>
            {upcoming.length > 0 && (
              <section>
                <h3>{tx(W.upcoming)}</h3>
                <ul className="visits">{upcoming.map((a) => visitRow(a, true))}</ul>
              </section>
            )}
            <section>
              <h3>{tx(W.pastVisits)}</h3>
              {!appts ? <Skeleton h={60} /> : past.length ? <ul className="visits">{past.slice(0, 12).map((a) => visitRow(a, false))}</ul> : <p className="muted">{tx(W.noPast)}</p>}
            </section>
          </>
        )}
        {tab === "notes" && (!clinician ? (
          <p className="locked locked-lg"><span className="locked-icon"><IconLock /></span><span>{tx(W.hidden)}</span></p>
        ) : (
          <section>
            <p className="private-line"><IconLock />{tx(W.privateLine)}</p>
            {!notes ? <Skeleton h={60} /> : notes.length ? (
              <ul className="notes">{notes.map((n) => {
                const m = who(n.author_id);
                return <li key={n.id} style={{ ["--c" as string]: laneColor(m, members) }}><p>{noteText(n.body, lang)}</p><time>{tx(W.noteBy, { day: f.day(n.created_at, { month: "short", day: "numeric", year: "numeric" }), who: m?.name ?? "" })}</time></li>;
              })}</ul>
            ) : <p className="muted">{tx(W.noNotes)}</p>}
          </section>
        ))}
        {tab === "invoices" && (
          <section>
            {owed > 0 && <p className="owed-line">{tx(W.owed, { sum: f.cents(owed) })}</p>}
            {!invoices ? <Skeleton h={60} /> : invoices.length ? (
              <ul className="visits inv-visits">{invoices.map((i) => (
                <li key={i.id}>
                  <Link href={`/invoices?i=${i.id}`} className="v-when"><bdi dir="ltr">{i.number}</bdi></Link>
                  <span className="v-what">{fmtDay(i.issued_at, locale)}<small className="tnum">{f.cents(i.total_cents)}</small></span>
                  <InvoiceBadge i={i} />
                </li>
              ))}</ul>
            ) : <p className="muted">{tx(W.noInvoices)}</p>}
          </section>
        )}
      </div>
    </article>
  );
}
