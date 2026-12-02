import { PageHero } from "@/kit/chrome";
import { ltr } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { ADDRESS, BASE, DESK, EMAIL, FAQ, HUBS, PHONE, PHONE_HREF, PHOTOS, PHOTO_META, city, dockLabel, photoSrc } from "../../data";
import { EuropeMap } from "../../EuropeMap";
import { I18N } from "../../i18n";
import { QuoteForm } from "../../QuoteForm";

export const generateMetadata = () => pageMeta(I18N, "/contact", {
  title: { en: "Contact", fr: "Contact", ar: "اتصل بنا", da: "تواصل معانا" },
  description: {
    en: "Talk to a Meridian planner: quotes in two working hours, direct lines for all eight hubs, and answers to the questions shippers ask most.",
    fr: "Parlez à un planificateur Meridian : des prix en deux heures ouvrées, les lignes directes des huit plateformes et les réponses aux questions les plus fréquentes des expéditeurs.",
    ar: "تحدّث إلى مخطّط في Meridian: عروض أسعار خلال ساعتي عمل، وخطوط مباشرة للمراكز الثمانية، وأجوبة الأسئلة الأكثر شيوعًا لدى الشاحنين.",
    da: "هضر مع پلانيفيكاتور ف Meridian: الثمن ف جوج سوايع ديال الخدمة، النمر المباشرة ديال التمنية ديال المراكز، والأجوبة على الأسئلة اللي كيسولو بزاف اللي كيصيفطو.",
  },
});

const tel = (n: string) => `tel:${n.replace(/[^+\d]/g, "")}`;

