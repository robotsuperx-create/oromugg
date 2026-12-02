import Link from "@/kit/i18n/client";
import { PageHero } from "@/kit/chrome";
import type { Tx } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { ADDRESS, BASE, BUREAU_PHOTO, HOURS, TEAM } from "../../data";
import { I18N } from "../../i18n";
import { CarteVisite, Plate } from "../../parts";

const TITLE = { fr: "Le cabinet", en: "The firm", ar: "المكتب", da: "المكتب" };
export const generateMetadata = () => pageMeta(I18N, "/cabinet", {
  title: TITLE,
  description: { fr: "Cabinet d’expertise comptable fondé en 2011 rue Vauban, à Lyon 6e. Quatre personnes, des engagements écrits, un interlocuteur par dossier.", en: "A chartered accountancy firm founded in 2011 on rue Vauban, Lyon 6th. Four people, written commitments, one contact per client.", ar: "مكتب خبرة محاسبية تأسس سنة 2011 في شارع فوبان، ليون 6. أربعة أشخاص، والتزامات مكتوبة، ومحاور واحد لكل ملف.", da: "مكتب ديال الخبرة فالمحاسبة تسسّس ف 2011 فزنقة فوبان، ليون 6. ربعة د الناس، التزامات مكتوبة، وواحد كيتبع كل ملف." },
});
const HOME = { fr: "Accueil", en: "Home", ar: "الرئيسية", da: "الرئيسية" };

