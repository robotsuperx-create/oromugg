/**
 * Text that comes from the workspace's starting records (time entry descriptions, invoice lines,
 * countries) and the reminder emails, shown in the reader's language. Only the exact strings the
 * starting workspace uses are translated; anything a person typed is shown as they typed it.
 */
import { localeOf, type Lang } from "@orom/saas-kit";
import { plural, type Forms } from "./fmt";
import { N } from "./words";

type Tr = { fr: string; ar: string; da: string };
const PHRASES: Record<string, Tr> = {
  "Homepage redesign": { fr: "Refonte de la page d’accueil", ar: "إعادة تصميم الصفحة الرئيسية", da: "تجديد الصفحة الرئيسية" },
  "Design review call": { fr: "Appel de revue du design", ar: "مكالمة مراجعة التصميم", da: "مكالمة باش نراجعو التصميم" },
  "Component library": { fr: "Bibliothèque de composants", ar: "مكتبة المكوّنات", da: "مكتبة ديال المكوّنات" },
  "Responsive fixes": { fr: "Corrections pour mobile", ar: "إصلاحات العرض على الشاشات", da: "تصليح العرض فالتيليفون" },
  "Checkout flow": { fr: "Parcours de paiement", ar: "مسار الدفع", da: "مراحل الخلاص" },
  "Stripe integration": { fr: "Intégration Stripe", ar: "ربط Stripe", da: "ربط Stripe" },
  "QA pass": { fr: "Recette qualité", ar: "جولة اختبار الجودة", da: "تيست ديال الجودة" },
  "Order emails": { fr: "E-mails de commande", ar: "رسائل تأكيد الطلبات", da: "إيميلات ديال الكوموندات" },
  "Dashboard charts": { fr: "Graphiques du tableau de bord", ar: "رسوم لوحة المتابعة", da: "المبيانات ديال لوحة القيادة" },
  "API endpoints": { fr: "Points d’accès de l’API", ar: "نقاط وصول API", da: "نقاط ديال API" },
  "Auth and roles": { fr: "Connexion et rôles", ar: "الدخول والصلاحيات", da: "الدخول والصلاحيات" },
  "Bug fixes": { fr: "Corrections de bugs", ar: "إصلاح الأعطال", da: "تصليح الأخطاء" },
  "Brand workshop": { fr: "Atelier de marque", ar: "ورشة الهوية البصرية", da: "ورشة ديال الهوية" },
  "Logo concepts": { fr: "Pistes de logo", ar: "مقترحات الشعار", da: "أفكار ديال اللوغو" },
  "Brand guidelines": { fr: "Charte graphique", ar: "دليل الهوية البصرية", da: "دليل الهوية" },
  "Brand guidelines document": { fr: "Charte graphique, document", ar: "وثيقة دليل الهوية البصرية", da: "الوثيقة ديال دليل الهوية" },
  "Client feedback round": { fr: "Tour de retours client", ar: "جولة ملاحظات العميل", da: "جولة ديال ملاحظات الكليان" },
  "SEO audit": { fr: "Audit SEO", ar: "تدقيق SEO", da: "مراجعة SEO" },
  "Content migration": { fr: "Migration des contenus", ar: "نقل المحتوى", da: "نقل المحتوى" },
  "Analytics setup": { fr: "Mise en place des statistiques", ar: "إعداد التحليلات", da: "تركيب الإحصائيات" },
  "Performance tuning": { fr: "Optimisation des performances", ar: "تحسين الأداء", da: "تسريع الموقع" },
  "Wireframes": { fr: "Wireframes", ar: "المخططات الأولية", da: "الماكيطات الأولى" },
  "Homepage layout": { fr: "Mise en page de l’accueil", ar: "تخطيط الصفحة الرئيسية", da: "تصميم الصفحة الرئيسية" },
  "Homepage design": { fr: "Design de la page d’accueil", ar: "تصميم الصفحة الرئيسية", da: "تصميم الصفحة الرئيسية" },
  "Client workshop": { fr: "Atelier client", ar: "ورشة مع العميل", da: "ورشة مع الكليان" },
  "Accessibility pass": { fr: "Passe accessibilité", ar: "مراجعة إمكانية الوصول", da: "مراجعة سهولة الاستعمال" },
  "Image retouching": { fr: "Retouche d’images", ar: "تنقيح الصور", da: "روتوش ديال التصاور" },
  "Work session": { fr: "Session de travail", ar: "جلسة عمل", da: "وقت ديال الخدمة" },
  "Client call": { fr: "Appel client", ar: "مكالمة مع العميل", da: "مكالمة مع الكليان" },
  "Packaging label design": { fr: "Création des étiquettes d’emballage", ar: "تصميم ملصقات التغليف", da: "تصميم الإتيكيتات ديال التغليف" },
  "Print-ready files and proofs": { fr: "Fichiers prêts à imprimer et épreuves", ar: "ملفات جاهزة للطباعة ونسخ للمراجعة", da: "ملفات واجدين للطباعة والبروفات" },
  "Discovery and sitemap": { fr: "Cadrage et arborescence", ar: "الاستكشاف وخريطة الموقع", da: "الاستكشاف وخريطة الموقع" },
  "UX research interviews": { fr: "Entretiens de recherche UX", ar: "مقابلات بحث تجربة المستخدم", da: "مقابلات ديال البحث UX" },
  "Art direction": { fr: "Direction artistique", ar: "الإدارة الفنية", da: "الإدارة الفنية" },
  "Patient portal wireframes": { fr: "Wireframes du portail patient", ar: "مخططات بوابة المرضى", da: "الماكيطات ديال بوابة المرضى" },
  "Gallery templates": { fr: "Modèles de galerie", ar: "قوالب المعرض", da: "قوالب ديال الگاليري" },
  "Portal usability testing": { fr: "Tests d’utilisabilité du portail", ar: "اختبارات سهولة استخدام البوابة", da: "تيستات ديال سهولة البوابة" },
  "Design system components": { fr: "Composants du design system", ar: "مكوّنات نظام التصميم", da: "المكوّنات ديال نظام التصميم" },
  "Product page templates": { fr: "Modèles de pages produit", ar: "قوالب صفحات المنتجات", da: "قوالب ديال صفحات المنتوجات" },
  "Portfolio site, deposit": { fr: "Site portfolio, acompte", ar: "موقع الأعمال، دفعة مقدّمة", da: "سيت البورتفوليو، تسبيق" },
  "Design review": { fr: "Revue du design", ar: "مراجعة التصميم", da: "مراجعة التصميم" },
};
const MILESTONE: Tr = { fr: "{what}, étape {n}", ar: "{what}، المرحلة {n}", da: "{what}، المرحلة {n}" };
const WHAT: Record<string, Tr> = { "Online shop build": { fr: "Boutique en ligne", ar: "بناء المتجر الإلكتروني", da: "بناء الحانوت الإلكتروني" } };
const MONTH_WORK: Tr = { fr: "{p} : travail de {m}", ar: "{p}: أعمال شهر {m}", da: "{p}: خدمة شهر {m}" };
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const sub = (s: string, v: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k: string) => v[k] ?? "");

