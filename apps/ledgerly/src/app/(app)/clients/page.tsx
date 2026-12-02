"use client";
import { Button, Empty, Field, kitText, Modal, PageHead, Skeleton, useHotkeys, useI18n, useToast } from "@orom/saas-kit";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { canWrite, changed, db, exportClients, friendlyError, isOverdue, STAGES, useLedger, type Client, type Deal, type Invoice, type Project } from "@/lib/data";
import { useFmt } from "@/lib/fmt";
import { IconBack, IconDownload, IconEdit, IconPlus, IconSearch } from "@/lib/icons";
import { country } from "@/lib/sample";
import { Money, Qty, StatusTag } from "@/lib/ui";
import { N, PROJECT_WORD, W } from "@/lib/words";

export default function ClientsPage() {
  return <Suspense fallback={null}><Clients /></Suspense>;
}

type All = { invoices: Invoice[]; projects: Project[]; deals: Deal[] };

const T = {
  sub: { en: "Ranked by what they have been billed", fr: "Classés selon le montant facturé", ar: "مرتّبون حسب ما فُوتر لهم", da: "مرتّبين على حساب شحال تفاكتورا ليهم" },
  list: { en: "Client list", fr: "Liste des clients", ar: "قائمة العملاء", da: "لائحة الكليان" },
  search: { en: "Search clients", fr: "Rechercher un client", ar: "ابحث عن عميل", da: "قلّب على كليان" },
  billed: { en: "Billed", fr: "Facturé", ar: "مفوتر", da: "تفاكتورا" },
  open: { en: "{amount} open", fr: "{amount} ouverts", ar: "{amount} مفتوحة", da: "{amount} مفتوحة" },
  noContact: { en: "No contact yet", fr: "Pas encore de contact", ar: "لا جهة اتصال بعد", da: "ما زال ما كاين حتى شخص" },
  notFound: { en: "No clients found", fr: "Aucun client trouvé", ar: "لم يُعثر على عملاء", da: "ما لقينا حتى كليان" },
  notFoundBody: { en: "Try another name, or add the client.", fr: "Essayez un autre nom, ou ajoutez le client.", ar: "جرّب اسمًا آخر، أو أضف العميل.", da: "جرّب سمية أخرى، ولا زيد الكليان." },
  noClients: { en: "No clients yet", fr: "Pas encore de clients", ar: "لا عملاء بعد", da: "ما زال ما عندك كليان" },
  noClientsBody: { en: "Add the first one to start a project or an invoice.", fr: "Ajoutez le premier pour lancer un projet ou une facture.", ar: "أضف أول عميل لتبدأ مشروعًا أو فاتورة.", da: "زيد الأول باش تبدا مشروع ولا فاكتورة." },
  detail: { en: "Client", fr: "Client", ar: "العميل", da: "الكليان" },
  select: { en: "Select a client", fr: "Choisissez un client", ar: "اختر عميلًا", da: "ختار كليان" },
  selectBody: { en: "See their projects, deals and invoices in one place.", fr: "Retrouvez ses projets, affaires et factures au même endroit.", ar: "اطّلع على مشاريعه وصفقاته وفواتيره في مكان واحد.", da: "شوف المشاريع والصفقات والفاكتورات ديالو فبلاصة وحدة." },
  editClient: { en: "Edit client", fr: "Modifier le client", ar: "تعديل العميل", da: "بدّل الكليان" },
  company: { en: "Company name", fr: "Nom de l’entreprise", ar: "اسم الشركة", da: "سمية الشركة" },
  contact: { en: "Contact person", fr: "Personne à contacter", ar: "الشخص المسؤول", da: "الشخص اللي نتواصلو معاه" },
  email: { en: "Billing email", fr: "E-mail de facturation", ar: "بريد الفوترة", da: "الإيميل ديال الفاكتورات" },
  country: { en: "Country", fr: "Pays", ar: "البلد", da: "البلاد" },
  checkEmail: { en: "Check the email address format.", fr: "Vérifiez le format de l’adresse e-mail.", ar: "تحقّق من صيغة البريد الإلكتروني.", da: "راجع الإيميل واش مكتوب مزيان." },
  saved: { en: "Client details saved", fr: "Coordonnées du client enregistrées", ar: "حُفظت بيانات العميل", da: "المعلومات ديال الكليان تسجّلات" },
  added: { en: "Client added", fr: "Client ajouté", ar: "أُضيف العميل", da: "الكليان تزاد" },
  paidToDate: { en: "Paid to date", fr: "Payé à ce jour", ar: "المدفوع حتى الآن", da: "اللي خلّص لحد دابا" },
  outstanding: { en: "Outstanding", fr: "Reste dû", ar: "المستحق", da: "اللي باقي" },
  avg: { en: "Average time to pay", fr: "Délai moyen de paiement", ar: "متوسط مدة الدفع", da: "شحال كيطوّل باش يخلّص" },
  projects: { en: "Projects", fr: "Projets", ar: "المشاريع", da: "المشاريع" },
  noProjects: { en: "No projects.", fr: "Aucun projet.", ar: "لا مشاريع.", da: "ما كاين حتى مشروع." },
  deals: { en: "Open deals", fr: "Affaires en cours", ar: "الصفقات المفتوحة", da: "الصفقات المفتوحة" },
  noDeals: { en: "No open deals.", fr: "Aucune affaire en cours.", ar: "لا صفقات مفتوحة.", da: "ما كاين حتى صفقة مفتوحة." },
  noInvoices: { en: "No invoices.", fr: "Aucune facture.", ar: "لا فواتير.", da: "ما كاين حتى فاكتورة." },
  invoice: { en: "Invoice", fr: "Facturer", ar: "فوترة", da: "فاكتوري" },
  since: { en: "Client since {date}", fr: "Client depuis le {date}", ar: "عميل منذ {date}", da: "كليان من {date}" },
  daysUnit: { en: "days", fr: "jours", ar: "يومًا", da: "يوم" },
};

