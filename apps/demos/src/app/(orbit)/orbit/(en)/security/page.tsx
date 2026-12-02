import { PageHero } from "@/kit/chrome";
import Link from "@/kit/i18n/client";
import type { Tx } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE } from "../../data";
import { I18N } from "../../i18n";

export const generateMetadata = () => pageMeta(I18N, "/security", {
  title: { en: "Security", fr: "Sécurité", ar: "الأمان", da: "الأمان" },
  description: { en: "How Orbit stores, protects and deletes your data: regions, encryption, access controls, subprocessors and responsible disclosure.", fr: "Comment Orbit stocke, protège et supprime vos données : régions, chiffrement, contrôle des accès, sous-traitants et divulgation responsable.", ar: "كيف يخزّن Orbit بياناتك ويحميها ويحذفها: المناطق، والتشفير، وضوابط الوصول، والمعالجون الفرعيون، والإفصاح المسؤول.", da: "كيفاش Orbit كيخزن، كيحمي وكيمسح البيانات ديالك: المناطق، التشفير، التحكم فالوصول، المعالجين الفرعيين والإبلاغ المسؤول." },
});

const SECTIONS: [Tx, Tx[]][] = [
  [{ en: "Where your data lives", fr: "Où vivent vos données", ar: "أين توجد بياناتك", da: "فين كاينة البيانات ديالك" }, [
    { en: "Each workspace chooses a region when it is created: EU (Ireland) or US (Virginia). Data is stored and processed in that region.", fr: "Chaque espace choisit une région à sa création : UE (Irlande) ou US (Virginie). Les données sont stockées et traitées dans cette région.", ar: "تختار كل مساحة عمل منطقة عند إنشائها: الاتحاد الأوروبي (أيرلندا) أو الولايات المتحدة (فرجينيا). وتُخزَّن البيانات وتُعالَج في تلك المنطقة.", da: "كل مساحة كتختار منطقة ملي كتدار: أوروبا (إيرلندا) ولا ميريكان (فيرجينيا). البيانات كتخزن وكتعالج فديك المنطقة." },
    { en: "Warehouse connections are read-only and query data in place; Orbit keeps only the results it needs to draw a chart, for up to 24 hours.", fr: "Les connexions aux entrepôts sont en lecture seule et interrogent les données sur place ; Orbit ne garde que les résultats nécessaires au graphique, 24 heures au plus.", ar: "اتصالات المستودعات للقراءة فقط وتستعلم عن البيانات في مكانها؛ ولا يحتفظ Orbit إلا بالنتائج التي يحتاجها لرسم الرسم البياني، حتى 24 ساعة.", da: "الاتصالات بالمستودعات قراءة فقط وكيستعلمو على البيانات فبلاصتها؛ وOrbit كيحتافظ غير بالنتائج اللي محتاج باش يرسم المبيان، حتى ل 24 ساعة." },
  ]],
  [{ en: "Encryption", fr: "Chiffrement", ar: "التشفير", da: "التشفير" }, [
    { en: "All traffic uses TLS 1.2 or newer. Data at rest is encrypted with AES-256.", fr: "Tout le trafic utilise TLS 1.2 ou plus récent. Les données au repos sont chiffrées en AES-256.", ar: "تستعمل كل الحركة TLS 1.2 أو أحدث. وتُشفَّر البيانات المخزّنة بـAES-256.", da: "كاع الترافيك كيستعمل TLS 1.2 ولا أحدث. والبيانات المخزنة مشفرة ب AES-256." },
    { en: "Secrets such as warehouse credentials are encrypted separately and are never shown again after you save them.", fr: "Les secrets comme les identifiants d’entrepôt sont chiffrés à part et ne sont plus jamais affichés après enregistrement.", ar: "تُشفَّر الأسرار مثل بيانات دخول المستودع على حدة، ولا تُعرض مرة أخرى بعد حفظها.", da: "الأسرار بحال المعلومات ديال الدخول للمستودع كيتشفرو بوحدهم، وعمرهم ما كيبانو عاوتاني من بعد ما تحفظهم." },
  ]],
  [{ en: "Access", fr: "Accès", ar: "الوصول", da: "الوصول" }, [
    { en: "Roles from viewer to owner, with custom roles on Scale and up.", fr: "Des rôles de lecteur à propriétaire, avec des rôles personnalisés à partir de Scale.", ar: "أدوار من المطّلع إلى المالك، مع أدوار مخصّصة في Scale وما فوق.", da: "أدوار من المتفرج حتى للمالك، مع أدوار على المقاس من Scale وفوق." },
    { en: "SAML single sign-on and an audit log of every sign-in, export and permission change.", fr: "Authentification unique SAML et journal d’audit de chaque connexion, export et changement de droits.", ar: "دخول موحّد عبر SAML وسجل تدقيق لكل دخول وتصدير وتغيير في الصلاحيات.", da: "دخول موحد ب SAML وسجل التدقيق ديال كل دخول، تصدير وتبديل فالصلاحيات." },
    { en: "Orbit staff access customer workspaces only with your permission, for a support request, and every access is logged.", fr: "L’équipe Orbit n’accède aux espaces clients qu’avec votre accord, pour une demande de support, et chaque accès est journalisé.", ar: "لا يدخل فريق Orbit مساحات عمل العملاء إلا بإذنك، لطلب دعم، ويُسجَّل كل دخول.", da: "الفريق ديال Orbit ما كيدخل للمساحات ديال الكليان غير بالإذن ديالك، على قبل طلب الدعم، وكل دخول كيتسجل." },
  ]],
  [{ en: "Privacy", fr: "Confidentialité", ar: "الخصوصية", da: "الخصوصية" }, [
    { en: "We sign a data processing agreement with every paying customer.", fr: "Nous signons un accord de traitement des données avec chaque client payant.", ar: "نوقّع اتفاقية معالجة بيانات مع كل عميل يدفع.", da: "كنوقعو اتفاقية معالجة البيانات مع كل كليان كيخلص." },
    { en: "The deletion API removes a user's events and properties within 30 days.", fr: "L’API de suppression efface les événements et propriétés d’un utilisateur sous 30 jours.", ar: "تحذف واجهة الحذف أحداث المستخدم وخصائصه خلال 30 يومًا.", da: "API ديال المسح كيحيد الأحداث والخصائص ديال المستعمل ف 30 يوم." },
    { en: "We never train machine-learning models on customer data.", fr: "Nous n’entraînons jamais de modèles d’apprentissage automatique sur les données clients.", ar: "لا ندرّب أبدًا نماذج تعلّم آلي على بيانات العملاء.", da: "عمرنا ما كندرّبو نماذج ديال التعلم الآلي على البيانات ديال الكليان." },
  ]],
];
const SUBS: [Tx, Tx, Tx][] = [
  [{ en: "Cloud hosting", fr: "Hébergement cloud", ar: "الاستضافة السحابية", da: "الاستضافة فالسحاب" }, { en: "Infrastructure and storage", fr: "Infrastructure et stockage", ar: "البنية التحتية والتخزين", da: "البنية التحتية والتخزين" }, { en: "EU or US, by workspace", fr: "UE ou US, selon l’espace", ar: "الاتحاد الأوروبي أو الولايات المتحدة، حسب مساحة العمل", da: "أوروبا ولا ميريكان، على حساب المساحة" }],
  [{ en: "Transactional email", fr: "E-mails transactionnels", ar: "البريد الإلكتروني للمعاملات", da: "الإيميلات ديال المعاملات" }, { en: "Invites, alerts and digests", fr: "Invitations, alertes et résumés", ar: "الدعوات والتنبيهات والملخصات", da: "الدعوات، التنبيهات والملخصات" }, { en: "EU", fr: "UE", ar: "الاتحاد الأوروبي", da: "أوروبا" }],
  [{ en: "Error monitoring", fr: "Suivi des erreurs", ar: "مراقبة الأخطاء", da: "مراقبة الأخطاء" }, { en: "Application errors, scrubbed of event data", fr: "Erreurs applicatives, nettoyées des données d’événements", ar: "أخطاء التطبيق، بعد تنقيتها من بيانات الأحداث", da: "الأخطاء ديال التطبيق، منقيين من البيانات ديال الأحداث" }, { en: "EU", fr: "UE", ar: "الاتحاد الأوروبي", da: "أوروبا" }],
  [{ en: "Payments", fr: "Paiements", ar: "المدفوعات", da: "الخلاص" }, { en: "Billing for paid plans", fr: "Facturation des offres payantes", ar: "فوترة الخطط المدفوعة", da: "الفوترة ديال الباقات المخلّصة" }, { en: "EU and US", fr: "UE et US", ar: "الاتحاد الأوروبي والولايات المتحدة", da: "أوروبا وميريكان" }],
];

