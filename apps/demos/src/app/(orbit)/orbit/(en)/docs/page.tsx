import Link from "@/kit/i18n/client";
import type { Tx } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { DOCS, DOC_SECTIONS, docAnchor, docBySlug } from "../../content";
import { BASE } from "../../data";
import { I18N } from "../../i18n";
import { DocsShell } from "../../DocsShell";
import { Code } from "../../parts";

const TITLE = { en: "Documentation", fr: "Documentation", ar: "التوثيق", da: "الوثائق" };
export const generateMetadata = () => pageMeta(I18N, "/docs", {
  title: TITLE,
  description: { en: "Send events, connect a warehouse, ask questions and manage your workspace: the Orbit documentation.", fr: "Envoyer des événements, connecter un entrepôt, poser des questions et gérer votre espace : la documentation d’Orbit.", ar: "أرسل الأحداث، واربط مستودعًا، واطرح الأسئلة، وأدِر مساحة عملك: وثائق Orbit.", da: "صيفط الأحداث، ربط مستودع، سوّل الأسئلة وسيّر المساحة ديالك: الوثائق ديال Orbit." },
});

export default async function Page() {
  const { t } = await getI18n(I18N);
  const quick = docBySlug("quickstart")!;
  const steps = quick.body.filter((b) => b[0] === "h2").map((b) => b[1] as Tx);
  return (
    <DocsShell>
      <article className="ob-doc ob-doc-home">
        <p className="ob-eyebrow">{t(TITLE)}</p>
        <h1>{t({ en: "Orbit docs", fr: "Documentation Orbit", ar: "وثائق Orbit", da: "الوثائق ديال Orbit" })}</h1>
        <p className="ob-doc-lead">{t({ en: "Everything you need to send events, connect a warehouse and get trustworthy answers.", fr: "Tout ce qu’il faut pour envoyer des événements, connecter un entrepôt et obtenir des réponses fiables.", ar: "كل ما تحتاجه لإرسال الأحداث وربط مستودع والحصول على أجوبة موثوقة.", da: "كلشي اللي محتاج باش تصيفط الأحداث، تربط مستودع وتاخد أجوبة تيق فيها." })}</p>
        <section className="ob-doc-start" aria-labelledby="d-start">
          <div>
            <p className="ob-mono">{t({ en: "START HERE · ABOUT TEN MINUTES", fr: "COMMENCEZ ICI · UNE DIZAINE DE MINUTES", ar: "ابدأ من هنا · نحو عشر دقائق", da: "بدا من هنا · تقريبا عشر دقايق" })}</p>
            <h2 id="d-start"><Link href={`${BASE}/docs/quickstart`}>{t(quick.title)}</Link></h2>
            <p>{t(quick.summary)}</p>
            <ol className="ob-doc-steps">
              {steps.map((h) => <li key={h.en}><Link href={`${BASE}/docs/quickstart#${docAnchor(h.en)}`}>{t(h)}</Link></li>)}
            </ol>
          </div>
          <div className="ob-doc-snips">
            <Code lang="html" code={`<script defer\n  src="https://cdn.orbit.example/v1/orbit.js"\n  data-key="pk_live_your_key"></script>`} />
            <Code lang="js" code={`orbit.track("signed_up", {\n  plan: "free",\n  source: "referral",\n});`} />
          </div>
        </section>
        <div className="ob-doc-index">
          {DOC_SECTIONS.map(([s, label]) => (
            <section key={s} aria-label={t(label)}>
              <h2>{t(label)}</h2>
              <ul>
                {DOCS.filter((d) => d.section === s).map((d) => <li key={d.slug}><Link href={`${BASE}/docs/${d.slug}`}><b>{t(d.title)}</b><span>{t(d.summary)}</span></Link></li>)}
              </ul>
            </section>
          ))}
        </div>
      </article>
    </DocsShell>
  );
}
