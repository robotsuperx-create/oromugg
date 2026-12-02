import Link from "@/kit/i18n/client";
import { pick, type Lang, type Tx } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, CHANGELOG, FAQ, INTEGRATIONS, JOIN, PLAN_REQ, TAG_LABEL, fmtDate, type Integration } from "../data";
import { I18N } from "../i18n";
import { AskFrame, Heatmap, PlanPicker, SqlLens } from "../Live";
import { AlertUI, AskUI, BoardUI, ConnectUI, DefineUI, DigestUI, FunnelUI, MetricUI } from "../Vignettes";
import { HeroJoin } from "../Widgets";

export const generateMetadata = () => pageMeta(I18N, "", {});

const FLOW: { n: string; title: Tx; text: Tx; time: Tx; ui: React.ReactNode }[] = [
  { n: "01", ui: <ConnectUI />, title: { en: "Connect your data", fr: "Connectez vos données", ar: "اربط بياناتك", da: "ربط البيانات ديالك" }, text: { en: "Drop in the snippet, send events to the HTTP API or connect your warehouse with a read-only role.", fr: "Ajoutez le snippet, envoyez des événements à l’API HTTP ou connectez votre entrepôt avec un rôle en lecture seule.", ar: "أضف المقتطف البرمجي، أو أرسل الأحداث إلى واجهة HTTP، أو اربط مستودعك بدور قراءة فقط.", da: "زيد السنيبت، صيفط الأحداث ل HTTP API، ولا ربط المستودع ديالك بدور ديال القراءة فقط." }, time: { en: "About ten minutes", fr: "Une dizaine de minutes", ar: "نحو عشر دقائق", da: "تقريبا عشر دقايق" } },
  { n: "02", ui: <DefineUI />, title: { en: "Define what matters", fr: "Définissez ce qui compte", ar: "عرّف ما يهمّ", da: "عرّف اللي مهم" }, text: { en: "Tell Orbit what activation and retention mean for your product, once. Every answer uses that definition.", fr: "Dites à Orbit ce que signifient activation et rétention pour votre produit, une fois. Chaque réponse utilise cette définition.", ar: "أخبر Orbit بما يعنيه التفعيل والاحتفاظ لمنتجك، مرة واحدة. ويستعمل كل جواب ذلك التعريف.", da: "قول ل Orbit شنو معنى التفعيل والاحتفاظ عند المنتوج ديالك، مرة وحدة. وكل جواب كيستعمل داك التعريف." }, time: { en: "One conversation with your data team", fr: "Une conversation avec votre équipe data", ar: "محادثة واحدة مع فريق البيانات", da: "هضرة وحدة مع الفريق ديال البيانات" } },
  { n: "03", ui: <AskUI />, title: { en: "Ask anything", fr: "Demandez ce que vous voulez", ar: "اسأل عن أي شيء", da: "سوّل على أي حاجة" }, text: { en: "Questions become charts, a one-line answer and SQL your data team can check.", fr: "Les questions deviennent des graphiques, une réponse en une ligne et du SQL que votre équipe data peut vérifier.", ar: "تتحول الأسئلة إلى رسوم بيانية وجواب في سطر واحد وSQL يستطيع فريق البيانات التحقق منه.", da: "الأسئلة كيوليو مبيانات، جواب فسطر واحد وSQL يقدر الفريق ديال البيانات يتأكد منو." }, time: { en: "Under two seconds a question", fr: "Moins de deux secondes par question", ar: "أقل من ثانيتين لكل سؤال", da: "أقل من جوج ثواني لكل سؤال" } },
];

