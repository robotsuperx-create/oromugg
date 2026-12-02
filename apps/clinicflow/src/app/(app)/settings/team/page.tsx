"use client";
import { Section, Skeleton, TeamSettings, planOf, useAuth, useI18n, type TxObj } from "@orom/saas-kit";
import { useSearchParams } from "next/navigation";
import { Suspense, useMemo } from "react";
import { clinicTeam, DEFAULT_PLAN, PLANS, useClinic } from "@/lib/data";
import { IconCheck, IconLock } from "@/lib/icons";
import { ROLE_TX } from "@/lib/words";

const ROLES = [
  { value: "practitioner", label: ROLE_TX.practitioner, description: { en: "Sees the schedule, writes clinical notes and bills sessions.", fr: "Voit l’agenda, rédige les notes cliniques et facture les séances.", ar: "يرى الجدول ويكتب الملاحظات السريرية ويفوتر الجلسات.", da: "كيشوف الأجندة، كيكتب الملاحظات الطبية وكيفوتري الحصص." } },
  { value: "front_desk", label: ROLE_TX.front_desk, description: { en: "Books appointments, checks patients in and handles invoices. Cannot open clinical notes.", fr: "Réserve, enregistre les arrivées et gère les factures. Ne peut pas ouvrir les notes cliniques.", ar: "يحجز المواعيد ويسجّل وصول المرضى ويتولى الفواتير. لا يستطيع فتح الملاحظات السريرية.", da: "كيحجز المواعد، كيسجّل الوصول وكيتكلف بالفاكتورات. ما يقدرش يحل الملاحظات الطبية." } },
  { value: "owner", label: ROLE_TX.owner, description: { en: "Everything, including revenue reports and the plan.", fr: "Tout, y compris les rapports de recettes et la formule.", ar: "كل شيء، بما في ذلك تقارير الإيرادات والباقة.", da: "كلشي، حتى تقارير المدخول والباقة." }, invitable: false },
];
const MATRIX: [TxObj, boolean, boolean, boolean][] = [
  [{ en: "Book, move and cancel appointments", fr: "Réserver, déplacer et annuler des rendez-vous", ar: "حجز المواعيد ونقلها وإلغاؤها", da: "يحجز، يبدّل ويلغي المواعد" }, true, true, true],
  [{ en: "Check patients in and finish sessions", fr: "Enregistrer les arrivées et terminer les séances", ar: "تسجيل وصول المرضى وإنهاء الجلسات", da: "يسجّل الوصول ويسالي الحصص" }, true, true, true],
  [{ en: "Create invoices and record payments", fr: "Créer des factures et noter les paiements", ar: "إنشاء الفواتير وتسجيل المدفوعات", da: "يصايب الفاكتورات ويسجّل الخلاص" }, true, true, true],
  [{ en: "Read and write clinical notes", fr: "Lire et écrire les notes cliniques", ar: "قراءة الملاحظات السريرية وكتابتها", da: "يقرا ويكتب الملاحظات الطبية" }, true, true, false],
  [{ en: "See revenue reports", fr: "Voir les rapports de recettes", ar: "الاطلاع على تقارير الإيرادات", da: "يشوف تقارير المدخول" }, true, false, false],
  [{ en: "Change clinic details, services, team and plan", fr: "Modifier le cabinet, les prestations, l’équipe et la formule", ar: "تغيير بيانات العيادة والخدمات والفريق والباقة", da: "يبدّل المعلومات ديال العيادة، الخدمات، الفرقة والباقة" }, true, false, false],
];
const L = {
  introOwner: { en: "Roles decide what each person can open. People without a sign-in can still be booked.", fr: "Les rôles décident de ce que chacun peut ouvrir. Les personnes sans accès peuvent quand même recevoir des rendez-vous.", ar: "تحدد الأدوار ما يمكن لكل شخص فتحه. ويمكن الحجز لدى من لا يملكون حساب دخول أيضًا.", da: "الأدوار كيحدّدو شنو يقدر يحل كل واحد. واللي ما عندهمش الدخول يقدرو يتحجز عندهم عادي." },
  introOther: { en: "Only the clinic owner can invite people or change roles.", fr: "Seul le titulaire peut inviter des personnes ou changer les rôles.", ar: "وحده مالك العيادة يمكنه دعوة الأشخاص أو تغيير الأدوار.", da: "غير مول العيادة اللي يقدر يعرض على الناس ولا يبدّل الأدوار." },
  matrix: { en: "What each role can do", fr: "Ce que chaque rôle peut faire", ar: "ما يمكن لكل دور فعله", da: "شنو يقدر يدير كل دور" },
  matrixDesc: { en: "Enforced by the database, so a hidden button is never the only protection.", fr: "Appliqué par la base de données : un bouton masqué n’est jamais la seule protection.", ar: "تفرضها قاعدة البيانات، فلا يكون إخفاء الزر هو الحماية الوحيدة أبدًا.", da: "كتفرضها قاعدة البيانات، إذن البوطون المخبّي عمرو ما كيكون هو الحماية الوحيدة." },
  permission: { en: "Permission", fr: "Droit", ar: "الصلاحية", da: "الصلاحية" },
  yes: { en: "Yes", fr: "Oui", ar: "نعم", da: "إيه" },
  no: { en: "No", fr: "Non", ar: "لا", da: "لا" },
} satisfies Record<string, TxObj>;

function Team() {
  const { clinic, role, reload } = useClinic();
  const { profile } = useAuth();
  const { tx, lang } = useI18n();
  const startOpen = useSearchParams().get("invite") === "1";
  const api = useMemo(() => (clinic && profile ? clinicTeam(clinic.id, profile.id, lang) : null), [clinic, profile, lang]);
  if (!clinic || !api) return <Skeleton h={300} />;
  const plan = planOf(PLANS, clinic.plan, DEFAULT_PLAN);
  return (
    <>
      <TeamSettings
        api={api}
        roles={ROLES}
        seats={plan.limits.staff}
        canManage={role === "owner"}
        startOpen={startOpen}
        planHref="/settings/plan"
        onChange={reload}
        intro={tx(role === "owner" ? L.introOwner : L.introOther)}
      />
      <Section title={L.matrix} description={tx(L.matrixDesc)}>
        <div className="table-scroll">
          <table className="perm-table">
            <thead><tr><th>{tx(L.permission)}</th>{(["owner", "practitioner", "front_desk"] as const).map((r) => <th key={r}>{tx(ROLE_TX[r])}</th>)}</tr></thead>
            <tbody>
              {MATRIX.map(([label, ...cols]) => (
                <tr key={label.en}>
                  <td>{tx(label)}</td>
                  {cols.map((ok, i) => <td key={i} className="perm-cell" data-ok={ok || undefined}>{ok ? <IconCheck /> : <IconLock />}<span className="k-sr">{tx(ok ? L.yes : L.no)}</span></td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    </>
  );
}

export default function TeamPage() {
  return <Suspense fallback={<Skeleton h={300} />}><Team /></Suspense>;
}
