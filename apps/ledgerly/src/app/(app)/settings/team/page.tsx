"use client";
import { Skeleton, TeamSettings, planOf, useAuth, useI18n, type TeamRole } from "@orom/saas-kit";
import { useSearchParams } from "next/navigation";
import { Suspense, useMemo } from "react";
import { DEFAULT_PLAN, ledgerlyTeam, PLANS, ROLE_LABEL, useLedger } from "@/lib/data";

const ROLES: TeamRole[] = [
  {
    value: "collaborator", label: ROLE_LABEL.collaborator,
    description: { en: "Tracks time, moves deals and works on clients, projects and invoices. Cannot change settings.", fr: "Saisit du temps, fait avancer les affaires et travaille sur les clients, projets et factures. Ne peut pas modifier les paramètres.", ar: "يسجّل الوقت ويحرّك الصفقات ويعمل على العملاء والمشاريع والفواتير. لا يمكنه تغيير الإعدادات.", da: "كيسجّل الوقت، كيحرّك الصفقات وكيخدم على الكليان والمشاريع والفاكتورات. ما يقدرش يبدّل الإعدادات." },
  },
  {
    value: "accountant", label: ROLE_LABEL.accountant,
    description: { en: "Reads invoices, payments and reports, and exports them. Cannot edit anything.", fr: "Consulte les factures, paiements et rapports, et les exporte. Ne peut rien modifier.", ar: "يطّلع على الفواتير والدفعات والتقارير ويصدّرها. لا يمكنه تعديل أي شيء.", da: "كيشوف الفاكتورات والخلاص والتقارير وكيصدّرهم. ما يقدر يبدّل والو." },
  },
  { value: "owner", label: ROLE_LABEL.owner, description: { en: "Created the workspace.", fr: "A créé l’espace.", ar: "أنشأ مساحة العمل.", da: "هو اللي دار المساحة." }, invitable: false },
];
const INTRO = {
  owner: { en: "Give a collaborator or your accountant their own sign-in instead of sharing yours.", fr: "Donnez à un collaborateur ou à votre comptable son propre accès plutôt que de partager le vôtre.", ar: "امنح المتعاون أو المحاسب حساب دخول خاصًا به بدل مشاركة حسابك.", da: "عطي للمتعاون ولا للكونطابل ديالك دخول ديالو بوحدو، فبلاصة ما تعطيه ديالك." },
  other: { en: "Only the workspace owner can invite people or change roles.", fr: "Seul le propriétaire de l’espace peut inviter des personnes ou changer les rôles.", ar: "وحده مالك مساحة العمل يمكنه دعوة الأشخاص أو تغيير الأدوار.", da: "غير مول المساحة اللي يقدر يعرض الناس ولا يبدّل الأدوار." },
};

function Team() {
  const { ws, role } = useLedger();
  const { profile } = useAuth();
  const { tx, lang } = useI18n();
  const open = useSearchParams().get("invite") === "1";
  const api = useMemo(() => (ws && profile ? ledgerlyTeam(ws.id, profile.id, role, lang) : null), [ws, profile, role, lang]);
  if (!ws || !api) return <Skeleton h={240} />;
  return (
    <TeamSettings
      api={api}
      roles={ROLES}
      seats={planOf(PLANS, ws.plan, DEFAULT_PLAN).limits.seats}
      canManage={role === "owner"}
      startOpen={open}
      planHref="/settings/plan"
      intro={tx(role === "owner" ? INTRO.owner : INTRO.other)}
    />
  );
}

export default function TeamPage() {
  return <Suspense fallback={<Skeleton h={240} />}><Team /></Suspense>;
}
