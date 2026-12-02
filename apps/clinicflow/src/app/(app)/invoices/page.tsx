"use client";
import { Button, Empty, Modal, PageHead, Skeleton, useHotkeys, useToast, type PluralTx, type TxObj } from "@orom/saas-kit";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { db, exportInvoices, friendlyError, fullName, useClinic, useClinicFormat, type Invoice, type Patient } from "@/lib/data";
import { InvoiceBadge, isOverdue } from "@/lib/InvoiceBadge";
import { IconBack, IconDownload, IconPrint, IconSearch, Mark } from "@/lib/icons";
import { fmtDay } from "@/lib/time";

type Row = Invoice & { cf_patients: Pick<Patient, "first_name" | "last_name" | "email"> | null };
type Item = { id: string; description: string; quantity: number; unit_cents: number };
type FilterKey = "all" | "open" | "overdue" | "paid";

const W = {
  title: { en: "Invoices", fr: "Factures", ar: "الفواتير", da: "الفاكتورات" },
  export: { en: "Export", fr: "Exporter", ar: "تصدير", da: "صدّر" },
  exported: { en: "Invoices exported as CSV", fr: "Factures exportées en CSV", ar: "تم تصدير الفواتير بصيغة CSV", da: "الفاكتورات تصدّرو ب CSV" },
  exportFailed: { en: "The export failed. Try again.", fr: "L’export a échoué. Réessayez.", ar: "فشل التصدير. حاول مرة أخرى.", da: "التصدير ما نجحش. عاود جرّب." },
  totals: { en: "Totals", fr: "Totaux", ar: "المجاميع", da: "المجموع" },
  awaiting: { en: "Awaiting payment", fr: "En attente de paiement", ar: "بانتظار الدفع", da: "كتسنى الخلاص" },
  overdue: { en: "Overdue", fr: "En retard", ar: "متأخرة", da: "فاتها الوقت" },
  paid30: { en: "Paid in the last 30 days", fr: "Payé ces 30 derniers jours", ar: "المدفوع خلال آخر 30 يومًا", da: "اللي تخلّص ف 30 يوم اللخرين" },
  list: { en: "Invoice list", fr: "Liste des factures", ar: "قائمة الفواتير", da: "لائحة الفاكتورات" },
  filter: { en: "Show invoices", fr: "Afficher les factures", ar: "عرض الفواتير", da: "وريني الفاكتورات" },
  all: { en: "All", fr: "Toutes", ar: "الكل", da: "كلشي" },
  open: { en: "Awaiting payment", fr: "En attente", ar: "بانتظار الدفع", da: "كيتسناو الخلاص" },
  paid: { en: "Paid", fr: "Payées", ar: "مدفوعة", da: "تخلّصو" },
  search: { en: "Search invoices", fr: "Chercher une facture", ar: "ابحث في الفواتير", da: "قلّب ف الفاكتورات" },
  searchPh: { en: "Search by number or patient", fr: "Numéro ou patient", ar: "ابحث بالرقم أو اسم المريض", da: "قلّب بالنمرة ولا المريض" },
  none: { en: "No invoices here", fr: "Aucune facture ici", ar: "لا فواتير هنا", da: "ما كاين حتى فاكتورة هنا" },
  noMatch: { en: "Nothing matches “{q}”.", fr: "Rien ne correspond à « {q} ».", ar: "لا شيء يطابق «{q}».", da: "والو كيتطابق مع «{q}»." },
  number: { en: "Number", fr: "Numéro", ar: "الرقم", da: "النمرة" },
  patient: { en: "Patient", fr: "Patient", ar: "المريض", da: "المريض" },
  amount: { en: "Amount", fr: "Montant", ar: "المبلغ", da: "المبلغ" },
  status: { en: "Status", fr: "Statut", ar: "الحالة", da: "الحالة" },
  doc: { en: "Invoice", fr: "Facture", ar: "الفاتورة", da: "الفاكتورة" },
  select: { en: "Select an invoice", fr: "Choisissez une facture", ar: "اختر فاتورة", da: "ختار شي فاكتورة" },
  selectBody: { en: "Mark it as paid, or print it as a PDF.", fr: "Marquez-la payée, ou imprimez-la en PDF.", ar: "حدّدها كمدفوعة، أو اطبعها بصيغة PDF.", da: "علّمها بلي تخلّصات، ولا طبعها PDF." },
} satisfies Record<string, TxObj>;

