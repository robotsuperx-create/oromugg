import type { ReactNode } from "react";
import { PageHero } from "@/kit/chrome";
import Link from "@/kit/i18n/client";
import type { Tx } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, FEATURES, JOIN } from "../../data";
import { I18N } from "../../i18n";
import { Heatmap } from "../../Live";
import { Closing } from "../../parts";
import { AlertUI, BoardUI, ClarifyUI, DiffUI, DigestUI, DropListUI, FunnelUI, MetricUI } from "../../Vignettes";

export const generateMetadata = () => pageMeta(I18N, "/product", {
  title: { en: "Product", fr: "Produit", ar: "المنتج", da: "المنتوج" },
  description: { en: "Plain-English questions, readable SQL, funnels, retention, a metrics layer, alerts and boards: a tour of Orbit.", fr: "Questions en langage courant, SQL lisible, entonnoirs, rétention, couche de métriques, alertes et tableaux : la visite d’Orbit.", ar: "أسئلة بلغة عادية، وSQL مقروء، ومسارات تحويل، واحتفاظ، وطبقة مقاييس، وتنبيهات، ولوحات: جولة في Orbit.", da: "أسئلة بالهضرة العادية، SQL مقروء، مسارات، احتفاظ، طبقة المقاييس، تنبيهات ولوحات: دورة ف Orbit." },
});

const SHORT: Record<string, Tx> = {
  ask: { en: "Ask", fr: "Demander", ar: "السؤال", da: "السؤال" }, sql: { en: "SQL", fr: "SQL", ar: "SQL" },
  funnels: { en: "Funnels and retention", fr: "Entonnoirs et rétention", ar: "مسارات التحويل والاحتفاظ", da: "المسارات والاحتفاظ" },
  metrics: { en: "Metrics layer", fr: "Couche de métriques", ar: "طبقة المقاييس", da: "طبقة المقاييس" },
  alerts: { en: "Alerts", fr: "Alertes", ar: "التنبيهات", da: "التنبيهات" },
  boards: { en: "Boards and digests", fr: "Tableaux et résumés", ar: "اللوحات والملخصات", da: "اللوحات والملخصات" },
};

// One piece of the product per chapter. "wide" chapters put two pieces side by side under the text.
const SHOW: Record<string, { wide?: boolean; ui: ReactNode; note: Tx }> = {
  ask: { ui: <ClarifyUI />, note: { en: "When a word could mean two things, Orbit asks once and keeps the answer.", fr: "Quand un mot peut avoir deux sens, Orbit demande une fois et retient la réponse.", ar: "حين تحتمل كلمة معنيين، يسأل Orbit مرة واحدة ويحتفظ بالجواب.", da: "ملي شي كلمة يقدر يكون عندها جوج معاني، Orbit كيسوّل مرة وحدة وكيحفظ الجواب." } },
  sql: { ui: <DiffUI />, note: { en: "Edit a chart and the change to its query is recorded, line by line.", fr: "Modifiez un graphique et le changement de sa requête est enregistré, ligne par ligne.", ar: "عدّل رسمًا بيانيًا فيُسجَّل التغيير في استعلامه، سطرًا بسطر.", da: "بدّل شي مبيان والتبديل فالاستعلام ديالو كيتسجل، سطر بسطر." } },
  funnels: { wide: true, ui: <><div className="ob-stack"><div className="ob-frame"><FunnelUI /></div><div className="ob-frame"><DropListUI /></div></div><div className="ob-frame ob-frame-heat"><Heatmap /></div></>, note: { en: "Move over the cohort grid, or use the arrow keys, to read any cell.", fr: "Survolez la grille des cohortes, ou utilisez les flèches, pour lire chaque case.", ar: "مرّر المؤشر فوق شبكة المجموعات، أو استعمل مفاتيح الأسهم، لقراءة أي خانة.", da: "دوّز الفأرة فوق الشبكة ديال المجموعات، ولا ستعمل الفليشات، باش تقرا أي خانة." } },
  metrics: { ui: <MetricUI />, note: { en: "Saving a new version moves every chart and alert that uses the metric.", fr: "Enregistrer une nouvelle version fait évoluer chaque graphique et alerte qui utilise la métrique.", ar: "حفظ إصدار جديد ينقل كل رسم بياني وتنبيه يستعمل المقياس.", da: "ملي كتحفظ نسخة جديدة، كل مبيان وتنبيه كيستعمل المقياس كيتبدل معاها." } },
  alerts: { ui: <AlertUI />, note: { en: "The message carries the chart and the segment that moved, so nobody has to go looking.", fr: "Le message contient le graphique et le segment qui a bougé : personne n’a à chercher.", ar: "تحمل الرسالة الرسم البياني والشريحة التي تحركت، فلا يحتاج أحد إلى البحث.", da: "الرسالة فيها المبيان والشريحة اللي تحركات، باش حتى واحد ما يحتاج يقلّب." } },
  boards: { wide: true, ui: <><div className="ob-frame"><BoardUI /></div><div className="ob-frame ob-frame-mail"><DigestUI /></div></>, note: { en: "The digest is written from the same charts that sit on the board.", fr: "Le résumé est rédigé à partir des mêmes graphiques que ceux du tableau.", ar: "يُكتب الملخص من الرسوم البيانية نفسها الموجودة على اللوحة.", da: "الملخص كيتكتب من نفس المبيانات اللي كاينين فاللوحة." } },
};

