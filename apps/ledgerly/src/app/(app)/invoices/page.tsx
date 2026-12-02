"use client";
import { Button, Empty, Field, kitText, Modal, PageHead, Skeleton, txAll, useHotkeys, useI18n, useToast, type Tx } from "@orom/saas-kit";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  canWrite, changed, db, daysBetween, exportInvoices, friendlyError, isOverdue, markDone, todayIso, useLedger,
  type Invoice, type Line, type Reminder,
} from "@/lib/data";
import { fmtMoney, plural, t, useFmt } from "@/lib/fmt";
import { IconBack, IconBolt, IconCopy, IconDownload, IconMail, IconPlus, IconPrint, IconSearch, IconSend } from "@/lib/icons";
import { mail, phrase, type Tone } from "@/lib/sample";
import { greetName, Money, reminderText, StatusTag, ToneTag } from "@/lib/ui";
import { N, W } from "@/lib/words";

const FILTERS: { key: string; label: Tx }[] = [
  { key: "all", label: { en: "All", fr: "Toutes", ar: "الكل", da: "كلشي" } },
  { key: "draft", label: { en: "Drafts", fr: "Brouillons", ar: "المسودات", da: "المسودات" } },
  { key: "open", label: { en: "Awaiting payment", fr: "En attente", ar: "بانتظار الدفع", da: "كيتسناو الخلاص" } },
  { key: "overdue", label: W.overdue },
  { key: "paid", label: { en: "Paid", fr: "Payées", ar: "المدفوعة", da: "المخلّصين" } },
];
type FilterKey = "all" | "draft" | "open" | "overdue" | "paid";