/** A time entry description or invoice line in the reader's language, when it is one the starting workspace wrote. */
export function phrase(s: string, lang: Lang): string {
  if (lang === "en" || !s) return s;
  const hit = PHRASES[s.trim()];
  if (hit) return hit[lang];
  const ms = /^(.+), milestone (\d+)$/.exec(s);
  if (ms && WHAT[ms[1]]) return sub(MILESTONE[lang], { what: WHAT[ms[1]][lang], n: ms[2] });
  const mw = /^(.+): (January|February|March|April|May|June|July|August|September|October|November|December) work$/.exec(s);
  if (mw) {
    const m = new Intl.DateTimeFormat(localeOf(lang), { month: "long" }).format(new Date(2026, MONTHS.indexOf(mw[2]), 15));
    return sub(MONTH_WORK[lang], { p: mw[1], m });
  }
  const hrs = /^(.+): ([\d.]+) h$/.exec(s);
  if (hrs) return `${hrs[1]}: ${new Intl.NumberFormat(localeOf(lang), { maximumFractionDigits: 2 }).format(Number(hrs[2]))} ${lang === "fr" ? "h" : "س"}`;
  return s;
}

const COUNTRY: Record<string, string> = {
  "United States": "US", "United Kingdom": "GB", Canada: "CA", France: "FR", Spain: "ES", Netherlands: "NL", Ireland: "IE",
  Germany: "DE", Morocco: "MA", Belgium: "BE", Italy: "IT", Portugal: "PT", Switzerland: "CH",
};
/** "United States" → "États-Unis" / "الولايات المتحدة". Unknown names are shown as typed. */
export function country(name: string | null | undefined, lang: Lang): string {
  if (!name) return "";
  const code = COUNTRY[name.trim()];
  if (!code || lang === "en") return name;
  try { return new Intl.DisplayNames([localeOf(lang)], { type: "region" }).of(code) ?? name; } catch { return name; }
}

