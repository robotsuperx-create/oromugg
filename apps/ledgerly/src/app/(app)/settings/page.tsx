"use client";
import { Button, Field, Skeleton, txAll, useI18n, useToast } from "@orom/saas-kit";
import { useEffect, useState } from "react";
import { db, friendlyError, useLedger, type Workspace } from "@/lib/data";
import { fmtMoney, t } from "@/lib/fmt";
import { mail, type Tone } from "@/lib/sample";
import { ToneTag } from "@/lib/ui";

const TONES: Tone[] = ["gentle", "firm", "final"];
const TONE_NAME = {
  gentle: { en: "friendly", fr: "courtoise", ar: "الودّي", da: "بلطف" },
  firm: { en: "firm", fr: "ferme", ar: "الحازم", da: "بجدية" },
  final: { en: "final", fr: "finale", ar: "الأخير", da: "الأخير" },
};

const T = {
  ownerOnly: { en: "Only the workspace owner can change reminders and billing defaults.", fr: "Seul le propriétaire de l’espace peut modifier les relances et la facturation.", ar: "وحده مالك مساحة العمل يمكنه تغيير التذكيرات وإعدادات الفوترة.", da: "غير مول المساحة اللي يقدر يبدّل التفكيرات والإعدادات ديال الفوترة." },
  reminders: { en: "Overdue reminders", fr: "Relances des retards", ar: "تذكيرات التأخير", da: "التفكيرات ديال التعطال" },
  remindersBody: { en: "Every morning Ledgerly checks for overdue invoices and sends the next step. Each invoice gets at most one email per step, and paying or voiding it stops the sequence.", fr: "Chaque matin, Ledgerly repère les factures en retard et envoie l’étape suivante. Chaque facture reçoit au plus un e-mail par étape, et le paiement ou l’annulation arrête la séquence.", ar: "كل صباح يتحقّق Ledgerly من الفواتير المتأخرة ويرسل الخطوة التالية. تتلقى كل فاتورة رسالة واحدة على الأكثر في كل خطوة، ويتوقف التسلسل عند دفعها أو إلغائها.", da: "كل صباح Ledgerly كيشوف الفاكتورات المتعطّلة وكيصيفط المرحلة اللي جاية. كل فاكتورة كيوصلها إيميل واحد فكل مرحلة على الأكثر، وملي تتخلّص ولا تتلغى كتوقف السلسلة." },
  send: { en: "Send overdue reminders", fr: "Envoyer les relances", ar: "إرسال تذكيرات التأخير", da: "صيفط التفكيرات" },
  sequence: { en: "Sequence", fr: "Séquence", ar: "التسلسل", da: "السلسلة" },
  daysAfter: { en: "days after the due date", fr: "jours après l’échéance", ar: "أيام بعد الاستحقاق", da: "يوم من بعد آخر أجل" },
  daysFor: { en: "Days after the due date for the {tone} reminder", fr: "Jours après l’échéance pour la relance « {tone} »", ar: "عدد الأيام بعد الاستحقاق للتذكير «{tone}»", da: "شحال من يوم من بعد آخر أجل للتفكير «{tone}»" },
  order: { en: "Each step must come later than the one before it.", fr: "Chaque étape doit venir après la précédente.", ar: "يجب أن تأتي كل خطوة بعد سابقتها.", da: "كل مرحلة خاصها تجي من بعد اللي قبلها." },
  previewOf: { en: "What your client reads", fr: "Ce que lit votre client", ar: "ما يقرؤه عميلك", da: "شنو غادي يقرا الكليان ديالك" },
  preview: { en: "Preview", fr: "Aperçu", ar: "معاينة", da: "شوف" },
  previewTab: { en: "Preview of the {tone} reminder", fr: "Aperçu de la relance « {tone} »", ar: "معاينة التذكير «{tone}»", da: "شوف التفكير «{tone}»" },
  billing: { en: "Billing defaults", fr: "Réglages de facturation", ar: "إعدادات الفوترة", da: "الإعدادات ديال الفوترة" },
  bizName: { en: "Business name", fr: "Nom de l’entreprise", ar: "اسم النشاط التجاري", da: "سمية الخدمة ديالك" },
  currency: { en: "Currency", fr: "Devise", ar: "العملة", da: "العملة" },
  terms: { en: "Payment terms (days)", fr: "Délai de paiement (jours)", ar: "مهلة الدفع (أيام)", da: "أجل الخلاص (أيام)" },
  rate: { en: "Default hourly rate ({cur})", fr: "Taux horaire par défaut ({cur})", ar: "سعر الساعة الافتراضي ({cur})", da: "تمن الساعة العادي ({cur})" },
  details: { en: "Details on invoices", fr: "Mentions sur les factures", ar: "بيانات الفواتير", da: "المعلومات اللي فالفاكتورات" },
  detailsHint: { en: "Printed under your business name: address, email, tax number or bank details.", fr: "Imprimées sous le nom de l’entreprise : adresse, e-mail, numéro de TVA ou coordonnées bancaires.", ar: "تُطبع تحت اسم نشاطك: العنوان أو البريد أو الرقم الضريبي أو البيانات البنكية.", da: "كيتطبعو تحت السمية ديالك: العنوان، الإيميل، الرقم الضريبي ولا الحساب البنكي." },
  saveSettings: { en: "Save settings", fr: "Enregistrer", ar: "حفظ الإعدادات", da: "سجّل الإعدادات" },
  saved: { en: "Settings saved", fr: "Paramètres enregistrés", ar: "حُفظت الإعدادات", da: "الإعدادات تسجّلات" },
};