const SPEC: [Tx, Tx, Tx?][] = [
  [{ en: "Region", fr: "Région", ar: "المنطقة", da: "المنطقة" }, { en: "EU (Ireland) or US (Virginia), chosen per workspace. Data is stored and processed there.", fr: "UE (Irlande) ou US (Virginie), au choix pour chaque espace. Les données y sont stockées et traitées.", ar: "الاتحاد الأوروبي (أيرلندا) أو الولايات المتحدة (فرجينيا)، تُختار لكل مساحة عمل. وتُخزَّن البيانات وتُعالَج هناك.", da: "أوروبا (إيرلندا) ولا ميريكان (فيرجينيا)، كتختار لكل مساحة. البيانات كتخزن وكتعالج تما." }],
  [{ en: "Encryption", fr: "Chiffrement", ar: "التشفير", da: "التشفير" }, { en: "TLS 1.2 or newer in transit, AES-256 at rest. Warehouse credentials are encrypted separately.", fr: "TLS 1.2 ou plus récent en transit, AES-256 au repos. Les identifiants d’entrepôt sont chiffrés à part.", ar: "TLS 1.2 أو أحدث أثناء النقل، وAES-256 أثناء التخزين. وتُشفَّر بيانات دخول المستودع على حدة.", da: "TLS 1.2 ولا أحدث فالنقل، وAES-256 فالتخزين. والمعلومات ديال الدخول للمستودع كتشفّر بوحدها." }],
  [{ en: "Warehouse access", fr: "Accès à l’entrepôt", ar: "الوصول إلى المستودع", da: "الوصول للمستودع" }, { en: "A read-only role you create. Tables are queried in place and never copied out.", fr: "Un rôle en lecture seule que vous créez. Les tables sont interrogées sur place, jamais copiées.", ar: "دور قراءة فقط تنشئه أنت. يُستعلَم عن الجداول في مكانها ولا تُنسخ أبدًا.", da: "دور ديال القراءة فقط كتديرو نتا. الجداول كيتستعلم عليهم فبلاصتهم وعمرهم ما كيتنسخو." }],
  [{ en: "Query results", fr: "Résultats de requête", ar: "نتائج الاستعلام", da: "النتائج ديال الاستعلام" }, { en: "Kept for up to 24 hours to draw the chart, then dropped.", fr: "Conservés 24 heures au plus pour tracer le graphique, puis supprimés.", ar: "تُحفَظ حتى 24 ساعة لرسم الرسم البياني، ثم تُحذف.", da: "كيتحفظو حتى ل 24 ساعة باش يترسم المبيان، ومن بعد كيتمسحو." }],
  [{ en: "Model training", fr: "Entraînement de modèles", ar: "تدريب النماذج", da: "تدريب النماذج" }, { en: "Never. Your events are not used to train models, ours or anyone else's.", fr: "Jamais. Vos événements ne servent à entraîner aucun modèle, ni les nôtres ni ceux de quiconque.", ar: "أبدًا. لا تُستعمل أحداثك لتدريب أي نماذج، لا نماذجنا ولا نماذج غيرنا.", da: "عمرو. الأحداث ديالك ما كيتستعملوش باش يتدربو بيهم حتى نماذج، لا ديالنا ولا ديال شي حد آخر." }],
  [{ en: "Sign-in and audit", fr: "Connexion et audit", ar: "الدخول والتدقيق", da: "الدخول والتدقيق" }, { en: "SAML single sign-on and an audit log of every sign-in, export and permission change.", fr: "Authentification unique SAML et journal d’audit de chaque connexion, export et changement de droits.", ar: "دخول موحّد عبر SAML وسجل تدقيق لكل دخول وتصدير وتغيير في الصلاحيات.", da: "دخول موحد ب SAML وسجل التدقيق ديال كل دخول، تصدير وتبديل فالصلاحيات." }, PLAN_REQ["Scale and up"]],
  [{ en: "Deletion", fr: "Suppression", ar: "الحذف", da: "المسح" }, { en: "The deletion API removes a person's events and properties within 30 days.", fr: "L’API de suppression efface les événements et propriétés d’une personne sous 30 jours.", ar: "تحذف واجهة الحذف أحداث الشخص وخصائصه خلال 30 يومًا.", da: "API ديال المسح كيحيد الأحداث والخصائص ديال الشخص ف 30 يوم." }],
  [{ en: "Leaving", fr: "Partir", ar: "المغادرة", da: "الخروج" }, { en: "Every chart exports as SQL or a dbt model. Your definitions are plain YAML you can keep.", fr: "Chaque graphique s’exporte en SQL ou en modèle dbt. Vos définitions sont du YAML simple que vous gardez.", ar: "كل رسم بياني يُصدَّر كـSQL أو كنموذج dbt. وتعريفاتك ملفات YAML بسيطة تحتفظ بها.", da: "كل مبيان كيتصدّر ب SQL ولا كموديل dbt. والتعريفات ديالك YAML عادي كيبقى عندك." }],
];

