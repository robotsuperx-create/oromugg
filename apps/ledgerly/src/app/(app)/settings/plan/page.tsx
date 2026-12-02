"use client";
import { PlanSettings, Skeleton, planOf, type Usage } from "@orom/saas-kit";
import { useEffect, useState } from "react";
import { db, DEFAULT_PLAN, PLANS, useLedger } from "@/lib/data";

const U = {
  clients: { en: "Clients", fr: "Clients", ar: "العملاء", da: "الكليان" },
  seats: { en: "Team members", fr: "Membres de l’équipe", ar: "أعضاء الفريق", da: "الناس فالفرقة" },
  invoices: { en: "Invoices this month", fr: "Factures ce mois-ci", ar: "فواتير هذا الشهر", da: "الفاكتورات ديال هاد الشهر" },
  locked: { en: "Only the workspace owner can change the plan.", fr: "Seul le propriétaire de l’espace peut changer d’offre.", ar: "وحده مالك مساحة العمل يمكنه تغيير الخطة.", da: "غير مول المساحة اللي يقدر يبدّل الباقة." },
};

export default function PlanPage() {
  const { ws, clients, role, setPlan } = useLedger();
  const [counts, setCounts] = useState<{ month: number; seats: number } | null>(null);
  useEffect(() => {
    if (!ws) return;
    const now = new Date();
    const first = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-01`;
    Promise.all([
      db().from("lg_invoices").select("id", { count: "exact", head: true }).gte("issued_at", first),
      db().from("lg_members").select("id", { count: "exact", head: true }).eq("workspace_id", ws.id),
      // Open invitations take a seat too; only the owner can list them.
      role === "owner"
        ? db().from("lg_invites").select("id", { count: "exact", head: true }).is("accepted_at", null).gt("expires_at", now.toISOString())
        : Promise.resolve({ count: 0 }),
    ]).then(([inv, m, i]) => setCounts({ month: inv.count ?? 0, seats: 1 + (m.count ?? 0) + (i.count ?? 0) }));
  }, [ws, role]);
  if (!ws) return <Skeleton h={320} />;
  const usage: Usage[] | null = counts && [
    { key: "clients", label: U.clients, used: clients.length },
    { key: "seats", label: U.seats, used: counts.seats },
    { key: "invoices", label: U.invoices, used: counts.month },
  ];
  return (
    <PlanSettings
      plans={PLANS} current={planOf(PLANS, ws.plan, DEFAULT_PLAN)} usage={usage} currency={ws.currency}
      canChange={role === "owner"} lockedNote={U.locked} onChange={setPlan}
    />
  );
}