export default function Settings() {
  const { ws, reloadWs, role } = useLedger();
  const { tx, lang, date } = useI18n();
  const owner = role === "owner";
  const toast = useToast();
  const [f, setF] = useState<Workspace | null>(null);
  const [saving, setSaving] = useState(false);
  const [show, setShow] = useState<Tone>("gentle");
  useEffect(() => { if (ws) setF({ ...ws, reminder_days: [...ws.reminder_days] }); }, [ws]);
  if (!f) return <Skeleton h={420} />;

  const days = f.reminder_days;
  const ordered = days.every((d, i) => i === 0 || d > days[i - 1]);
  async function save() {
    if (!f || !ordered) return;
    setSaving(true);
    const { error } = await db().from("lg_workspaces").update({
      name: f.name.trim(), payment_terms_days: f.payment_terms_days, default_rate_cents: f.default_rate_cents,
      reminders_enabled: f.reminders_enabled, reminder_days: f.reminder_days, currency: f.currency, invoice_details: f.invoice_details.trim(),
    }).eq("id", f.id);
    setSaving(false);
    if (error) return toast(friendlyError(error), "bad");
    await reloadWs();
    toast(T.saved, "good");
  }
  const i = TONES.indexOf(show);
  const due = new Date(Date.now() - (days[i] ?? 3) * 86_400_000);
  const sample = mail(show, { name: "Megan", number: "NL-0142", amount: fmtMoney(418000, f.currency, lang), due: date(due, { month: "long", day: "numeric" }), days: days[i] ?? 3, business: f.name }, lang);

  return (
    <fieldset className="settings" disabled={!owner}>
      {!owner && <p className="k-warn-line">{tx(T.ownerOnly)}</p>}
      <section className="panel settings-sec">
        <div className="switch-row">
          <div>
            <h2>{tx(T.reminders)}</h2>
            <p className="muted">{tx(T.remindersBody)}</p>
          </div>
          <label className="switch">
            <input type="checkbox" checked={f.reminders_enabled} onChange={(e) => setF({ ...f, reminders_enabled: e.target.checked })} />
            <span aria-hidden /> <span className="sr-only">{tx(T.send)}</span>
          </label>
        </div>
        <div className="seq-wrap" data-off={!f.reminders_enabled || undefined}>
          <ol className="seq-edit" aria-label={tx(T.sequence)}>
            {days.map((d, k) => (
              <li key={k} data-on={show === TONES[k] || undefined}>
                <span className="seq-n" aria-hidden>{k + 1}</span>
                <ToneTag tone={TONES[k]} />
                <label>
                  <span className="sr-only">{tx(T.daysFor, { tone: tx(TONE_NAME[TONES[k]]) })}</span>
                  <input className="k-input" type="number" dir="ltr" min={1} max={90} value={d} disabled={!f.reminders_enabled}
                    onChange={(e) => { const n = [...days]; n[k] = Math.max(1, Math.min(90, Number(e.target.value))); setF({ ...f, reminder_days: n }); }} />
                  <span aria-hidden>{tx(T.daysAfter)}</span>
                </label>
                <button type="button" className="seq-show" aria-pressed={show === TONES[k]} aria-label={tx(T.previewTab, { tone: tx(TONE_NAME[TONES[k]]) })} onClick={() => setShow(TONES[k])}>{tx(T.preview)}</button>
              </li>
            ))}
          </ol>
          {!ordered && <p className="bad small" role="alert">{tx(T.order)}</p>}
          <div className="mail-preview" aria-live="polite" aria-label={tx(T.previewOf)}>
            <p className="mail-k">{tx(T.previewOf)}</p>
            <p className="mail-subject">{sample.subject}</p>
            <div className="mail-body">{sample.body}</div>
          </div>
        </div>
      </section>
      <section className="panel settings-sec">
        <h2>{tx(T.billing)}</h2>
        <div className="settings-grid">
          <Field label={T.bizName}><input className="k-input" maxLength={120} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></Field>
          <Field label={T.currency}>
            <select className="k-select" value={f.currency} onChange={(e) => setF({ ...f, currency: e.target.value })}>
              {["USD", "EUR", "GBP", "CAD"].map((c) => <option key={c}>{c}</option>)}
            </select>
          </Field>
          <Field label={T.terms}><input className="k-input" type="number" dir="ltr" min={0} max={120} value={f.payment_terms_days} onChange={(e) => setF({ ...f, payment_terms_days: Math.max(0, Math.min(120, Number(e.target.value))) })} /></Field>
          <Field label={txAll((l) => t(T.rate, l, { cur: f.currency }))}><input className="k-input" type="number" dir="ltr" min={0} value={Math.round(f.default_rate_cents / 100)} onChange={(e) => setF({ ...f, default_rate_cents: Math.max(0, Number(e.target.value)) * 100 })} /></Field>
          <div className="settings-wide">
            <Field label={T.details} hint={tx(T.detailsHint)}>
              <textarea className="k-textarea" rows={3} maxLength={300} value={f.invoice_details} placeholder={"12 Mill Lane, Bristol\nhello@yourstudio.com · VAT GB 123 4567 89"} onChange={(e) => setF({ ...f, invoice_details: e.target.value })} style={{ minHeight: 84 }} />
            </Field>
          </div>
        </div>
      </section>
      {owner && <div className="settings-bar"><Button variant="primary" busy={saving} disabled={!ordered || !f.name.trim()} onClick={save}>{tx(T.saveSettings)}</Button></div>}
    </fieldset>
  );
}
