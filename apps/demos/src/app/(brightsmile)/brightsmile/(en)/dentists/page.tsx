import { PageHero } from "@/kit/chrome";
import Link from "@/kit/i18n/client";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, C, TEAM } from "../../data";
import { I18N } from "../../i18n";
import { TeamCard } from "../../parts";

export const generateMetadata = () => pageMeta(I18N, "/dentists", {
  title: { en: "Our dentists", fr: "Nos dentistes", ar: "أطباؤنا", da: "الطبة ديالنا" },
  description: { en: "Meet the dentists and hygienist at Brightsmile Dental in Portland.", fr: "Rencontrez les dentistes et l’hygiéniste de Brightsmile Dental à Portland.", ar: "تعرّف إلى أطباء الأسنان وأخصائي صحة الفم في Brightsmile Dental في بورتلاند.", da: "تعرّف على الطبة والأخصائي ديال Brightsmile Dental ف بورتلاند." },
});

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(C.home) }, { href: `${BASE}/dentists`, label: t({ en: "Dentists", fr: "Dentistes", ar: "الأطباء", da: "الطبة" }) }]} eyebrow={t({ en: "Three dentists and a hygienist", fr: "Trois dentistes et un hygiéniste", ar: "ثلاثة أطباء أسنان وأخصائي صحة فم", da: "تلاتة ديال الطبة وأخصائي" })} title={t({ en: "Our team", fr: "Notre équipe", ar: "فريقنا", da: "الفريق ديالنا" })}
        intro={t({ en: "Small enough that you see the same faces at every visit. Each of us explains what we see before we do anything.", fr: "Une équipe assez petite pour retrouver les mêmes visages à chaque visite. Chacun de nous explique ce qu’il voit avant de faire quoi que ce soit.", ar: "فريق صغير بما يكفي لترى الوجوه نفسها في كل زيارة. كلٌّ منا يشرح ما يراه قبل أن يفعل أي شيء.", da: "فريق صغير، كتشوف نفس الوجوه ف كل زيارة. كل واحد فينا كيشرح شنو كيشوف قبل ما يدير أي حاجة." })} />
      <section className="bs-section" aria-label={t({ en: "The team", fr: "L’équipe", ar: "الفريق", da: "الفريق" })}>
        <div className="bs-prof-grid">{TEAM.map((p) => <TeamCard key={p.id} p={p} level="h2" />)}</div>
      </section>
      <section className="bs-section bs-final-cta">
        <h2>{t({ en: "No preference? Take the first free time.", fr: "Pas de préférence ? Prenez le premier créneau libre.", ar: "لا تفضيل لديك؟ خذ أول موعد متاح.", da: "ما عندك حتى تفضيل؟ خود أول وقت خاوي." })}</h2>
        <div className="bs-cta"><Link className="bs-btn" href={`${BASE}/book`}>{t(C.book)}</Link><Link className="bs-btn bs-btn-ghost" href={`${BASE}/new-patients`}>{t({ en: "Your first visit", fr: "Votre première visite", ar: "زيارتك الأولى", da: "أول زيارة ديالك" })}</Link></div>
      </section>
    </>
  );
}
