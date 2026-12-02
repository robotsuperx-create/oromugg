import Link from "@/kit/i18n/client";
import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { AGENTS, BASE } from "../../data";
import { I18N } from "../../i18n";
import { AgentTile, Arrow } from "../../ui";

export const generateMetadata = () => pageMeta(I18N, "/agents", {
  title: { en: "Our agents", fr: "Nos agents", ar: "وكلاؤنا", da: "الوكلاء ديالنا" },
  description: { en: "Three agents, four neighbourhoods. Call them directly.", fr: "Trois agents, quatre quartiers. Appelez-les directement.", ar: "ثلاثة وكلاء، وأربعة أحياء. اتصل بهم مباشرة.", da: "تلاتة د الوكلاء، ربعة د الحومات. عيّط ليهم ديريكت." },
});

export default async function Agents() {
  const { t } = await getI18n(I18N);
  const tel = <a href="tel:+13125550100" dir="ltr">(312) 555-0100</a>;
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, { href: `${BASE}/agents`, label: t({ en: "Agents", fr: "Agents", ar: "الوكلاء", da: "الوكلاء" }) }]} eyebrow={t({ en: "The team", fr: "L’équipe", ar: "الفريق", da: "الفريق" })} title={t({ en: "Three people, direct lines", fr: "Trois personnes, des lignes directes", ar: "ثلاثة أشخاص، وخطوط مباشرة", da: "تلاتة د الناس، وخطوط ديريكت" })} intro={t({ en: "No call centre. You talk to the agent who knows the street, and you keep the same one from the first viewing to the keys.", fr: "Pas de centre d’appels. Vous parlez à l’agent qui connaît la rue, et vous gardez le même de la première visite à la remise des clés.", ar: "لا مركز اتصال. تتحدث إلى الوكيل الذي يعرف الشارع، ويبقى معك الوكيل نفسه من أول زيارة حتى تسلّم المفاتيح.", da: "ما كاينش سونطر ديال المكالمات. كتهضر مع الوكيل اللي عارف الزنقة، وكيبقى معاك نفس الواحد من أول زيارة حتى للساروت." })} />
      <section className="ng-block">
        <ul className="ng-agent-row">{AGENTS.map((a) => <li key={a.id}><AgentTile a={a} as="h2" /></li>)}</ul>
        <div className="ng-block-head ng-after">
          <p className="ng-muted">{t({ en: <>Not sure who to call? The office line reaches whoever is free: {tel}.</>, fr: <>Vous ne savez pas qui appeler ? La ligne de l’agence joint celui qui est disponible : {tel}.</>, ar: <>لا تعرف بمن تتصل؟ خط المكتب يوصلك بمن هو متاح: {tel}.</>, da: <>ما عارفش شكون تعيّط ليه؟ الخط ديال البيرو كيوصلك باللي فاضي: {tel}.</> })}</p>
          <Link className="ng-arrow" href={`${BASE}/contact`}>{t({ en: "Send a message instead", fr: "Envoyer plutôt un message", ar: "أو أرسل رسالة بدلًا من ذلك", da: "ولا صيفط ميساج" })} <Arrow /></Link>
        </div>
      </section>
    </>
  );
}
