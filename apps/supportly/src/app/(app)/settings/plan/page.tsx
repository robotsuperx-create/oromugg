"use client";
import { PlanSettings, Skeleton, planOf, type Usage } from "@orom/saas-kit";
import { useEffect, useState } from "react";
import { canManage, db, DEFAULT_PLAN, PLANS, useWorkspace } from "@/lib/data";

const T = {
  answers: { en: "AI answers this month", fr: "Réponses IA ce mois-ci", ar: "إجابات الذكاء الاصطناعي هذا الشهر", da: "الأجوبة بالذكاء الاصطناعي هاد الشهر" },
  articles: { en: "Help articles", fr: "Articles d’aide", ar: "مقالات المساعدة", da: "المقالات ديال المساعدة" },
  seats: { en: "Teammates", fr: "Coéquipiers", ar: "أعضاء الفريق", da: "الناس فالفريق" },
  locked: { en: "Only the owner or an admin can change the plan.", fr: "Seuls le propriétaire ou un admin peuvent changer d’offre.", ar: "يمكن للمالك أو المسؤول فقط تغيير الخطة.", da: "غير مول المساحة ولا الأدمين اللي يقدرو يبدّلو الباقة." },
};

export default function PlanPage() {
  const { ws, role, setPlan } = useWorkspace();
  const [counts, setCounts] = useState<{ answers: number; articles: number; seats: number } | null>(null);

  useEffect(() => {
    if (!ws) return;
    const now = new Date();
    const month = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
    Promise.all([
      db().from("sp_messages").select("id", { count: "exact", head: true }).eq("role", "bot").gte("created_at", month),
      db().from("sp_documents").select("id", { count: "exact", head: true }),
      db().from("sp_members").select("id", { count: "exact", head: true }).eq("workspace_id", ws.id),
      // Open invitations take a seat too; only the owner and admins can list them.
      canManage(role)
        ? db().from("sp_invites").select("id", { count: "exact", head: true }).is("accepted_at", null).gt("expires_at", now.toISOString())
        : Promise.resolve({ count: 0 }),
    ]).then(([a, d, m, i]) => setCounts({ answers: a.count ?? 0, articles: d.count ?? 0, seats: 1 + (m.count ?? 0) + (i.count ?? 0) }));
  }, [ws, role]);

  if (!ws) return <Skeleton h={320} />;
  const usage: Usage[] | null = counts && [
    { key: "answers", label: T.answers, used: counts.answers },
    { key: "articles", label: T.articles, used: counts.articles },
    { key: "seats", label: T.seats, used: counts.seats },
  ];
  return (
    <PlanSettings
      plans={PLANS} current={planOf(PLANS, ws.plan, DEFAULT_PLAN)} usage={usage}
      canChange={canManage(role)} lockedNote={T.locked} onChange={setPlan}
    />
  );
}