const T = {
  checkNow: { en: "Check for overdue now", fr: "Vérifier les retards", ar: "التحقق من المتأخرات الآن", da: "شوف المتعطّلين دابا" },
  totals: { en: "Totals", fr: "Totaux", ar: "المجاميع", da: "المجاميع" },
  awaiting: { en: "Awaiting payment", fr: "En attente de paiement", ar: "بانتظار الدفع", da: "كيتسنى الخلاص" },
  draftsNotSent: { en: "{drafts} not sent yet", fr: "{drafts} pas encore envoyés", ar: "{drafts} لم تُرسل بعد", da: "{drafts} ما زال ما تصيفطو" },
  withinTerms: { en: "Within payment terms", fr: "Dans les délais de paiement", ar: "ضمن مهلة الدفع", da: "باقي فالأجل" },
  overdueSub: { en: "{invoices}, reminders run daily at 8:05", fr: "{invoices}, relances chaque jour à 8 h 05", ar: "{invoices}، تُرسل التذكيرات يوميًا عند 8:05", da: "{invoices}، التفكيرات كيتصيفطو كل نهار مع 8:05" },
  collected90: { en: "Collected, last 90 days", fr: "Encaissé, 90 derniers jours", ar: "المحصَّل، آخر 90 يومًا", da: "اللي دخل، آخر 90 يوم" },
  paidInvoices: { en: "Paid invoices", fr: "Factures payées", ar: "فواتير مدفوعة", da: "فاكتورات مخلّصة" },
  list: { en: "Invoice list", fr: "Liste des factures", ar: "قائمة الفواتير", da: "لائحة الفاكتورات" },
  search: { en: "Search invoices", fr: "Rechercher une facture", ar: "ابحث في الفواتير", da: "قلّب فالفاكتورات" },
  searchPh: { en: "Search by number or client", fr: "Numéro ou client", ar: "ابحث بالرقم أو العميل", da: "قلّب بالرقم ولا الكليان" },
  noneHere: { en: "No invoices here", fr: "Aucune facture ici", ar: "لا فواتير هنا", da: "ما كاين حتى فاكتورة هنا" },
  noMatch: { en: "Nothing matches “{q}”.", fr: "Aucun résultat pour « {q} ».", ar: "لا شيء يطابق «{q}».", da: "حتى حاجة ما كتشبه «{q}»." },
  number: { en: "Number", fr: "Numéro", ar: "الرقم", da: "الرقم" },
  amount: { en: "Amount", fr: "Montant", ar: "المبلغ", da: "المبلغ" },
  status: { en: "Status", fr: "Statut", ar: "الحالة", da: "الحالة" },
  invoiceAria: { en: "Invoice", fr: "Facture", ar: "الفاتورة", da: "الفاكتورة" },
  select: { en: "Select an invoice", fr: "Choisissez une facture", ar: "اختر فاتورة", da: "ختار فاكتورة" },
  selectBody: { en: "Edit drafts, record payments and see which reminders went out.", fr: "Modifiez les brouillons, enregistrez les paiements et suivez les relances envoyées.", ar: "عدّل المسودات، وسجّل الدفعات، واطّلع على التذكيرات المُرسلة.", da: "بدّل المسودات، سجّل الخلاص، وشوف شمن تفكيرات تصيفطو." },
  createDraft: { en: "Create draft", fr: "Créer le brouillon", ar: "إنشاء مسودة", da: "دير مسودة" },
  dueHint: { en: "Due {n} days after today, from your settings.", fr: "Échéance dans {n} jours, selon vos paramètres.", ar: "تستحق بعد {n} يومًا من اليوم، حسب إعداداتك.", da: "خاصها تتخلّص من هنا ل {n} يوم، على حساب الإعدادات ديالك." },
  tip: { en: "To bill tracked hours, open the project and choose “Invoice unbilled time”.", fr: "Pour facturer des heures saisies, ouvrez le projet et choisissez « Facturer le temps non facturé ».", ar: "لفوترة الساعات المسجّلة، افتح المشروع واختر «فوترة الوقت غير المفوتر».", da: "باش تفاكتوري السوايع المسجّلة، حلّ المشروع وختار «فاكتوري الوقت اللي ما تفاكتوراش»." },
  draftCreated: { en: "Draft {number} created. Add the lines, then send it.", fr: "Brouillon {number} créé. Ajoutez les lignes, puis envoyez-le.", ar: "أُنشئت المسودة {number}. أضف البنود ثم أرسلها.", da: "تصاوبات المسودة {number}. زيد السطور ومن بعد صيفطها." },
  sendInvoice: { en: "Send invoice", fr: "Envoyer la facture", ar: "إرسال الفاتورة", da: "صيفط الفاكتورة" },
  recordPayment: { en: "Record payment", fr: "Enregistrer le paiement", ar: "تسجيل الدفع", da: "سجّل الخلاص" },
  print: { en: "Print or save PDF", fr: "Imprimer ou PDF", ar: "طباعة أو حفظ PDF", da: "طبع ولا سجّل PDF" },
  duplicate: { en: "Duplicate", fr: "Dupliquer", ar: "نسخ", da: "نسخ" },
  duplicateHint: { en: "Start a new draft with the same lines", fr: "Nouveau brouillon avec les mêmes lignes", ar: "ابدأ مسودة جديدة بالبنود نفسها", da: "بدا مسودة جديدة بنفس السطور" },
  void: { en: "Void", fr: "Annuler", ar: "إلغاء", da: "لغي" },
  invoice: { en: "Invoice", fr: "Facture", ar: "فاتورة", da: "فاكتورة" },
  billedTo: { en: "Billed to", fr: "Facturé à", ar: "إلى", da: "للكليان" },
  issued: { en: "Issued", fr: "Émise le", ar: "تاريخ الإصدار", da: "تاريخ الإصدار" },
  due: { en: "Due", fr: "Échéance", ar: "تاريخ الاستحقاق", da: "آخر أجل" },
  paidOn: { en: "Paid", fr: "Payée le", ar: "تاريخ الدفع", da: "تخلّصات نهار" },
  amountDue: { en: "Amount due", fr: "Montant dû", ar: "المبلغ المستحق", da: "المبلغ اللي خاصو يتخلّص" },
  description: { en: "Description", fr: "Description", ar: "الوصف", da: "الوصف" },
  qty: { en: "Qty", fr: "Qté", ar: "الكمية", da: "الكمية" },
  rate: { en: "Rate", fr: "Prix", ar: "السعر", da: "التمن" },
  remove: { en: "Remove", fr: "Retirer", ar: "إزالة", da: "حيّد" },
  removeX: { en: "Remove {x}", fr: "Retirer {x}", ar: "إزالة {x}", da: "حيّد {x}" },
  noLines: { en: "No lines yet. Add the first one below.", fr: "Aucune ligne. Ajoutez la première ci-dessous.", ar: "لا بنود بعد. أضف أول بند أدناه.", da: "ما زال ما كاين حتى سطر. زيد الأول لتحت." },
  total: { en: "Total", fr: "Total", ar: "المجموع", da: "المجموع" },
  lineDesc: { en: "Line description", fr: "Description de la ligne", ar: "وصف البند", da: "الوصف ديال السطر" },
  linePh: { en: "Design review, 2 rounds", fr: "Revue du design, 2 tours", ar: "مراجعة التصميم، جولتان", da: "مراجعة التصميم، جوج دورات" },
  addLine: { en: "Add line", fr: "Ajouter", ar: "إضافة بند", da: "زيد سطر" },
  onReceipt: { en: "Payment due on receipt.", fr: "Paiement à réception.", ar: "الدفع مستحق عند الاستلام.", da: "الخلاص ملي توصلك." },
  within: { en: "Payment due within {days}.", fr: "Paiement sous {days}.", ar: "الدفع مستحق خلال {days}.", da: "الخلاص خاصو يكون فـ {days}." },
  thanks: { en: "Thank you for your business.", fr: "Merci pour votre confiance.", ar: "شكرًا لتعاملك معنا.", da: "شكرا على الثقة." },
  reminders: { en: "Reminder schedule", fr: "Calendrier des relances", ar: "جدول التذكيرات", da: "المواعيد ديال التفكيرات" },
  auto: { en: "Automatic reminders", fr: "Relances automatiques", ar: "تذكيرات تلقائية", da: "تفكيرات أوتوماتيكية" },
  autoSub: { en: "Polite emails on the days you set in settings. Recording the payment stops them.", fr: "Des e-mails courtois aux jours choisis dans les paramètres. Enregistrer le paiement les arrête.", ar: "رسائل مهذّبة في الأيام التي تحدّدها في الإعدادات. يتوقّف إرسالها عند تسجيل الدفع.", da: "إيميلات مأدّبة فالأيام اللي ختاريتي فالإعدادات. ملي تسجّل الخلاص كيوقفو." },
  off: { en: "Reminders are switched off in {link}.", fr: "Les relances sont désactivées dans les {link}.", ar: "التذكيرات متوقفة في {link}.", da: "التفكيرات مطفيين ف {link}." },
  settingsLink: { en: "settings", fr: "paramètres", ar: "الإعدادات", da: "الإعدادات" },
  sentStep: { en: "Invoice sent", fr: "Facture envoyée", ar: "أُرسلت الفاتورة", da: "الفاكتورة تصيفطات" },
  dueStep: { en: "Due date", fr: "Échéance", ar: "الاستحقاق", da: "آخر أجل" },
  paidStep: { en: "Paid", fr: "Payée", ar: "دُفعت", da: "تخلّصات" },
  afterDue: { en: "+{n} days", fr: "+{n} jours", ar: "+{n} يومًا", da: "+{n} يوم" },
  sentOn: { en: "Sent {date}", fr: "Envoyée le {date}", ar: "أُرسلت في {date}", da: "تصيفطات نهار {date}" },
  scheduled: { en: "Scheduled", fr: "Prévue", ar: "مجدولة", da: "مبرمجة" },
  notNeeded: { en: "Not needed", fr: "Inutile", ar: "لم تعد لازمة", da: "ما بقاتش لازمة" },
  readEmail: { en: "Read the email", fr: "Lire l’e-mail", ar: "قراءة الرسالة", da: "قرا الإيميل" },
  preview: { en: "Preview", fr: "Aperçu", ar: "معاينة", da: "شوف" },
  to: { en: "To {email}", fr: "À {email}", ar: "إلى {email}", da: "ل {email}" },
  willSend: { en: "Will be sent on {date} if the invoice is still unpaid.", fr: "Sera envoyé le {date} si la facture est toujours impayée.", ar: "ستُرسل في {date} إن بقيت الفاتورة غير مدفوعة.", da: "غادي تتصيفط نهار {date} إلا بقات الفاكتورة ما تخلّصاتش." },
  logged: { en: "In this workspace reminders are logged instead of emailed, so no real client is contacted.", fr: "Dans cet espace, les relances sont consignées au lieu d’être envoyées : aucun vrai client n’est contacté.", ar: "في مساحة العمل هذه تُسجَّل التذكيرات بدل إرسالها، فلا يُراسَل أي عميل حقيقي.", da: "فهاد المساحة التفكيرات كيتسجّلو بلا ما يتصيفطو، يعني حتى كليان حقيقي ما غادي يوصلو والو." },
  sendTitle: { en: "Send invoice {number}", fr: "Envoyer la facture {number}", ar: "إرسال الفاتورة {number}", da: "صيفط الفاكتورة {number}" },
  toLabel: { en: "To", fr: "À", ar: "إلى", da: "ل" },
  subject: { en: "Subject", fr: "Objet", ar: "الموضوع", da: "الموضوع" },
  message: { en: "Message", fr: "Message", ar: "الرسالة", da: "الرسالة" },
  summary: { en: "Summary", fr: "Récapitulatif", ar: "الملخّص", da: "الملخّص" },
  attached: { en: "Attached", fr: "Pièce jointe", ar: "مرفق", da: "مرفوق" },
  remindersRow: { en: "Reminders", fr: "Relances", ar: "التذكيرات", da: "التفكيرات" },
  remDays: { en: "{days} days after the due date", fr: "{days} jours après l’échéance", ar: "بعد {days} يومًا من الاستحقاق", da: "{days} يوم من بعد آخر أجل" },
  offWord: { en: "Off", fr: "Désactivées", ar: "متوقفة", da: "مطفيين" },
  noDelivery: { en: "This workspace does not deliver email. Sending marks the invoice as sent and starts its reminder schedule.", fr: "Cet espace n’envoie pas d’e-mails. L’envoi marque la facture comme envoyée et lance son calendrier de relances.", ar: "مساحة العمل هذه لا ترسل رسائل بريد. الإرسال يجعل الفاتورة مُرسلة ويبدأ جدول تذكيراتها.", da: "هاد المساحة ما كتصيفطش الإيميلات. الإرسال كيردّ الفاكتورة مصيفطة وكيبدا المواعيد ديال التفكيرات ديالها." },
  sentTo: { en: "{number} sent to {to}", fr: "{number} envoyée à {to}", ar: "أُرسلت {number} إلى {to}", da: "{number} تصيفطات ل {to}" },
  dupDone: { en: "Draft {number} created from {from}", fr: "Brouillon {number} créé à partir de {from}", ar: "أُنشئت المسودة {number} من {from}", da: "تصاوبات المسودة {number} من {from}" },
  payTitle: { en: "Record payment for {number}", fr: "Enregistrer le paiement de {number}", ar: "تسجيل دفع {number}", da: "سجّل الخلاص ديال {number}" },
  paidFull: { en: "{client} paid {amount} in full.", fr: "{client} a réglé {amount} en totalité.", ar: "دفع {client} مبلغ {amount} كاملًا.", da: "{client} خلّص {amount} كاملين." },
  payDate: { en: "Payment date", fr: "Date du paiement", ar: "تاريخ الدفع", da: "تاريخ الخلاص" },
  payHint: { en: "The day the money reached your account. It sets the average time to get paid.", fr: "Le jour où l’argent est arrivé sur votre compte. Il sert au délai moyen de paiement.", ar: "اليوم الذي وصل فيه المبلغ إلى حسابك. يُحتسب به متوسط مدة التحصيل.", da: "النهار اللي وصلو فيه الفلوس للحساب ديالك. بيه كيتحسب شحال كيطوّلو باش يخلّصو." },
  paidDone: { en: "{number} marked as paid. Reminders stop automatically.", fr: "{number} marquée comme payée. Les relances s’arrêtent automatiquement.", ar: "صارت {number} مدفوعة. تتوقف التذكيرات تلقائيًا.", da: "{number} ولات مخلّصة. التفكيرات كيوقفو بوحدهم." },
  voidTitle: { en: "Void invoice {number}?", fr: "Annuler la facture {number} ?", ar: "إلغاء الفاتورة {number}؟", da: "نلغيو الفاكتورة {number}؟" },
  keep: { en: "Keep invoice", fr: "Conserver", ar: "الإبقاء على الفاتورة", da: "خلّي الفاكتورة" },
  voidIt: { en: "Void invoice", fr: "Annuler la facture", ar: "إلغاء الفاتورة", da: "لغي الفاكتورة" },
  voidBody: { en: "The client will no longer owe this amount and no more reminders will be sent. The number stays reserved so your records have no gaps.", fr: "Le client ne devra plus ce montant et aucune relance ne sera envoyée. Le numéro reste réservé pour qu’il n’y ait pas de trou dans vos comptes.", ar: "لن يعود العميل مدينًا بهذا المبلغ ولن تُرسل تذكيرات أخرى. يبقى الرقم محجوزًا حتى لا تكون في سجلاتك فجوات.", da: "الكليان ما بقاش غادي يتسال هاد المبلغ وحتى تفكير ما غادي يتصيفط. الرقم كيبقى محجوز باش ما يكونش خوا فالحسابات ديالك." },
  voided: { en: "{number} voided", fr: "{number} annulée", ar: "أُلغيت {number}", da: "{number} تلغات" },
};

