"use client";
/** Small pieces shared by Ledgerly's pages: big money numerals, invoice status, reminder tones, localized reminder text. */
import { useI18n, type Lang } from "@orom/saas-kit";
import type { ReactNode } from "react";
import { daysBetween, isOverdue, type Client, type Invoice, type Reminder, type Workspace } from "./data";
import { fmtDay, fmtMoney, moneyParts, plural } from "./fmt";
import { IconCheck } from "./icons";
import { isSystemReminder, mail, type MailKind } from "./sample";
import { N, STATUS_WORD, TONE_WORD, W } from "./words";

/** A money amount set as a numeral, with the currency sign smaller beside it. */
export function Money({ cents, cur = "USD", compact, className = "" }: { cents: number; cur?: string; compact?: boolean; className?: string }) {
  const { lang } = useI18n();
  const p = moneyParts(cents, cur, lang, { compact });
  const sym = <span className="money-sym">{p.symbol}</span>;
  return (
    <span className={`money ${className}`} aria-label={fmtMoney(cents, cur, lang, { compact })}>
      <span aria-hidden className="money-in">{p.before ? <>{sym}{p.value}</> : <>{p.value}{sym}</>}</span>
    </span>
  );
}

/** A number with a small unit after it: 31.5 h. */
export function Qty({ value, unit, label }: { value: string; unit: string; label?: string }) {
  return <span className="money" aria-label={label ?? `${value} ${unit}`}><span aria-hidden className="money-in">{value}<span className="money-unit">{unit}</span></span></span>;
}

/** Invoice state: overdue in signal, paid in ink with a check, awaiting as an outline, drafts dashed. */
export function StatusTag({ i, short }: { i: Pick<Invoice, "status" | "due_at">; short?: boolean }) {
  const { tx, plural: pl } = useI18n();
  if (isOverdue(i)) {
    const d = daysBetween(i.due_at, today());
    return <span className="tag tag-overdue">{short ? tx(W.overdue) : pl(d, N.daysLate)}</span>;
  }
  if (i.status === "paid") return <span className="tag tag-paid"><IconCheck />{tx(W.paid)}</span>;
  return <span className={`tag tag-${i.status}`}>{tx(STATUS_WORD[i.status])}</span>;
}
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

export function ToneTag({ tone }: { tone: Reminder["tone"] }) {
  const { tx } = useI18n();
  return <span className={`tone tone-${tone}`}>{tx(TONE_WORD[tone])}</span>;
}

/** Section header used inside panels: a title, an optional line of context and actions at the end. */
export function PanelHead({ title, sub, children, id }: { title: ReactNode; sub?: ReactNode; children?: ReactNode; id?: string }) {
  return (
    <header className="ph">
      <div><h2 id={id}>{title}</h2>{sub && <p>{sub}</p>}</div>
      {children && <div className="ph-end">{children}</div>}
    </header>
  );
}

/** The first name to greet a client with in a reminder. */
export const greetName = (c?: Pick<Client, "contact_name" | "name"> | null) => c?.contact_name?.replace(/^(Dr\.?|Mr\.?|Ms\.?|Mrs\.?)\s+/, "").split(" ")[0] || c?.name || "";

/** A reminder as the reader should see it: Ledgerly's own sequence is rewritten in their language; anything else is shown as stored. */
export function reminderText(r: Pick<Reminder, "tone" | "subject" | "body" | "sent_at">, inv: Pick<Invoice, "number" | "due_at" | "total_cents"> | null | undefined, c: Client | null | undefined, ws: Pick<Workspace, "name" | "currency"> | null, lang: Lang) {
  if (lang === "en" || !inv || !isSystemReminder(r.subject)) return { subject: r.subject, body: r.body };
  const days = Math.max(1, daysBetween(inv.due_at, r.sent_at.slice(0, 10)));
  return mail(r.tone as MailKind, {
    name: greetName(c), number: inv.number, amount: fmtMoney(inv.total_cents, ws?.currency ?? "USD", lang), due: fmtDay(inv.due_at, lang), days, business: ws?.name ?? "",
  }, lang);
}

export const pluralDays = (n: number, lang: Lang) => plural(n, N.days, lang);