export default async function Page() {
  const { t } = await getI18n(I18N);
  const desk = <bdi dir="ltr">{DESK.label}</bdi>;
  const faq = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: t(q), acceptedAnswer: { "@type": "Answer", text: t(a) } })) };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <PageHero
        crumbs={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, { href: `${BASE}/contact`, label: t({ en: "Contact", fr: "Contact", ar: "اتصل بنا", da: "تواصل معانا" }) }]}
        eyebrow={t({ en: `Planners answer ${DESK.label}`, fr: `Les planificateurs répondent ${DESK.label}`, ar: `يردّ المخطّطون ${ltr(DESK.label)}`, da: `الپلانيفيكاتورات كيجاوبو ${ltr(DESK.label)}` })}
        title={t({ en: "Talk to a planner", fr: "Parler à un planificateur", ar: "تحدّث إلى مخطّط", da: "هضر مع پلانيفيكاتور" })}
        intro={t({
          en: "Quotes, bookings and anything that is not moving the way it should. A person answers, every time.",
          fr: "Prix, réservations et tout ce qui n’avance pas comme prévu. Une personne répond, à chaque fois.",
          ar: "عروض الأسعار والحجوزات وكل ما لا يسير كما ينبغي. إنسان يردّ عليك، في كل مرة.",
          da: "الأثمنة، الحجوزات وكل حاجة ما ماشياش كيف خاصها. بنادم اللي كيجاوبك، كل مرة.",
        })}
      />

      <section className="md-wrap md-split md-contact" aria-labelledby="reach-title">
        <div className="md-contact-l">
          <h2 id="reach-title">{t({ en: "Reach the desk", fr: "Joindre le bureau", ar: "تواصل مع المكتب", da: "تواصل مع البيرو" })}</h2>
          <dl className="md-contact-list">
            <div><dt className="md-mono">{t({ en: "Phone", fr: "Téléphone", ar: "الهاتف", da: "التيليفون" })}</dt><dd><a className="md-contact-big" href={PHONE_HREF} dir="ltr">{PHONE}</a><span>{t({ en: <>Answered by a planner, {desk}</>, fr: <>Un planificateur répond, {desk}</>, ar: <>يردّ مخطّط، {desk}</>, da: <>كيجاوب پلانيفيكاتور، {desk}</> })}</span></dd></div>
            <div><dt className="md-mono">{t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" })}</dt><dd><a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a><span>{t({ en: "Spot quotes back within two working hours", fr: "Prix spot en retour sous deux heures ouvrées", ar: "الأسعار الفورية تصلك خلال ساعتي عمل", da: "الثمن ديال المرة وحدة كيرجع ف جوج سوايع ديال الخدمة" })}</span></dd></div>
            <div><dt className="md-mono">{t({ en: "Head office", fr: "Siège", ar: "المقرّ الرئيسي", da: "المقر الرئيسي" })}</dt><dd><bdi>{ADDRESS}</bdi><span>{t({ en: "Gate 3 for visitors, dock 7 for collections", fr: "Portail 3 pour les visiteurs, quai 7 pour les enlèvements", ar: "البوابة 3 للزوار، والرصيف 7 للاستلام", da: "الباب 3 للزوار، والكاي 7 للهزّان" })}</span></dd></div>
            <div><dt className="md-mono">{t({ en: "On the road", fr: "Sur la route", ar: "على الطريق", da: "فالطريق" })}</dt><dd>{t({ en: "Your tracking link carries your planner’s direct line.", fr: "Votre lien de suivi indique la ligne directe de votre planificateur.", ar: "رابط التتبّع يحمل الخط المباشر لمخطّطك.", da: "اللينك ديال التتبع فيه النمرة المباشرة ديال الپلانيفيكاتور ديالك." })}<span>{t({ en: "Outside desk hours it rings the night dispatcher", fr: "En dehors des heures de bureau, il sonne chez le régulateur de nuit", ar: "خارج ساعات المكتب يرنّ عند مُنسّق الليل", da: "برا الأوقات ديال البيرو كيصوني عند المنسق ديال الليل" })}</span></dd></div>
          </dl>
          {PHOTOS.control ? (
            <figure className="md-contact-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photoSrc("control")} alt={t(PHOTO_META.control.alt)} width={PHOTO_META.control.w} height={PHOTO_META.control.h} loading="lazy" decoding="async" />
              <figcaption className="md-mono">{t({ en: "The planning desk, Waalhaven", fr: "Le bureau de planification, Waalhaven", ar: "مكتب التخطيط، Waalhaven", da: "بيرو التخطيط، Waalhaven" })}</figcaption>
            </figure>
          ) : (
            <figure className="md-contact-map md-map-sm">
              <EuropeMap id="ct" view={{ x: 0, y: 84, w: 1000, h: 524 }} sea label={t({ en: "The Meridian network: six European hubs, with ocean lanes to Chicago and Singapore", fr: "Le réseau Meridian : six plateformes européennes et des lignes maritimes vers Chicago et Singapour", ar: "شبكة Meridian: ستة مراكز أوروبية وخطوط بحرية إلى شيكاغو وسنغافورة", da: "الشبكة ديال Meridian: ستة ديال المراكز ف أوروبا وخطوط فالبحر لشيكاغو وسنغافورة" })} />
              <figcaption className="md-mono">{t({ en: "The lanes the desk plans", fr: "Les lignes que planifie le bureau", ar: "الخطوط التي يخطّطها المكتب", da: "الخطوط اللي كيخطط البيرو" })}</figcaption>
            </figure>
          )}
        </div>
        <QuoteForm />
      </section>

      <section className="md-hubdir" id="hubs" aria-labelledby="hubs-title">
        <div className="md-wrap">
          <header className="md-head">
            <div>
              <p className="md-mono md-eyebrow"><span className="md-dot" aria-hidden="true" />{t({ en: "Hub directory", fr: "Annuaire des plateformes", ar: "دليل المراكز", da: "لائحة المراكز" })}</p>
              <h2 id="hubs-title">{t({ en: <>Eight hubs, <em>eight direct lines.</em></>, fr: <>Huit plateformes, <em>huit lignes directes.</em></>, ar: <>ثمانية مراكز، <em>ثمانية خطوط مباشرة.</em></>, da: <>تمنية ديال المراكز، <em>تمنية ديال النمر المباشرة.</em></> })}</h2>
            </div>
            <p>{t({
              en: "Each hub has its own planners and its own dock. Call the one nearest your freight, or call Rotterdam and we will put you through.",
              fr: "Chaque plateforme a ses planificateurs et son quai. Appelez la plus proche de votre marchandise, ou appelez Rotterdam et nous vous mettrons en relation.",
              ar: "لكل مركز مخطّطوه ورصيفه. اتصل بالأقرب إلى بضاعتك، أو اتصل بروتردام وسنحوّلك.",
              da: "كل مركز عندو الپلانيفيكاتورات ديالو والكاي ديالو. عيّط للي قريب للسلعة ديالك، ولا عيّط لروتردام وحنا نوصلوك.",
            })}</p>
          </header>
          <table className="md-hubs">
            <thead>
              <tr>
                <th scope="col">{t({ en: "Hub", fr: "Plateforme", ar: "المركز", da: "المركز" })}</th>
                <th scope="col">{t({ en: "What it does", fr: "Son rôle", ar: "دوره", da: "شنو كيدير" })}</th>
                <th scope="col">{t({ en: "Dock hours, local", fr: "Horaires du quai, heure locale", ar: "ساعات الرصيف، بالتوقيت المحلي", da: "الأوقات ديال الكاي، بالساعة المحلية" })}</th>
                <th scope="col">{t({ en: "Direct line", fr: "Ligne directe", ar: "الخط المباشر", da: "النمرة المباشرة" })}</th>
              </tr>
            </thead>
            <tbody>
              {HUBS.map((h) => (
                <tr key={h.id}>
                  <th scope="row">{t(city(h.name))}<span className="md-mono">{h.country}</span></th>
                  <td>{t(h.role)}</td>
                  <td className="md-mono"><bdi dir={h.dock === "24 hours" ? undefined : "ltr"}>{t(dockLabel(h.dock))}</bdi></td>
                  <td><a href={tel(h.line)} dir="ltr">{h.line}</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="md-faq" id="faq" aria-labelledby="faq-title">
        <div className="md-wrap md-faq-in">
          <div className="md-faq-l">
            <p className="md-mono md-eyebrow"><span className="md-dot" aria-hidden="true" />{t({ en: "Before you call", fr: "Avant d’appeler", ar: "قبل أن تتصل", da: "قبل ما تعيّط" })}</p>
            <h2 id="faq-title">{t({ en: "Questions shippers ask", fr: "Les questions des expéditeurs", ar: "أسئلة الشاحنين", da: "الأسئلة ديال اللي كيصيفطو" })}</h2>
            <p className="md-muted">{t({ en: "Not here? Ask the desk on", fr: "Pas ici ? Demandez au bureau au", ar: "لم تجد سؤالك؟ اسأل المكتب على", da: "ما لقيتيش السؤال ديالك؟ سوّل البيرو ف" })} <a href={PHONE_HREF} dir="ltr">{PHONE}</a>.</p>
          </div>
          <div className="md-faq-list">
            {FAQ.map(([q, a]) => <details key={q.en}><summary>{t(q)}</summary><p>{t(a)}</p></details>)}
          </div>
        </div>
      </section>
    </>
  );
}