const N_INV: PluralTx = {
  en: { one: "{n} invoice", other: "{n} invoices" }, fr: { one: "{n} facture", other: "{n} factures" },
  ar: { zero: "لا فواتير", one: "فاتورة واحدة", two: "فاتورتان", few: "{n} فواتير", other: "{n} فاتورة" },
  da: { zero: "حتى فاكتورة", one: "فاكتورة وحدة", two: "جوج فاكتورات", few: "{n} فاكتورات", other: "{n} فاكتورة" },
};
const FILTERS: FilterKey[] = ["all", "open", "overdue", "paid"];

/** The payment terms an invoice was issued with: the days between its issue and due dates. */
const termsDays = (i: Pick<Invoice, "issued_at" | "due_at">) => Math.max(0, Math.round((Date.parse(i.due_at) - Date.parse(i.issued_at)) / 86_400_000));

export default function InvoicesPage() {
  return <Suspense fallback={null}><Invoices /></Suspense>;
}

function Invoices() {
  const { clinic } = useClinic();
  const f = useClinicFormat();
  const { tx, plural, lang, locale, cur } = f;
  const params = useSearchParams();
  const selected = params.get("i");
  const router = useRouter();
  const toast = useToast();
  const [rows, setRows] = useState<Row[] | null>(null);
  const initial = params.get("f") as FilterKey | null;
  const [filter, setFilter] = useState<FilterKey>(initial && FILTERS.includes(initial) ? initial : "all");
  const [q, setQ] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  useEffect(() => { if (initial && FILTERS.includes(initial)) setFilter(initial); }, [initial]);
  useHotkeys([{ keys: "f", label: W.search, group: W.title, run: () => searchRef.current?.focus() }]);

  const load = useCallback(async () => {
    const { data } = await db().from("cf_invoices").select("*, cf_patients(first_name, last_name, email)").order("issued_at", { ascending: false }).order("number", { ascending: false }).limit(400);
    setRows((data as Row[]) ?? []);
  }, []);
  useEffect(() => { if (clinic) load(); }, [clinic, load]);

  const sums = useMemo(() => {
    const r = rows ?? [];
    const open = r.filter((i) => i.status === "sent" && !isOverdue(i));
    const late = r.filter(isOverdue);
    const paid = r.filter((i) => i.status === "paid" && i.paid_at && Date.now() - new Date(i.paid_at).getTime() < 30 * 86_400_000);
    return {
      open: open.reduce((s, i) => s + i.total_cents, 0), openN: open.length,
      overdue: late.reduce((s, i) => s + i.total_cents, 0), overdueN: late.length,
      paid30: paid.reduce((s, i) => s + i.total_cents, 0), paidN: paid.length,
      count: { all: r.length, open: open.length, overdue: late.length, paid: r.filter((i) => i.status === "paid").length } as Record<FilterKey, number>,
    };
  }, [rows]);
  const term = q.trim().toLowerCase();
  const visible = (rows ?? []).filter((i) =>
    (filter === "all" ? true : filter === "paid" ? i.status === "paid" : filter === "overdue" ? isOverdue(i) : i.status === "sent" && !isOverdue(i))
    && (!term || `${i.number} ${fullName(i.cf_patients)}`.toLowerCase().includes(term)));
  // A link to an invoice older than the newest 400 (from a patient file, search or a notification) loads it on its own.
  const [extra, setExtra] = useState<Row | null>(null);
  const inList = !!rows?.some((r) => r.id === selected);
  useEffect(() => {
    if (!selected || !rows || inList) return;
    db().from("cf_invoices").select("*, cf_patients(first_name, last_name, email)").eq("id", selected).maybeSingle().then(({ data }) => setExtra((data as Row | null) ?? null));
  }, [selected, rows, inList]);
  const current = rows?.find((r) => r.id === selected) ?? (extra?.id === selected ? extra : null);
  const reload = useCallback(async () => { setExtra(null); await load(); }, [load]);

  return (
    <>
      <PageHead title={W.title} actions={<Button onClick={async () => { const ok = await exportInvoices(cur, lang); toast(ok ? W.exported : W.exportFailed, ok ? "good" : "bad"); }}><IconDownload />{tx(W.export)}</Button>} />
      <section className="sum-row" aria-label={tx(W.totals)}>
        <div className="sum-tile" data-tone="warn"><span>{tx(W.awaiting)}</span><b>{rows ? f.cents(sums.open) : "–"}</b><small>{rows ? plural(sums.openN, N_INV) : ""}</small></div>
        <button type="button" className="sum-tile sum-link" data-alert={sums.overdueN > 0 || undefined} onClick={() => setFilter("overdue")}><span>{tx(W.overdue)}</span><b>{rows ? f.cents(sums.overdue) : "–"}</b><small>{rows ? plural(sums.overdueN, N_INV) : ""}</small></button>
        <div className="sum-tile" data-tone="good"><span>{tx(W.paid30)}</span><b>{rows ? f.cents(sums.paid30) : "–"}</b><small>{rows ? plural(sums.paidN, N_INV) : ""}</small></div>
      </section>
      <div className="split split-wide" data-open={selected ? "" : undefined}>
        <section className="k-panel list-panel" aria-label={tx(W.list)}>
          <div className="seg-tabs" role="tablist" aria-label={tx(W.filter)}>
            {FILTERS.map((k) => (
              <button key={k} role="tab" aria-selected={filter === k} onClick={() => setFilter(k)}>
                {tx(W[k])}{rows && <span className="seg-n">{f.num(sums.count[k])}</span>}
              </button>
            ))}
          </div>
          <div className="search search-inline">
            <IconSearch />
            <label className="sr-only" htmlFor="iq">{tx(W.search)}</label>
            <input id="iq" ref={searchRef} placeholder={tx(W.searchPh)} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => { if (e.key === "Escape") { setQ(""); e.currentTarget.blur(); } }} />
          </div>
          {!rows ? <div className="pad stack"><Skeleton h={40} /><Skeleton h={40} /></div> : visible.length === 0 ? <Empty title={W.none} body={term ? tx(W.noMatch, { q }) : undefined} /> : (
            <table className="tbl">
              <thead><tr><th>{tx(W.number)}</th><th>{tx(W.patient)}</th><th className="num">{tx(W.amount)}</th><th>{tx(W.status)}</th></tr></thead>
              <tbody>
                {visible.slice(0, 120).map((i) => (
                  <tr key={i.id} aria-selected={i.id === selected} onClick={() => router.push(`/invoices?i=${i.id}`)}>
                    <td><Link href={`/invoices?i=${i.id}`}><bdi dir="ltr">{i.number}</bdi></Link><small>{fmtDay(i.issued_at, locale)}</small></td>
                    <td>{fullName(i.cf_patients)}</td>
                    <td className="num">{f.cents(i.total_cents)}</td>
                    <td><InvoiceBadge i={i} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
        <section className="detail-panel inv-wrap" aria-label={tx(W.doc)}>
          {current ? <InvoiceDoc key={current.id + current.status} inv={current} onChanged={reload} onBack={() => router.push("/invoices")} /> : <div className="k-panel inv-empty"><span className="inv-empty-art" aria-hidden><Mark size={40} /></span><Empty title={W.select} body={tx(W.selectBody)} /></div>}
        </section>
      </div>
    </>
  );
}

const DOC = {
  all: { en: "All invoices", fr: "Toutes les factures", ar: "كل الفواتير", da: "كاع الفاكتورات" },
  paidMsg: { en: "{n} marked as paid", fr: "{n} marquée payée", ar: "حُدّدت {n} كمدفوعة", da: "{n} تعلّمات بلي تخلّصات" },
  sentMsg: { en: "{n} marked as sent", fr: "{n} marquée envoyée", ar: "حُدّدت {n} كمُرسلة", da: "{n} تعلّمات بلي تصيفطات" },
  voidMsg: { en: "{n} voided", fr: "{n} annulée", ar: "أُلغيت {n}", da: "{n} تلغات" },
  markPaid: { en: "Mark as paid", fr: "Marquer payée", ar: "تحديد كمدفوعة", da: "علّم بلي تخلّصات" },
  markSent: { en: "Mark as sent", fr: "Marquer envoyée", ar: "تحديد كمُرسلة", da: "علّم بلي تصيفطات" },
  print: { en: "Print or save PDF", fr: "Imprimer ou PDF", ar: "طباعة أو حفظ PDF", da: "طبع ولا سجّل PDF" },
  void: { en: "Void", fr: "Annuler", ar: "إلغاء", da: "لغي" },
  invoice: { en: "Invoice", fr: "Facture", ar: "فاتورة", da: "فاكتورة" },
  billed: { en: "Billed to", fr: "Facturé à", ar: "الفاتورة باسم", da: "باسم" },
  issued: { en: "Issued", fr: "Émise le", ar: "تاريخ الإصدار", da: "تاريخ الإصدار" },
  due: { en: "Due", fr: "Échéance", ar: "تاريخ الاستحقاق", da: "آخر أجل" },
  paidOn: { en: "Paid", fr: "Payée le", ar: "تاريخ الدفع", da: "تخلّصات نهار" },
  desc: { en: "Description", fr: "Désignation", ar: "الوصف", da: "الوصف" },
  qty: { en: "Qty", fr: "Qté", ar: "الكمية", da: "العدد" },
  price: { en: "Price", fr: "Prix", ar: "السعر", da: "الثمن" },
  amount: { en: "Amount", fr: "Montant", ar: "المبلغ", da: "المبلغ" },
  total: { en: "Total", fr: "Total", ar: "المجموع", da: "المجموع" },
  thanks: { en: "Thank you.", fr: "Merci.", ar: "شكرًا لك.", da: "شكرا." },
  onReceipt: { en: "Payment is due on receipt.", fr: "Paiement à réception.", ar: "يُستحق الدفع عند الاستلام.", da: "خاص الخلاص يكون ملي توصلك." },
  within: { en: "Payment is due within {n} days of the invoice date.", fr: "Paiement à régler sous {n} jours à compter de la date de facture.", ar: "يُستحق الدفع خلال {n} يومًا من تاريخ الفاتورة.", da: "خاص الخلاص يكون من هنا {n} يوم من تاريخ الفاكتورة." },
  stampPaid: { en: "Paid", fr: "Payée", ar: "مدفوعة", da: "تخلّصات" },
  stampVoid: { en: "Void", fr: "Annulée", ar: "ملغاة", da: "ملغية" },
  voidTitle: { en: "Void invoice {n}?", fr: "Annuler la facture {n} ?", ar: "إلغاء الفاتورة {n}؟", da: "تلغي الفاكتورة {n}؟" },
  keep: { en: "Keep invoice", fr: "Garder la facture", ar: "الإبقاء على الفاتورة", da: "خلّي الفاكتورة" },
  voidBtn: { en: "Void invoice", fr: "Annuler la facture", ar: "إلغاء الفاتورة", da: "لغي الفاكتورة" },
  voidBody: { en: "The patient will no longer owe this amount. The invoice number stays reserved so your records have no gaps.", fr: "Le patient ne devra plus ce montant. Le numéro reste réservé pour que la numérotation n’ait pas de trou.", ar: "لن يكون المريض مدينًا بهذا المبلغ بعد الآن. يبقى رقم الفاتورة محجوزًا حتى لا تكون في سجلاتك فجوات.", da: "المريض ما بقاش غادي يخلّص هاد المبلغ. والنمرة ديال الفاكتورة كتبقى محجوزة باش ما يطيحش حتى رقم من السجلات." },
} satisfies Record<string, TxObj>;

function InvoiceDoc({ inv, onChanged, onBack }: { inv: Row; onChanged: () => void; onBack: () => void }) {
  const { clinic } = useClinic();
  const f = useClinicFormat();
  const { tx, locale } = f;
  const toast = useToast();
  const [items, setItems] = useState<Item[] | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [confirmVoid, setConfirmVoid] = useState(false);
  useEffect(() => {
    db().from("cf_invoice_items").select("id, description, quantity, unit_cents").eq("invoice_id", inv.id).then(({ data }) => setItems((data as Item[]) ?? []));
  }, [inv.id]);

  async function update(patch: Partial<Invoice>, msg: TxObj, key: string) {
    setBusy(key);
    const { error } = await db().from("cf_invoices").update(patch).eq("id", inv.id);
    setBusy(null);
    if (error) return toast(friendlyError(error), "bad");
    toast(tx(msg, { n: inv.number }), "good");
    onChanged();
  }
  const terms = termsDays(inv);
  const day = (d: string) => fmtDay(d, locale, { day: "numeric", month: "long", year: "numeric" });

  return (
    <>
      <div className="inv-actions no-print">
        <button className="k-link back-link" onClick={onBack}><IconBack />{tx(DOC.all)}</button>
        {inv.status === "sent" && <Button size="sm" variant="primary" busy={busy === "paid"} onClick={() => update({ status: "paid", paid_at: new Date().toISOString() }, DOC.paidMsg, "paid")}>{tx(DOC.markPaid)}</Button>}
        {inv.status === "draft" && <Button size="sm" variant="primary" busy={busy === "sent"} onClick={() => update({ status: "sent" }, DOC.sentMsg, "sent")}>{tx(DOC.markSent)}</Button>}
        <Button size="sm" onClick={() => window.print()}><IconPrint />{tx(DOC.print)}</Button>
        {(inv.status === "sent" || inv.status === "draft") && <Button size="sm" variant="ghost" onClick={() => setConfirmVoid(true)}>{tx(DOC.void)}</Button>}
      </div>
      <article className="inv-doc print-area" data-status={isOverdue(inv) ? "overdue" : inv.status}>
        <header className="inv-letter">
          <div className="inv-brand">
            <Mark size={36} />
            <div>
              <p className="inv-clinic">{clinic?.name}</p>
              {[clinic?.address, clinic?.phone, clinic?.email].filter(Boolean).map((line) => <p key={line} className="muted" dir="auto">{line}</p>)}
            </div>
          </div>
          <div className="inv-meta">
            <p className="inv-kind">{tx(DOC.invoice)}</p>
            <h2><bdi dir="ltr">{inv.number}</bdi></h2>
            <InvoiceBadge i={inv} />
          </div>
        </header>
        <dl className="inv-facts">
          <div><dt>{tx(DOC.billed)}</dt><dd>{fullName(inv.cf_patients)}{inv.cf_patients?.email && <><br /><bdi dir="ltr" className="muted">{inv.cf_patients.email}</bdi></>}</dd></div>
          <div><dt>{tx(DOC.issued)}</dt><dd>{day(inv.issued_at)}</dd></div>
          <div><dt>{tx(inv.status === "paid" ? DOC.paidOn : DOC.due)}</dt><dd>{inv.status === "paid" && inv.paid_at ? day(inv.paid_at) : day(inv.due_at)}</dd></div>
        </dl>
        <table className="inv-lines">
          <thead><tr><th>{tx(DOC.desc)}</th><th className="num">{tx(DOC.qty)}</th><th className="num">{tx(DOC.price)}</th><th className="num">{tx(DOC.amount)}</th></tr></thead>
          <tbody>
            {items === null ? <tr><td colSpan={4}><Skeleton h={18} /></td></tr> : items.map((it) => (
              <tr key={it.id}><td>{f.svc(it.description)}</td><td className="num">{f.num(Number(it.quantity))}</td><td className="num">{f.cents(it.unit_cents)}</td><td className="num">{f.cents(Math.round(it.quantity * it.unit_cents))}</td></tr>
            ))}
          </tbody>
          <tfoot><tr><td colSpan={3}>{tx(DOC.total)}</td><td className="num">{f.cents(inv.total_cents)}</td></tr></tfoot>
        </table>
        <p className="inv-foot">{tx(DOC.thanks)} {terms === 0 ? tx(DOC.onReceipt) : tx(DOC.within, { n: terms })}</p>
        {inv.status === "paid" && <span className="inv-stamp" aria-hidden>{tx(DOC.stampPaid)}</span>}
        {inv.status === "void" && <span className="inv-stamp inv-stamp-void" aria-hidden>{tx(DOC.stampVoid)}</span>}
      </article>
      <Modal open={confirmVoid} onClose={() => setConfirmVoid(false)} title={tx(DOC.voidTitle, { n: inv.number })}
        footer={<><Button variant="ghost" onClick={() => setConfirmVoid(false)}>{tx(DOC.keep)}</Button><Button variant="danger" busy={busy === "void"} onClick={() => { setConfirmVoid(false); update({ status: "void" }, DOC.voidMsg, "void"); }}>{tx(DOC.voidBtn)}</Button></>}>
        <p>{tx(DOC.voidBody)}</p>
      </Modal>
    </>
  );
}
