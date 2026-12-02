import { PageHero } from "@/kit/chrome";
import Link from "@/kit/i18n/client";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE } from "../../data";
import { I18N } from "../../i18n";
import { IntegrationsDirectory } from "../../Widgets";

const TITLE = { en: "Integrations", fr: "Intégrations", ar: "التكاملات", da: "الربط" };
export const generateMetadata = () => pageMeta(I18N, "/integrations", {
  title: TITLE,
  description: { en: "Send events with the JavaScript snippet, the HTTP API, Segment or RudderStack, query Snowflake, BigQuery, PostgreSQL or Redshift, and alert in Slack.", fr: "Envoyez des événements avec le snippet JavaScript, l’API HTTP, Segment ou RudderStack, interrogez Snowflake, BigQuery, PostgreSQL ou Redshift, et alertez dans Slack.", ar: "أرسل الأحداث عبر مقتطف JavaScript أو واجهة HTTP أو Segment أو RudderStack، واستعلم عن Snowflake أو BigQuery أو PostgreSQL أو Redshift، وتلقَّ التنبيهات في Slack.", da: "صيفط الأحداث بالسنيبت JavaScript، HTTP API، Segment ولا RudderStack، ستعلم على Snowflake، BigQuery، PostgreSQL ولا Redshift، وخود التنبيهات ف Slack." },
});

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, { href: `${BASE}/integrations`, label: t(TITLE) }]} eyebrow={t(TITLE)} title={t({ en: "Bring events in. Send answers out.", fr: "Faites entrer les événements. Faites sortir les réponses.", ar: "أدخِل الأحداث. وأخرِج الأجوبة.", da: "دخّل الأحداث. وخرّج الأجوبة." })} intro={t({ en: "Collect with our snippet or API, forward from your customer data platform, or query your warehouse in place.", fr: "Collectez avec notre snippet ou notre API, transférez depuis votre plateforme de données client, ou interrogez votre entrepôt sur place.", ar: "اجمع البيانات بمقتطفنا أو بواجهتنا، أو مرّرها من منصة بيانات عملائك، أو استعلم عن مستودعك في مكانه.", da: "جمع بالسنيبت ولا API ديالنا، دوّز من المنصة ديال البيانات ديال الكليان ديالك، ولا ستعلم على المستودع ديالك فبلاصتو." })} />
      <section className="ob-section ob-section-tight">
        <IntegrationsDirectory />
        <p className="ob-muted ob-mt">{t({ en: <>Don’t see your tool? Anything that can make an HTTP request can send events with the <Link className="ob-link" href={`${BASE}/docs/http-api`}>HTTP API</Link>.</>, fr: <>Votre outil n’y est pas ? Tout ce qui peut envoyer une requête HTTP peut envoyer des événements avec l’<Link className="ob-link" href={`${BASE}/docs/http-api`}>API HTTP</Link>.</>, ar: <>لا ترى أداتك؟ أي شيء يستطيع إرسال طلب HTTP يستطيع إرسال الأحداث عبر <Link className="ob-link" href={`${BASE}/docs/http-api`}>واجهة HTTP</Link>.</>, da: <>ما لقيتيش الأداة ديالك؟ أي حاجة تقدر تصيفط طلب HTTP تقدر تصيفط الأحداث ب <Link className="ob-link" href={`${BASE}/docs/http-api`}>HTTP API</Link>.</> })}</p>
      </section>
    </>
  );
}