const PROMISES: [Tx, Tx][] = [
  [{ fr: "Un prix écrit d’avance", en: "A price written in advance", ar: "ثمن مكتوب مسبقًا", da: "ثمن مكتوب من الأول" }, { fr: "Le forfait figure dans la lettre de mission. Il ne bouge pas en cours d’année sans votre accord.", en: "The fee is in the engagement letter. It doesn’t change during the year without your agreement.", ar: "تُذكر الباقة في رسالة المهمة، ولا تتغير خلال السنة دون موافقتك.", da: "الباقة مكتوبة فرسالة المهمة. وما كتتبدلش فوسط العام بلا الموافقة ديالك." }],
  [{ fr: "Un interlocuteur, pas un standard", en: "A person, not a switchboard", ar: "محاور، لا مركز اتصال", da: "واحد كيعرفك، ماشي سطاندار" }, { fr: "La même personne suit votre dossier toute l’année, et un expert-comptable relit chaque bilan.", en: "The same person looks after your file all year, and a chartered accountant reviews every set of accounts.", ar: "يتابع الشخص نفسه ملفك طوال السنة، ويراجع خبير محاسب كل حصيلة.", da: "نفس الشخص كيتبع الملف ديالك العام كامل، وخبير فالمحاسبة كيراجع كل حصيلة." }],
  [{ fr: "Des réponses en 24 heures ouvrées", en: "Answers within one working day", ar: "ردود خلال 24 ساعة عمل", da: "أجوبة ف 24 ساعة ديال الخدمة" }, { fr: "Par la messagerie de votre espace, par téléphone ou au cabinet.", en: "Through your client area messages, by phone or at the office.", ar: "عبر مراسلة فضائك، أو بالهاتف، أو في المكتب.", da: "من المراسلة ديال الفضاء ديالك، فالتيليفون ولا فالمكتب." }],
  [{ fr: "Vos données restent les vôtres", en: "Your data stays yours", ar: "بياناتك تبقى ملكك", da: "المعطيات ديالك كيبقاو ديالك" }, { fr: "Tout ce que vous déposez vous est restitué, classé, à la fin de la mission.", en: "Everything you upload is handed back to you, sorted, at the end of the engagement.", ar: "كل ما تودعه يُعاد إليك مرتبًا في نهاية المهمة.", da: "كلشي اللي حطيتي كيرجع ليك مرتب فاللخر ديال المهمة." }],
];

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(HOME) }, { href: `${BASE}/cabinet`, label: t(TITLE) }]} eyebrow={t({ fr: "Depuis 2011, rue Vauban", en: "On rue Vauban since 2011", ar: "منذ 2011، شارع فوبان", da: "من 2011، فزنقة فوبان" })} title={t({ fr: "Un petit cabinet, à dessein.", en: "A small firm, by design.", ar: "مكتب صغير، عن قصد.", da: "مكتب صغير، بالنية." })} intro={t({ fr: "Hélène Moreau a ouvert le cabinet après six ans dans une grande structure lyonnaise, avec une idée simple : suivre moins de dossiers, et les suivre vraiment.", en: "Hélène Moreau opened the firm after six years at a large Lyon practice, with a simple idea: look after fewer clients, and really look after them.", ar: "افتتحت هيلين مورو المكتب بعد ست سنوات في مؤسسة كبيرة بليون، بفكرة بسيطة: متابعة ملفات أقل، ومتابعتها حقًا.", da: "هيلين مورو حلات المكتب من بعد ستة سنين فواحد المكتب كبير فليون، بفكرة ساهلة: تتبع ملفات قلال، وتتبعهم بصح." })} />
      <section className="cm-section cm-story">
        {BUREAU_PHOTO
          ? <img src="/img/cabinet-moreau/bureau.webp" alt={t(BUREAU_PHOTO.alt)} width={BUREAU_PHOTO.w} height={BUREAU_PHOTO.h} loading="lazy" decoding="async" />
          : <img src="/img/cabinet-moreau/hero.webp" alt={t({ fr: "Le bureau du cabinet, fenêtres sur cour", en: "The firm’s office, windows onto the courtyard", ar: "مكتب الشركة، بنوافذ تطل على الفناء", da: "المكتب، والسراجم على الفناء" })} width={1680} height={944} loading="lazy" decoding="async" />}
        <div>
          <p>{t({ fr: "Nous accompagnons des indépendants, des artisans, des commerces et des sociétés de services, à Lyon et partout en France. La plupart de nos clients ont entre zéro et dix salariés ; beaucoup sont venus pour la création de leur entreprise et sont restés.", en: "We work with freelancers, craftspeople, shops and service companies, in Lyon and all over France. Most of our clients have between zero and ten employees; many came to us to start their business and stayed.", ar: "نرافق المستقلين والحرفيين والمحلات التجارية وشركات الخدمات، في ليون وفي كل أنحاء فرنسا. لدى معظم عملائنا ما بين صفر وعشرة أجراء، وكثير منهم جاؤوا لتأسيس مقاولاتهم وبقوا معنا.", da: "كنخدمو مع المستقلين، الصنايعية، الحوانت وشركات الخدمات، فليون وفكاع فرنسا. أغلب الكليان ديالنا عندهم من زيرو حتى لعشرة د الخدامة؛ وبزاف منهم جاو باش يسسو الشركة ديالهم وبقاو معانا." })}</p>
          <p>{t({ fr: "Le cabinet est inscrit au tableau de l’Ordre des experts-comptables. Il est couvert par une assurance de responsabilité civile professionnelle, comme le prévoit notre profession, et respecte le secret professionnel sur tout ce que vous nous confiez.", en: "The firm is registered with the Ordre des experts-comptables. It holds professional liability insurance, as our profession requires, and keeps everything you entrust to us confidential.", ar: "المكتب مسجّل في جدول هيئة الخبراء المحاسبين، ومشمول بتأمين المسؤولية المدنية المهنية كما تقتضي مهنتنا، ويحترم السر المهني في كل ما تأتمننا عليه.", da: "المكتب مسجل فالجدول ديال هيئة الخبراء المحاسبين. وعندو التأمين ديال المسؤولية المهنية كيف كتفرض المهنة ديالنا، وكيحترم السر المهني فكلشي اللي كتأمنّا عليه." })}</p>
          <dl className="cm-figures">
            <div><dt>{t({ fr: "Fondé en", en: "Founded", ar: "تأسس سنة", da: "تسسّس ف" })}</dt><dd>2011</dd></div>
            <div><dt>{t({ fr: "Collaborateurs", en: "People", ar: "المتعاونون", da: "الفريق" })}</dt><dd>4</dd></div>
            <div><dt>{t({ fr: "Dossiers par personne", en: "Clients per person", ar: "ملفات لكل شخص", da: "ملفات لكل واحد" })}</dt><dd dir="ltr">≈ 45</dd></div>
          </dl>
        </div>
      </section>
      <section className="cm-band" aria-labelledby="h-prom">
        <h2 id="h-prom" className="cm-h2">{t({ fr: "Nos engagements", en: "Our commitments", ar: "التزاماتنا", da: "الالتزامات ديالنا" })}</h2>
        <ul className="cm-promises">{PROMISES.map(([h, p]) => <li key={h.fr}><h3>{t(h)}</h3><p>{t(p)}</p></li>)}</ul>
      </section>
      <section className="cm-section" aria-labelledby="h-team">
        <h2 id="h-team" className="cm-h2">{t({ fr: "L’équipe", en: "The team", ar: "الفريق", da: "الفريق" })}</h2>
        <ul className="cm-team">
          {TEAM.map((m) => (
            <li key={m.id} id={m.id}>
              <Plate m={m} size="md" />
              <div>
                <h3>{m.name}</h3>
                <p className="cm-team-role">{t(m.role)} · {t({ fr: `depuis ${m.since}`, en: `since ${m.since}`, ar: `منذ ${m.since}`, da: `من ${m.since}` })}</p>
                <p>{t(m.bio)}</p>
                <ul className="cm-chips">{m.focus.map((x) => <li key={x.fr}>{t(x)}</li>)}</ul>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section className="cm-section cm-split cm-find" aria-labelledby="h-find">
        <div>
          <h2 id="h-find" className="cm-h2">{t({ fr: "Nous trouver", en: "Find us", ar: "موقعنا", da: "فين تلقانا" })}</h2>
          <p><bdi>{ADDRESS}</bdi><br />{t(HOURS)}</p>
          <p className="cm-muted">{t({ fr: "Métro A : stations Foch et Masséna, à quelques minutes à pied. Deuxième étage, interphone « Moreau ».", en: "Metro line A: Foch and Masséna stations, a few minutes’ walk. Second floor, buzzer “Moreau”.", ar: "الميترو A: محطتا Foch وMasséna، على بعد دقائق مشيًا. الطابق الثاني، الجرس «Moreau».", da: "الميترو A: محطة Foch وMasséna، شي دقايق على رجليك. الطبقة التانية، الصونيط «Moreau»." })}</p>
          <div className="cm-cta cm-mt-s"><Link className="cm-btn" href={`${BASE}/rendez-vous`}>{t({ fr: "Prendre rendez-vous", en: "Book a meeting", ar: "احجز موعدًا", da: "خود موعد" })}</Link><Link className="cm-btn cm-btn-ghost" href={`${BASE}/contact`}>{t({ fr: "Contact et accès", en: "Contact and directions", ar: "الاتصال والوصول", da: "التواصل وكيفاش توصل" })}</Link></div>
        </div>
        <CarteVisite />
      </section>
    </>
  );
}