export default async function Page() {
  const { t } = await getI18n(I18N);
  const mail = <bdi dir="ltr">security@orbit.example</bdi>;
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, { href: `${BASE}/security`, label: t({ en: "Security", fr: "Sécurité", ar: "الأمان", da: "الأمان" }) }]} eyebrow={t({ en: "Security", fr: "Sécurité", ar: "الأمان", da: "الأمان" })} title={t({ en: "How we look after your data", fr: "Comment nous prenons soin de vos données", ar: "كيف نعتني ببياناتك", da: "كيفاش كنحضيو البيانات ديالك" })} intro={t({ en: "Your events describe your customers. Here is exactly where they live, who can see them and how they are deleted.", fr: "Vos événements décrivent vos clients. Voici exactement où ils sont, qui peut les voir et comment ils sont supprimés.", ar: "أحداثك تصف عملاءك. إليك بالضبط أين توجد، ومن يستطيع رؤيتها، وكيف تُحذف.", da: "الأحداث ديالك كيوصفو الكليان ديالك. ها فين كاينين بالضبط، شكون يقدر يشوفهم، وكيفاش كيتمسحو." })} />
      <section className="ob-section ob-section-tight">
        <div className="ob-sec-grid">{SECTIONS.map(([h, items]) => <section key={h.en} className="ob-side-card"><h2 className="ob-h3">{t(h)}</h2><ul className="ob-ticks">{items.map((x) => <li key={x.en}>{t(x)}</li>)}</ul></section>)}</div>
      </section>
      <section className="ob-section" aria-labelledby="h-subs">
        <h2 id="h-subs" className="ob-h2">{t({ en: "Subprocessors", fr: "Sous-traitants", ar: "المعالجون الفرعيون", da: "المعالجين الفرعيين" })}</h2>
        <div className="ob-table-wrap"><table className="ob-table"><thead><tr><th scope="col">{t({ en: "Service", fr: "Service", ar: "الخدمة", da: "الخدمة" })}</th><th scope="col">{t({ en: "Purpose", fr: "Usage", ar: "الغرض", da: "الهدف" })}</th><th scope="col">{t({ en: "Location", fr: "Emplacement", ar: "الموقع", da: "البلاصة" })}</th></tr></thead><tbody>{SUBS.map((r) => <tr key={r[0].en}><th scope="row">{t(r[0])}</th><td>{t(r[1])}</td><td>{t(r[2])}</td></tr>)}</tbody></table></div>
        <p className="ob-muted ob-mt">{t({ en: "We notify customers 30 days before adding a subprocessor.", fr: "Nous prévenons nos clients 30 jours avant d’ajouter un sous-traitant.", ar: "نُخطر العملاء قبل 30 يومًا من إضافة أي معالج فرعي.", da: "كنعلمو الكليان 30 يوم قبل ما نزيدو شي معالج فرعي." })}</p>
      </section>
      <section className="ob-section ob-split" aria-labelledby="h-disc">
        <div>
          <h2 id="h-disc" className="ob-h2">{t({ en: "Responsible disclosure", fr: "Divulgation responsable", ar: "الإفصاح المسؤول", da: "الإبلاغ المسؤول" })}</h2>
          <p className="ob-muted">{t({ en: <>Found a vulnerability? Email {mail} with the details. We acknowledge reports within two business days and will not take legal action against good-faith research.</>, fr: <>Vous avez trouvé une vulnérabilité ? Écrivez à {mail} avec les détails. Nous accusons réception sous deux jours ouvrés et n’engagerons aucune action en justice contre une recherche de bonne foi.</>, ar: <>وجدت ثغرة؟ راسل {mail} مع التفاصيل. نؤكد استلام البلاغات خلال يومي عمل، ولن نتخذ أي إجراء قانوني ضد البحث بحسن نية.</>, da: <>لقيتي شي ثغرة؟ كتب ل {mail} مع التفاصيل. كنأكدو التوصل فجوج أيام ديال الخدمة، وما غاديش نديرو حتى إجراء قانوني ضد البحث بنية حسنة.</> })}</p>
        </div>
        <div className="ob-cta-row ob-cta-left"><a className="ob-btn" href="mailto:security@orbit.example">{t({ en: "Report an issue", fr: "Signaler un problème", ar: "أبلغ عن مشكلة", da: "بلّغ على مشكل" })}</a><Link className="ob-btn ob-btn-ghost" href={`${BASE}/contact?topic=security`}>{t({ en: "Request a security review", fr: "Demander une revue de sécurité", ar: "اطلب مراجعة أمنية", da: "طلب مراجعة الأمان" })}</Link></div>
      </section>
    </>
  );
}