function Clients() {
  const { ws, clients, reloadClients, role } = useLedger();
  const { tx, lang, plural } = useI18n();
  const f = useFmt();
  const write = canWrite(role);
  const toast = useToast();
  const router = useRouter();
  const params = useSearchParams();
  const selected = params.get("c");
  const cur = ws?.currency ?? "USD";
  const [all, setAll] = useState<All | null>(null);
  const [adding, setAdding] = useState<Partial<Client> | null>(null);
  const [saving, setSaving] = useState(false);
  const [q, setQ] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (params.get("new") !== "1" || !role) return;
    if (write) setAdding({});
    router.replace(selected ? `/clients?c=${selected}` : "/clients");
  }, [params, router, selected, write, role]);
  useHotkeys([
    ...(write ? [{ keys: "c", label: W.addClient, group: W.clients, run: () => setAdding({}) }] : []),
    { keys: "f", label: T.search, group: W.clients, run: () => searchRef.current?.focus() },
  ]);

  useEffect(() => {
    if (!ws) return;
    Promise.all([
      db().from("lg_invoices").select("*").order("issued_at", { ascending: false }),
      db().from("lg_projects").select("*"),
      db().from("lg_deals").select("*"),
    ]).then(([i, p, d]) => setAll({ invoices: (i.data as Invoice[]) ?? [], projects: (p.data as Project[]) ?? [], deals: (d.data as Deal[]) ?? [] }));
  }, [ws, clients]);

  const per = useMemo(() => {
    const m = new Map<string, { billed: number; open: number; overdue: boolean }>();
    for (const i of all?.invoices ?? []) {
      const s = m.get(i.client_id) ?? { billed: 0, open: 0, overdue: false };
      if (i.status === "paid" || i.status === "sent") s.billed += i.total_cents;
      if (i.status === "sent") s.open += i.total_cents;
      if (isOverdue(i)) s.overdue = true;
      m.set(i.client_id, s);
    }
    return m;
  }, [all]);
  const term = q.trim().toLowerCase();
  const ranked = [...clients].filter((c) => !term || `${c.name} ${c.contact_name ?? ""} ${c.email ?? ""} ${c.country ?? ""} ${country(c.country, lang)}`.toLowerCase().includes(term)).sort((a, b) => (per.get(b.id)?.billed ?? 0) - (per.get(a.id)?.billed ?? 0));
  const current = clients.find((c) => c.id === selected) ?? null;

  async function add() {
    if (!ws || !adding?.name?.trim()) return;
    setSaving(true);
    const row = { name: adding.name.trim(), contact_name: adding.contact_name?.trim() || null, email: adding.email?.trim() || null, country: adding.country?.trim() || null };
    const { data, error } = adding.id
      ? await db().from("lg_clients").update(row).eq("id", adding.id).select("id").single()
      : await db().from("lg_clients").insert({ ...row, workspace_id: ws.id }).select("id").single();
    setSaving(false);
    if (error || !data) return toast(error?.code === "23514" ? T.checkEmail : friendlyError(error), "bad");
    const edited = !!adding.id;
    setAdding(null);
    await reloadClients();
    changed();
    router.push(`/clients?c=${data.id}`);
    toast(edited ? T.saved : T.added, "good");
  }

  return (
    <>
      <PageHead title={W.clients} sub={`${plural(clients.length, N.clients)}. ${tx(T.sub)}`} actions={<>
        <Button onClick={() => { exportClients(clients, lang); toast(W.clientsExported, "good"); }}><IconDownload />{tx(W.export)}</Button>
        {write && <Button variant="primary" onClick={() => setAdding({})}><IconPlus />{tx(W.addClient)}</Button>}
      </>} />
      <div className="split" data-open={selected ? "" : undefined}>
        <section className="list-panel" aria-label={tx(T.list)}>
          <label className="list-search">
            <IconSearch />
            <span className="sr-only">{tx(T.search)}</span>
            <input ref={searchRef} value={q} onChange={(e) => setQ(e.target.value)} placeholder={tx(T.search)} onKeyDown={(e) => { if (e.key === "Escape") { setQ(""); e.currentTarget.blur(); } }} />
          </label>
          {!all ? <div className="pad stack"><Skeleton h={48} /><Skeleton h={48} /></div> : ranked.length === 0 ? (clients.length ? <Empty title={T.notFound} body={tx(T.notFoundBody)} /> : <Empty title={T.noClients} body={tx(T.noClientsBody)} />) : (
            <ul className="rowlist">
              {ranked.map((c) => {
                const s = per.get(c.id);
                return (
                  <li key={c.id}>
                    <Link href={`/clients?c=${c.id}`} aria-current={c.id === selected ? "true" : undefined}>
                      <span className="mono-av" aria-hidden>{c.name.replace(/[^\p{L}\p{N}\s]/gu, "").split(/\s+/).slice(0, 2).map((w) => w[0]).join("")}</span>
                      <span className="row-main"><strong><bdi>{c.name}</bdi></strong><small>{c.contact_name ?? c.email ?? tx(T.noContact)}</small></span>
                      <span className="row-num">
                        <b className="num">{f.money(s?.billed ?? 0, cur, { compact: true })}</b>
                        {s?.overdue ? <small className="tag tag-overdue">{tx(W.overdue)}</small> : s?.open ? <small>{tx(T.open, { amount: f.money(s.open, cur, { compact: true }) })}</small> : null}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
        <section className="detail-panel" aria-label={tx(T.detail)}>
          {current && all ? <ClientDetail c={current} all={all} write={write} onEdit={() => setAdding({ ...current })} /> : <div className="detail-empty"><Empty title={T.select} body={tx(T.selectBody)} /></div>}
        </section>
      </div>
      <Modal open={!!adding} onClose={() => !saving && setAdding(null)} title={adding?.id ? T.editClient : W.addClient}
        footer={<><Button variant="ghost" onClick={() => setAdding(null)}>{tx(kitText.cancel)}</Button><Button variant="primary" busy={saving} disabled={!adding?.name?.trim()} onClick={add}>{tx(adding?.id ? W.saveChanges : W.addClient)}</Button></>}>
        <Field label={T.company}><input className="k-input" maxLength={120} value={adding?.name ?? ""} onChange={(e) => setAdding((a) => ({ ...a, name: e.target.value }))} /></Field>
        <div className="form-row">
          <Field label={T.contact}><input className="k-input" value={adding?.contact_name ?? ""} onChange={(e) => setAdding((a) => ({ ...a, contact_name: e.target.value }))} /></Field>
          <Field label={T.email}><input className="k-input" type="email" dir="ltr" value={adding?.email ?? ""} onChange={(e) => setAdding((a) => ({ ...a, email: e.target.value }))} /></Field>
        </div>
        <Field label={T.country}><input className="k-input" value={adding?.country ?? ""} onChange={(e) => setAdding((a) => ({ ...a, country: e.target.value }))} /></Field>
      </Modal>
    </>
  );
}

function ClientDetail({ c, all, onEdit, write }: { c: Client; all: All; onEdit: () => void; write: boolean }) {
  const { ws } = useLedger();
  const { tx, lang, date } = useI18n();
  const f = useFmt();
  const cur = ws?.currency ?? "USD";
  const invoices = all.invoices.filter((i) => i.client_id === c.id);
  const projects = all.projects.filter((p) => p.client_id === c.id);
  const deals = all.deals.filter((d) => d.client_id === c.id && d.stage !== "won" && d.stage !== "lost");
  const paid = invoices.filter((i) => i.status === "paid");
  const avgDays = paid.length ? Math.round(paid.reduce((s, i) => s + (new Date(i.paid_at!).getTime() - new Date(i.issued_at + "T12:00:00").getTime()) / 86_400_000, 0) / paid.length) : null;
  const outstanding = invoices.filter((i) => i.status === "sent").reduce((s, i) => s + i.total_cents, 0);
  return (
    <article className="detail">
      <Link href="/clients" className="back-link"><IconBack />{tx(W.allClients)}</Link>
      <header className="detail-head">
        <div>
          <h2><bdi>{c.name}</bdi></h2>
          <p className="detail-meta">
            {c.contact_name && <span>{c.contact_name}</span>}
            {c.email && <bdi dir="ltr">{c.email}</bdi>}
            {c.country && <span>{country(c.country, lang)}</span>}
            <span>{tx(T.since, { date: date(c.created_at, { month: "long", year: "numeric" }) })}</span>
          </p>
        </div>
        {write && (
          <span className="detail-actions">
            <Link href={`/invoices?new=1&client=${c.id}`} className="k-btn k-btn-secondary k-btn-sm"><IconPlus />{tx(T.invoice)}</Link>
            <Button size="sm" onClick={onEdit}><IconEdit />{tx(W.edit)}</Button>
          </span>
        )}
      </header>
      <dl className="facts3">
        <div><dt>{tx(T.paidToDate)}</dt><dd><Money cents={paid.reduce((s, i) => s + i.total_cents, 0)} cur={cur} /></dd></div>
        <div data-alert={invoices.some(isOverdue) || undefined}><dt>{tx(T.outstanding)}</dt><dd><Money cents={outstanding} cur={cur} /></dd></div>
        <div><dt>{tx(T.avg)}</dt><dd>{avgDays == null ? "–" : <Qty value={f.num(avgDays)} unit={tx(T.daysUnit)} />}</dd></div>
      </dl>
      <section className="sub">
        <h3>{tx(T.projects)}</h3>
        {projects.length ? (
          <table className="tbl tbl-plain"><tbody>
            {projects.map((p) => <tr key={p.id}><td><Link href={`/projects?p=${p.id}`}>{p.name}</Link></td><td className="muted">{tx(W.perHour, { rate: f.money(p.hourly_rate_cents, cur) })}</td><td className="end"><span className={`tag tag-p-${p.status}`}>{tx(PROJECT_WORD[p.status])}</span></td></tr>)}
          </tbody></table>
        ) : <p className="muted">{tx(T.noProjects)}</p>}
      </section>
      <section className="sub">
        <h3>{tx(T.deals)}</h3>
        {deals.length ? (
          <table className="tbl tbl-plain"><tbody>
            {deals.map((d) => <tr key={d.id}><td><Link href="/pipeline">{d.title}</Link></td><td className="muted">{tx(STAGES.find((s) => s.key === d.stage)!.label)}</td><td className="num">{f.money(d.value_cents, cur)}</td></tr>)}
          </tbody></table>
        ) : <p className="muted">{tx(T.noDeals)}</p>}
      </section>
      <section className="sub">
        <h3>{tx(W.invoices)}</h3>
        {invoices.length ? (
          <table className="tbl tbl-plain"><tbody>
            {invoices.map((i) => <tr key={i.id}><td><Link href={`/invoices?i=${i.id}`} className="mono">{i.number}</Link></td><td className="muted">{f.day(i.issued_at, true)}</td><td><StatusTag i={i} short /></td><td className="num">{f.money(i.total_cents, cur)}</td></tr>)}
          </tbody></table>
        ) : <p className="muted">{tx(T.noInvoices)}</p>}
      </section>
    </article>
  );
}
