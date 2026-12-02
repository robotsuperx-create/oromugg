"use client";
import { ProfileSettings, useAuth, useI18n } from "@orom/saas-kit";
import { useLedger } from "@/lib/data";

const D = {
  temp: {
    en: "Deletes this workspace and everything in it now, instead of in 24 hours.",
    fr: "Supprime cet espace et tout son contenu maintenant, au lieu de dans 24 heures.",
    ar: "يحذف مساحة العمل هذه وكل ما فيها الآن، بدل أن تُحذف بعد 24 ساعة.",
    da: "كيمسح هاد المساحة وكلشي اللي فيها دابا، فبلاصة ما تتمسح من بعد 24 ساعة.",
  },
  owner: {
    en: "Deletes your account and {name}, with every client, project, time entry and invoice in it. Your team loses access too.",
    fr: "Supprime votre compte et {name}, avec tous ses clients, projets, saisies de temps et factures. Votre équipe perd aussi l’accès.",
    ar: "يحذف حسابك و{name} بكل ما فيها من عملاء ومشاريع وسجلات وقت وفواتير. ويفقد فريقك الوصول أيضًا.",
    da: "كيمسح الحساب ديالك و{name}، بكاع الكليان والمشاريع والوقت والفاكتورات اللي فيها. والفرقة ديالك حتى هي كيتحيّد ليها الدخول.",
  },
  member: {
    en: "Removes your sign-in and takes you off {name}. Time you tracked stays in its projects.",
    fr: "Supprime votre accès et vous retire de {name}. Le temps que vous avez saisi reste dans ses projets.",
    ar: "يحذف حساب دخولك ويُخرجك من {name}. يبقى الوقت الذي سجّلته في مشاريعها.",
    da: "كيمسح الدخول ديالك وكيخرّجك من {name}. الوقت اللي سجّلتي كيبقى فالمشاريع ديالها.",
  },
  yours: { en: "your workspace", fr: "votre espace", ar: "مساحة عملك", da: "المساحة ديالك" },
};

export default function ProfilePage() {
  const { role, ws } = useLedger();
  const { profile } = useAuth();
  const { tx } = useI18n();
  const name = ws?.name ?? tx(D.yours);
  const note = profile?.demo ? tx(D.temp) : role === "owner" ? tx(D.owner, { name }) : tx(D.member, { name });
  return <ProfileSettings deleteNote={note} />;
}
