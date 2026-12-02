"use client";
import { Skeleton, TeamSettings, planOf, useAuth, useI18n, type TeamRole } from "@orom/saas-kit";
import { useSearchParams } from "next/navigation";
import { Suspense, useMemo } from "react";
import { ROLE } from "@/lib/copy";
import { canManage, DEFAULT_PLAN, PLANS, supportlyTeam, useWorkspace } from "@/lib/data";

const ROLES: TeamRole[] = [
  { value: "agent", label: ROLE.agent, description: { en: "Replies to customers in the inbox and reads help articles.", fr: "Répond aux clients dans la boîte de réception et consulte les articles d’aide.", ar: "يرد على العملاء في صندوق الوارد ويقرأ مقالات المساعدة.", da: "كيجاوب الكليان فالبواط وكيقرا المقالات ديال المساعدة." } },
  { value: "admin", label: ROLE.admin, description: { en: "Everything a teammate can do, plus help articles, assistant settings, the team and the plan.", fr: "Tout ce que fait un coéquipier, plus les articles d’aide, les réglages de l’assistant, l’équipe et l’offre.", ar: "كل ما يمكن لعضو الفريق فعله، إضافة إلى مقالات المساعدة وإعدادات المساعد والفريق والخطة.", da: "كلشي اللي كيدير واحد من الفريق، زايد المقالات، الإعدادات ديال المساعد، الفريق والباقة." } },
  { value: "owner", label: ROLE.owner, description: { en: "Created the workspace.", fr: "A créé l’espace de travail.", ar: "أنشأ مساحة العمل.", da: "هو اللي صايب المساحة." }, invitable: false },
];
const INTRO = {
  admin: { en: "Teammates share the inbox. When the assistant hands off a conversation, anyone here can pick it up.", fr: "Les coéquipiers partagent la boîte de réception. Quand l’assistant passe la main, chacun peut reprendre la conversation.", ar: "يتشارك أعضاء الفريق صندوق الوارد. عندما يحوّل المساعد محادثة، يمكن لأي شخص هنا تولّيها.", da: "الفريق كيتقاسم البواط. ملي المساعد يدوّز شي محادثة، أي واحد هنا يقدر يشدّها." },
  agent: { en: "Teammates share the inbox. Only the owner or an admin can invite people or change roles.", fr: "Les coéquipiers partagent la boîte de réception. Seuls le propriétaire ou un admin peuvent inviter ou changer les rôles.", ar: "يتشارك أعضاء الفريق صندوق الوارد. يمكن للمالك أو المسؤول فقط دعوة الأشخاص أو تغيير الأدوار.", da: "الفريق كيتقاسم البواط. غير مول المساحة ولا الأدمين اللي يقدرو يعيطو على الناس ولا يبدّلو الأدوار." },
};

function Team() {
  const { ws, role } = useWorkspace();
  const { profile } = useAuth();
  const { tx, lang } = useI18n();
  const open = useSearchParams().get("invite") === "1";
  const api = useMemo(() => (ws && profile ? supportlyTeam(ws.id, profile.id, role, lang) : null), [ws, profile, role, lang]);
  if (!ws || !api) return <Skeleton h={240} />;
  return (
    <TeamSettings
      api={api}
      roles={ROLES}
      seats={planOf(PLANS, ws.plan, DEFAULT_PLAN).limits.seats}
      canManage={canManage(role)}
      startOpen={open}
      planHref="/settings/plan"
      intro={tx(canManage(role) ? INTRO.admin : INTRO.agent)}
    />
  );
}

export default function TeamPage() {
  return <Suspense fallback={<Skeleton h={240} />}><Team /></Suspense>;
}
