"use client";
import { PlanSettings, Skeleton, planOf, type Usage } from "@orom/saas-kit";
import { useEffect, useState } from "react";
import { db, DEFAULT_PLAN, PLANS, useClinic } from "@/lib/data";

const L = {
  practitioners: { en: "Bookable practitioners", fr: "Praticiens réservables", ar: "معالجون قابلون للحجز", da: "المعالجين اللي يتحجز عندهم" },
  staff: { en: "Team members", fr: "Membres de l’équipe", ar: "أعضاء الفريق", da: "الناس ف الفرقة" },
  patients: { en: "Patients on file", fr: "Patients au dossier", ar: "المرضى في السجل", da: "المرضى ف الملفات" },
  appointments: { en: "Appointments this month", fr: "Rendez-vous ce mois-ci", ar: "مواعيد هذا الشهر", da: "مواعد هاد الشهر" },
  locked: { en: "Only the clinic owner can change the plan.", fr: "Seul le titulaire peut changer de formule.", ar: "وحده مالك العيادة يمكنه تغيير الباقة.", da: "غير مول العيادة اللي يقدر يبدّل الباقة." },
};

export default function PlanPage() {
  const { clinic, members, role, setPlan } = useClinic();
  const [counts, setCounts] = useState<{ patients: number; month: number; invites: number } | null>(null);
  useEffect(() => {
    if (!clinic) return;
    const now = new Date();
    const month = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
    Promise.all([
      db().from("cf_patients").select("id", { count: "exact", head: true }),
      db().from("cf_appointments").select("id", { count: "exact", head: true }).gte("starts_at", month).neq("status", "cancelled"),
      // Only the owner can list invitations; open ones for new people take a seat.
      role === "owner"
        ? db().from("cf_invites").select("id", { count: "exact", head: true }).is("accepted_at", null).is("member_id", null).gt("expires_at", now.toISOString())
        : Promise.resolve({ count: 0 }),
    ]).then(([p, a, i]) => setCounts({ patients: p.count ?? 0, month: a.count ?? 0, invites: i.count ?? 0 }));
  }, [clinic, members, role]);
  if (!clinic) return <Skeleton h={320} />;
  const usage: Usage[] | null = counts && [
    { key: "practitioners", label: L.practitioners, used: members.filter((m) => m.is_bookable).length },
    { key: "staff", label: L.staff, used: members.length + counts.invites },
    { key: "patients", label: L.patients, used: counts.patients },
    { key: "appointments", label: L.appointments, used: counts.month },
  ];
  return (
    <PlanSettings
      plans={PLANS} current={planOf(PLANS, clinic.plan, DEFAULT_PLAN)} usage={usage} currency={clinic.currency}
      canChange={role === "owner"} lockedNote={L.locked} onChange={setPlan}
    />
  );
}
