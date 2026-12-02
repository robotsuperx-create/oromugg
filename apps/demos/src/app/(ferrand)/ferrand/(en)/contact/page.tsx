import type { I18n, Tx } from "@/kit/i18n/core";
import Link from "@/kit/i18n/client";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, EMAIL, FAQ, L, PHONE, PLACES } from "../../data";
import { I18N } from "../../i18n";
import { ViewingForm } from "../../ViewingForm";

export const generateMetadata = () => pageMeta(I18N, "/contact", {
  title: L.contact,
  description: {
    en: "The Ferrand & Co. atelier in Le Sentier and boutique in Geneva: appointments, servicing and answers to the questions collectors ask.",
    fr: "L’atelier Ferrand & Co. au Sentier et la boutique de Genève : rendez-vous, révisions et réponses aux questions des collectionneurs.",
    ar: "ورشة Ferrand & Co. في لو سانتييه ومتجرها في جنيف: المواعيد والصيانة وأجوبة عن أسئلة هواة جمع الساعات.",
    da: "الأتلي ديال Ferrand & Co. ف لو سانتييه والبوتيك ف جنيف: المواعيد، الريفيزيون، والأجوبة على الأسئلة اللي كيسولو الهواة.",
  },
});

const SERVICE: { n: string; title: Tx; text: Tx }[] = [
  { n: "01", title: { en: "Write with the number", fr: "Écrivez avec le numéro", ar: "راسلنا مع الرقم", da: "كتب لينا بالنمرة" },
    text: { en: "It is engraved on the case back. We look the watch up in the order book and reply with what it is likely to need before it travels.", fr: "Il est gravé sur le fond. Nous retrouvons la montre dans le registre et vous disons ce dont elle aura probablement besoin avant qu’elle ne voyage.", ar: "إنه منقوش على الغطاء الخلفي. نبحث عن الساعة في سجل الطلبات ونردّ عليك بما قد تحتاجه قبل أن تسافر.", da: "منقوشة على الغطا اللور. كنقلبو على الساعة ف كناش الطلبيات وكنجاوبوك بشنو تقدر تكون محتاجة قبل ما تسافر." } },
  { n: "02", title: { en: "An insured box arrives", fr: "Une boîte assurée arrive", ar: "تصلك علبة مؤمَّنة", da: "كتوصلك بواطة مأمّنة" },
    text: { en: "We send the box and the paperwork. If you are near Geneva, leave the watch at the boutique instead and it goes up to the valley on Friday.", fr: "Nous envoyons la boîte et les documents. Si vous êtes près de Genève, déposez plutôt la montre à la boutique : elle monte à la vallée le vendredi.", ar: "نرسل العلبة والأوراق. وإن كنت قريبًا من جنيف، فاترك الساعة في المتجر بدلًا من ذلك، وستصعد إلى الوادي يوم الجمعة.", da: "كنصيفطو البواطة والأوراق. إلا كنتي قريب لجنيف، خلّي الساعة ف البوتيك وهي تطلع للوادي نهار الجمعة." } },
  { n: "03", title: { en: "Eight to ten weeks at the bench", fr: "Huit à dix semaines à l’établi", ar: "من ثمانية إلى عشرة أسابيع على طاولة العمل", da: "من تمنية حتى لعشرة د السيمانات ف الطبلة" },
    text: { en: "Taken apart, cleaned, oiled and regulated in six positions again. It comes back with a new timing sheet and the parts we replaced.", fr: "Démontée, nettoyée, huilée et de nouveau réglée dans six positions. Elle revient avec un nouveau bulletin de marche et les pièces remplacées.", ar: "تُفكّ وتُنظّف وتُزيَّت وتُضبط من جديد في ست وضعيات. وتعود إليك مع ورقة ضبط جديدة والقطع التي استبدلناها.", da: "كتتفك، كتتنقّى، كتتزيّت وكتتضبط من جديد ف ستة د الوضعيات. وكترجع ليك بورقة ضبط جديدة والقطع اللي بدّلنا." } },
];