const FACTS: [Tx, Tx][] = [
  [{ en: "Region", fr: "Région", ar: "المنطقة", da: "المنطقة" }, { en: "EU (Ireland) or US (Virginia), chosen per workspace.", fr: "UE (Irlande) ou US (Virginie), au choix pour chaque espace.", ar: "الاتحاد الأوروبي (أيرلندا) أو الولايات المتحدة (فرجينيا)، تُختار لكل مساحة عمل.", da: "أوروبا (إيرلندا) ولا ميريكان (فيرجينيا)، كتختار لكل مساحة." }],
  [{ en: "Warehouse access", fr: "Accès à l’entrepôt", ar: "الوصول إلى المستودع", da: "الوصول للمستودع" }, { en: "A read-only role you create. Tables are queried in place.", fr: "Un rôle en lecture seule que vous créez. Les tables sont interrogées sur place.", ar: "دور قراءة فقط تنشئه أنت. يُستعلَم عن الجداول في مكانها.", da: "دور ديال القراءة فقط كتديرو نتا. الجداول كيتستعلم عليهم فبلاصتهم." }],
  [{ en: "Model training", fr: "Entraînement de modèles", ar: "تدريب النماذج", da: "تدريب النماذج" }, { en: "Never. Your events train nothing, ours or anyone else's.", fr: "Jamais. Vos événements n’entraînent rien, ni chez nous ni ailleurs.", ar: "أبدًا. لا تُدرِّب أحداثك أي شيء، لا لدينا ولا لدى غيرنا.", da: "عمرو. الأحداث ديالك ما كيدرّبو والو، لا عندنا ولا عند شي حد آخر." }],
  [{ en: "Leaving", fr: "Partir", ar: "المغادرة", da: "الخروج" }, { en: "Every chart exports as SQL or a dbt model. Definitions are plain YAML.", fr: "Chaque graphique s’exporte en SQL ou en modèle dbt. Les définitions sont du YAML simple.", ar: "كل رسم بياني يُصدَّر كـSQL أو كنموذج dbt. والتعريفات ملفات YAML بسيطة.", da: "كل مبيان كيتصدّر ب SQL ولا كموديل dbt. والتعريفات YAML عادي." }],
];

