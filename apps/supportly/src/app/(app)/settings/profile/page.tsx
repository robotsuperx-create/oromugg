"use client";
import { ProfileSettings, useAuth, useI18n } from "@orom/saas-kit";
import { useWorkspace } from "@/lib/data";

const T = {
  demo: { en: "Deletes this workspace and everything in it now, instead of after 24 hours.", fr: "Supprime cet espace et tout son contenu maintenant, au lieu d’attendre 24 heures.", ar: "يحذف مساحة العمل هذه وكل ما فيها الآن، بدلًا من بعد 24 ساعة.", da: "كيمسح هاد المساحة وكلشي اللي فيها دابا، عوض من بعد 24 ساعة." },
  owner: { en: "Deletes your account and the {name} workspace, with every article and conversation in it. Your teammates lose access too.", fr: "Supprime votre compte et l’espace {name}, avec tous ses articles et conversations. Vos coéquipiers perdent aussi l’accès.", ar: "يحذف حسابك ومساحة العمل {name} بكل ما فيها من مقالات ومحادثات. ويفقد أعضاء فريقك الوصول أيضًا.", da: "كيمسح الحساب ديالك والمساحة {name} بكاع المقالات والمحادثات اللي فيها. والفريق ديالك حتى هوما كيتحيّد ليهم الدخول." },
  member: { en: "Removes your sign-in and takes you off the {name} team. Conversations you answered stay in the inbox.", fr: "Supprime votre accès et vous retire de l’équipe {name}. Les conversations auxquelles vous avez répondu restent dans la boîte.", ar: "يحذف بيانات دخولك ويزيلك من فريق {name}. تبقى المحادثات التي أجبت عنها في صندوق الوارد.", da: "كيمسح الدخول ديالك وكيحيّدك من الفريق ديال {name}. المحادثات اللي جاوبتي فيها كيبقاو فالبواط." },
  yours: { en: "your workspace", fr: "votre espace", ar: "مساحة عملك", da: "المساحة ديالك" },
};

export default function ProfilePage() {
  const { role, ws } = useWorkspace();
  const { profile } = useAuth();
  const { tx } = useI18n();
  const name = ws?.name ?? tx(T.yours);
  const note = profile?.demo ? tx(T.demo) : role === "owner" ? tx(T.owner, { name }) : tx(T.member, { name });
  return <ProfileSettings deleteNote={note} />;
}