/** Geneva to Le Sentier, drawn rather than embedded: the road over the Marchairuz and the railway through Le Day. */
function Route({ t }: { t: I18n["t"] }) {
  const label = { fontFamily: "var(--mono)", letterSpacing: ".1em", textTransform: "uppercase" as const };
  return (
    <svg className="fr-route" viewBox="0 0 480 300" role="img" aria-label={t({ en: "Map of the way from Geneva to Le Sentier: 1 hour 10 by road over the Col du Marchairuz, or 1 hour 45 by rail through Lausanne and Le Day", fr: "Carte du trajet de Genève au Sentier : 1 h 10 par la route du col du Marchairuz, ou 1 h 45 en train via Lausanne et Le Day", ar: "خريطة الطريق من جنيف إلى لو سانتييه: ساعة و10 دقائق بالسيارة عبر ممر مارشيروز، أو ساعة و45 دقيقة بالقطار عبر لوزان ولو داي", da: "خريطة الطريق من جنيف للو سانتييه: ساعة و10 دقايق بالطوموبيل من فوق ممر مارشيروز، ولا ساعة و45 دقيقة بالتران على لوزان ولو داي" })}>
      <defs>
        <pattern id="fr-jura" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)"><rect width=".7" height="7" fill="rgba(232,220,196,.1)" /></pattern>
        <linearGradient id="fr-lake" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1d2a3d" /><stop offset="1" stopColor="#0e1520" /></linearGradient>
      </defs>
      <rect width="480" height="300" fill="#0b0a09" />
      <path d="M0 150L70 90L150 40L260 0H0Z" fill="url(#fr-jura)" />
      <path d="M40 232L132 150L226 74L330 20L420 0H300L196 54L104 128L20 206Z" fill="url(#fr-jura)" />
      <path d="M46 214L136 138L228 64L318 22" stroke="rgba(232,220,196,.22)" strokeWidth=".8" fill="none" strokeDasharray="1 4" />
      <path d="M150 262C200 222 280 172 360 152C400 146 440 160 466 192C440 206 400 216 350 216C280 216 220 250 150 262Z" fill="url(#fr-lake)" stroke="rgba(159,179,204,.5)" strokeWidth=".8" />
      <ellipse cx="232" cy="94" rx="34" ry="6.5" fill="url(#fr-lake)" stroke="rgba(159,179,204,.5)" strokeWidth=".8" transform="rotate(-33 232 94)" />
      <text x="330" y="190" fontSize="11.2" fontStyle="italic" fill="#9fb3cc" opacity=".8" style={{ fontFamily: "var(--display)" }} transform="rotate(-8 330 190)">{t({ en: "Lac Léman", fr: "Lac Léman", ar: "بحيرة ليمان", da: "بحيرة ليمان" })}</text>
      <text x="254" y="76" fontSize="9.9" fontStyle="italic" fill="#9fb3cc" opacity=".8" style={{ fontFamily: "var(--display)" }} transform="rotate(-33 254 76)">{t({ en: "Lac de Joux", fr: "Lac de Joux", ar: "بحيرة جو", da: "بحيرة جو" })}</text>

      {/* rail: along the lake, then north and back down the valley */}
      <path d="M150 262C196 226 262 186 344 160C338 138 332 118 318 92C310 78 304 70 300 62C270 76 236 94 204 114" stroke="#8f8779" strokeWidth="1.4" fill="none" strokeDasharray="5 4" />
      {/* road: Nyon, then over the pass */}
      <path d="M150 262C172 244 192 230 212 218C204 196 198 178 194 160C190 146 188 136 190 128C194 122 198 118 204 114" stroke="#e6cf9a" strokeWidth="1.8" fill="none" strokeLinecap="round" />

      {[[212, 218, t({ en: "Nyon", fr: "Nyon", ar: "نيون", da: "نيون" }), 8, 12], [344, 160, t({ en: "Lausanne", fr: "Lausanne", ar: "لوزان", da: "لوزان" }), 8, -6], [300, 62, t({ en: "Le Day", fr: "Le Day", ar: "لو داي", da: "لو داي" }), 8, -4]].map(([x, y, name, dx, dy]) => (
        <g key={name as string}><circle cx={x as number} cy={y as number} r="2.6" fill="#0b0a09" stroke="#8f8779" strokeWidth="1.1" /><text x={(x as number) + (dx as number)} y={(y as number) + (dy as number)} fontSize="7.9" fill="#8f8779" style={label}>{name}</text></g>
      ))}
      <path d="M190 154L194 160L198 154" stroke="#e6cf9a" strokeWidth="1" fill="none" />
      <text x="184" y="162" fontSize="7.2" fill="#8f8779" textAnchor="end" style={label}>{t({ en: "Col du Marchairuz", fr: "Col du Marchairuz", ar: "ممر مارشيروز", da: "ممر مارشيروز" })}</text>
      <text x="184" y="172" fontSize="7.2" fill="#8f8779" textAnchor="end" style={label}>{t({ en: "1,447 m", fr: "1 447 m", ar: "1,447 م", da: "1,447 متر" })}</text>

      <circle cx="150" cy="262" r="5" fill="#0b0a09" stroke="#e8dcc4" strokeWidth="1.4" /><circle cx="150" cy="262" r="1.8" fill="#e8dcc4" />
      <text x="138" y="266" fontSize="9.4" fill="#e8dcc4" textAnchor="end" style={label}>{t({ en: "Geneva", fr: "Genève", ar: "جنيف", da: "جنيف" })}</text>
      <text x="138" y="277" fontSize="7.2" fill="#8f8779" textAnchor="end" style={label}>{t(PLACES[1].name)}</text>
      <circle cx="204" cy="114" r="9" fill="none" stroke="#e6cf9a" strokeWidth=".7" opacity=".6" /><circle cx="204" cy="114" r="5" fill="#0b0a09" stroke="#e6cf9a" strokeWidth="1.4" /><circle cx="204" cy="114" r="1.8" fill="#e6cf9a" />
      <text x="190" y="110" fontSize="9.4" fill="#e6cf9a" textAnchor="end" style={label}>{t({ en: "Le Sentier", fr: "Le Sentier", ar: "لو سانتييه", da: "لو سانتييه" })}</text>
      <text x="190" y="98.5" fontSize="7.2" fill="#8f8779" textAnchor="end" style={label}>{t(PLACES[0].name)}</text>

      <g transform="translate(316 258)">
        <path d="M0 0H26" stroke="#e6cf9a" strokeWidth="1.8" /><text x="32" y="2.7" fontSize="7.4" fill="#e8dcc4" style={label}>{t({ en: "By road · 1 h 10", fr: "Par la route · 1 h 10", ar: "بالسيارة · ساعة و10 د", da: "بالطوموبيل · ساعة و10 د" })}</text>
        <path d="M0 15H26" stroke="#8f8779" strokeWidth="1.4" strokeDasharray="5 4" /><text x="32" y="17.7" fontSize="7.4" fill="#e8dcc4" style={label}>{t({ en: "By rail · 1 h 45", fr: "En train · 1 h 45", ar: "بالقطار · ساعة و45 د", da: "بالتران · ساعة و45 د" })}</text>
      </g>
      <g transform="translate(446 34)" stroke="#8f8779" fill="none"><path d="M0 14V-12M-4 -6L0 -12L4 -6" strokeWidth="1" /><text y="26" fontSize="7.9" fill="#8f8779" stroke="none" textAnchor="middle" style={label}>N</text></g>
    </svg>
  );
}