export default async function Page() {
  const { t, rtl } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, { href: `${BASE}/product`, label: t({ en: "Product", fr: "Produit", ar: "المنتج", da: "المنتوج" }) }]} eyebrow={t({ en: "Product tour", fr: "Visite du produit", ar: "جولة في المنتج", da: "دورة فالمنتوج" })} title={t({ en: "Answers first. Dashboards when they earn it.", fr: "Les réponses d’abord. Les tableaux de bord quand ils le méritent.", ar: "الأجوبة أولًا. واللوحات حين تستحق ذلك.", da: "الأجوبة هوما اللولين. واللوحات ملي يستاهلو." })} intro={t({ en: "Orbit is product analytics designed around questions. Here is everything it does, and how each piece keeps your numbers trustworthy.", fr: "Orbit est une solution d’analyse produit conçue autour des questions. Voici tout ce qu’elle fait, et comment chaque élément garde vos chiffres fiables.", ar: "Orbit تحليلات منتج مصمَّمة حول الأسئلة. إليك كل ما يفعله، وكيف يحافظ كل جزء على موثوقية أرقامك.", da: "Orbit تحليلات ديال المنتوج مصممة على الأسئلة. ها كلشي اللي كيدير، وكيفاش كل جزء كيخلي الأرقام ديالك يتيق فيهم." })} />
      <nav className="ob-chapters" aria-label={t({ en: "Product tour", fr: "Visite du produit", ar: "جولة في المنتج", da: "دورة فالمنتوج" })}>
        <ol>
          {FEATURES.map((f, i) => <li key={f.id}><a href={`#${f.id}`}><span className="ob-mono">0{i + 1}</span>{t(SHORT[f.id])}</a></li>)}
        </ol>
      </nav>
      <div className="ob-tour">
        {FEATURES.map((f, i) => {
          const s = SHOW[f.id];
          return (
            <section key={f.id} id={f.id} className="ob-chap" data-wide={s.wide || undefined} data-flip={(!s.wide && i % 2 === 1) || undefined} aria-labelledby={`t-${f.id}`}>
              <div className="ob-chap-copy">
                <p className="ob-chap-n ob-mono"><span>0{i + 1}</span><i aria-hidden="true" /></p>
                <h2 id={`t-${f.id}`}>{t(f.title)}</h2>
                <p className="ob-muted">{t(f.text)}</p>
                <ul className="ob-ticks">{f.points.map((p) => <li key={p.en}>{t(p)}</li>)}</ul>
              </div>
              <div className="ob-chap-ui ob-rise">
                {s.wide ? s.ui : <div className="ob-frame">{s.ui}</div>}
                <p className="ob-chap-note">{t(s.note)}</p>
              </div>
            </section>
          );
        })}
      </div>
      <section className="ob-section ob-trust" aria-labelledby="t-sec">
        <div className="ob-trust-h">
          <p className="ob-eyebrow">{t({ en: "Security and data", fr: "Sécurité et données", ar: "الأمان والبيانات", da: "الأمان والبيانات" })}</p>
          <h2 id="t-sec">{t({ en: "Your data stays yours", fr: "Vos données restent les vôtres", ar: "بياناتك تبقى ملكك", da: "البيانات ديالك كتبقى ديالك" })}</h2>
          <Link className="ob-link" href={`${BASE}/security`}>{t({ en: "How we handle data", fr: "Comment nous traitons les données", ar: "كيف نتعامل مع البيانات", da: "كيفاش كنتعاملو مع البيانات" })} {rtl ? "←" : "→"}</Link>
        </div>
        <dl className="ob-trust-list">
          {FACTS.map(([k, v]) => <div key={k.en}><dt className="ob-mono">{t(k)}</dt><dd>{t(v)}</dd></div>)}
        </dl>
      </section>
      <Closing eyebrow={t({ en: "No signup needed", fr: "Sans inscription", ar: "دون تسجيل", da: "بلا تسجيل" })} title={t({ en: "Ask it", fr: "Posez-lui", ar: "اسأله", da: "سوّلو" })} glow={t({ en: "something real.", fr: "une vraie question.", ar: "سؤالًا حقيقيًا.", da: "شي سؤال بصح." })} text={t({ en: "The playground runs on a workspace with fourteen months of events. Bring your own question.", fr: "Le bac à sable tourne sur un espace avec quatorze mois d’événements. Venez avec votre propre question.", ar: "تعمل ساحة التجربة على مساحة عمل فيها أربعة عشر شهرًا من الأحداث. أحضر سؤالك.", da: "بلاصة التجربة خدامة على مساحة فيها ربعطاش شهر ديال الأحداث. جيب السؤال ديالك." })}>
        <Link className="ob-btn" href={`${BASE}/playground`}>{t({ en: "Open the playground", fr: "Ouvrir le bac à sable", ar: "افتح ساحة التجربة", da: "حلّ بلاصة التجربة" })}</Link>
        <Link className="ob-btn ob-btn-ghost" href={`${BASE}/signup`}>{t(JOIN)}</Link>
      </Closing>
    </>
  );
}
