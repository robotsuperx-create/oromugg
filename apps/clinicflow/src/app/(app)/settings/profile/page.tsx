"use client";
import { ProfileSettings, useAuth, useI18n } from "@orom/saas-kit";
import { useClinic } from "@/lib/data";

const L = {
  yourClinic: { en: "your clinic", fr: "votre cabinet", ar: "عيادتك", da: "العيادة ديالك" },
  sample: {
    en: "Deletes this clinic and everything in it now, instead of in 24 hours.",
    fr: "Supprime ce cabinet et tout son contenu maintenant, au lieu de dans 24 heures.",
    ar: "يحذف هذه العيادة وكل ما فيها الآن، بدلًا من بعد 24 ساعة.",
    da: "كيمسح هاد العيادة وكلشي اللي فيها دابا، عوض من هنا 24 ساعة.",
  },
  owner: {
    en: "Deletes your account and {name}, with every patient, appointment, note and invoice in it. Your team loses access too.",
    fr: "Supprime votre compte et {name}, avec chaque patient, rendez-vous, note et facture. Votre équipe perd aussi l’accès.",
    ar: "يحذف حسابك و{name} مع كل المرضى والمواعيد والملاحظات والفواتير فيها. ويفقد فريقك الوصول أيضًا.",
    da: "كيمسح الحساب ديالك و{name}، مع كاع المرضى والمواعد والملاحظات والفاكتورات اللي فيها. والفرقة ديالك حتى هي كتفقد الدخول.",
  },
  member: {
    en: "Removes your sign-in. {name} keeps your staff record and the appointments and notes you wrote.",
    fr: "Supprime votre accès. {name} conserve votre fiche, ainsi que les rendez-vous et notes que vous avez écrits.",
    ar: "يزيل حساب دخولك. تحتفظ {name} بسجلك وبالمواعيد والملاحظات التي كتبتها.",
    da: "كيحيّد الدخول ديالك. {name} كتبقى عندها الملف ديالك والمواعد والملاحظات اللي كتبتي.",
  },
};

export default function ProfilePage() {
  const { role, clinic } = useClinic();
  const { profile } = useAuth();
  const { tx } = useI18n();
  const name = clinic?.name ?? tx(L.yourClinic);
  const note = profile?.demo ? tx(L.sample) : role === "owner" ? tx(L.owner, { name }) : tx(L.member, { name });
  return <ProfileSettings deleteNote={note} />;
}