/* ---------- reminder emails ---------- */
export type Tone = "gentle" | "firm" | "final";
export type MailKind = "invoice" | "due" | Tone;
export type MailVars = { name: string; number: string; amount: string; due: string; days: number; business: string };
type Mail = { subject: string; body: string };
type Tpl = { subject: string; body: string };

const TPL: Record<Lang, Record<MailKind, Tpl> & { sign: string; hi: string }> = {
  en: {
    hi: "Hi {name},", sign: "Thank you,\n{business}",
    invoice: { subject: "Invoice {number} from {business}", body: "Please find invoice {number} for {amount} attached. Payment is due by {due}.\n\nThank you for your business,\n{business}" },
    due: { subject: "Invoice {number} is due today", body: "A quick note that invoice {number} for {amount} is due today. If payment is already on its way, thank you, and please ignore this email." },
    gentle: { subject: "Friendly reminder: invoice {number}", body: "A quick note that invoice {number} for {amount} was due on {due}. If payment is already on its way, thank you, and please ignore this email." },
    firm: { subject: "Invoice {number} is {days} overdue", body: "Invoice {number} for {amount} is now {days} past its due date. Could you let me know when payment is scheduled?" },
    final: { subject: "Final notice: invoice {number}", body: "Invoice {number} for {amount} is {days} overdue. Please arrange payment within 7 days, or reply so we can agree on a plan." },
  },
  fr: {
    hi: "Bonjour {name},", sign: "Bien cordialement,\n{business}",
    invoice: { subject: "Facture {number} de {business}", body: "Vous trouverez ci-joint la facture {number} d’un montant de {amount}. Le règlement est attendu au plus tard le {due}.\n\nMerci pour votre confiance,\n{business}" },
    due: { subject: "La facture {number} arrive à échéance aujourd’hui", body: "Un petit mot pour vous rappeler que la facture {number} de {amount} arrive à échéance aujourd’hui. Si le paiement est déjà en route, merci, et ne tenez pas compte de ce message." },
    gentle: { subject: "Petit rappel : facture {number}", body: "Un petit mot pour vous rappeler que la facture {number} de {amount} arrivait à échéance le {due}. Si le paiement est déjà en route, merci, et ne tenez pas compte de ce message." },
    firm: { subject: "La facture {number} a {days} de retard", body: "La facture {number} de {amount} a dépassé son échéance de {days}. Pourriez-vous m’indiquer quand le paiement est prévu ?" },
    final: { subject: "Dernier rappel : facture {number}", body: "La facture {number} de {amount} a {days} de retard. Merci de procéder au paiement sous 7 jours, ou de me répondre pour que nous convenions d’un échéancier." },
  },
  ar: {
    hi: "مرحبًا {name}،", sign: "مع الشكر،\n{business}",
    invoice: { subject: "الفاتورة {number} من {business}", body: "تجد مرفقةً الفاتورة {number} بمبلغ {amount}. يُرجى السداد في موعد أقصاه {due}.\n\nشكرًا لثقتك بنا،\n{business}" },
    due: { subject: "يحين اليوم موعد استحقاق الفاتورة {number}", body: "نودّ تذكيرك بلطف بأن الفاتورة {number} بمبلغ {amount} مستحقة اليوم. إن كان الدفع في طريقه إلينا فشكرًا لك، ويمكنك تجاهل هذه الرسالة." },
    gentle: { subject: "تذكير ودّي: الفاتورة {number}", body: "نودّ تذكيرك بلطف بأن الفاتورة {number} بمبلغ {amount} كانت مستحقة في {due}. إن كان الدفع في طريقه إلينا فشكرًا لك، ويمكنك تجاهل هذه الرسالة." },
    firm: { subject: "الفاتورة {number} متأخرة منذ {days}", body: "تجاوزت الفاتورة {number} بمبلغ {amount} تاريخ استحقاقها منذ {days}. هل يمكنك إخباري بموعد الدفع المقرَّر؟" },
    final: { subject: "إشعار أخير: الفاتورة {number}", body: "الفاتورة {number} بمبلغ {amount} متأخرة منذ {days}. يُرجى ترتيب الدفع خلال 7 أيام، أو الرد علينا لنتفق على خطة للسداد." },
  },
  da: {
    hi: "السلام {name}،", sign: "شكرا،\n{business}",
    invoice: { subject: "الفاكتورة {number} من عند {business}", body: "ها هي الفاكتورة {number} ديال {amount} مرفوقة مع هاد الإيميل. الخلاص خاصو يكون قبل {due}.\n\nشكرا على الثقة ديالك،\n{business}" },
    due: { subject: "الفاكتورة {number} خاصها تتخلّص اليوم", body: "غير بغينا نفكروك بلطف بلي الفاكتورة {number} ديال {amount} خاصها تتخلّص اليوم. إلا كان الخلاص فالطريق، شكرا بزاف، وما تديش على هاد الرسالة." },
    gentle: { subject: "تفكير صغير: الفاكتورة {number}", body: "غير بغينا نفكروك بلطف بلي الفاكتورة {number} ديال {amount} كان خاصها تتخلّص نهار {due}. إلا كان الخلاص فالطريق، شكرا بزاف، وما تديش على هاد الرسالة." },
    firm: { subject: "الفاكتورة {number} متعطّلة هادي {days}", body: "الفاكتورة {number} ديال {amount} فات الأجل ديالها هادي {days}. واش ممكن تقول ليا إمتى غادي يكون الخلاص؟" },
    final: { subject: "آخر تفكير: الفاكتورة {number}", body: "الفاكتورة {number} ديال {amount} متعطّلة هادي {days}. عافاك دبّر الخلاص من هنا لـ 7 أيام، ولا جاوبنا باش نتّافقو على شي حل." },
  },
};

const ISO = "⁨", PDI = "⁩";
/** One email of the sequence, written in `lang`. Numbers, amounts and invoice numbers stay left-to-right inside Arabic. */
export function mail(kind: MailKind, v: MailVars, lang: Lang): Mail {
  const set = TPL[lang];
  const rtl = lang === "ar" || lang === "da";
  const iso = (s: string) => (rtl ? `${ISO}${s}${PDI}` : s);
  const days = plural(v.days, (N.sinceDays as Forms), lang);
  const vars = { name: v.name, number: iso(v.number), amount: iso(v.amount), due: v.due, days, business: v.business };
  const tpl = set[kind];
  const body = kind === "invoice"
    ? `${sub(set.hi, vars)}\n\n${sub(tpl.body, vars)}`
    : `${sub(set.hi, vars)}\n\n${sub(tpl.body, vars)}\n\n${sub(set.sign, vars)}`;
  return { subject: sub(tpl.subject, vars), body };
}

/** True when a stored reminder was written by Ledgerly's own sequence (so it can be shown in another language). */
export const isSystemReminder = (subject: string) =>
  /^(Friendly reminder|Second reminder|Final notice|Reminder): invoice /.test(subject) || /^Invoice \S+ is \d+ days overdue$/.test(subject);
