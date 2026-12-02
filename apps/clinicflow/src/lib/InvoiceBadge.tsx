"use client";
import { Badge, useI18n } from "@orom/saas-kit";
import { INVOICE_STATUS_TX, OVERDUE_TX, type Invoice } from "./data";

/** An invoice that is still owed after its due date (the end of that day, in the viewer's calendar). */
export const isOverdue = (i: Pick<Invoice, "status" | "due_at">) => i.status === "sent" && new Date(i.due_at) < new Date(new Date().toDateString());

export function InvoiceBadge({ i }: { i: Pick<Invoice, "status" | "due_at"> }) {
  const { tx } = useI18n();
  if (isOverdue(i)) return <Badge tone="bad">{tx(OVERDUE_TX)}</Badge>;
  return <Badge tone={i.status === "paid" ? "good" : i.status === "sent" ? "warn" : "neutral"}>{tx(INVOICE_STATUS_TX[i.status])}</Badge>;
}