function Lane({ title, hint, dir, items, note, lang, rtl }: { title: string; hint: string; dir: "in" | "both" | "out"; items: Integration[]; note: string; lang: Lang; rtl: boolean }) {
  const go = rtl ? "←" : "→";
  return (
    <div className="ob-lane" data-dir={dir}>
      <p className="ob-lane-h"><span className="ob-mono">{title}</span><em>{hint}</em></p>
      <ul>
        {items.map((i) => (
          <li key={i.slug}>
            <Link href={`${BASE}/integrations/${i.slug}`}>
              <b>{i.name}</b>
              <small>{pick(lang, PLAN_REQ[i.plan])}</small>
              <span className="ob-lane-arrow" aria-hidden="true">{dir === "both" ? "⇄" : go}</span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="ob-lane-note">{note}</p>
    </div>
  );
}

export default async function Home() {
  const { t, lang, rtl } = await getI18n(I18N);
  const A = rtl ? "←" : "→";
  const ld = { "@context": "https://schema.org", "@type": "SoftwareApplication", name: "Orbit", applicationCategory: "BusinessApplication", operatingSystem: "Web", offers: { "@type": "AggregateOffer", lowPrice: 0, highPrice: 199, priceCurrency: "USD" } };
  const kind = (k: Integration["kind"]) => INTEGRATIONS.filter((i) => i.kind === k);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="ob-hero">
        <Link className="ob-pill" href={`${BASE}/changelog#questions-use-your-metrics`}><span>{t(TAG_LABEL.New)}</span> {t(CHANGELOG[0].title)} {A}</Link>
        <div className="ob-orbits" aria-hidden="true"><i /><i /><i /><b /><b /><b /></div>
        <h1>{t({ en: <>Ask your product data a question. <span className="ob-glow">Get the chart.</span></>, fr: <>Posez une question à vos données produit. <span className="ob-glow">Obtenez le graphique.</span></>, ar: <>اطرح سؤالًا على بيانات منتجك. <span className="ob-glow">واحصل على الرسم البياني.</span></>, da: <>سوّل البيانات ديال المنتوج ديالك. <span className="ob-glow">وخود المبيان.</span></> })}</h1>
        <svg className="ob-defs" width="0" height="0" aria-hidden="true">
          <defs>
            <filter id="ob-glow" colorInterpolationFilters="sRGB" x="-50%" y="-200%" width="200%" height="500%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="b4" />
              <feGaussianBlur in="SourceGraphic" stdDeviation="19" result="b19" />
              <feGaussianBlur in="SourceGraphic" stdDeviation="30" result="b30" />
              <feColorMatrix in="b4" result="c0" type="matrix" values="1 0 0 0 0 0 0.98 0 0 0 0 0 0.96 0 0 0 0 0 0.8 0" />
              <feColorMatrix in="b19" result="c1" type="matrix" values="0.82 0 0 0 0 0 0.49 0 0 0 0 0 0.26 0 0 0 0 0 1 0" />
              <feOffset in="c1" result="o1" dy="2" />
              <feColorMatrix in="b30" result="c3" type="matrix" values="1 0 0 0 0 0 0.61 0 0 0 0 0 0.39 0 0 0 0 0 1 0" />
              <feOffset in="c3" result="o3" dy="2" />
              <feColorMatrix in="b30" result="c5" type="matrix" values="0.42 0 0 0 0 0 0.2 0 0 0 0 0 0.11 0 0 0 0 0 1 0" />
              <feOffset in="c5" result="o5" dy="48" />
              <feMerge><feMergeNode in="c0" /><feMergeNode in="o1" /><feMergeNode in="o3" /><feMergeNode in="o5" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
        </svg>
        <p className="ob-lead">{t({ en: "Orbit turns “why did activation drop?” into the right funnel, retention curve or comparison, and shows the query so your data team can trust it.", fr: "Orbit transforme « pourquoi l’activation a-t-elle baissé ? » en bon entonnoir, bonne courbe de rétention ou bonne comparaison, et montre la requête pour que votre équipe data puisse s’y fier.", ar: "يحوّل Orbit سؤال «لماذا انخفض التفعيل؟» إلى مسار التحويل أو منحنى الاحتفاظ أو المقارنة المناسبة، ويعرض الاستعلام ليثق به فريق البيانات.", da: "Orbit كيبدّل «علاش التفعيل نزل؟» للمسار، ولا منحنى الاحتفاظ، ولا المقارنة المناسبة، وكيوري الاستعلام باش الفريق ديال البيانات يتيق فيه." })}</p>
        <HeroJoin />
        <p className="ob-hero-alt">{t({ en: <>Or <Link href={`${BASE}/playground`}>try it on a sample workspace</Link>, no signup needed.</>, fr: <>Ou <Link href={`${BASE}/playground`}>essayez-le sur un espace d’exemple</Link>, sans inscription.</>, ar: <>أو <Link href={`${BASE}/playground`}>جرّبه على مساحة عمل تجريبية</Link>، دون تسجيل.</>, da: <>ولا <Link href={`${BASE}/playground`}>جرّبو على مساحة ديال التجربة</Link>، بلا تسجيل.</> })}</p>
      </section>

      <section className="ob-product" id="product" aria-label={t({ en: "Orbit answering three example questions", fr: "Orbit répond à trois questions d’exemple", ar: "Orbit يجيب عن ثلاثة أسئلة نموذجية", da: "Orbit كيجاوب على تلاتة د الأسئلة كمثال" })}>
        <AskFrame />
        <p className="ob-product-foot"><span>{t({ en: "Three questions, three kinds of chart, one query each.", fr: "Trois questions, trois types de graphiques, une requête chacune.", ar: "ثلاثة أسئلة، ثلاثة أنواع من الرسوم البيانية، واستعلام واحد لكل منها.", da: "تلاتة د الأسئلة، تلاتة د الأنواع ديال المبيانات، واستعلام واحد لكل وحدة." })}</span><Link className="ob-link" href={`${BASE}/playground`}>{t({ en: "Ask your own in the playground", fr: "Posez la vôtre dans le bac à sable", ar: "اطرح سؤالك في ساحة التجربة", da: "سوّل السؤال ديالك فبلاصة التجربة" })} {A}</Link></p>
      </section>

      <section className="ob-section ob-flow" aria-labelledby="h-how">
        <div className="ob-sh">
          <div><p className="ob-eyebrow">{t({ en: "How it works", fr: "Comment ça marche", ar: "كيف يعمل", da: "كيفاش كيخدم" })}</p><h2 id="h-how">{t({ en: "From events to answers in an afternoon", fr: "Des événements aux réponses en un après-midi", ar: "من الأحداث إلى الأجوبة في ظهيرة واحدة", da: "من الأحداث للأجوبة فعشية وحدة" })}</h2></div>
          <Link className="ob-link" href={`${BASE}/docs/quickstart`}>{t({ en: "Read the quickstart", fr: "Lire le démarrage rapide", ar: "اقرأ دليل البدء السريع", da: "قرا البداية السريعة" })} {A}</Link>
        </div>
        <ol className="ob-flow-row">
          {FLOW.map((s) => (
            <li key={s.n} className="ob-rise">
              <p className="ob-flow-n"><span className="ob-mono">{s.n}</span><i aria-hidden="true" /></p>
              {s.ui}
              <h3>{t(s.title)}</h3>
              <p>{t(s.text)}</p>
              <p className="ob-flow-t ob-mono">{t(s.time)}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="ob-section" aria-labelledby="h-feat">
        <div className="ob-sh">
          <div>
            <p className="ob-eyebrow">{t({ en: "The product", fr: "Le produit", ar: "المنتج", da: "المنتوج" })}</p>
            <h2 id="h-feat">{t({ en: "Built for the questions product teams actually ask", fr: "Conçu pour les questions que posent vraiment les équipes produit", ar: "مبني للأسئلة التي تطرحها فرق المنتج فعلًا", da: "مبني للأسئلة اللي كيسوّلو فرق المنتوج بصح" })}</h2>
            <p className="ob-sh-intro">{t({ en: "Nothing below is a screenshot. The heatmap answers to your pointer and your arrow keys.", fr: "Rien ci-dessous n’est une capture d’écran. La carte de chaleur répond à votre pointeur et à vos flèches.", ar: "لا شيء أدناه لقطة شاشة. الخريطة الحرارية تستجيب لمؤشرك ولمفاتيح الأسهم.", da: "حتى حاجة لتحت ماشي تصويرة ديال الشاشة. الخريطة الحرارية كتجاوب للفأرة وللفليشات ديالك." })}</p>
          </div>
          <Link className="ob-link" href={`${BASE}/product`}>{t({ en: "Tour the product", fr: "Visiter le produit", ar: "جولة في المنتج", da: "دورة فالمنتوج" })} {A}</Link>
        </div>
        <div className="ob-bento">
          <article className="ob-cell ob-cell-heat ob-rise" aria-labelledby="c-heat">
            <Heatmap />
            <div className="ob-cap"><h3 id="c-heat">{t({ en: "Retention you can read cell by cell", fr: "Une rétention lisible case par case", ar: "احتفاظ تقرؤه خانة خانة", da: "احتفاظ كتقراه خانة بخانة" })}</h3><p>{t({ en: "Weekly or monthly cohorts, with the exact count behind every square.", fr: "Des cohortes hebdomadaires ou mensuelles, avec le chiffre exact derrière chaque case.", ar: "مجموعات أسبوعية أو شهرية، مع العدد الدقيق وراء كل مربع.", da: "مجموعات بالسيمانة ولا بالشهر، مع العدد بالضبط اللي ورا كل مربع." })}</p><Link className="ob-link" href={`${BASE}/product#funnels`}>{t({ en: "Funnels and retention", fr: "Entonnoirs et rétention", ar: "مسارات التحويل والاحتفاظ", da: "المسارات والاحتفاظ" })} {A}</Link></div>
          </article>
          <article className="ob-cell ob-cell-fun ob-rise" aria-labelledby="c-fun">
            <FunnelUI />
            <div className="ob-cap"><h3 id="c-fun">{t({ en: "Funnels that name the worst step", fr: "Des entonnoirs qui désignent la pire étape", ar: "مسارات تحويل تسمّي أسوأ خطوة", da: "مسارات كيسمّيو أخيب خطوة" })}</h3><p>{t({ en: "Conversion windows from minutes to months, and the drop between every pair of steps.", fr: "Des fenêtres de conversion de quelques minutes à plusieurs mois, et la chute entre chaque paire d’étapes.", ar: "نوافذ تحويل من دقائق إلى أشهر، والانخفاض بين كل خطوتين.", da: "فترات التحويل من دقايق حتى لشهور، والطيحة بين كل جوج خطوات." })}</p></div>
          </article>
          <article className="ob-cell ob-cell-alert ob-rise" aria-labelledby="c-alert">
            <AlertUI />
            <div className="ob-cap"><h3 id="c-alert">{t({ en: "Alerts that explain themselves", fr: "Des alertes qui s’expliquent", ar: "تنبيهات تشرح نفسها", da: "تنبيهات كتشرح راسها" })}</h3><p>{t({ en: "A message when a metric leaves its usual range, with the segment that moved it.", fr: "Un message quand une métrique sort de sa plage habituelle, avec le segment qui l’a fait bouger.", ar: "رسالة حين يخرج مقياس عن نطاقه المعتاد، مع الشريحة التي حرّكته.", da: "رسالة ملي شي مقياس كيخرج على العادة ديالو، مع الشريحة اللي حرّكاتو." })}</p></div>
          </article>
          <article className="ob-cell ob-cell-metric ob-rise" aria-labelledby="c-metric">
            <MetricUI />
            <div className="ob-cap"><h3 id="c-metric">{t({ en: "One definition per metric", fr: "Une définition par métrique", ar: "تعريف واحد لكل مقياس", da: "تعريف واحد لكل مقياس" })}</h3><p>{t({ en: "Define activation once. Every chart, question and alert uses the same one.", fr: "Définissez l’activation une fois. Chaque graphique, question et alerte utilise la même.", ar: "عرّف التفعيل مرة واحدة. ويستعمل كل رسم بياني وسؤال وتنبيه التعريف نفسه.", da: "عرّف التفعيل مرة وحدة. كل مبيان، سؤال وتنبيه كيستعمل نفس التعريف." })}</p></div>
          </article>
          <article className="ob-cell ob-cell-board ob-rise" aria-labelledby="c-board">
            <BoardUI />
            <div className="ob-cap"><h3 id="c-board">{t({ en: "Boards that stay live", fr: "Des tableaux qui restent vivants", ar: "لوحات تبقى حية", da: "لوحات كيبقاو حيين" })}</h3><p>{t({ en: "Pin answers to a board and share it with a link. Charts, never screenshots.", fr: "Épinglez des réponses sur un tableau et partagez-le par lien. Des graphiques, jamais des captures.", ar: "ثبّت الأجوبة على لوحة وشاركها برابط. رسوم بيانية، لا لقطات شاشة.", da: "ثبّت الأجوبة فلوحة وبارطاجيها برابط. مبيانات، عمرها تصاور ديال الشاشة." })}</p></div>
          </article>
          <article className="ob-cell ob-cell-mail ob-rise" aria-labelledby="c-mail">
            <DigestUI />
            <div className="ob-cap"><h3 id="c-mail">{t({ en: "A digest on Monday morning", fr: "Un résumé le lundi matin", ar: "ملخص صباح كل اثنين", da: "ملخص نهار الاثنين فالصباح" })}</h3><p>{t({ en: "The three things that moved, sent to the people who need them.", fr: "Les trois choses qui ont bougé, envoyées à ceux qui en ont besoin.", ar: "الأشياء الثلاثة التي تحركت، تُرسَل لمن يحتاجها.", da: "التلاتة د الحوايج اللي تحركو، كيتصيفطو للناس اللي محتاجينهم." })}</p></div>
          </article>
        </div>
      </section>

      <section className="ob-section ob-sqlsec" aria-labelledby="h-sql">
        <div className="ob-sql-head">
          <p className="ob-eyebrow">{t({ en: "No black boxes", fr: "Pas de boîte noire", ar: "لا صناديق سوداء", da: "بلا صناديق كحلين" })}</p>
          <h2 id="h-sql">{t({ en: "Every chart shows its SQL.", fr: "Chaque graphique montre son SQL.", ar: "كل رسم بياني يعرض SQL الخاص به.", da: "كل مبيان كيوري SQL ديالو." })}</h2>
          <p className="ob-muted">{t({ en: "Open any answer to see the exact query, written against your schema the way an analyst would write it. Point at part of the question to see the clause it became.", fr: "Ouvrez n’importe quelle réponse pour voir la requête exacte, écrite sur votre schéma comme l’écrirait un analyste. Pointez une partie de la question pour voir la clause qu’elle est devenue.", ar: "افتح أي جواب لترى الاستعلام بالضبط، مكتوبًا على مخططك كما يكتبه المحلل. أشِر إلى جزء من السؤال لترى العبارة التي صار إليها.", da: "حلّ أي جواب باش تشوف الاستعلام بالضبط، مكتوب على السكيما ديالك بحال ما يكتبو شي محلل. حط الفأرة على شي جزء من السؤال باش تشوف شنو ولّا فالاستعلام." })}</p>
          <Link className="ob-link" href={`${BASE}/blog/why-every-chart-shows-its-sql`}>{t({ en: "Why we show the query", fr: "Pourquoi nous montrons la requête", ar: "لماذا نعرض الاستعلام", da: "علاش كنوريو الاستعلام" })} {A}</Link>
        </div>
        <SqlLens />
      </section>

      <section className="ob-section" aria-labelledby="h-int">
        <div className="ob-sh">
          <div><p className="ob-eyebrow">{t({ en: "Integrations", fr: "Intégrations", ar: "التكاملات", da: "الربط" })}</p><h2 id="h-int">{t({ en: "Works with the stack you already have", fr: "Fonctionne avec les outils que vous avez déjà", ar: "يعمل مع الأدوات التي لديك أصلًا", da: "كيخدم مع الأدوات اللي ديجا عندك" })}</h2></div>
          <Link className="ob-link" href={`${BASE}/integrations`}>{t({ en: "All integrations", fr: "Toutes les intégrations", ar: "كل التكاملات", da: "كاع الربط" })} {A}</Link>
        </div>
        <div className="ob-map">
          <Lane lang={lang} rtl={rtl} title={t({ en: "Sources", fr: "Sources", ar: "المصادر", da: "المصادر" })} hint={t({ en: "events in", fr: "événements entrants", ar: "أحداث واردة", da: "الأحداث كيدخلو" })} dir="in" items={kind("Source")} note={t({ en: "Batched or streamed. A repeated event_id is counted once.", fr: "Par lots ou en flux. Un event_id répété n’est compté qu’une fois.", ar: "على دفعات أو بتدفّق مستمر. ويُحتسب event_id المكرر مرة واحدة.", da: "بالدفعات ولا بالتدفق. وevent_id المعاود كيتحسب مرة وحدة." })} />
          <div className="ob-map-core">
            <div className="ob-core">
              <svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="var(--amber)" /><ellipse cx="12" cy="12" rx="10" ry="4.2" fill="none" stroke="currentColor" strokeWidth="1.4" transform="rotate(-25 12 12)" /></svg>
              <p><b>Orbit</b><span>{t({ en: "metrics layer · questions · charts", fr: "couche de métriques · questions · graphiques", ar: "طبقة المقاييس · الأسئلة · الرسوم البيانية", da: "طبقة المقاييس · الأسئلة · المبيانات" })}</span></p>
            </div>
            <Lane lang={lang} rtl={rtl} title={t({ en: "Warehouses", fr: "Entrepôts", ar: "المستودعات", da: "المستودعات" })} hint={t({ en: "queried in place, read-only", fr: "interrogés sur place, en lecture seule", ar: "يُستعلَم عنها في مكانها، للقراءة فقط", da: "كيتستعلم عليهم فبلاصتهم، قراءة فقط" })} dir="both" items={kind("Warehouse")} note={t({ en: "Rows read from your warehouse are never billed.", fr: "Les lignes lues dans votre entrepôt ne sont jamais facturées.", ar: "لا تُفوتر أبدًا الصفوف المقروءة من مستودعك.", da: "السطور اللي كنقراو من المستودع ديالك عمرهم ما كيتخلصو." })} />
          </div>
          <Lane lang={lang} rtl={rtl} title={t({ en: "Destinations", fr: "Destinations", ar: "الوجهات", da: "الوجهات" })} hint={t({ en: "answers out", fr: "réponses sortantes", ar: "أجوبة صادرة", da: "الأجوبة كيخرجو" })} dir="out" items={kind("Destination")} note={t({ en: "Alerts, digests and models go out. Webhook payloads are signed with your secret.", fr: "Alertes, résumés et modèles sortent. Les envois webhook sont signés avec votre secret.", ar: "تخرج التنبيهات والملخصات والنماذج. وتُوقَّع بيانات webhook بسرّك.", da: "التنبيهات، الملخصات والموديلات كيخرجو. والبيانات ديال webhook كيتوقعو بالسر ديالك." })} />
        </div>
        <p className="ob-map-foot">{t({ en: <>Anything that can make an HTTP request can send events with the <Link href={`${BASE}/docs/http-api`}>HTTP API</Link>.</>, fr: <>Tout ce qui peut envoyer une requête HTTP peut envoyer des événements avec l’<Link href={`${BASE}/docs/http-api`}>API HTTP</Link>.</>, ar: <>أي شيء يستطيع إرسال طلب HTTP يستطيع إرسال الأحداث عبر <Link href={`${BASE}/docs/http-api`}>واجهة HTTP</Link>.</>, da: <>أي حاجة تقدر تصيفط طلب HTTP تقدر تصيفط الأحداث ب <Link href={`${BASE}/docs/http-api`}>HTTP API</Link>.</> })}</p>
      </section>

      <section className="ob-section" aria-labelledby="h-price">
        <div className="ob-sh">
          <div><p className="ob-eyebrow">{t({ en: "Pricing", fr: "Tarifs", ar: "الأسعار", da: "الأثمنة" })}</p><h2 id="h-price">{t({ en: "Free to start. Simple when you grow.", fr: "Gratuit pour commencer. Simple quand vous grandissez.", ar: "مجاني للبدء. وبسيط حين تكبر.", da: "فابور فالبداية. وساهل ملي تكبر." })}</h2><p className="ob-sh-intro">{t({ en: "You pay for the events you send, not for seats. Move the slider to your volume.", fr: "Vous payez les événements envoyés, pas les utilisateurs. Placez le curseur sur votre volume.", ar: "تدفع مقابل الأحداث التي ترسلها، لا مقابل المقاعد. حرّك المؤشر إلى حجمك.", da: "كتخلص على الأحداث اللي كتصيفط، ماشي على المقاعد. حرّك المؤشر للكمية ديالك." })}</p></div>
        </div>
        <PlanPicker />
      </section>

      <section className="ob-section ob-specsec" aria-labelledby="h-sec">
        <div className="ob-spec-head">
          <p className="ob-eyebrow">{t({ en: "Security and data", fr: "Sécurité et données", ar: "الأمان والبيانات", da: "الأمان والبيانات" })}</p>
          <h2 id="h-sec">{t({ en: "Your events describe your customers. Here is what happens to them.", fr: "Vos événements décrivent vos clients. Voici ce qu’ils deviennent.", ar: "أحداثك تصف عملاءك. وهذا ما يحدث لها.", da: "الأحداث ديالك كيوصفو الكليان ديالك. هاد شي اللي كيوقع ليهم." })}</h2>
          <Link className="ob-link" href={`${BASE}/security`}>{t({ en: "The full security page", fr: "La page sécurité complète", ar: "صفحة الأمان كاملة", da: "الصفحة ديال الأمان كاملة" })} {A}</Link>
        </div>
        <dl className="ob-spec">
          {SPEC.map(([k, v, note]) => (
            <div key={k.en}><dt>{t(k)}</dt><dd>{t(v)}{note && <em>{t(note)}</em>}</dd></div>
          ))}
        </dl>
      </section>

      <div className="ob-section ob-tail">
        <section aria-labelledby="h-new">
          <div className="ob-tail-h"><h2 id="h-new">{t({ en: "Shipped recently", fr: "Livré récemment", ar: "أُطلق مؤخرًا", da: "خرج مؤخرا" })}</h2><Link className="ob-link" href={`${BASE}/changelog`}>{t({ en: "Full changelog", fr: "Toutes les nouveautés", ar: "سجل التغييرات كاملًا", da: "الجديد كامل" })} {A}</Link></div>
          <ol className="ob-ships">
            {CHANGELOG.slice(0, 4).map((c) => (
              <li key={c.slug}>
                <Link href={`${BASE}/changelog#${c.slug}`}>
                  <time dateTime={c.date} className="ob-mono">{fmtDate(c.date, { month: "short", day: "numeric" }, lang)}</time>
                  <span className="ob-tag" data-tag={c.tag}>{t(TAG_LABEL[c.tag])}</span>
                  <b>{t(c.title)}</b>
                  <span className="ob-ships-arrow" aria-hidden="true">{A}</span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
        <section className="ob-faq" aria-labelledby="h-faq">
          <div className="ob-tail-h"><h2 id="h-faq">{t({ en: "Questions", fr: "Questions", ar: "أسئلة", da: "أسئلة" })}</h2><Link className="ob-link" href={`${BASE}/docs`}>{t({ en: "Read the docs", fr: "Lire la documentation", ar: "اقرأ الوثائق", da: "قرا الوثائق" })} {A}</Link></div>
          {FAQ.map(([q, a]) => <details key={q.en} name="ob-faq"><summary>{t(q)}</summary><p>{t(a)}</p></details>)}
        </section>
      </div>

      <section className="ob-end" aria-labelledby="h-cta">
        <div className="ob-end-rings" aria-hidden="true"><i /><i /><i /></div>
        <p className="ob-eyebrow">{t({ en: "Private beta · about forty teams a week", fr: "Bêta privée · une quarantaine d’équipes par semaine", ar: "نسخة تجريبية خاصة · نحو أربعين فريقًا كل أسبوع", da: "بيطا خاصة · تقريبا ربعين فريق فالسيمانة" })}</p>
        <h2 id="h-cta">{t({ en: <>Stop rebuilding <span>the same dashboard.</span></>, fr: <>Arrêtez de refaire <span>le même tableau de bord.</span></>, ar: <>توقّف عن إعادة بناء <span>اللوحة نفسها.</span></>, da: <>بركا من إعادة بني <span>نفس اللوحة.</span></> })}</h2>
        <p>{t({ en: "Join the waitlist and ask your first question in your first week.", fr: "Rejoignez la liste d’attente et posez votre première question dès votre première semaine.", ar: "انضم إلى قائمة الانتظار واطرح سؤالك الأول في أسبوعك الأول.", da: "دخل للائحة الانتظار وسوّل أول سؤال ديالك فأول سيمانة." })}</p>
        <div className="ob-cta-row"><Link className="ob-btn" href={`${BASE}/signup`}>{t(JOIN)}</Link><Link className="ob-btn ob-btn-ghost" href={`${BASE}/playground`}>{t({ en: "Open the playground", fr: "Ouvrir le bac à sable", ar: "افتح ساحة التجربة", da: "حلّ بلاصة التجربة" })}</Link></div>
      </section>
    </>
  );
}