export default async function Page() {
  const { t } = await getI18n(I18N);
  const faq = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: t(q), acceptedAnswer: { "@type": "Answer", text: t(a) } })) };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />

      <header className="fr-page-head">
        <div className="fr-wrap">
          <ol className="fr-crumbs fr-mono" aria-label={t({ en: "Breadcrumb", fr: "Fil d’Ariane", ar: "مسار التنقل", da: "فين كاين" })}>
            <li><Link href={BASE}>{t(L.home)}</Link></li>
            <li><span aria-current="page">{t(L.contact)}</span></li>
          </ol>
          <h1>{t({ en: <>Write to <em>the atelier.</em></>, fr: <>Écrire <em>à l’atelier.</em></>, ar: <>راسل <em>الورشة.</em></>, da: <>كتب <em>للأتلي.</em></> })}</h1>
          <div className="fr-page-lede">
            <p className="fr-intro">{t({ en: "Appointments, servicing of any Ferrand ever made, and the slow questions collectors like to ask. A person replies within two working days.", fr: "Rendez-vous, révision de toute Ferrand jamais fabriquée, et les questions lentes que les collectionneurs aiment poser. Une personne vous répond sous deux jours ouvrés.", ar: "المواعيد، وصيانة أي ساعة Ferrand صُنعت يومًا، والأسئلة المتأنية التي يحب هواة الجمع طرحها. يردّ عليك إنسانٌ خلال يومَي عمل.", da: "المواعيد، الريفيزيون ديال أي ساعة Ferrand تصنعات شي نهار، والأسئلة بالتيساع اللي كيحبو الهواة يسولوها. غادي يجاوبك بنادم ف ظرف جوج أيام ديال الخدمة." })}</p>
            <dl className="fr-direct">
              <div><dt className="fr-mono">{t({ en: "Telephone", fr: "Téléphone", ar: "الهاتف", da: "التيليفون" })}</dt><dd><a href="tel:+41215550184" dir="ltr">{PHONE}</a></dd></div>
              <div><dt className="fr-mono">{t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" })}</dt><dd><a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a></dd></div>
            </dl>
          </div>
        </div>
      </header>

      <section className="fr-contact" aria-labelledby="find-title">
        <div className="fr-wrap fr-contact-grid">
          <div className="fr-contact-places">
            <h2 id="find-title">{t({ en: <>Two doors, <em>one bench.</em></>, fr: <>Deux portes, <em>un seul établi.</em></>, ar: <>بابان، <em>وطاولة عمل واحدة.</em></>, da: <>جوج بيبان، <em>وطبلة وحدة.</em></> })}</h2>
            <div className="fr-places fr-places-lg">
              {PLACES.map((p) => (
                <div key={p.key}>
                  <h3>{t(p.name)}</h3>
                  <p className="fr-place-addr">{p.lines.map((line, i) => <span key={i}><bdi>{t(line)}</bdi></span>)}</p>
                  <dl data-no-motion>{p.hours.map(([d, h]) => <div key={d.en}><dt>{t(d)}</dt><dd>{t(h)}</dd></div>)}</dl>
                  <p className="fr-place-note">{t(p.note)}</p>
                </div>
              ))}
            </div>
            <figure className="fr-route-fig">
              <Route t={t} />
              <figcaption><span className="fr-mono">{t({ en: "The way up", fr: "La montée", ar: "طريق الصعود", da: "الطلعة" })}</span>{t({ en: "The road climbs through the forest above Nyon; in winter we will tell you which side of the pass is clear.", fr: "La route monte à travers la forêt au-dessus de Nyon ; en hiver, nous vous dirons quel versant du col est dégagé.", ar: "يصعد الطريق عبر الغابة فوق نيون، وفي الشتاء سنخبرك أي جانب من الممر سالك.", da: "الطريق كتطلع وسط الغابة اللي فوق نيون؛ ف الشتا غادي نقولو ليك أشمن جيهة ف الممر محلولة." })}</figcaption>
            </figure>
          </div>
          <div className="fr-contact-form">
            <p className="fr-mono fr-eyebrow">{t({ en: "Request a viewing", fr: "Demander une présentation", ar: "اطلب معاينة", da: "طلب عرض" })}</p>
            <ViewingForm />
          </div>
        </div>
      </section>

      <section className="fr-service" id="service" aria-labelledby="service-title">
        <div className="fr-wrap">
          <div className="fr-service-head">
            <div>
              <p className="fr-mono fr-eyebrow">{t({ en: "Servicing", fr: "Révisions", ar: "الصيانة", da: "الريفيزيون" })}</p>
              <h2 id="service-title">{t({ en: <>Every Ferrand since 1884 <em>can come home.</em></>, fr: <>Toute Ferrand depuis 1884 <em>peut rentrer à la maison.</em></>, ar: <>كل ساعة <bdi>Ferrand</bdi> منذ 1884 <em>يمكنها العودة إلى بيتها.</em></>, da: <>كل ساعة <bdi>Ferrand</bdi> من 1884 <em>تقدر ترجع لدارها.</em></> })}</h2>
            </div>
            <p className="fr-intro">{t({ en: "We keep the drawings for every watch the house has made, and we make the parts we no longer stock. A service is recommended every four to six years.", fr: "Nous conservons les plans de chaque montre fabriquée par la maison, et nous fabriquons les pièces que nous n’avons plus en stock. Une révision est conseillée tous les quatre à six ans.", ar: "نحتفظ برسومات كل ساعة صنعتها الدار، ونصنع القطع التي لم تعد في مخزوننا. ويُنصح بالصيانة كل أربع إلى ست سنوات.", da: "كنحتافظو بالرسومات ديال كل ساعة صنعات الدار، وكنصنعو القطع اللي ما بقاتش عندنا. والريفيزيون مزيان يتدار كل ربعة حتى لستة د السنين." })}</p>
          </div>
          <ol className="fr-service-steps">
            {SERVICE.map((s) => (
              <li key={s.n}>
                <p className="fr-mono">{s.n}</p>
                <h3>{t(s.title)}</h3>
                <p>{t(s.text)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="fr-faq" id="faq" aria-labelledby="faq-title">
        <div className="fr-wrap fr-faq-grid">
          <div>
            <p className="fr-mono fr-eyebrow">{t({ en: "Questions", fr: "Questions", ar: "أسئلة", da: "أسئلة" })}</p>
            <h2 id="faq-title">{t({ en: <>What collectors <em>ask us.</em></>, fr: <>Ce que les collectionneurs <em>nous demandent.</em></>, ar: <>ما يسألنا عنه <em>هواة الجمع.</em></>, da: <>شنو كيسولونا <em>الهواة.</em></> })}</h2>
            <p className="fr-intro">{t({ en: "If yours is not here, write. The slow questions are the ones we like best.", fr: "Si la vôtre n’y est pas, écrivez-nous. Ce sont les questions lentes que nous préférons.", ar: "إن لم تجد سؤالك هنا، فراسلنا. الأسئلة المتأنية هي أحبّ الأسئلة إلينا.", da: "إلا ما لقيتيش السؤال ديالك هنا، كتب لينا. الأسئلة بالتيساع هوما اللي كنبغيو كثر." })}</p>
          </div>
          <div className="fr-faq-list">
            {FAQ.map(([q, a], i) => <details key={q.en} open={i === 0}><summary>{t(q)}</summary><p>{t(a)}</p></details>)}
          </div>
        </div>
      </section>
    </>
  );
}
