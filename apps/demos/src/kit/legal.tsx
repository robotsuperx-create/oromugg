import { Fragment, type ReactNode } from "react";
import Link from "./i18n/client";
import { makeI18n, type Lang } from "./i18n/core";

type Site = { name: string; base: string; email: string; address: string; lang?: "en" | "fr"; privacyPath?: string; termsPath?: string };
const UPDATED = "2026-10-01";

/** One page of legal copy: a short intro, then headed sections. */
type Doc = { meta: string; intro?: ReactNode; sections: [string, ReactNode][] };

function Legal({ doc }: { doc: Doc }) {
  return (
    <article className="kit-legal">
      <p className="kit-legal-meta">{doc.meta}</p>
      {doc.intro && <p>{doc.intro}</p>}
      {doc.sections.map(([h, body]) => <Fragment key={h}><h2>{h}</h2>{body}</Fragment>)}
    </article>
  );
}

const updated = (lang: Lang) => makeI18n({ slug: "", default: "en", locales: { en: "en-GB" } }, lang).date(UPDATED, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const mail = (email: string) => <a href={`mailto:${email}`} dir="ltr">{email}</a>;

/**
 * Privacy policy and terms for the example sites. Written to be accurate for how these sites
 * actually work: forms, bags and bookings are kept in the visitor's own browser, nothing is sent
 * to a server, and there are no tracking or advertising cookies.
 * Translated sites pass `lang`; Cabinet Moreau (site.lang "fr") keeps its own French firm wording.
 */
export function Privacy({ site, lang }: { site: Site; lang?: Lang }) {
  const l = lang ?? site.lang ?? "en";
  if (site.lang === "fr" && l === "fr") return <PrivacyFr site={site} />;
  const n = site.name;
  const terms = <Link href={`${site.base}${site.termsPath ?? "/terms"}`}>{({ en: "Read the terms of use", fr: "Lire les conditions d’utilisation", ar: "اقرأ شروط الاستخدام", da: "قرا شروط الاستخدام" })[l]}</Link>;
  const contact = <>{mail(site.email)} · <bdi>{site.address}</bdi></>;
  const docs: Record<Lang, Doc> = {
    en: {
      meta: `Last updated ${updated("en")}`,
      intro: <>This policy explains what {n} does with information when you use this website. {n} is an example project designed and built by OROM UGG; it shows how a real business site works, so the wording below describes exactly what this site does today.</>,
      sections: [
        ["What we collect", <ul key="l">
          <li><b>Information you type into forms</b> (contact, booking, checkout): it is saved only in your own browser so the site can show your confirmation and history. It is never sent to us or to anyone else.</li>
          <li><b>Your bag, saved items and preferences</b>: kept in your browser&apos;s local storage and cleared automatically after one day.</li>
          <li><b>Server logs</b>: the hosting provider records standard technical data (IP address, browser, pages requested) for security and reliability, kept for a limited period.</li>
        </ul>],
        ["Cookies", <p key="p">This site uses no advertising or tracking cookies and no third-party analytics. Local storage is used only for the features above.</p>],
        ["Your choices", <p key="p">You can clear everything this site stored by clearing your browser&apos;s site data. Because nothing is sent to a server, there is no account or copy for us to delete.</p>],
        ["Contact", <><p>Questions about this policy: {contact}</p><p>{terms}</p></>],
      ],
    },
    fr: {
      meta: `Dernière mise à jour : ${updated("fr")}`,
      intro: <>Cette politique explique ce que {n} fait des informations lorsque vous utilisez ce site. {n} est un projet exemple conçu et réalisé par OROM UGG ; il montre comment fonctionne le site d’une vraie entreprise, et le texte ci-dessous décrit exactement ce que fait ce site aujourd’hui.</>,
      sections: [
        ["Ce que nous collectons", <ul key="l">
          <li><b>Ce que vous saisissez dans les formulaires</b> (contact, réservation, commande) : enregistré uniquement dans votre navigateur, pour que le site affiche votre confirmation et votre historique. Rien n’est jamais envoyé, ni à nous ni à qui que ce soit.</li>
          <li><b>Votre panier, vos favoris et vos préférences</b> : conservés dans le stockage local de votre navigateur et effacés automatiquement au bout d’un jour.</li>
          <li><b>Journaux du serveur</b> : l’hébergeur enregistre des données techniques standard (adresse IP, navigateur, pages consultées) pour la sécurité et la fiabilité, pendant une durée limitée.</li>
        </ul>],
        ["Cookies", <p key="p">Ce site n’utilise aucun cookie publicitaire ou de suivi, ni aucun outil de mesure d’audience tiers. Le stockage local sert uniquement aux fonctions ci-dessus.</p>],
        ["Vos choix", <p key="p">Vous pouvez effacer tout ce que ce site a enregistré en supprimant les données du site dans votre navigateur. Comme rien n’est envoyé à un serveur, il n’existe ni compte ni copie à supprimer de notre côté.</p>],
        ["Contact", <><p>Une question sur cette politique : {contact}</p><p>{terms}</p></>],
      ],
    },
    ar: {
      meta: `آخر تحديث: ${updated("ar")}`,
      intro: <>توضّح هذه السياسة ما يفعله <bdi>{n}</bdi> بالمعلومات عند استخدامك هذا الموقع. <bdi>{n}</bdi> مشروع نموذجي صمّمه وأنجزه OROM UGG، يُظهر كيف يعمل موقع نشاط تجاري حقيقي؛ لذلك يصف النص التالي بدقة ما يفعله هذا الموقع اليوم.</>,
      sections: [
        ["ما الذي نجمعه", <ul key="l">
          <li><b>ما تكتبه في النماذج</b> (التواصل، الحجز، الطلب): يُحفظ في متصفحك فقط ليتمكّن الموقع من عرض التأكيد وسجلّك، ولا يُرسَل إلينا ولا إلى أي جهة أخرى.</li>
          <li><b>سلّتك والعناصر المحفوظة وتفضيلاتك</b>: تُحفظ في التخزين المحلي لمتصفحك وتُحذف تلقائيًا بعد يوم واحد.</li>
          <li><b>سجلات الخادم</b>: يسجّل مزوّد الاستضافة بيانات تقنية معتادة (عنوان IP، المتصفح، الصفحات المطلوبة) لأغراض الأمان والموثوقية، وتُحفظ لمدة محدودة.</li>
        </ul>],
        ["ملفات تعريف الارتباط", <p key="p">لا يستخدم هذا الموقع أي ملفات تعريف ارتباط إعلانية أو للتتبّع، ولا أي أدوات تحليل تابعة لجهات خارجية. ويُستخدم التخزين المحلي للميزات المذكورة أعلاه فقط.</p>],
        ["خياراتك", <p key="p">يمكنك حذف كل ما خزّنه هذا الموقع بمسح بيانات الموقع من متصفحك. وبما أنه لا يُرسَل شيء إلى أي خادم، فلا يوجد حساب أو نسخة لدينا لحذفها.</p>],
        ["التواصل", <><p>لأي سؤال حول هذه السياسة: {contact}</p><p>{terms}</p></>],
      ],
    },
    da: {
      meta: `آخر تحديث: ${updated("da")}`,
      intro: <>هاد السياسة كتشرح شنو كيدير <bdi>{n}</bdi> بالمعلومات ملي كتستعمل هاد الموقع. <bdi>{n}</bdi> مشروع نموذجي صمّمو وخدمو OROM UGG، كيبيّن كيفاش خدام موقع ديال شي بيزنس حقيقي؛ داكشي علاش الكلام اللي تحت كيوصف بالضبط شنو كيدير هاد الموقع دابا.</>,
      sections: [
        ["شنو كنجمعو", <ul key="l">
          <li><b>داكشي اللي كتكتب ف الفورمولير</b> (تواصل، حجز، طلبية): كيتحفظ غير ف البراوزر ديالك باش الموقع يورّيك التأكيد والتاريخ ديالك. عمرو ما كيتصيفط لينا ولا لشي واحد آخر.</li>
          <li><b>السلة ديالك، الحوايج اللي حفظتي والتفضيلات</b>: كيبقاو ف التخزين المحلي ديال البراوزر وكيتمسحو بوحدهم من بعد نهار.</li>
          <li><b>السجلات ديال السيرفور</b>: الشركة اللي مستضيفة الموقع كتسجل معلومات تقنية عادية (عنوان IP، البراوزر، الصفحات اللي تطلبو) على قبل الأمان والخدمة، ولمدة محدودة.</li>
        </ul>],
        ["الكوكيز", <p key="p">هاد الموقع ما كيستعمل حتى كوكيز ديال الإشهار ولا التتبع، ولا حتى أداة تحليل ديال شي جهة خارجية. التخزين المحلي كيتستعمل غير للحوايج اللي فوق.</p>],
        ["الاختيار ديالك", <p key="p">تقدر تمسح كلشي اللي خزّن هاد الموقع ملي تمسح البيانات ديال الموقع من البراوزر. وحيت والو ما كيتصيفط لشي سيرفور، ما كاين لا حساب لا نسخة عندنا باش نمسحوها.</p>],
        ["تواصل معانا", <><p>إلا عندك شي سؤال على هاد السياسة: {contact}</p><p>{terms}</p></>],
      ],
    },
  };
  return <Legal doc={docs[l]} />;
}

export function Terms({ site, lang }: { site: Site; lang?: Lang }) {
  const l = lang ?? site.lang ?? "en";
  if (site.lang === "fr" && l === "fr") return <TermsFr site={site} />;
  const n = site.name;
  const privacy = <Link href={`${site.base}${site.privacyPath ?? "/privacy"}`}>{({ en: "Privacy policy", fr: "Politique de confidentialité", ar: "سياسة الخصوصية", da: "سياسة الخصوصية" })[l]}</Link>;
  const docs: Record<Lang, Doc> = {
    en: {
      meta: `Last updated ${updated("en")}`,
      intro: <>By using this website you agree to these terms. {n} is an example project built by OROM UGG to show how a complete business website works.</>,
      sections: [
        ["Bookings, orders and requests", <p key="p">Bookings, orders and messages made on this site are confirmed on screen and kept in your browser. No payment is taken and no goods or services are supplied. A live version of this site would connect these flows to the business&apos;s own booking, payment and email systems.</p>],
        ["Content", <p key="p">Prices, availability and descriptions are illustrative. Names of the business and its staff are fictional; any resemblance to a real business is unintended.</p>],
        ["Acceptable use", <p key="p">Please do not attempt to disrupt the site or use it to send unlawful content.</p>],
        ["Liability", <p key="p">The site is provided as is, without warranties of any kind, to the extent permitted by law.</p>],
        ["Contact", <p key="p">{mail(site.email)} · {privacy}</p>],
      ],
    },
    fr: {
      meta: `Dernière mise à jour : ${updated("fr")}`,
      intro: <>En utilisant ce site, vous acceptez ces conditions. {n} est un projet exemple réalisé par OROM UGG pour montrer le fonctionnement d’un site d’entreprise complet.</>,
      sections: [
        ["Réservations, commandes et demandes", <p key="p">Les réservations, commandes et messages faits sur ce site sont confirmés à l’écran et conservés dans votre navigateur. Aucun paiement n’est encaissé et aucun bien ni service n’est fourni. Une version en service de ce site relierait ces parcours aux propres systèmes de réservation, de paiement et d’e-mail de l’entreprise.</p>],
        ["Contenu", <p key="p">Les prix, disponibilités et descriptions sont donnés à titre d’illustration. Le nom de l’entreprise et ceux de son équipe sont fictifs ; toute ressemblance avec une entreprise réelle serait fortuite.</p>],
        ["Utilisation acceptable", <p key="p">Merci de ne pas chercher à perturber le site ni à l’utiliser pour envoyer des contenus illicites.</p>],
        ["Responsabilité", <p key="p">Le site est fourni en l’état, sans garantie d’aucune sorte, dans les limites permises par la loi.</p>],
        ["Contact", <p key="p">{mail(site.email)} · {privacy}</p>],
      ],
    },
    ar: {
      meta: `آخر تحديث: ${updated("ar")}`,
      intro: <>باستخدامك هذا الموقع فإنك توافق على هذه الشروط. <bdi>{n}</bdi> مشروع نموذجي أنجزه OROM UGG ليُظهر كيف يعمل موقع متكامل لنشاط تجاري.</>,
      sections: [
        ["الحجوزات والطلبات والاستفسارات", <p key="p">تُؤكَّد الحجوزات والطلبات والرسائل المُرسلة عبر هذا الموقع على الشاشة وتُحفظ في متصفحك. لا يُستوفى أي مبلغ ولا تُقدَّم أي سلع أو خدمات. أما النسخة الفعلية من هذا الموقع فستربط هذه الخطوات بأنظمة الحجز والدفع والبريد الإلكتروني الخاصة بالنشاط التجاري.</p>],
        ["المحتوى", <p key="p">الأسعار والتوفّر والأوصاف للتوضيح فقط. اسم النشاط التجاري وأسماء فريقه من وحي الخيال، وأي تشابه مع نشاط حقيقي غير مقصود.</p>],
        ["الاستخدام المقبول", <p key="p">يُرجى عدم محاولة تعطيل الموقع أو استخدامه لإرسال محتوى مخالف للقانون.</p>],
        ["المسؤولية", <p key="p">يُقدَّم الموقع كما هو، دون أي ضمانات من أي نوع، في الحدود التي يسمح بها القانون.</p>],
        ["التواصل", <p key="p">{mail(site.email)} · {privacy}</p>],
      ],
    },
    da: {
      meta: `آخر تحديث: ${updated("da")}`,
      intro: <>ملي كتستعمل هاد الموقع راك موافق على هاد الشروط. <bdi>{n}</bdi> مشروع نموذجي دارو OROM UGG باش يبيّن كيفاش خدام موقع كامل ديال شي بيزنس.</>,
      sections: [
        ["الحجوزات والطلبيات والطلبات", <p key="p">الحجوزات والطلبيات والميساجات اللي كديرها ف هاد الموقع كيتأكدو ف الشاشة وكيبقاو ف البراوزر ديالك. ما كيتخلّص والو وما كيتقدّم حتى منتوج ولا خدمة. النسخة الحقيقية ديال هاد الموقع غادي تربط هاد الخطوات بالأنظمة ديال البيزنس ديال الحجز والخلاص والإيميل.</p>],
        ["المحتوى", <p key="p">الأثمنة والتوفر والوصف غير للتوضيح. سمية البيزنس والناس اللي خدامين فيه من الخيال، وإلا تشابهو مع شي بيزنس حقيقي فهادشي ماشي مقصود.</p>],
        ["الاستعمال المقبول", <p key="p">عافاك ما تحاولش تخرّب الموقع ولا تستعملو باش تصيفط شي محتوى ممنوع قانونيا.</p>],
        ["المسؤولية", <p key="p">الموقع مقدّم كيف ما هو، بلا حتى شي ضمانة، ف الحدود اللي كيسمح بيها القانون.</p>],
        ["تواصل معانا", <p key="p">{mail(site.email)} · {privacy}</p>],
      ],
    },
  };
  return <Legal doc={docs[l]} />;
}

function PrivacyFr({ site }: { site: Site }) {
  return (
    <article className="kit-legal">
      <p className="kit-legal-meta">Dernière mise à jour : 1er octobre 2026</p>
      <p>Cette politique explique ce que {site.name} fait des informations lorsque vous utilisez ce site. {site.name} est un projet exemple conçu et réalisé par OROM UGG ; le texte ci-dessous décrit précisément le fonctionnement actuel du site.</p>
      <h2>Données collectées</h2>
      <ul>
        <li><b>Ce que vous saisissez dans les formulaires</b> (contact, rendez-vous, espace client) : conservé uniquement dans votre navigateur pour afficher vos confirmations. Rien n’est transmis.</li>
        <li><b>Préférences et documents déposés</b> : stockés localement dans votre navigateur et effacés automatiquement au bout d’un jour.</li>
        <li><b>Journaux du serveur</b> : l’hébergeur enregistre des données techniques standard (adresse IP, navigateur, pages consultées) pour la sécurité, pendant une durée limitée.</li>
      </ul>
      <h2>Cookies</h2>
      <p>Aucun cookie publicitaire ou de mesure d’audience tiers n’est utilisé.</p>
      <h2>Vos droits</h2>
      <p>Vous pouvez tout effacer en supprimant les données du site dans votre navigateur. Aucune copie n’existe côté serveur.</p>
      <h2>Contact</h2>
      <p><a href={`mailto:${site.email}`}>{site.email}</a> · {site.address}</p>
      <p><Link href={`${site.base}${site.termsPath ?? "/terms"}`}>Mentions légales et conditions</Link></p>
    </article>
  );
}

function TermsFr({ site }: { site: Site }) {
  return (
    <article className="kit-legal">
      <p className="kit-legal-meta">Dernière mise à jour : 1er octobre 2026</p>
      <h2>Éditeur</h2>
      <p>{site.name} est un projet exemple réalisé par OROM UGG pour montrer le fonctionnement d’un site professionnel complet. Le cabinet et ses collaborateurs sont fictifs.</p>
      <h2>Hébergement</h2>
      <p>Le site est hébergé par un prestataire d’hébergement web professionnel.</p>
      <h2>Rendez-vous et demandes</h2>
      <p>Les rendez-vous et messages envoyés depuis ce site sont confirmés à l’écran et conservés dans votre navigateur. Aucune prestation n’est fournie et aucun paiement n’est demandé.</p>
      <h2>Responsabilité</h2>
      <p>Les informations sont fournies à titre indicatif et ne constituent pas un conseil comptable ou fiscal.</p>
      <h2>Contact</h2>
      <p><a href={`mailto:${site.email}`}>{site.email}</a> · <Link href={`${site.base}${site.privacyPath ?? "/privacy"}`}>Politique de confidentialité</Link></p>
    </article>
  );
}