/** The payment terms an invoice was issued with: the days between its issue and due dates. */
const termsDays = (i: Pick<Invoice, "issued_at" | "due_at">) => Math.max(0, daysBetween(i.issued_at, i.due_at));

export default function InvoicesPage() {
  return <Suspense fallback={null}><Invoices /></Suspense>;
}

function Invoices() {
  const { ws, clients, role } = useLedger();
  const { tx, lang, plural: pl } = useI18n();
  const f = useFmt();
  const write = canWrite(role);
  const toast = useToast();
  const router = useRouter();
  const params = useSearchParams();
  const selected = params.get("i");
  const cur = ws?.currency ?? "USD";
  const [rows, setRows] = useState<Invoice[] | null>(null);
  const initial = params.get("f") as FilterKey | null;
  const valid = (k: string | null): k is FilterKey => !!k && FILTERS.some((x) => x.key === k);
  const [filter, setFilter] = useState<FilterKey>(valid(initial) ? initial : "all");
  const [creating, setCreating] = useState<string | null>(null);
  const [running, setRunning] = useState(false);
  const [q, setQ] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  useEffect(() => { if (valid(initial)) setFilter(initial); }, [initial]);
  useEffect(() => {
    if (params.get("new") !== "1" || !clients.length || !role) return;
    const pre = params.get("client");
    if (write) setCreating(clients.some((c) => c.id === pre) ? pre : clients[0].id);
    router.replace(selected ? `/invoices?i=${selected}` : "/invoices");
  }, [params, clients, router, selected, write, role]);
  useHotkeys([
    ...(write ? [{ keys: "c", label: W.newInvoice, group: W.invoices, run: () => setCreating(clients[0]?.id ?? null) }] : []),
    { keys: "f", label: T.search, group: W.invoices, run: () => searchRef.current?.focus() },
  ]);

  const load = useCallback(async () => {
    const { data } = await db().from("lg_invoices").select("*").order("issued_at", { ascending: false }).order("number", { ascending: false });
    setRows((data as Invoice[]) ?? []);
  }, []);
  useEffect(() => { if (ws) load(); }, [ws, load]);

  const sums = useMemo(() => {
    const r = rows ?? [];
    const open = r.filter((i) => i.status === "sent");
    return {
      draft: r.filter((i) => i.status === "draft").length,
      open: open.filter((i) => !isOverdue(i)).reduce((s, i) => s + i.total_cents, 0),
      overdue: open.filter(isOverdue).reduce((s, i) => s + i.total_cents, 0), overdueN: open.filter(isOverdue).length,
      paid90: r.filter((i) => i.status === "paid" && i.paid_at && Date.now() - new Date(i.paid_at).getTime() < 90 * 86_400_000).reduce((s, i) => s + i.total_cents, 0),
      paid90N: r.filter((i) => i.status === "paid" && i.paid_at && Date.now() - new Date(i.paid_at).getTime() < 90 * 86_400_000).length,
    };
  }, [rows]);
  const term = q.trim().toLowerCase();
  const visible = (rows ?? []).filter((i) =>
    (filter === "all" ? true : filter === "draft" ? i.status === "draft" : filter === "paid" ? i.status === "paid"
      : filter === "overdue" ? isOverdue(i) : i.status === "sent" && !isOverdue(i))
    && (!term || `${i.number} ${clients.find((c) => c.id === i.client_id)?.name ?? ""}`.toLowerCase().includes(term)));
  const current = rows?.find((r) => r.id === selected) ?? null;
  const client = (id: string) => clients.find((c) => c.id === id);
  const count = (k: FilterKey) => (rows ?? []).filter((i) => (k === "all" ? true : k === "draft" ? i.status === "draft" : k === "paid" ? i.status === "paid" : k === "overdue" ? isOverdue(i) : i.status === "sent" && !isOverdue(i))).length;

  async function createDraft() {
    if (!ws || !creating) return;
    const { data, error } = await db().from("lg_invoices").insert({
      workspace_id: ws.id, client_id: creating, status: "draft", issued_at: todayIso(),
      due_at: new Date(Date.now() + ws.payment_terms_days * 86_400_000).toISOString().slice(0, 10),
    }).select("id, number").single();
    if (error || !data) return toast(friendlyError(error), "bad");
    setCreating(null);
    await load();
    router.push(`/invoices?i=${data.id}`);
    toast(txAll((l) => t(T.draftCreated, l, { number: data.number })), "good");
  }
  async function runReminders() {
    if (!ws) return;
    setRunning(true);
    const { data, error } = await db().rpc("lg_run_reminders", { ws: ws.id });
    setRunning(false);
    if (error) return toast(friendlyError(error), "bad");
    markDone("remind");
    changed();
    toast(data ? txAll((l) => plural(Number(data), N.reminders, l)) : W.noReminders, "good");
    load();
  }

  return (
    <>
      <PageHead title={W.invoices}
        actions={<>
          <Button onClick={async () => { const ok = await exportInvoices(cur, clients, lang); toast(ok ? W.invoicesExported : W.exportFailed, ok ? "good" : "bad"); }}><IconDownload />{tx(W.export)}</Button>
          {write && <Button onClick={runReminders} busy={running}><IconBolt />{tx(T.checkNow)}</Button>}
          {write && <Button variant="primary" onClick={() => setCreating(clients[0]?.id ?? null)}><IconPlus />{tx(W.newInvoice)}</Button>}
        </>} />
      <section className="kpis kpis-3" aria-label={tx(T.totals)}>
        <button type="button" className="kpi" onClick={() => setFilter("open")} aria-pressed={filter === "open"}>
          <span className="kpi-label">{tx(T.awaiting)}</span>
          <span className="kpi-num"><Money cents={sums.open} cur={cur} /></span>
          <small>{sums.draft ? tx(T.draftsNotSent, { drafts: pl(sums.draft, { en: { one: "{n} draft", other: "{n} drafts" }, fr: { one: "{n} brouillon", other: "{n} brouillons" }, ar: { one: "مسودة واحدة", two: "مسودتان", few: "{n} مسودات", other: "{n} مسودة" }, da: { one: "مسودة وحدة", two: "جوج مسودات", few: "{n} مسودات", other: "{n} مسودة" } }) }) : tx(T.withinTerms)}</small>
        </button>
        <button type="button" className="kpi" data-alert={sums.overdueN > 0 || undefined} onClick={() => setFilter("overdue")} aria-pressed={filter === "overdue"}>
          <span className="kpi-label">{tx(W.overdue)}</span>
          <span className="kpi-num"><Money cents={sums.overdue} cur={cur} /></span>
          <small>{tx(T.overdueSub, { invoices: pl(sums.overdueN, N.invoices) })}</small>
        </button>
        <button type="button" className="kpi" onClick={() => setFilter("paid")} aria-pressed={filter === "paid"}>
          <span className="kpi-label">{tx(T.collected90)}</span>
          <span className="kpi-num"><Money cents={sums.paid90} cur={cur} /></span>
          <small>{pl(sums.paid90N, N.payments)}</small>
        </button>
      </section>
      <div className="split split-wide" data-open={selected ? "" : undefined}>
        <section className="list-panel" aria-label={tx(T.list)}>
          <div className="seg-tabs" role="tablist" aria-label={tx(T.status)}>
            {FILTERS.map((x) => <button key={x.key} role="tab" aria-selected={filter === x.key} onClick={() => setFilter(x.key as FilterKey)}>{tx(x.label)}<span className="seg-n">{rows ? f.num(count(x.key as FilterKey)) : ""}</span></button>)}
          </div>
          <label className="list-search">
            <IconSearch />
            <span className="sr-only">{tx(T.search)}</span>
            <input ref={searchRef} value={q} onChange={(e) => setQ(e.target.value)} placeholder={tx(T.searchPh)} onKeyDown={(e) => { if (e.key === "Escape") { setQ(""); e.currentTarget.blur(); } }} />
          </label>
          {!rows ? <div className="pad stack"><Skeleton h={40} /><Skeleton h={40} /></div> : visible.length === 0 ? <Empty title={T.noneHere} body={term ? tx(T.noMatch, { q }) : undefined} /> : (
            <table className="tbl tbl-inv">
              <thead><tr><th>{tx(T.number)}</th><th className="tbl-client">{tx(W.client)}</th><th className="num">{tx(T.amount)}</th><th>{tx(T.status)}</th></tr></thead>
              <tbody>
                {visible.map((i) => (
                  <tr key={i.id} aria-selected={i.id === selected} onClick={() => router.push(`/invoices?i=${i.id}`)}>
                    <td><Link href={`/invoices?i=${i.id}`} className="mono">{i.number}</Link><small className="tbl-m"><bdi>{client(i.client_id)?.name}</bdi></small><small>{f.day(i.issued_at, true)}</small></td>
                    <td className="tbl-client"><bdi>{client(i.client_id)?.name}</bdi></td>
                    <td className="num">{f.money(i.total_cents, cur)}</td>
                    <td><StatusTag i={i} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
        <section className="detail-panel inv-wrap" aria-label={tx(T.invoiceAria)}>
          {current ? <InvoiceDoc key={current.id + current.status + current.total_cents} inv={current} onChanged={load} /> : <div className="detail-empty"><Empty title={T.select} body={tx(T.selectBody)} /></div>}
        </section>
      </div>

      <Modal open={creating !== null} onClose={() => setCreating(null)} title={W.newInvoice}
        footer={<><Button variant="ghost" onClick={() => setCreating(null)}>{tx(kitText.cancel)}</Button><Button variant="primary" onClick={createDraft}>{tx(T.createDraft)}</Button></>}>
        <Field label={W.client} hint={tx(T.dueHint, { n: ws?.payment_terms_days ?? 14 })}>
          <select className="k-select" value={creating ?? ""} onChange={(e) => setCreating(e.target.value)}>
            {clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </Field>
        <p className="muted">{tx(T.tip)}</p>
      </Modal>
    </>
  );
}

type Step = { key: string; kind: "sent" | "due" | Tone | "paid"; label: string; on: string; state: "done" | "late" | "planned" | "skipped"; reminder?: Reminder; offset?: number };

function InvoiceDoc({ inv, onChanged }: { inv: Invoice; onChanged: () => void }) {
  const { ws, clients, role } = useLedger();
  const { tx, rich, lang, plural: pl } = useI18n();
  const f = useFmt();
  const write = canWrite(role);
  const toast = useToast();
  const router = useRouter();
  const cur = ws?.currency ?? "USD";
  const c = clients.find((x) => x.id === inv.client_id);
  const [lines, setLines] = useState<Line[] | null>(null);
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [newLine, setNewLine] = useState({ description: "", quantity: 1, unit: Math.round((ws?.default_rate_cents ?? 9500) / 100) });
  const [busy, setBusy] = useState<string | null>(null);
  const [preview, setPreview] = useState<Step | null>(null);
  const [confirmVoid, setConfirmVoid] = useState(false);
  const [sending, setSending] = useState<{ to: string; subject: string; message: string } | null>(null);
  const [paying, setPaying] = useState<string | null>(null);
  const draft = inv.status === "draft" && write;
  const terms = ws?.payment_terms_days ?? 14;
  const dueIfSentToday = new Date(Date.now() + terms * 86_400_000).toISOString().slice(0, 10);
  const today = todayIso();

  const loadLines = useCallback(async () => {
    const [l, r] = await Promise.all([
      db().from("lg_invoice_lines").select("*").eq("invoice_id", inv.id).order("position"),
      db().from("lg_reminders").select("*").eq("invoice_id", inv.id).order("step"),
    ]);
    setLines((l.data as Line[]) ?? []);
    setReminders((r.data as Reminder[]) ?? []);
  }, [inv.id]);
  useEffect(() => { loadLines(); }, [loadLines]);

  async function update(patch: Partial<Invoice>, msg: Tx, key: string) {
    setBusy(key);
    const { error } = await db().from("lg_invoices").update(patch).eq("id", inv.id);
    setBusy(null);
    if (error) { toast(friendlyError(error), "bad"); return false; }
    toast(msg, "good");
    changed();
    onChanged();
    return true;
  }
  function openSend() {
    const m = mail("invoice", { name: greetName(c), number: inv.number, amount: fmtMoney(inv.total_cents, cur, lang), due: f.date(dueIfSentToday, { dateStyle: "long" }), days: 0, business: ws?.name ?? "" }, lang);
    setSending({ to: c?.email ?? "", subject: m.subject.replace(/[⁨⁩]/g, ""), message: m.body.replace(/[⁨⁩]/g, "") });
  }
  async function send() {
    if (!sending) return;
    const to = sending.to || c?.name || "";
    const ok = await update({ status: "sent", issued_at: todayIso(), due_at: dueIfSentToday }, txAll((l) => t(T.sentTo, l, { number: inv.number, to })), "sent");
    if (ok) { markDone("sent"); setSending(null); }
  }
  async function duplicate() {
    if (!ws || !lines) return;
    setBusy("dup");
    const { data, error } = await db().from("lg_invoices").insert({ workspace_id: ws.id, client_id: inv.client_id, status: "draft", issued_at: todayIso(), due_at: dueIfSentToday }).select("id, number").single();
    if (error || !data) { setBusy(null); return toast(friendlyError(error), "bad"); }
    if (lines.length) {
      const { error: e2 } = await db().from("lg_invoice_lines").insert(lines.map((l, i) => ({ invoice_id: data.id, workspace_id: ws.id, description: l.description, quantity: l.quantity, unit_cents: l.unit_cents, position: i + 1 })));
      if (e2) { setBusy(null); return toast(friendlyError(e2), "bad"); }
    }
    setBusy(null);
    changed();
    toast(txAll((l) => t(T.dupDone, l, { number: data.number, from: inv.number })), "good");
    onChanged();
    router.push(`/invoices?i=${data.id}`);
  }
  async function addLine(e: React.FormEvent) {
    e.preventDefault();
    if (!ws || !newLine.description.trim()) return;
    setBusy("line");
    const { error } = await db().from("lg_invoice_lines").insert({
      invoice_id: inv.id, workspace_id: ws.id, description: newLine.description.trim(), quantity: newLine.quantity,
      unit_cents: Math.round(newLine.unit * 100), position: (lines?.length ?? 0) + 1,
    });
    setBusy(null);
    if (error) return toast(friendlyError(error), "bad");
    setNewLine((n) => ({ ...n, description: "", quantity: 1 }));
    await loadLines();
    onChanged();
  }
  async function removeLine(id: string) {
    const { error } = await db().from("lg_invoice_lines").delete().eq("id", id);
    if (error) return toast(friendlyError(error), "bad");
    await loadLines();
    onChanged();
  }

  // the reminder timeline: sent, due, each reminder step after the due date, and the payment when there is one
  const steps: Step[] = useMemo(() => {
    const paidDay = inv.paid_at?.slice(0, 10) ?? null;
    const out: Step[] = [
      { key: "sent", kind: "sent", label: tx(T.sentStep), on: inv.issued_at, state: "done" },
      { key: "due", kind: "due", label: tx(T.dueStep), on: inv.due_at, state: inv.status === "paid" && paidDay && paidDay <= inv.due_at ? "skipped" : inv.due_at < today && inv.status === "sent" ? "late" : inv.due_at <= today ? "done" : "planned" },
    ];
    (ws?.reminder_days ?? [3, 10, 21]).forEach((d, i) => {
      const tone: Tone = i === 0 ? "gentle" : i === 1 ? "firm" : "final";
      const on = new Date(new Date(inv.due_at + "T12:00:00").getTime() + d * 86_400_000).toISOString().slice(0, 10);
      const sent = reminders.find((r) => r.step === i + 1);
      out.push({ key: `r${i}`, kind: tone, label: `${tx(W[tone])}`, offset: d, on: sent ? sent.sent_at.slice(0, 10) : on, reminder: sent, state: sent ? "done" : inv.status === "paid" || inv.status === "void" || !ws?.reminders_enabled ? "skipped" : "planned" });
    });
    if (inv.status === "paid" && paidDay) {
      out.push({ key: "paid", kind: "paid", label: tx(T.paidStep), on: paidDay, state: "done" });
      // in the order of the days, with the payment where it happened
      out.sort((a, b) => a.on.localeCompare(b.on) || (a.kind === "paid" ? 1 : b.kind === "paid" ? -1 : 0));
    }
    return out;
  }, [inv, ws, reminders, today, tx]);

  const previewMail = useMemo(() => {
    if (!preview || preview.kind === "sent" || preview.kind === "due" || preview.kind === "paid") return null;
    if (preview.reminder) return reminderText(preview.reminder, inv, c, ws, lang);
    const late = Math.max(1, daysBetween(inv.due_at, preview.on));
    const m = mail(preview.kind, { name: greetName(c), number: inv.number, amount: fmtMoney(inv.total_cents, cur, lang), due: f.day(inv.due_at), days: late, business: ws?.name ?? "" }, lang);
    return m;
  }, [preview, inv, c, ws, lang, cur, f]);

  return (
    <>
      <div className="inv-actions no-print">
        <button className="back-link" onClick={() => router.push("/invoices")}><IconBack />{tx(W.allInvoices)}</button>
        <span className="inv-actions-end">
          {draft && <Button size="sm" variant="primary" disabled={!lines?.length} onClick={openSend}><IconSend />{tx(T.sendInvoice)}</Button>}
          {write && inv.status === "sent" && <Button size="sm" variant="primary" onClick={() => setPaying(todayIso())}>{tx(T.recordPayment)}</Button>}
          <Button size="sm" onClick={() => window.print()}><IconPrint />{tx(T.print)}</Button>
          {write && <Button size="sm" variant="ghost" busy={busy === "dup"} onClick={duplicate} title={tx(T.duplicateHint)}><IconCopy />{tx(T.duplicate)}</Button>}
          {write && (inv.status === "sent" || draft) && <Button size="sm" variant="ghost" onClick={() => setConfirmVoid(true)}>{tx(T.void)}</Button>}
        </span>
      </div>

      <article className="inv-doc print-area" data-status={isOverdue(inv) ? "overdue" : inv.status}>
        <header className="inv-top">
          <div className="inv-from">
            <p className="inv-biz">{ws?.name}</p>
            {ws?.invoice_details && <p className="inv-biz-details">{ws.invoice_details}</p>}
          </div>
          <div className="inv-id">
            <span className="inv-kicker">{tx(T.invoice)}</span>
            <span className="inv-no mono" dir="ltr">{inv.number}</span>
            <StatusTag i={inv} />
          </div>
        </header>
        <dl className="inv-facts">
          <div className="inv-to"><dt>{tx(T.billedTo)}</dt><dd><strong><bdi>{c?.name}</bdi></strong>{c?.contact_name && <span>{c.contact_name}</span>}{c?.email && <bdi dir="ltr">{c.email}</bdi>}</dd></div>
          <div><dt>{tx(T.issued)}</dt><dd>{f.date(inv.issued_at, { dateStyle: "long" })}</dd></div>
          <div><dt>{tx(inv.status === "paid" ? T.paidOn : T.due)}</dt><dd>{f.date(inv.status === "paid" && inv.paid_at ? inv.paid_at : inv.due_at, { dateStyle: "long" })}</dd></div>
        </dl>
        <table className="inv-lines">
          <thead><tr><th>{tx(T.description)}</th><th className="num">{tx(T.qty)}</th><th className="num">{tx(T.rate)}</th><th className="num">{tx(T.amount)}</th>{draft && <th className="no-print"><span className="sr-only">{tx(T.remove)}</span></th>}</tr></thead>
          <tbody>
            {lines === null ? <tr><td colSpan={4}><Skeleton h={18} /></td></tr> : lines.length === 0 ? (
              <tr><td colSpan={draft ? 5 : 4} className="muted">{tx(T.noLines)}</td></tr>
            ) : lines.map((l) => (
              <tr key={l.id}>
                <td>{phrase(l.description, lang)}</td><td className="num">{f.num(Number(l.quantity), { maximumFractionDigits: 2 })}</td><td className="num">{f.money(l.unit_cents, cur)}</td>
                <td className="num">{f.money(Math.round(Number(l.quantity) * l.unit_cents), cur)}</td>
                {draft && <td className="num no-print"><button className="k-link line-del" onClick={() => removeLine(l.id)} aria-label={tx(T.removeX, { x: l.description })}>{tx(T.remove)}</button></td>}
              </tr>
            ))}
          </tbody>
        </table>
        {draft && (
          <form className="line-form no-print" onSubmit={addLine}>
            <label className="sr-only" htmlFor="ld">{tx(T.lineDesc)}</label>
            <input id="ld" className="k-input" placeholder={tx(T.linePh)} maxLength={300} value={newLine.description} onChange={(e) => setNewLine((n) => ({ ...n, description: e.target.value }))} />
            <label className="sr-only" htmlFor="lq">{tx(T.qty)}</label>
            <input id="lq" className="k-input" type="number" dir="ltr" min={0.25} step={0.25} value={newLine.quantity} onChange={(e) => setNewLine((n) => ({ ...n, quantity: Math.max(0.25, Number(e.target.value)) }))} />
            <label className="sr-only" htmlFor="lu">{tx(T.rate)}</label>
            <input id="lu" className="k-input" type="number" dir="ltr" min={0} value={newLine.unit} onChange={(e) => setNewLine((n) => ({ ...n, unit: Math.max(0, Number(e.target.value)) }))} />
            <Button size="sm" type="submit" busy={busy === "line"} disabled={!newLine.description.trim()}>{tx(T.addLine)}</Button>
          </form>
        )}
        <div className="inv-total">
          <span>{tx(inv.status === "paid" ? T.total : T.amountDue)}</span>
          <Money cents={inv.total_cents} cur={cur} />
        </div>
        <p className="inv-foot">{termsDays(inv) === 0 ? tx(T.onReceipt) : tx(T.within, { days: plural(termsDays(inv), N.days, lang) })} {tx(T.thanks)}</p>
      </article>

      {inv.status !== "draft" && inv.status !== "void" && (
        <section className="rem no-print" aria-labelledby="rem-h">
          <header className="rem-head">
            <h3 id="rem-h"><IconMail />{tx(T.auto)}</h3>
            <p>{ws?.reminders_enabled ? tx(T.autoSub) : rich(T.off, { link: <Link href="/settings">{tx(T.settingsLink)}</Link> })}</p>
          </header>
          <ol className="tl" aria-label={tx(T.reminders)}>
            {steps.map((s) => {
              const isMail = s.kind === "gentle" || s.kind === "firm" || s.kind === "final";
              return (
                <li key={s.key} className="tl-step" data-kind={s.kind} data-state={s.state}>
                  <span className="tl-dot" aria-hidden />
                  <span className="tl-when">{s.offset != null ? `+${pl(s.offset, N.days)}` : s.label}</span>
                  {isMail ? <ToneTag tone={s.kind as Tone} /> : null}
                  <time className="tl-date" dateTime={s.on}>{f.day(s.on)}</time>
                  {isMail && (
                    <span className="tl-act">
                      {s.state === "done" ? <button type="button" className="k-link" onClick={() => setPreview(s)}>{tx(T.readEmail)}</button>
                        : s.state === "skipped" ? <span className="muted">{tx(T.notNeeded)}</span>
                        : <button type="button" className="k-link tl-preview" onClick={() => setPreview(s)}>{tx(T.scheduled)}, {tx(T.preview).toLowerCase()}</button>}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </section>
      )}

      <Modal open={!!preview && !!previewMail} onClose={() => setPreview(null)} title={previewMail?.subject.replace(/[⁨⁩]/g, "") ?? ""}
        footer={<Button onClick={() => setPreview(null)}>{tx(kitText.close)}</Button>}>
        <p className="muted">{tx(T.to, { email: preview?.reminder?.to_email ?? c?.email ?? "" })}{preview && !preview.reminder ? `. ${tx(T.willSend, { date: f.date(preview.on, { dateStyle: "long" }) })}` : ""}</p>
        <div className="mail-body">{previewMail?.body}</div>
        <p className="muted small">{tx(T.logged)}</p>
      </Modal>
      <Modal open={!!sending} onClose={() => setSending(null)} title={txAll((l) => t(T.sendTitle, l, { number: inv.number }))} wide
        footer={<><Button variant="ghost" onClick={() => setSending(null)}>{tx(kitText.cancel)}</Button><Button variant="primary" busy={busy === "sent"} disabled={!sending?.to.trim()} onClick={send}><IconSend />{tx(T.sendInvoice)}</Button></>}>
        {sending && (
          <div className="send-grid">
            <div className="k-stack">
              <Field label={T.toLabel}><input className="k-input" type="email" dir="ltr" value={sending.to} onChange={(e) => setSending({ ...sending, to: e.target.value })} /></Field>
              <Field label={T.subject}><input className="k-input" value={sending.subject} onChange={(e) => setSending({ ...sending, subject: e.target.value })} /></Field>
              <Field label={T.message}><textarea className="k-textarea" rows={8} value={sending.message} onChange={(e) => setSending({ ...sending, message: e.target.value })} /></Field>
            </div>
            <aside className="send-sum" aria-label={tx(T.summary)}>
              <p className="send-label">{tx(T.attached)}</p>
              <p className="send-file"><IconPrint /><span className="mono" dir="ltr">{inv.number}.pdf</span></p>
              <dl>
                <div><dt>{tx(T.amount)}</dt><dd className="num">{f.money(inv.total_cents, cur)}</dd></div>
                <div><dt>{tx(T.issued)}</dt><dd>{f.day(todayIso(), true)}</dd></div>
                <div><dt>{tx(T.due)}</dt><dd>{f.day(dueIfSentToday, true)}</dd></div>
                <div><dt>{tx(T.remindersRow)}</dt><dd>{ws?.reminders_enabled ? tx(T.remDays, { days: (ws.reminder_days ?? []).map((n) => f.num(n)).join(f.lang === "ar" || f.lang === "da" ? "، " : ", ") }) : tx(T.offWord)}</dd></div>
              </dl>
            </aside>
          </div>
        )}
        <p className="muted small">{tx(T.noDelivery)}</p>
      </Modal>
      <Modal open={paying !== null} onClose={() => setPaying(null)} title={txAll((l) => t(T.payTitle, l, { number: inv.number }))}
        footer={<><Button variant="ghost" onClick={() => setPaying(null)}>{tx(kitText.cancel)}</Button><Button variant="primary" busy={busy === "paid"} disabled={!paying} onClick={async () => { if (paying && await update({ status: "paid", paid_at: new Date(paying + "T12:00:00").toISOString() }, txAll((l) => t(T.paidDone, l, { number: inv.number })), "paid")) setPaying(null); }}>{tx(T.recordPayment)}</Button></>}>
        <p>{tx(T.paidFull, { client: c?.name ?? "", amount: f.money(inv.total_cents, cur) })}</p>
        <Field label={T.payDate} hint={tx(T.payHint)}>
          <input className="k-input" type="date" max={todayIso()} min={inv.issued_at} value={paying ?? ""} onChange={(e) => setPaying(e.target.value)} />
        </Field>
      </Modal>
      <Modal open={confirmVoid} onClose={() => setConfirmVoid(false)} title={txAll((l) => t(T.voidTitle, l, { number: inv.number }))}
        footer={<><Button variant="ghost" onClick={() => setConfirmVoid(false)}>{tx(T.keep)}</Button><Button variant="danger" onClick={() => { setConfirmVoid(false); update({ status: "void" }, txAll((l) => t(T.voided, l, { number: inv.number })), "void"); }}>{tx(T.voidIt)}</Button></>}>
        <p>{tx(T.voidBody)}</p>
      </Modal>
    </>
  );
}
