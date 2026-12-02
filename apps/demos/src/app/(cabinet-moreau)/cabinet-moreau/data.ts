/* Cabinet Moreau — données, règles fiscales et calculs. Aucun import client : utilisable par les pages serveur.
   Le français est la langue du cabinet ; l’anglais, l’arabe et la darija sont servis sous /cabinet-moreau/<lang>.
   Les textes sont des objets Tx ({ fr, en, ar, da }) ; `fx(lang)` donne les formats de date, de montant et de délai. */
import { ltr, pick, type Lang, type MaybeTx, type Tx } from "@/kit/i18n/core";

export const BASE = "/cabinet-moreau";
export const NAME = "Cabinet Moreau";
export const ADDRESS = "14 rue Vauban, 69006 Lyon";
export const PHONE = "04 65 71 20 14";
export const PHONE_HREF = "+33465712014";
export const EMAIL = "bonjour@cabinet-moreau.example";
export const HOURS: Tx = {
  fr: "Du lundi au vendredi, 8 h 30 – 12 h 30 et 14 h – 18 h 30",
  en: "Monday to Friday, 8:30 am – 12:30 pm and 2 pm – 6:30 pm",
  ar: `من الاثنين إلى الجمعة، ${ltr("8:30 – 12:30")} و${ltr("14:00 – 18:30")}`,
  da: `من الاثنين حتى للجمعة، ${ltr("8:30 – 12:30")} و${ltr("14:00 – 18:30")}`,
};
export const SITE = { name: NAME, base: BASE, email: EMAIL, address: ADDRESS, lang: "fr" as const, privacyPath: "/confidentialite", termsPath: "/mentions-legales" };

/* ---------- dates ---------- */
export const pad = (n: number) => String(n).padStart(2, "0");
export const iso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const parse = (s: string) => new Date(s + "T12:00:00");
export const addDays = (s: string, n: number) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
export const weekday = (s: string) => (parse(s).getDay() + 6) % 7; // 0 = lundi
export const ym = (s: string) => s.slice(0, 7);
export const addMonths = (m: string, n: number) => { const [y, mo] = m.split("-").map(Number); const d = new Date(y, mo - 1 + n, 1, 12); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}`; };
export const lastDay = (m: string) => { const [y, mo] = m.split("-").map(Number); return `${m}-${pad(new Date(y, mo, 0).getDate())}`; };
export const daysUntil = (from: string, to: string) => Math.round((parse(to).getTime() - parse(from).getTime()) / 864e5);
export const MONTHS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
/** « de mai », « d'octobre » */
export const de = (w: string) => (/^[aeiouyéèêàâîôû]/i.test(w) ? `d’${w}` : `de ${w}`);
export const plus = (t: string, mins: number) => { const [h, m] = t.split(":").map(Number); const x = h * 60 + m + mins; return `${pad(Math.floor(x / 60))}:${pad(x % 60)}`; };

/** Intl locales, Western digits everywhere. Darija gets Moroccan month names. */
const LOC: Record<Lang, string> = { fr: "fr-FR", en: "en-GB", ar: "ar-u-nu-latn", da: "ar-MA-u-nu-latn" };

/** Arabic counted nouns: 1, 2, 3–10, 11+. */
export const arCount = (n: number, one: string, two: string, few: string, many: string) => (n === 1 ? one : n === 2 ? two : n <= 10 ? `${n} ${few}` : `${n} ${many}`);

/** Formats bound to a language: dates, amounts, relative days. */
export function fx(l: Lang) {
  const rtl = l === "ar" || l === "da";
  const t = <T,>(v: MaybeTx<T>) => pick(l, v);
  const fmt = (s: string, o: Intl.DateTimeFormatOptions = { day: "numeric", month: "long", year: "numeric" }) => parse(s).toLocaleDateString(LOC[l], o);
  const num = (n: number) => n.toLocaleString(LOC[l]);
  /** Euros: « 1 290 € » in French, « €1,290 » in English, kept left to right in Arabic. */
  const eur = (n: number, digits = 0) => {
    if (l === "fr") return n.toLocaleString("fr-FR", { style: "currency", currency: "EUR", minimumFractionDigits: digits, maximumFractionDigits: digits }).replace(/ (?=€)/, " ");
    const s = n.toLocaleString("en-GB", { style: "currency", currency: "EUR", minimumFractionDigits: digits, maximumFractionDigits: digits });
    return rtl ? ltr(s) : s;
  };
  /** Thousands of euros: « 240 k€ », « €240k ». */
  const keur = (n: number) => (l === "fr" ? `${num(n)} k€` : rtl ? ltr(`€${n.toLocaleString("en-GB")}k`) : `€${num(n)}k`);
  const pct = (n: number, digits = 0) => { const s = n.toLocaleString(l === "fr" ? "fr-FR" : "en-GB", { minimumFractionDigits: digits, maximumFractionDigits: digits }); return l === "fr" ? `${s} %` : rtl ? ltr(`${s}%`) : `${s}%`; };
  const monthName = (m: string) => (l === "fr" ? MONTHS[Number(m.slice(5, 7)) - 1] : parse(`${m.slice(0, 7)}-15`).toLocaleDateString(LOC[l], { month: "long" }));
  const monthLabel = (m: string) => `${monthName(m)} ${m.slice(0, 4)}`;
  const fmtDay = (s: string) => fmt(s, { weekday: "long", day: "numeric", month: "long" });
  const dayMonth = (s: string) => fmt(s, { day: "numeric", month: "long" });
  /** Short month, without the trailing dot: « oct », « Oct », « أكتوبر ». */
  const mon = (s: string) => fmt(s, { month: "short" }).replace(".", "");
  /** « 9 h 30 », « 9:30 am », « 9:30 ». */
  const hh = (time: string) => {
    const [h, m] = time.split(":");
    if (l === "fr") return `${Number(h)} h${m === "00" ? "" : ` ${m}`}`;
    if (l === "en") { const H = Number(h); return `${H > 12 ? H - 12 : H}${m === "00" ? "" : `:${m}`} ${H >= 12 ? "pm" : "am"}`; }
    return ltr(`${Number(h)}:${m}`);
  };
  /** « dans 3 jours », « demain », « aujourd'hui », « il y a 2 jours ». */
  const relDays = (n: number) => {
    if (l === "fr") return n === 0 ? "aujourd’hui" : n === 1 ? "demain" : n === -1 ? "hier" : n > 0 ? `dans ${n} jours` : `il y a ${-n} jours`;
    if (l === "en") return n === 0 ? "today" : n === 1 ? "tomorrow" : n === -1 ? "yesterday" : n > 0 ? `in ${n} days` : `${-n} days ago`;
    if (l === "ar") return n === 0 ? "اليوم" : n === 1 ? "غدًا" : n === -1 ? "أمس" : n > 0 ? `بعد ${arCount(n, "يوم", "يومين", "أيام", "يومًا")}` : `منذ ${arCount(-n, "يوم", "يومين", "أيام", "يومًا")}`;
    return n === 0 ? "اليوم" : n === 1 ? "غدا" : n === -1 ? "البارح" : n > 0 ? `بقاو ${n} ${n <= 10 ? "أيام" : "يوم"}` : `هادي ${-n} ${-n <= 10 ? "أيام" : "يوم"}`;
  };
  const ht = t(HT), ttc = t(TTC);
  return { l, rtl, t, fmt, fmtDay, dayMonth, mon, num, eur, keur, pct, monthName, monthLabel, hh, relDays, ht, ttc };
}
export type Fx = ReturnType<typeof fx>;

export const HT: Tx = { fr: "HT", en: "excl. VAT", ar: "قبل الضريبة", da: "بلا ضريبة" };
export const TTC: Tx = { fr: "TTC", en: "incl. VAT", ar: "شاملة الضريبة", da: "بالضريبة" };

function easter(y: number) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
  return `${y}-${pad(month)}-${pad(day)}`;
}
/** Jours fériés en France métropolitaine. */
export function holidays(y: number) {
  const e = easter(y);
  return [`${y}-01-01`, addDays(e, 1), `${y}-05-01`, `${y}-05-08`, addDays(e, 39), addDays(e, 50), `${y}-07-14`, `${y}-08-15`, `${y}-11-01`, `${y}-11-11`, `${y}-12-25`];
}
export const isWorkingDay = (s: string) => weekday(s) < 5 && !holidays(Number(s.slice(0, 4))).includes(s);
export function nextWorkingDay(s: string) { let d = addDays(s, 1); while (!isWorkingDay(d)) d = addDays(d, 1); return d; }

export function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return ((h >>> 0) % 10000) / 10000;
}

/* ---------- équipe ---------- */
export type MemberId = "helene" | "karim" | "lea" | "manon";
export type Member = { id: MemberId; name: string; first: string; role: Tx; since: number; bio: Tx; focus: Tx[]; expert: boolean; he?: boolean };
export const TEAM: Member[] = [
  { id: "helene", name: "Hélène Moreau", first: "Hélène", since: 2011, expert: true,
    role: { fr: "Expert-comptable, fondatrice", en: "Chartered accountant, founder", ar: "خبيرة محاسبة، مؤسِّسة المكتب", da: "خبيرة فالمحاسبة، هي اللي سسات المكتب" },
    bio: {
      fr: "Six ans dans un grand cabinet lyonnais, puis l’envie de travailler autrement : moins de dossiers, mieux suivis. Hélène relit chaque bilan avant signature et reçoit elle-même les nouveaux clients.",
      en: "Six years at a large Lyon firm, then the wish to work differently: fewer clients, better looked after. Hélène reviews every set of accounts before it is signed and meets new clients herself.",
      ar: "ست سنوات في مكتب كبير بليون، ثم رغبة في العمل بطريقة مختلفة: ملفات أقل ومتابعة أفضل. تراجع هيلين كل حصيلة قبل توقيعها وتستقبل العملاء الجدد بنفسها.",
      da: "ستة سنين فواحد المكتب كبير فليون، ومن بعد بغات تخدم بطريقة أخرى: ملفات قلال، ومتبوعين مزيان. هيلين كتراجع كل حصيلة قبل ما تتسنى، وهي بنفسها اللي كتستقبل الكليان الجداد.",
    },
    focus: [
      { fr: "Bilans et liasses fiscales", en: "Annual accounts and tax returns", ar: "الحصائل والإقرارات الضريبية", da: "الحصائل والتصريحات الضريبية" },
      { fr: "Professions libérales", en: "Self-employed professionals", ar: "المهن الحرة", da: "المهن الحرة" },
      { fr: "Conseil au dirigeant", en: "Advice for business owners", ar: "استشارات المسيّرين", da: "النصيحة لمول الشركة" },
    ] },
  { id: "karim", name: "Karim Benali", first: "Karim", since: 2016, expert: true, he: true,
    role: { fr: "Expert-comptable associé", en: "Chartered accountant, partner", ar: "خبير محاسبة شريك", da: "خبير فالمحاسبة وشريك فالمكتب" },
    bio: {
      fr: "Karim accompagne les créateurs, du choix du statut au premier bilan : prévisionnel, rendez-vous bancaire, rémunération du dirigeant. Il aime les chiffres qui servent à décider.",
      en: "Karim guides people starting a business, from choosing the legal form to the first year-end: forecasts, the meeting with the bank, how to pay yourself. He likes numbers that help you decide.",
      ar: "يرافق كريم من يؤسسون مقاولاتهم، من اختيار الشكل القانوني إلى أول حصيلة: التوقعات المالية، وموعد البنك، وأجر المسيّر. يحب الأرقام التي تساعد على اتخاذ القرار.",
      da: "كريم كيتبع اللي باغيين يديرو شركة، من اختيار الشكل القانوني حتى لأول حصيلة: التوقعات، الموعد مع البنكة، وشحال تخلص راسك. كيبغي الأرقام اللي كتعاونك تقرر.",
    },
    focus: [
      { fr: "Création d’entreprise", en: "Starting a business", ar: "تأسيس المقاولات", da: "تأسيس الشركات" },
      { fr: "Prévisionnel et financement", en: "Forecasts and financing", ar: "التوقعات والتمويل", da: "التوقعات والتمويل" },
      { fr: "Rémunération du dirigeant", en: "Paying yourself", ar: "أجر المسيّر", da: "الخلصة ديال مول الشركة" },
    ] },
  { id: "lea", name: "Léa Fontaine", first: "Léa", since: 2019, expert: false,
    role: { fr: "Collaboratrice comptable", en: "Accountant", ar: "محاسِبة", da: "محاسبة" },
    bio: {
      fr: "Léa tient les dossiers des indépendants et des TPE : saisie, rapprochements, TVA. C’est elle qui vous relance, gentiment, quand une pièce manque avant une échéance.",
      en: "Léa keeps the books for freelancers and small businesses: entries, bank reconciliations, VAT. She is the one who reminds you, kindly, when a document is missing before a deadline.",
      ar: "تمسك ليا ملفات المستقلين والمقاولات الصغيرة: التسجيل، ومطابقة الحسابات البنكية، وضريبة القيمة المضافة. وهي التي تذكّرك بلطف حين تنقص وثيقة قبل موعد ما.",
      da: "ليا هي اللي كتمسك الملفات ديال المستقلين والشركات الصغيرة: التسجيل، المطابقة مع البنكة، والـTVA. وهي اللي كتفكرك، بالظريف، إلا خصات شي وثيقة قبل شي أجل.",
    },
    focus: [
      { fr: "Tenue comptable", en: "Bookkeeping", ar: "مسك المحاسبة", da: "مسك الحسابات" },
      { fr: "Déclarations de TVA", en: "VAT returns", ar: "إقرارات ضريبة القيمة المضافة", da: "تصريحات الـTVA" },
      { fr: "Indépendants", en: "Freelancers", ar: "المستقلون", da: "المستقلين" },
    ] },
  { id: "manon", name: "Manon Girard", first: "Manon", since: 2021, expert: false,
    role: { fr: "Gestionnaire de paie", en: "Payroll manager", ar: "مسؤولة الأجور", da: "مسؤولة على الخلاص" },
    bio: {
      fr: "Manon établit les bulletins, la DSN et les documents de fin de contrat. Elle connaît les conventions collectives du bâtiment, de l’artisanat et de la restauration.",
      en: "Manon prepares payslips, the monthly payroll filing (DSN) and end-of-contract paperwork. She knows the collective agreements for construction, crafts and restaurants.",
      ar: "تُعِدّ مانون كشوف الأجور والتصريح الاجتماعي الشهري (DSN) ووثائق نهاية العقد. وتعرف الاتفاقيات الجماعية لقطاعات البناء والحِرف والمطاعم.",
      da: "مانون كتوجد ورقات الخلصة، التصريح الاجتماعي ديال كل شهر (DSN) والوراق ديال نهاية العقدة. وكتعرف الاتفاقيات الجماعية ديال البني، الصنايعية والريسطورات.",
    },
    focus: [
      { fr: "Bulletins de paie", en: "Payslips", ar: "كشوف الأجور", da: "ورقات الخلصة" },
      { fr: "DSN", en: "Payroll filings (DSN)", ar: "التصريح الاجتماعي (DSN)", da: "التصريح الاجتماعي (DSN)" },
      { fr: "Embauches et départs", en: "Hires and leavers", ar: "التوظيف والمغادرة", da: "التشغيل والخروج" },
    ] },
];
export const member = (id: MemberId) => TEAM.find((m) => m.id === id)!;
/**
 * Portraits de l’équipe (/img/cabinet-moreau/<id>.webp, format 4:5). Tant qu’une entrée manque, la plaque gravée prend sa place :
 * il suffit d’ajouter ici la largeur, la hauteur et le texte alternatif de chaque fichier pour que le portrait la remplace partout.
 */
export const TEAM_PHOTOS: Partial<Record<MemberId, { w: number; h: number; alt: Tx }>> = {
  helene: { w: 928, h: 1152, alt: { fr: "Hélène Moreau, expert-comptable et fondatrice, dans les bureaux du cabinet", en: "Hélène Moreau, chartered accountant and founder, at the firm’s offices", ar: "هيلين مورو، خبيرة المحاسبة ومؤسِّسة المكتب، في مقر المكتب", da: "هيلين مورو، خبيرة فالمحاسبة واللي سسات المكتب، فالمكتب" } },
  karim: { w: 928, h: 1152, alt: { fr: "Karim Benali, expert-comptable associé, dans les bureaux du cabinet", en: "Karim Benali, chartered accountant and partner, at the firm’s offices", ar: "كريم بنعلي، خبير المحاسبة الشريك، في مقر المكتب", da: "كريم بنعلي، خبير فالمحاسبة وشريك، فالمكتب" } },
  lea: { w: 928, h: 1152, alt: { fr: "Léa Fontaine, collaboratrice comptable, dans les bureaux du cabinet", en: "Léa Fontaine, accountant, at the firm’s offices", ar: "ليا فونتين، المحاسِبة، في مقر المكتب", da: "ليا فونتين، المحاسبة، فالمكتب" } },
  manon: { w: 928, h: 1152, alt: { fr: "Manon Girard, gestionnaire de paie, dans les bureaux du cabinet", en: "Manon Girard, payroll manager, at the firm’s offices", ar: "مانون جيرار، مسؤولة الأجور، في مقر المكتب", da: "مانون جيرار، المسؤولة على الخلاص، فالمكتب" } },
};
/** Photo d’un bureau du cabinet (/img/cabinet-moreau/bureau.webp, format 3:2), utilisée sur la page « Le cabinet » ; null pour revenir à la photo d’accueil. */
export const BUREAU_PHOTO: { w: number; h: number; alt: Tx } | null = { w: 1264, h: 848, alt: {
  fr: "Les mains d'un associé relisent un bilan imprimé, stylo plume en main, à côté d'un café et d'un ordinateur fermé, sur un bureau en chêne devant une fenêtre haussmannienne",
  en: "A partner’s hands go over printed accounts, fountain pen in hand, next to a coffee and a closed laptop, on an oak desk in front of a Haussmann-style window",
  ar: "يدا أحد الشركاء تراجعان حصيلة مطبوعة بقلم حبر، بجانب فنجان قهوة وحاسوب مغلق، على مكتب من خشب البلوط أمام نافذة هوسمانية",
  da: "يدين ديال واحد الشريك كيراجعو حصيلة مطبوعة بستيلو د الحبر، حدا كاس د القهوة وبورطابل مسدود، على بيرو د خشب البلوط قدام سرجم قديم",
} };
/** « Votre interlocuteur », « votre interlocutrice ». */
export const yourContact = (m: Member, cap = true): Tx => ({
  fr: `${cap ? "V" : "v"}otre ${m.he ? "interlocuteur" : "interlocutrice"}`,
  en: `${cap ? "Y" : "y"}our contact`,
  ar: m.he ? "المسؤول عن ملفك" : "المسؤولة عن ملفك",
  da: m.he ? "المسؤول على الملف ديالك" : "المسؤولة على الملف ديالك",
});
export const initials = (name: string) => name.split(" ").map((w) => w[0]).join("").slice(0, 2);

/* ---------- honoraires ---------- */
export type StatutId = "micro" | "ei" | "eurl" | "sas";
export type OfferId = "independant" | "tpe" | "paie";
export const STATUTS: { id: StatutId; label: Tx; short: Tx; base: number; offer: OfferId; note: Tx }[] = [
  { id: "micro", base: 39, offer: "independant",
    label: { fr: "Micro-entreprise", en: "Micro-enterprise", ar: "المقاولة الذاتية", da: "المقاول الذاتي" },
    short: { fr: "Micro", en: "Micro", ar: "مقاولة ذاتية", da: "مقاول ذاتي" },
    note: { fr: "Déclarations URSSAF, livre des recettes et suivi des seuils. Pas de bilan à établir.", en: "URSSAF returns, sales ledger and keeping an eye on the thresholds. No annual accounts to prepare.", ar: "تصريحات URSSAF، وسجل المداخيل، ومتابعة السقوف. لا حاجة إلى إعداد حصيلة.", da: "التصريحات عند URSSAF، كناش المداخيل، وتتبع السقف. ما كاينش حصيلة خاصها تتوجد." } },
  { id: "ei", base: 89, offer: "independant",
    label: { fr: "Entreprise individuelle au réel", en: "Sole trader, actual-profit basis", ar: "مقاولة فردية بالنظام الحقيقي", da: "شركة فردية بالنظام الحقيقي" },
    short: { fr: "EI au réel", en: "Sole trader", ar: "مقاولة فردية", da: "شركة فردية" },
    note: { fr: "Comptabilité complète, déclaration 2035 ou 2031 et aide à votre déclaration de revenus.", en: "Full bookkeeping, the 2035 or 2031 return and help with your personal tax return.", ar: "محاسبة كاملة، والإقرار 2035 أو 2031، ومساعدة في التصريح بدخلك.", da: "محاسبة كاملة، التصريح 2035 ولا 2031، ونعاونوك فالتصريح بالمدخول ديالك." } },
  { id: "eurl", base: 190, offer: "tpe",
    label: { fr: "EURL / SARL", en: "EURL / SARL (limited company)", ar: "EURL / SARL (شركة ذات مسؤولية محدودة)", da: "EURL / SARL (شركة SARL)" },
    short: { fr: "EURL / SARL", en: "EURL / SARL", ar: "EURL / SARL", da: "EURL / SARL" },
    note: { fr: "Bilan, liasse fiscale, TVA, impôt sur les sociétés et approbation des comptes.", en: "Annual accounts, tax return, VAT, corporation tax and approval of the accounts.", ar: "الحصيلة، والإقرار الضريبي، وضريبة القيمة المضافة، والضريبة على الشركات، والمصادقة على الحسابات.", da: "الحصيلة، التصريح الضريبي، الـTVA، الضريبة على الشركات، والمصادقة على الحسابات." } },
  { id: "sas", base: 210, offer: "tpe",
    label: { fr: "SAS / SASU", en: "SAS / SASU (simplified company)", ar: "SAS / SASU (شركة مساهمة مبسطة)", da: "SAS / SASU (شركة مبسطة)" },
    short: { fr: "SAS / SASU", en: "SAS / SASU", ar: "SAS / SASU", da: "SAS / SASU" },
    note: { fr: "Comme l’EURL, avec le bulletin de paie du président s’il est rémunéré.", en: "As for the EURL, plus the president’s payslip if they are paid.", ar: "مثل EURL، مع كشف أجر الرئيس إن كان يتقاضى أجرًا.", da: "بحال EURL، وزيد عليها ورقة الخلصة ديال الرئيس إلا كان كيتخلص." } },
];
export const statutById = (id: string) => STATUTS.find((s) => s.id === id) ?? STATUTS[3];
export const OPTIONS: { id: "paie" | "tva" | "pilotage"; label: Tx; per: number; unit?: Tx; hint: Tx }[] = [
  { id: "paie", per: 30, label: { fr: "Paie des salariés", en: "Employee payroll", ar: "أجور الأجراء", da: "خلاص الخدامة" }, unit: { fr: "par salarié", en: "per employee", ar: "لكل أجير", da: "على كل خدام" }, hint: { fr: "Bulletins, DSN, entrées et sorties.", en: "Payslips, payroll filings, hires and leavers.", ar: "كشوف الأجور، والتصريح الاجتماعي، والتوظيف والمغادرة.", da: "ورقات الخلصة، التصريح الاجتماعي، اللي دخل واللي خرج." } },
  { id: "tva", per: 35, label: { fr: "TVA mensuelle", en: "Monthly VAT", ar: "ضريبة القيمة المضافة شهريًا", da: "الـTVA كل شهر" }, hint: { fr: "Si vous déclarez la TVA chaque mois.", en: "If you file VAT every month.", ar: "إذا كنت تصرّح بضريبة القيمة المضافة كل شهر.", da: "إلا كنتي كتصرح بالـTVA كل شهر." } },
  { id: "pilotage", per: 45, label: { fr: "Tableau de bord mensuel", en: "Monthly dashboard", ar: "لوحة القيادة الشهرية", da: "التابلو ديال كل شهر" }, hint: { fr: "Chiffre d’affaires, marge et trésorerie, chaque mois.", en: "Revenue, margin and cash, every month.", ar: "رقم المعاملات والهامش والخزينة، كل شهر.", da: "رقم المعاملات، الربح والفلوس اللي فالصندوق، كل شهر." } },
];
export const MICRO_LIMITS = { vente: 203100, services: 83600 };
export const CREATION_FEE = 490;

export type Quote = { statut: StatutId; ca: number; factures: number; salaries: number; opts: string[] };
export const DEFAULT_QUOTE: Quote = { statut: "sas", ca: 240, factures: 40, salaries: 2, opts: ["paie"] };
/** Le prix d'un forfait, ligne par ligne, dans la langue de la page. */
export function price(q: Quote, l: Lang = "fr") {
  const f = fx(l);
  const s = statutById(q.statut);
  const lines: { label: string; amount: number }[] = [{ label: f.t({ fr: `Forfait ${f.t(s.label)}`, en: `${f.t(s.label)} package`, ar: `باقة ${f.t(s.label)}`, da: `الباقة ديال ${f.t(s.label)}` }), amount: s.base }];
  const volume = Math.round(Math.max(0, q.factures - 30) * 1.2 + Math.max(0, q.ca - 150) * 0.12);
  if (volume > 0) lines.push({ label: f.t({
    fr: `Volume : ${q.factures} factures par mois, ${f.keur(q.ca)} de chiffre d’affaires`,
    en: `Volume: ${q.factures} invoices a month, ${f.keur(q.ca)} revenue`,
    ar: `الحجم: ${q.factures} فاتورة شهريًا، ورقم معاملات ${f.keur(q.ca)}`,
    da: `الحجم: ${q.factures} فاكتورة فالشهر، ورقم معاملات ${f.keur(q.ca)}`,
  }), amount: volume });
  for (const o of OPTIONS) {
    if (!q.opts.includes(o.id)) continue;
    lines.push(o.id === "paie" ? { label: f.t({
      fr: `Paie : ${q.salaries} salarié${q.salaries > 1 ? "s" : ""} × ${f.eur(o.per)}`,
      en: `Payroll: ${q.salaries} employee${q.salaries > 1 ? "s" : ""} × ${f.eur(o.per)}`,
      ar: `الأجور: ${arCount(q.salaries, "أجير واحد", "أجيران", "أجراء", "أجيرًا")} × ${f.eur(o.per)}`,
      da: `الخلاص: ${q.salaries === 1 ? "خدام واحد" : `${q.salaries} خدامة`} × ${f.eur(o.per)}`,
    }), amount: o.per * q.salaries } : { label: f.t(o.label), amount: o.per });
  }
  const monthly = lines.reduce((t, x) => t + x.amount, 0);
  return { s, lines, monthly, yearly: monthly * 12, ttc: monthly * 1.2, microOver: q.statut === "micro" && q.ca * 1000 > MICRO_LIMITS.services };
}
export const offerFor = (q: Quote): OfferId => (q.opts.includes("paie") && q.statut !== "micro" && q.statut !== "ei" ? "paie" : statutById(q.statut).offer);

export type Offer = {
  id: OfferId; slug: string; name: Tx; from: number; tagline: Tx; intro: Tx; priceNote: Tx; who: Tx[];
  includes: Tx[]; notIncluded: Tx[]; year: [Tx, Tx][]; faqs: [Tx, Tx][]; manager: MemberId; also?: MemberId; statut: StatutId; pop?: boolean;
};
const PAIE_SEE: Tx = { fr: "Paie de salariés : voir l’offre TPE + Paie", en: "Employee payroll: see the Small Business + Payroll package", ar: "أجور الأجراء: انظر عرض المقاولة الصغيرة + الأجور", da: "خلاص الخدامة: شوف العرض ديال الشركة الصغيرة + الخلاص" };
const MONTHLY: Tx = { fr: "Chaque mois", en: "Every month", ar: "كل شهر", da: "كل شهر" };
export const OFFERS: Offer[] = [
  { id: "independant", slug: "independant", from: 39, statut: "ei", manager: "lea",
    name: { fr: "Indépendant", en: "Independent", ar: "المستقل", da: "المستقل" },
    tagline: { fr: "Micro-entrepreneurs, entrepreneurs individuels et professions libérales.", en: "Micro-entrepreneurs, sole traders and self-employed professionals.", ar: "المقاولون الذاتيون، وأصحاب المقاولات الفردية، والمهن الحرة.", da: "المقاولين الذاتيين، مولين الشركات الفردية، والمهن الحرة." },
    intro: { fr: "Vous travaillez seul ? Nous tenons vos comptes, préparons votre déclaration de résultat et vérifions que vous payez le juste montant d’impôt et de cotisations.", en: "Working on your own? We keep your books, prepare your profit return and check that you pay the right amount of tax and social contributions.", ar: "تعمل بمفردك؟ نمسك حساباتك، ونُعدّ تصريحك بالنتيجة، ونتأكد من أنك تدفع المبلغ الصحيح من الضرائب والاشتراكات.", da: "كتخدم بوحدك؟ حنا كنمسكو الحسابات ديالك، كنوجدو التصريح بالنتيجة، وكنتأكدو بلي كتخلص غير داكشي اللي عليك من ضريبة واشتراكات." },
    priceNote: { fr: "39 € HT par mois en micro-entreprise, 89 € HT par mois au régime réel.", en: "€39 excl. VAT a month as a micro-enterprise, €89 excl. VAT a month on the actual-profit basis.", ar: `${ltr("39 €")} قبل الضريبة شهريًا للمقاولة الذاتية، و${ltr("89 €")} قبل الضريبة شهريًا بالنظام الحقيقي.`, da: `${ltr("39 €")} بلا ضريبة فالشهر للمقاول الذاتي، و${ltr("89 €")} بلا ضريبة فالشهر فالنظام الحقيقي.` },
    who: [
      { fr: "Consultants, graphistes, développeurs", en: "Consultants, designers, developers", ar: "المستشارون والمصممون والمطورون", da: "المستشارين، الديزاينرز والمطورين" },
      { fr: "Professions libérales (BNC)", en: "Self-employed professionals (BNC)", ar: "المهن الحرة (BNC)", da: "المهن الحرة (BNC)" },
      { fr: "Artisans et commerçants en entreprise individuelle", en: "Craftspeople and shopkeepers trading as sole traders", ar: "الحرفيون والتجار في مقاولة فردية", da: "الصنايعية والتجار فشركة فردية" },
      { fr: "Micro-entrepreneurs qui approchent des seuils", en: "Micro-entrepreneurs nearing the thresholds", ar: "المقاولون الذاتيون الذين يقتربون من السقوف", da: "المقاولين الذاتيين اللي قربو للسقف" },
    ],
    includes: [
      { fr: "Tenue de la comptabilité et rapprochements bancaires", en: "Bookkeeping and bank reconciliations", ar: "مسك المحاسبة ومطابقة الحسابات البنكية", da: "مسك الحسابات والمطابقة مع البنكة" },
      { fr: "Déclaration de résultat 2035 (BNC) ou 2031 (BIC)", en: "Profit return 2035 (BNC) or 2031 (BIC)", ar: "التصريح بالنتيجة 2035 (BNC) أو 2031 (BIC)", da: "التصريح بالنتيجة 2035 (BNC) ولا 2031 (BIC)" },
      { fr: "Déclarations de TVA si vous y êtes soumis", en: "VAT returns if you are registered", ar: "إقرارات ضريبة القيمة المضافة إن كنت خاضعًا لها", da: "تصريحات الـTVA إلا كنتي خاضع ليها" },
      { fr: "Aide à votre déclaration de revenus (2042-C-PRO)", en: "Help with your personal tax return (2042-C-PRO)", ar: "مساعدة في التصريح بدخلك (2042-C-PRO)", da: "نعاونوك فالتصريح بالمدخول (2042-C-PRO)" },
      { fr: "Suivi des seuils de la micro-entreprise", en: "Keeping track of the micro-enterprise thresholds", ar: "متابعة سقوف المقاولة الذاتية", da: "تتبع السقف ديال المقاول الذاتي" },
      { fr: "Espace client : dépôt des pièces et messagerie", en: "Client area: document upload and messaging", ar: "فضاء العميل: إيداع الوثائق والمراسلة", da: "الفضاء ديال الكليان: تحط الوراق وتراسلنا" },
      { fr: "Réponse à vos questions sous 24 h ouvrées", en: "Answers to your questions within one working day", ar: "رد على أسئلتك خلال 24 ساعة عمل", da: "جواب على سوالاتك ف 24 ساعة ديال الخدمة" },
    ],
    notIncluded: [PAIE_SEE, { fr: "Création d’entreprise : forfait séparé de 490 € HT", en: "Starting a business: separate €490 excl. VAT package", ar: `تأسيس المقاولة: باقة منفصلة بـ${ltr("490 €")} قبل الضريبة`, da: `تأسيس الشركة: باقة بوحدها ب${ltr("490 €")} بلا ضريبة` }],
    year: [
      [MONTHLY, { fr: "Vous déposez vos pièces, nous rapprochons la banque.", en: "You upload your documents, we reconcile the bank.", ar: "تودع وثائقك، ونطابق الحساب البنكي.", da: "نتا كتحط الوراق، وحنا كنطابقو مع البنكة." }],
      [{ fr: "Janvier", en: "January", ar: "يناير", da: "يناير" }, { fr: "Bilan de l’année écoulée et point sur vos seuils.", en: "Review of the past year and a check on your thresholds.", ar: "حصيلة السنة الماضية ومراجعة سقوفك.", da: "حصيلة العام اللي فات ونشوفو فين وصلتي مع السقف." }],
      [{ fr: "Avril", en: "April", ar: "أبريل", da: "أبريل" }, { fr: "Préparation de la déclaration de résultat.", en: "Preparing the profit return.", ar: "إعداد التصريح بالنتيجة.", da: "كنوجدو التصريح بالنتيجة." }],
      [{ fr: "Mai", en: "May", ar: "ماي", da: "ماي" }, { fr: "Déclaration 2035 ou 2031 télétransmise.", en: "2035 or 2031 return filed online.", ar: "إرسال الإقرار 2035 أو 2031 إلكترونيًا.", da: "كنصيفطو التصريح 2035 ولا 2031 أونلاين." }],
      [{ fr: "Mai – juin", en: "May – June", ar: "ماي – يونيو", da: "ماي – يونيو" }, { fr: "Nous vérifions avec vous votre déclaration de revenus.", en: "We go through your personal tax return with you.", ar: "نراجع معك التصريح بدخلك.", da: "كنراجعو معاك التصريح بالمدخول ديالك." }],
      [{ fr: "Décembre", en: "December", ar: "دجنبر", da: "دجنبر" }, { fr: "Cotisation foncière (CFE) et derniers arbitrages avant la clôture.", en: "Business property tax (CFE) and final decisions before year-end.", ar: "الضريبة العقارية على المقاولات (CFE) وآخر القرارات قبل الإقفال.", da: "الضريبة العقارية ديال الشركات (CFE) وآخر القرارات قبل الإغلاق." }],
    ],
    faqs: [
      [{ fr: "Ai-je besoin d’un expert-comptable en micro-entreprise ?", en: "Do I need an accountant as a micro-enterprise?", ar: "هل أحتاج إلى خبير محاسب وأنا مقاول ذاتي؟", da: "واش خاصني محاسب وأنا مقاول ذاتي؟" }, { fr: "Ce n’est pas obligatoire. Notre formule à 39 € HT sert surtout à ne pas dépasser les seuils sans le savoir et à préparer le passage au réel quand il devient plus intéressant.", en: "It isn’t compulsory. Our €39 excl. VAT plan is mainly there so you never cross the thresholds without knowing, and to prepare the switch to the actual-profit basis when it pays off.", ar: `ليس إلزاميًا. صيغتنا بـ${ltr("39 €")} قبل الضريبة تفيد أساسًا في ألّا تتجاوز السقوف دون أن تدري، وفي التحضير للانتقال إلى النظام الحقيقي حين يصبح أنسب.`, da: `ماشي واجب. الصيغة ديالنا ب${ltr("39 €")} بلا ضريبة كتنفعك باش ما تفوتش السقف بلا ما تعرف، وباش توجد راسك تدوز للنظام الحقيقي ملي يولي فيه الربح.` }],
      [{ fr: "Le passage au réel est-il intéressant pour moi ?", en: "Would the actual-profit basis be better for me?", ar: "هل الانتقال إلى النظام الحقيقي في صالحي؟", da: "واش النظام الحقيقي فيه مصلحتي؟" }, { fr: "Dès que vos frais réels dépassent l’abattement forfaitaire de la micro-entreprise, souvent oui. Nous faisons le calcul avec vos chiffres lors du premier échange.", en: "Often, as soon as your real costs exceed the micro-enterprise flat-rate allowance. We run the numbers with you at the first meeting.", ar: "في الغالب نعم، بمجرد أن تتجاوز مصاريفك الحقيقية الخصم الجزافي للمقاولة الذاتية. نجري الحساب بأرقامك في اللقاء الأول.", da: "غالبا آه، من نهار اللي المصاريف الحقيقية ديالك كيفوتو الخصم الجزافي ديال المقاول الذاتي. كنحسبوها بالأرقام ديالك فأول لقاء." }],
      [{ fr: "Pouvez-vous reprendre ma comptabilité en cours d’année ?", en: "Can you take over my books part-way through the year?", ar: "هل يمكنكم تسلّم محاسبتي في منتصف السنة؟", da: "واش تقدرو تشدو الحسابات ديالي فوسط العام؟" }, { fr: "Oui. Nous repartons du 1er janvier avec vos relevés et vos factures, sans surcoût pour l’exercice en cours.", en: "Yes. We start again from 1 January with your statements and invoices, at no extra cost for the current year.", ar: "نعم. ننطلق من فاتح يناير بكشوفك وفواتيرك، دون تكلفة إضافية للسنة المالية الجارية.", da: "آه. كنبداو من فاتح يناير بالكشوفات والفاكتورات ديالك، وبلا ما تزيد حتى درهم على هاد العام." }],
    ] },
  { id: "tpe", slug: "tpe", from: 190, statut: "eurl", manager: "helene", pop: true,
    name: { fr: "TPE", en: "Small Business", ar: "المقاولة الصغيرة", da: "الشركة الصغيرة" },
    tagline: { fr: "SARL, EURL, SAS et SASU jusqu’à dix salariés.", en: "SARL, EURL, SAS and SASU companies with up to ten employees.", ar: "شركات SARL وEURL وSAS وSASU حتى عشرة أجراء.", da: "شركات SARL وEURL وSAS وSASU حتى لعشرة د الخدامة." },
    intro: { fr: "Le forfait complet d’une société : tenue, bilan, TVA, impôt sur les sociétés et formalités annuelles. Un prix fixe pour l’année, un interlocuteur qui connaît votre dossier.", en: "Everything a company needs: bookkeeping, annual accounts, VAT, corporation tax and yearly formalities. A fixed price for the year, and one contact who knows your file.", ar: "الباقة الكاملة لشركة: المسك، والحصيلة، وضريبة القيمة المضافة، والضريبة على الشركات، والإجراءات السنوية. ثمن ثابت للسنة، ومحاور واحد يعرف ملفك.", da: "الباقة الكاملة ديال شركة: المسك، الحصيلة، الـTVA، الضريبة على الشركات والإجراءات ديال كل عام. ثمن ثابت للعام، وواحد كيعرف الملف ديالك." },
    priceNote: { fr: "190 € HT par mois en EURL ou SARL, 210 € HT en SAS ou SASU, selon le volume.", en: "€190 excl. VAT a month for an EURL or SARL, €210 excl. VAT for an SAS or SASU, depending on volume.", ar: `${ltr("190 €")} قبل الضريبة شهريًا لشركة EURL أو SARL، و${ltr("210 €")} لشركة SAS أو SASU، حسب الحجم.`, da: `${ltr("190 €")} بلا ضريبة فالشهر لـEURL ولا SARL، و${ltr("210 €")} لـSAS ولا SASU، على حساب الحجم.` },
    who: [
      { fr: "Sociétés commerciales et artisanales", en: "Trading and craft companies", ar: "الشركات التجارية والحرفية", da: "الشركات التجارية وديال الصنعة" },
      { fr: "Agences, studios et sociétés de conseil", en: "Agencies, studios and consultancies", ar: "الوكالات والاستوديوهات وشركات الاستشارة", da: "الوكالات، الستوديوهات وشركات الاستشارة" },
      { fr: "Commerces et restaurants", en: "Shops and restaurants", ar: "المحلات التجارية والمطاعم", da: "الحوانت والريسطورات" },
      { fr: "Holdings animatrices", en: "Active holding companies", ar: "الشركات القابضة النشيطة", da: "الهولدينغ اللي كتسير شركات" },
    ],
    includes: [
      { fr: "Tenue comptable et révision des comptes", en: "Bookkeeping and review of the accounts", ar: "مسك المحاسبة ومراجعة الحسابات", da: "مسك الحسابات ومراجعتها" },
      { fr: "Bilan, compte de résultat et liasse fiscale", en: "Balance sheet, profit and loss and tax return", ar: "الميزانية، وحساب النتائج، والإقرار الضريبي", da: "الميزانية، حساب النتيجة والتصريح الضريبي" },
      { fr: "Déclarations de TVA (CA3 ou CA12)", en: "VAT returns (CA3 or CA12)", ar: "إقرارات ضريبة القيمة المضافة (CA3 أو CA12)", da: "تصريحات الـTVA (CA3 ولا CA12)" },
      { fr: "Calcul et suivi de l’impôt sur les sociétés", en: "Calculating and tracking corporation tax", ar: "حساب الضريبة على الشركات ومتابعتها", da: "حساب الضريبة على الشركات وتتبعها" },
      { fr: "Approbation des comptes et dépôt au greffe", en: "Approval of the accounts and filing at the registry", ar: "المصادقة على الحسابات وإيداعها لدى كتابة الضبط", da: "المصادقة على الحسابات وإيداعها فالمحكمة التجارية" },
      { fr: "Rendez-vous de bilan et point à mi-année", en: "Year-end meeting and a mid-year review", ar: "موعد لعرض الحصيلة ومراجعة منتصف السنة", da: "موعد ديال الحصيلة ونقطة فنص العام" },
      { fr: "Espace client, messagerie et alertes d’échéances", en: "Client area, messaging and deadline alerts", ar: "فضاء العميل، والمراسلة، وتنبيهات الآجال", da: "الفضاء ديال الكليان، المراسلة والتنبيهات قبل الآجال" },
    ],
    notIncluded: [PAIE_SEE, { fr: "Opérations exceptionnelles (cession, levée de fonds) : sur devis", en: "One-off operations (sale, fundraising): quoted separately", ar: "العمليات الاستثنائية (التفويت، جمع التمويل): حسب عرض سعر", da: "العمليات الاستثنائية (البيع، جمع التمويل): بالدوفي" }],
    year: [
      [MONTHLY, { fr: "Pièces déposées avant le 10, TVA préparée et soumise à votre validation.", en: "Documents uploaded before the 10th, VAT prepared and sent for your approval.", ar: "إيداع الوثائق قبل العاشر، وإعداد الضريبة على القيمة المضافة وعرضها عليك للمصادقة.", da: "الوراق كيتحطو قبل 10، والـTVA كتوجد وكتجيك باش تصادق عليها." }],
      [{ fr: "Janvier – mars", en: "January – March", ar: "يناير – مارس", da: "يناير – مارس" }, { fr: "Clôture : inventaire, factures non parvenues, révision.", en: "Year-end close: stock count, invoices not yet received, review.", ar: "الإقفال: الجرد، والفواتير غير المتوصَّل بها، والمراجعة.", da: "الإغلاق: الجرد، الفاكتورات اللي مازال ما وصلاتش، والمراجعة." }],
      [{ fr: "Avril", en: "April", ar: "أبريل", da: "أبريل" }, { fr: "Rendez-vous de présentation du bilan.", en: "Meeting to present the annual accounts.", ar: "موعد لعرض الحصيلة.", da: "موعد باش نشرحو ليك الحصيلة." }],
      [{ fr: "Mai", en: "May", ar: "ماي", da: "ماي" }, { fr: "Liasse fiscale et solde de l’impôt sur les sociétés.", en: "Tax return and balance of corporation tax.", ar: "الإقرار الضريبي وتسوية رصيد الضريبة على الشركات.", da: "التصريح الضريبي والباقي ديال الضريبة على الشركات." }],
      [{ fr: "Juin", en: "June", ar: "يونيو", da: "يونيو" }, { fr: "Assemblée générale d’approbation des comptes.", en: "General meeting to approve the accounts.", ar: "الجمع العام للمصادقة على الحسابات.", da: "الجمع العام باش تتصادق الحسابات." }],
      [{ fr: "Juillet – août", en: "July – August", ar: "يوليوز – غشت", da: "يوليوز – غشت" }, { fr: "Dépôt des comptes au greffe.", en: "Accounts filed at the registry.", ar: "إيداع الحسابات لدى كتابة الضبط.", da: "إيداع الحسابات فالمحكمة التجارية." }],
      [{ fr: "Septembre", en: "September", ar: "شتنبر", da: "شتنبر" }, { fr: "Point à mi-année et estimation du résultat.", en: "Mid-year review and an estimate of the result.", ar: "مراجعة منتصف السنة وتقدير النتيجة.", da: "نقطة فنص العام ونقدرو النتيجة." }],
      [{ fr: "Décembre", en: "December", ar: "دجنبر", da: "دجنبر" }, { fr: "CFE, dernier acompte d’IS, décisions avant la clôture.", en: "CFE, last corporation tax instalment, decisions before year-end.", ar: "الضريبة العقارية CFE، وآخر دفعة مسبقة من الضريبة على الشركات، والقرارات قبل الإقفال.", da: "الـCFE، آخر تسبيق ديال الضريبة على الشركات، والقرارات قبل الإغلاق." }],
    ],
    faqs: [
      [{ fr: "Le juridique annuel est-il compris ?", en: "Is the yearly legal work included?", ar: "هل الإجراءات القانونية السنوية مشمولة؟", da: "واش الإجراءات القانونية ديال كل عام داخلة؟" }, { fr: "Oui : procès-verbal d’assemblée, rapport de gestion simplifié et dépôt des comptes au greffe sont inclus dans le forfait TPE.", en: "Yes: the minutes of the general meeting, a short management report and filing the accounts at the registry are all part of the Small Business package.", ar: "نعم: محضر الجمع العام، وتقرير التسيير المبسط، وإيداع الحسابات لدى كتابة الضبط، كلها مشمولة في باقة المقاولة الصغيرة.", da: "آه: المحضر ديال الجمع العام، تقرير التسيير المبسط وإيداع الحسابات فالمحكمة، كلشي داخل فالباقة ديال الشركة الصغيرة." }],
      [{ fr: "Ma clôture n’est pas au 31 décembre, est-ce un problème ?", en: "My year-end isn’t 31 December. Is that a problem?", ar: "سنتي المالية لا تُقفل في 31 دجنبر، هل هذا مشكل؟", da: "العام المالي ديالي ما كيتسدش ف 31 دجنبر، واش مشكل؟" }, { fr: "Aucun. Votre calendrier d’échéances est calculé à partir de votre date de clôture, et l’espace client l’affiche au jour près.", en: "Not at all. Your deadline calendar is worked out from your year-end date, and the client area shows it to the day.", ar: "إطلاقًا. تُحسب رزنامة آجالك انطلاقًا من تاريخ إقفالك، ويعرضها فضاء العميل باليوم.", da: "حتى مشكل. الأجندة ديال الآجال ديالك كتتحسب من التاريخ ديال الإغلاق ديالك، والفضاء ديال الكليان كيبينها باليوم." }],
      [{ fr: "Puis-je changer d’expert-comptable en cours d’exercice ?", en: "Can I change accountant part-way through the year?", ar: "هل يمكنني تغيير الخبير المحاسب خلال السنة المالية؟", da: "واش نقدر نبدل المحاسب فوسط العام؟" }, { fr: "Oui. Nous contactons votre cabinet actuel, comme le prévoit notre déontologie, récupérons le dossier et assurons la continuité des déclarations.", en: "Yes. We contact your current firm, as our professional rules require, collect your file and make sure no return is missed.", ar: "نعم. نتواصل مع مكتبك الحالي كما تقتضي أخلاقيات مهنتنا، ونسترجع الملف، ونضمن استمرارية التصريحات.", da: "آه. كنتصلو بالمكتب اللي عندك دابا، كيف كتقول أخلاقيات المهنة ديالنا، كنجيبو الملف، وكنضمنو ما يطيح حتى تصريح." }],
    ] },
  { id: "paie", slug: "tpe-paie", from: 220, statut: "eurl", manager: "helene", also: "manon",
    name: { fr: "TPE + Paie", en: "Small Business + Payroll", ar: "المقاولة الصغيرة + الأجور", da: "الشركة الصغيرة + الخلاص" },
    tagline: { fr: "Votre comptabilité et vos bulletins de paie, au même endroit.", en: "Your accounts and your payslips, in one place.", ar: "محاسبتك وكشوف أجورك في مكان واحد.", da: "الحسابات ديالك وورقات الخلصة، فبلاصة وحدة." },
    intro: { fr: "Tout le forfait TPE, plus la paie : bulletins, DSN, embauches et départs. La comptabilité et la paie se parlent, vos charges sociales sont justes du premier coup.", en: "The whole Small Business package, plus payroll: payslips, payroll filings, hires and leavers. Accounts and payroll talk to each other, so your social charges are right first time.", ar: "كل باقة المقاولة الصغيرة، مع الأجور: الكشوف، والتصريح الاجتماعي، والتوظيف والمغادرة. المحاسبة والأجور متصلتان، فتأتي تكاليفك الاجتماعية صحيحة من أول مرة.", da: "الباقة ديال الشركة الصغيرة كاملة، وزيد عليها الخلاص: الورقات، التصريح الاجتماعي، اللي دخل واللي خرج. الحسابات والخلاص كيتفاهمو بيناتهم، والتكاليف الاجتماعية كتخرج صحيحة من الأول." },
    priceNote: { fr: "220 € HT par mois pour une SARL avec un salarié, puis 30 € HT par salarié.", en: "€220 excl. VAT a month for a SARL with one employee, then €30 excl. VAT per employee.", ar: `${ltr("220 €")} قبل الضريبة شهريًا لشركة SARL بأجير واحد، ثم ${ltr("30 €")} قبل الضريبة عن كل أجير.`, da: `${ltr("220 €")} بلا ضريبة فالشهر لـSARL فيها خدام واحد، ومن بعد ${ltr("30 €")} بلا ضريبة على كل خدام.` },
    who: [
      { fr: "Artisans avec compagnons et apprentis", en: "Craftspeople with journeymen and apprentices", ar: "الحرفيون مع عمالهم ومتدربيهم", da: "الصنايعية اللي عندهم خدامة ومتعلمين" },
      { fr: "Restaurants et commerces", en: "Restaurants and shops", ar: "المطاعم والمحلات", da: "الريسطورات والحوانت" },
      { fr: "Agences de deux à dix personnes", en: "Agencies of two to ten people", ar: "الوكالات من شخصين إلى عشرة", da: "الوكالات من جوج حتى لعشرة د الناس" },
      { fr: "Sociétés qui recrutent leur premier salarié", en: "Companies hiring their first employee", ar: "الشركات التي توظف أجيرها الأول", da: "الشركات اللي غادي تشغل أول خدام" },
    ],
    includes: [
      { fr: "Tout ce que comprend l’offre TPE", en: "Everything in the Small Business package", ar: "كل ما يتضمنه عرض المقاولة الصغيرة", da: "كلشي اللي فالعرض ديال الشركة الصغيرة" },
      { fr: "Bulletins de paie mensuels (30 € HT par salarié)", en: "Monthly payslips (€30 excl. VAT per employee)", ar: `كشوف الأجور الشهرية (${ltr("30 €")} قبل الضريبة لكل أجير)`, da: `ورقات الخلصة كل شهر (${ltr("30 €")} بلا ضريبة على كل خدام)` },
      { fr: "DSN mensuelle et paiement des cotisations", en: "Monthly payroll filing and payment of contributions", ar: "التصريح الاجتماعي الشهري وأداء الاشتراكات", da: "التصريح الاجتماعي ديال كل شهر وخلاص الاشتراكات" },
      { fr: "Contrats de travail et déclarations d’embauche", en: "Employment contracts and hiring declarations", ar: "عقود الشغل والتصريحات بالتوظيف", da: "عقود الخدمة والتصريح بالتشغيل" },
      { fr: "Soldes de tout compte et attestations France Travail", en: "Final pay settlements and France Travail certificates", ar: "التصفية النهائية للحساب وشهادات France Travail", da: "تصفية الحساب الأخيرة والشواهد ديال France Travail" },
      { fr: "Veille sur votre convention collective", en: "Keeping up with your collective agreement", ar: "متابعة مستجدات اتفاقيتك الجماعية", da: "تتبع الجديد فالاتفاقية الجماعية ديالك" },
    ],
    notIncluded: [
      { fr: "Contentieux prud’homal : nous travaillons avec des avocats en droit social", en: "Employment tribunal disputes: we work with employment lawyers", ar: "نزاعات الشغل: نتعاون مع محامين متخصصين في القانون الاجتماعي", da: "النزاعات فمحكمة الشغل: كنخدمو مع محامين ديال القانون الاجتماعي" },
      { fr: "Paie de plus de dix salariés : sur devis", en: "Payroll for more than ten employees: quoted separately", ar: "أجور أكثر من عشرة أجراء: حسب عرض سعر", da: "خلاص كثر من عشرة د الخدامة: بالدوفي" },
    ],
    year: [
      [{ fr: "Avant le 20 du mois", en: "Before the 20th", ar: "قبل 20 من الشهر", da: "قبل 20 فالشهر" }, { fr: "Vous transmettez absences, heures et primes.", en: "You send us absences, hours and bonuses.", ar: "ترسل إلينا الغيابات والساعات والمكافآت.", da: "كتصيفط لينا الغيابات، السوايع والبريمات." }],
      [{ fr: "Fin de mois", en: "End of the month", ar: "آخر الشهر", da: "آخر الشهر" }, { fr: "Bulletins disponibles dans votre espace, virement des salaires.", en: "Payslips ready in your client area, salaries paid.", ar: "الكشوف متاحة في فضائك، وتحويل الأجور.", da: "الورقات كيكونو فالفضاء ديالك، وكتصيفط الخلصة." }],
      [{ fr: "Le 15", en: "On the 15th", ar: "يوم 15", da: "نهار 15" }, { fr: "DSN et cotisations sociales du mois précédent.", en: "Payroll filing and social contributions for the previous month.", ar: "التصريح الاجتماعي واشتراكات الشهر السابق.", da: "التصريح الاجتماعي والاشتراكات ديال الشهر اللي فات." }],
      [{ fr: "À chaque embauche", en: "With every hire", ar: "عند كل توظيف", da: "كل ما شغلتي شي واحد" }, { fr: "Contrat, déclaration préalable, visite d’information.", en: "Contract, pre-hiring declaration, health information visit.", ar: "العقد، والتصريح المسبق، وزيارة الإعلام الصحي.", da: "العقدة، التصريح قبل التشغيل، والزيارة الطبية." }],
      [{ fr: "À chaque départ", en: "With every leaver", ar: "عند كل مغادرة", da: "كل ما خرج شي واحد" }, { fr: "Solde de tout compte, certificat, attestation France Travail.", en: "Final settlement, work certificate, France Travail certificate.", ar: "التصفية النهائية، وشهادة العمل، وشهادة France Travail.", da: "تصفية الحساب، شهادة العمل، وشهادة France Travail." }],
      [{ fr: "Janvier", en: "January", ar: "يناير", da: "يناير" }, { fr: "Nouvelles valeurs (SMIC, plafond de la Sécurité sociale) appliquées.", en: "New rates applied (minimum wage, social security ceiling).", ar: "تطبيق القيم الجديدة (الحد الأدنى للأجور، سقف الضمان الاجتماعي).", da: "كنطبقو الأرقام الجداد (السميك، السقف ديال الضمان الاجتماعي)." }],
    ],
    faqs: [
      [{ fr: "Combien de temps faut-il pour une première embauche ?", en: "How long does a first hire take?", ar: "كم يستغرق التوظيف الأول؟", da: "شحال كياخد أول تشغيل ديال الوقت؟" }, { fr: "Comptez deux à trois jours ouvrés : nous rédigeons le contrat, faisons la déclaration préalable à l’embauche et paramétrons la paie.", en: "Allow two to three working days: we draft the contract, file the pre-hiring declaration and set up payroll.", ar: "احسب يومين إلى ثلاثة أيام عمل: نحرر العقد، ونقدم التصريح المسبق بالتوظيف، ونضبط الأجور.", da: "حسب جوج ولا تلاتة د الأيام ديال الخدمة: كنكتبو العقدة، كنديرو التصريح قبل التشغيل، وكنوجدو الخلاص." }],
      [{ fr: "Les bulletins des apprentis sont-ils au même prix ?", en: "Do apprentices’ payslips cost the same?", ar: "هل كشوف أجور المتدربين بالسعر نفسه؟", da: "واش الورقات ديال المتعلمين بنفس الثمن؟" }, { fr: "Oui, 30 € HT par bulletin, quel que soit le contrat.", en: "Yes, €30 excl. VAT per payslip, whatever the contract.", ar: `نعم، ${ltr("30 €")} قبل الضريبة لكل كشف، أيًّا كان العقد.`, da: `آه، ${ltr("30 €")} بلا ضريبة على كل ورقة، كيفما كانت العقدة.` }],
      [{ fr: "Et si je n’ai qu’un salarié quelques mois par an ?", en: "What if I only have an employee a few months a year?", ar: "وماذا لو كان لدي أجير لبضعة أشهر فقط في السنة؟", da: "وإلا كان عندي خدام غير شي شهور فالعام؟" }, { fr: "Vous ne payez que les mois où un bulletin est établi.", en: "You only pay for the months when a payslip is issued.", ar: "لا تدفع إلا عن الأشهر التي يُعَدّ فيها كشف أجر.", da: "ما كتخلص غير الشهور اللي فيهم كتوجد ورقة الخلصة." }],
    ] },
];
export const offerById = (id: OfferId) => OFFERS.find((o) => o.id === id)!;
/** Le grand livre des offres : une ligne par prestation, une colonne par offre (Indépendant, TPE, TPE + Paie). */
export const OFFER_ROWS: [Tx, boolean | Tx, boolean | Tx, boolean | Tx][] = [
  [{ fr: "Tenue comptable et rapprochements bancaires", en: "Bookkeeping and bank reconciliations", ar: "مسك المحاسبة ومطابقة الحسابات البنكية", da: "مسك الحسابات والمطابقة مع البنكة" }, true, true, true],
  [{ fr: "Déclaration de résultat (2035, 2031) ou liasse fiscale", en: "Profit return (2035, 2031) or company tax return", ar: "التصريح بالنتيجة (2035، 2031) أو الإقرار الضريبي", da: "التصريح بالنتيجة (2035، 2031) ولا التصريح الضريبي" }, true, true, true],
  [{ fr: "Déclarations de TVA", en: "VAT returns", ar: "إقرارات ضريبة القيمة المضافة", da: "تصريحات الـTVA" }, { fr: "si soumis", en: "if registered", ar: "إن كنت خاضعًا", da: "إلا كنتي خاضع" }, true, true],
  [{ fr: "Bilan et comptes annuels", en: "Annual accounts", ar: "الحصيلة والحسابات السنوية", da: "الحصيلة والحسابات ديال العام" }, { fr: "au réel", en: "actual-profit basis", ar: "بالنظام الحقيقي", da: "فالنظام الحقيقي" }, true, true],
  [{ fr: "Impôt sur les sociétés", en: "Corporation tax", ar: "الضريبة على الشركات", da: "الضريبة على الشركات" }, false, true, true],
  [{ fr: "Approbation des comptes et dépôt au greffe", en: "Approval of the accounts and registry filing", ar: "المصادقة على الحسابات وإيداعها لدى كتابة الضبط", da: "المصادقة على الحسابات وإيداعها فالمحكمة" }, false, true, true],
  [{ fr: "Bulletins de paie et DSN", en: "Payslips and payroll filings", ar: "كشوف الأجور والتصريح الاجتماعي", da: "ورقات الخلصة والتصريح الاجتماعي" }, false, false, true],
  [{ fr: "Embauches, départs, attestations France Travail", en: "Hires, leavers, France Travail certificates", ar: "التوظيف والمغادرة وشهادات France Travail", da: "التشغيل، الخروج، وشواهد France Travail" }, false, false, true],
  [{ fr: "Espace client, messagerie, alertes d’échéances", en: "Client area, messaging, deadline alerts", ar: "فضاء العميل، والمراسلة، وتنبيهات الآجال", da: "الفضاء ديال الكليان، المراسلة، التنبيهات" }, true, true, true],
  [{ fr: "Rendez-vous conseil d’une heure", en: "One-hour advice meeting", ar: "موعد استشارة لمدة ساعة", da: "موعد ديال النصيحة ساعة" }, { fr: "1 par an", en: "1 a year", ar: "1 في السنة", da: "1 فالعام" }, { fr: "2 par an", en: "2 a year", ar: "2 في السنة", da: "2 فالعام" }, { fr: "2 par an", en: "2 a year", ar: "2 في السنة", da: "2 فالعام" }],
];
export const offerBySlug = (s: string) => OFFERS.find((o) => o.slug === s);

export const FEES_FAQ: [Tx, Tx][] = [
  [{ fr: "Vos prix sont-ils vraiment fixes ?", en: "Are your prices really fixed?", ar: "هل أسعاركم ثابتة فعلًا؟", da: "واش الثمن ديالكم ثابت بصح؟" }, { fr: "Oui. Le forfait est fixé pour l’exercice dans la lettre de mission. Il n’est revu qu’en cas de changement important (embauches, doublement du nombre de factures), et toujours avec votre accord écrit.", en: "Yes. The package is set for the financial year in the engagement letter. It is only reviewed if something changes significantly (new hires, twice as many invoices), and always with your written agreement.", ar: "نعم. تُحدَّد الباقة للسنة المالية في رسالة المهمة، ولا تُراجَع إلا عند تغيّر مهم (توظيفات، تضاعف عدد الفواتير)، ودائمًا بموافقتك الكتابية.", da: "آه. الباقة كتتحدد للعام كامل فرسالة المهمة. وما كتتبدلش غير إلا وقع شي تغيير كبير (شغلتي ناس، الفاكتورات تضاعفو)، ودايما بالموافقة ديالك بالكتابة." }],
  [{ fr: "Que se passe-t-il si je dépose mes pièces en retard ?", en: "What happens if I upload my documents late?", ar: "ماذا يحدث إذا أودعت وثائقي متأخرًا؟", da: "شنو كيوقع إلا عطلت فالوراق؟" }, { fr: "Nous vous relançons avant chaque échéance. Si une déclaration doit partir, nous la déposons avec les éléments disponibles et régularisons ensuite.", en: "We remind you before every deadline. If a return has to go, we file it with what we have and correct it afterwards.", ar: "نذكّرك قبل كل أجل. وإذا وجب إرسال تصريح، نودعه بالمعطيات المتوفرة ثم نسوّيه لاحقًا.", da: "كنفكروك قبل كل أجل. وإلا كان شي تصريح خاصو يمشي، كنصيفطوه بداكشي اللي عندنا ومن بعد كنصلحوه." }],
  [{ fr: "Comment sont facturés vos honoraires ?", en: "How are your fees billed?", ar: "كيف تُفوتَر أتعابكم؟", da: "كيفاش كتخلصو الأتعاب ديالكم؟" }, { fr: "Par prélèvement mensuel, le 5 de chaque mois. Les rendez-vous conseil sont inclus pour les clients ; seules les missions exceptionnelles font l’objet d’un devis séparé.", en: "By direct debit on the 5th of each month. Advice meetings are included for clients; only one-off assignments are quoted separately.", ar: "باقتطاع شهري يوم 5 من كل شهر. مواعيد الاستشارة مشمولة للعملاء، ولا يخضع لعرض سعر منفصل إلا المهام الاستثنائية.", da: "كيتقطعو من الحساب نهار 5 فكل شهر. مواعيد النصيحة داخلة للكليان؛ غير المهام الاستثنائية اللي عندها دوفي بوحدها." }],
  [{ fr: "Travaillez-vous avec des clients hors de Lyon ?", en: "Do you work with clients outside Lyon?", ar: "هل تعملون مع عملاء خارج ليون؟", da: "واش كتخدمو مع كليان برا ليون؟" }, { fr: "Oui, un tiers de nos clients sont ailleurs en France. Tout se fait par l’espace client et en visio.", en: "Yes, a third of our clients are elsewhere in France. Everything is done through the client area and by video call.", ar: "نعم، ثلث عملائنا في مدن أخرى بفرنسا. يتم كل شيء عبر فضاء العميل وبالفيديو.", da: "آه، تلت الكليان ديالنا فمدن أخرى ففرنسا. كلشي كيدوز من الفضاء ديال الكليان وبالفيديو." }],
  [{ fr: "Quel logiciel dois-je utiliser ?", en: "Which software should I use?", ar: "ما البرنامج الذي يجب أن أستعمله؟", da: "أشمن لوجيسيال خاصني نخدم بيه؟" }, { fr: "Aucun n’est imposé. Nous récupérons vos relevés bancaires automatiquement et reprenons les exports de votre logiciel de facturation.", en: "None is imposed. We fetch your bank statements automatically and take the exports from your invoicing software.", ar: "لا نفرض أي برنامج. نسترجع كشوفك البنكية تلقائيًا ونعتمد ملفات التصدير من برنامج الفوترة لديك.", da: "حتى واحد ما مفروض. كنجيبو الكشوفات ديال البنكة أوتوماتيكيا وكناخدو الملفات اللي كيخرج اللوجيسيال ديال الفاكتورات ديالك." }],
];
export const MICRO_FAQ = (f: Fx): [string, string] => [
  f.t({ fr: "Et si je suis en micro-entreprise ?", en: "And if I’m a micro-enterprise?", ar: "وماذا لو كنت مقاولًا ذاتيًا؟", da: "وإلا كنت مقاول ذاتي؟" }),
  f.t({
    fr: `Notre formule à 39 € HT par mois couvre les déclarations URSSAF, le livre des recettes et le suivi des seuils (${f.eur(MICRO_LIMITS.services)} pour les services, ${f.eur(MICRO_LIMITS.vente)} pour la vente).`,
    en: `Our €39 excl. VAT a month plan covers URSSAF returns, the sales ledger and tracking the thresholds (${f.eur(MICRO_LIMITS.services)} for services, ${f.eur(MICRO_LIMITS.vente)} for sales).`,
    ar: `صيغتنا بـ${f.eur(39)} قبل الضريبة شهريًا تشمل تصريحات URSSAF، وسجل المداخيل، ومتابعة السقوف (${f.eur(MICRO_LIMITS.services)} للخدمات، و${f.eur(MICRO_LIMITS.vente)} للبيع).`,
    da: `الصيغة ديالنا ب${f.eur(39)} بلا ضريبة فالشهر فيها التصريحات عند URSSAF، كناش المداخيل وتتبع السقف (${f.eur(MICRO_LIMITS.services)} للخدمات، و${f.eur(MICRO_LIMITS.vente)} للبيع).`,
  }),
];

/* ---------- calendrier fiscal ---------- */
export type Forme = "micro" | "ei" | "societe";
export type TvaRegime = "mensuelle" | "trimestrielle" | "annuelle" | "franchise";
export type Profile = { forme: Forme; tva: TvaRegime; tvaDay: number; salaries: number; closing: string; microPeriod: "mensuelle" | "trimestrielle" };
export type Tag = "TVA" | "Impôts" | "Social" | "Juridique" | "URSSAF" | "Réforme";
export const TAG_LABEL: Record<Tag, Tx> = {
  TVA: { fr: "TVA", en: "VAT", ar: "القيمة المضافة", da: "TVA" },
  Impôts: { fr: "Impôts", en: "Tax", ar: "الضرائب", da: "الضرائب" },
  Social: { fr: "Social", en: "Payroll", ar: "اجتماعي", da: "اجتماعي" },
  Juridique: { fr: "Juridique", en: "Legal", ar: "قانوني", da: "قانوني" },
  URSSAF: { fr: "URSSAF", en: "URSSAF", ar: "URSSAF", da: "URSSAF" },
  Réforme: { fr: "Réforme", en: "Reform", ar: "إصلاح", da: "إصلاح" },
};
export type Deadline = { key: string; date: string; tag: Tag; label: string; detail: string; period?: string };
export const DEFAULT_PROFILE: Profile = { forme: "societe", tva: "mensuelle", tvaDay: 19, salaries: 2, closing: "12-31", microPeriod: "trimestrielle" };
export const TVA_DAYS = [15, 16, 17, 18, 19, 20, 21, 22, 23, 24];
export const CLOSINGS = ["12-31", "03-31", "06-30", "09-30"];

/** Date limite des déclarations annuelles pour un exercice clos le 31 décembre : deuxième jour ouvré après le 1er mai, plus 15 jours en ligne. */
export function midMay(y: number) {
  let d = `${y}-05-01`, n = 0;
  while (n < 2) { d = addDays(d, 1); if (isWorkingDay(d)) n++; }
  d = addDays(d, 15);
  while (!isWorkingDay(d)) d = addDays(d, 1);
  return d;
}
const quarterOf = (m: number, y: number) => (m === 1 ? { q: 4, qy: y - 1 } : { q: (m - 1) / 3, qy: y });
const ORD: Record<Lang, (q: number) => string> = {
  fr: (q) => (q === 1 ? "1er" : `${q}e`),
  en: (q) => ["1st", "2nd", "3rd", "4th"][q - 1],
  ar: (q) => ["الأول", "الثاني", "الثالث", "الرابع"][q - 1],
  da: (q) => ["اللول", "التاني", "التالت", "الرابع"][q - 1],
};

/** Les échéances fiscales et sociales d'un profil entre deux dates, dans la langue de la page. */
export function deadlines(p: Profile, from: string, to: string, l: Lang = "fr"): Deadline[] {
  const f = fx(l);
  const T = f.t;
  const ord = ORD[l];
  const out: Deadline[] = [];
  // Une échéance fiscale ou sociale qui tombe un samedi, un dimanche ou un jour férié est reportée au premier jour ouvré suivant.
  const push = (x: Deadline) => {
    const d = x.tag === "Juridique" || x.tag === "Réforme" || isWorkingDay(x.date) ? x : { ...x, date: nextWorkingDay(x.date) };
    if (d.date >= from && d.date <= to && !out.some((y) => y.key === d.key)) out.push(d);
  };
  const of = (m: string) => T({ fr: de(f.monthName(m)), en: f.monthName(m), ar: f.monthName(m), da: f.monthName(m) });
  const URSSAF_DETAIL: Tx = { fr: "Déclaration et paiement des cotisations sociales sur le site de l’URSSAF.", en: "Declare and pay social contributions on the URSSAF website.", ar: "التصريح بالاشتراكات الاجتماعية وأداؤها على موقع URSSAF.", da: "التصريح بالاشتراكات الاجتماعية وخلاصها فالموقع ديال URSSAF." };
  const [cm, cd] = p.closing.split("-").map(Number);
  for (let cur = addMonths(ym(from), -1), k = 0; cur <= ym(to) && k < 40; cur = addMonths(cur, 1), k++) {
    const [y, m] = cur.split("-").map(Number);
    const prev = addMonths(cur, -1);
    const day = (d: number) => `${cur}-${pad(d)}`;
    if (p.tva === "mensuelle") push({ key: `tva-${prev}`, period: prev, date: day(p.tvaDay), tag: "TVA",
      label: T({ fr: `TVA ${of(prev)} (CA3)`, en: `${of(prev)} VAT (CA3)`, ar: `ضريبة القيمة المضافة لشهر ${of(prev)} (CA3)`, da: `الـTVA ديال ${of(prev)} (CA3)` }),
      detail: T({ fr: "Déclaration et paiement en ligne de la TVA du mois précédent.", en: "Online return and payment of the previous month’s VAT.", ar: "التصريح بضريبة الشهر السابق وأداؤها إلكترونيًا.", da: "التصريح بالـTVA ديال الشهر اللي فات وخلاصها أونلاين." }) });
    if (p.tva === "trimestrielle" && [1, 4, 7, 10].includes(m)) { const { q, qy } = quarterOf(m, y); push({ key: `tva-${qy}-T${q}`, date: day(p.tvaDay), tag: "TVA",
      label: T({ fr: `TVA du ${ord(q)} trimestre ${qy} (CA3)`, en: `VAT for Q${q} ${qy} (CA3)`, ar: `ضريبة القيمة المضافة للربع ${ord(q)} من ${qy} (CA3)`, da: `الـTVA ديال الربع ${ord(q)} ديال ${qy} (CA3)` }),
      detail: T({ fr: "Déclaration trimestrielle, possible lorsque la TVA due sur l’année est inférieure à 4 000 €.", en: "Quarterly return, allowed when the VAT due for the year is under €4,000.", ar: `تصريح فصلي، ممكن حين تقل الضريبة المستحقة عن السنة عن ${ltr("4,000 €")}.`, da: `تصريح كل تلت شهور، كيتسمح بيه إلا كانت الـTVA ديال العام أقل من ${ltr("4,000 €")}.` }) }); }
    if (p.tva === "annuelle" && m === 7) push({ key: `tva-ac-${y}-07`, date: day(p.tvaDay), tag: "TVA",
      label: T({ fr: "Acompte de TVA de juillet", en: "July VAT instalment", ar: "الدفعة المسبقة لضريبة القيمة المضافة لشهر يوليوز", da: "التسبيق ديال الـTVA ديال يوليوز" }),
      detail: T({ fr: "55 % de la TVA due au titre de l’exercice précédent (régime simplifié).", en: "55% of the VAT due for the previous year (simplified scheme).", ar: "‏55% من الضريبة المستحقة عن السنة المالية السابقة (النظام المبسط).", da: "‏55% من الـTVA ديال العام اللي فات (النظام المبسط)." }) });
    if (p.tva === "annuelle" && m === 12) push({ key: `tva-ac-${y}-12`, date: day(p.tvaDay), tag: "TVA",
      label: T({ fr: "Acompte de TVA de décembre", en: "December VAT instalment", ar: "الدفعة المسبقة لضريبة القيمة المضافة لشهر دجنبر", da: "التسبيق ديال الـTVA ديال دجنبر" }),
      detail: T({ fr: "40 % de la TVA due au titre de l’exercice précédent (régime simplifié).", en: "40% of the VAT due for the previous year (simplified scheme).", ar: "‏40% من الضريبة المستحقة عن السنة المالية السابقة (النظام المبسط).", da: "‏40% من الـTVA ديال العام اللي فات (النظام المبسط)." }) });
    if (p.salaries > 0) push({ key: `dsn-${prev}`, period: prev, date: day(15), tag: "Social",
      label: T({ fr: `DSN et cotisations ${of(prev)}`, en: `${of(prev)} payroll filing (DSN) and contributions`, ar: `التصريح الاجتماعي واشتراكات شهر ${of(prev)}`, da: `التصريح الاجتماعي والاشتراكات ديال ${of(prev)}` }),
      detail: T({ fr: "Déclaration sociale nominative mensuelle (entreprises de moins de 50 salariés).", en: "Monthly payroll declaration (DSN) for companies with fewer than 50 employees.", ar: "التصريح الاجتماعي الاسمي الشهري (للمقاولات التي تشغّل أقل من 50 أجيرًا).", da: "التصريح الاجتماعي ديال كل شهر (للشركات اللي فيها أقل من 50 خدام)." }) });
    if (p.forme === "micro") {
      if (p.microPeriod === "mensuelle") push({ key: `urssaf-${prev}`, date: lastDay(cur), tag: "URSSAF",
        label: T({ fr: `Chiffre d’affaires ${of(prev)} à déclarer`, en: `Declare ${of(prev)} revenue`, ar: `التصريح برقم معاملات شهر ${of(prev)}`, da: `صرّح برقم المعاملات ديال ${of(prev)}` }), detail: T(URSSAF_DETAIL) });
      else if ([1, 4, 7, 10].includes(m)) { const { q, qy } = quarterOf(m, y); push({ key: `urssaf-${qy}-T${q}`, date: lastDay(cur), tag: "URSSAF",
        label: T({ fr: `Chiffre d’affaires du ${ord(q)} trimestre ${qy} à déclarer`, en: `Declare Q${q} ${qy} revenue`, ar: `التصريح برقم معاملات الربع ${ord(q)} من ${qy}`, da: `صرّح برقم المعاملات ديال الربع ${ord(q)} ديال ${qy}` }), detail: T(URSSAF_DETAIL) }); }
    }
    if (m === 12) push({ key: `cfe-${y}`, date: day(15), tag: "Impôts",
      label: T({ fr: "Cotisation foncière des entreprises (CFE)", en: "Business property tax (CFE)", ar: "الضريبة العقارية على المقاولات (CFE)", da: "الضريبة العقارية ديال الشركات (CFE)" }),
      detail: T({ fr: "Avis à consulter dans votre espace professionnel. Pas de CFE l’année de la création.", en: "The notice is in your online business tax account. No CFE in the year the business is created.", ar: "الإشعار متاح في فضائك المهني. لا تُستحق هذه الضريبة في سنة التأسيس.", da: "الإشعار كاين فالفضاء المهني ديالك. ما كايناش CFE فالعام اللي تسسات فيه الشركة." }) });
    if (p.forme === "societe") {
      const into = ((m - (cm % 12) - 1 + 12) % 12) + 1;
      if ([3, 6, 9, 12].includes(into)) push({ key: `is-${cur}`, date: day(15), tag: "Impôts",
        label: T({ fr: `Acompte d’impôt sur les sociétés (${into / 3}/4)`, en: `Corporation tax instalment (${into / 3}/4)`, ar: `دفعة مسبقة من الضريبة على الشركات (${ltr(`${into / 3}/4`)})`, da: `تسبيق ديال الضريبة على الشركات (${ltr(`${into / 3}/4`)})` }),
        detail: T({ fr: "Dû lorsque l’impôt de l’exercice précédent dépasse 3 000 €.", en: "Due when the previous year’s tax exceeds €3,000.", ar: `يُستحق حين تتجاوز ضريبة السنة السابقة ${ltr("3,000 €")}.`, da: `كيتخلص إلا كانت الضريبة ديال العام اللي فات كتفوت ${ltr("3,000 €")}.` }) });
    }
  }
  const fy = Number(from.slice(0, 4)), ty = Number(to.slice(0, 4));
  for (let y = fy - 1; y <= ty; y++) {
    const close = `${y}-${pad(cm)}-${pad(cd)}`;
    const dec = p.closing === "12-31";
    const in3 = lastDay(addMonths(ym(close), 3));
    const ex = dec ? String(y) : T({ fr: `clos le ${f.fmt(close)}`, en: `ending ${f.fmt(close)}`, ar: `المنتهية في ${f.fmt(close)}`, da: `اللي تسد ف ${f.fmt(close)}` });
    if (p.forme === "societe") {
      push({ key: `liasse-${y}`, date: dec ? midMay(y + 1) : in3, tag: "Impôts",
        label: T({ fr: `Liasse fiscale de l’exercice ${ex}`, en: `Company tax return for the year ${ex}`, ar: `الإقرار الضريبي للسنة المالية ${ex}`, da: `التصريح الضريبي ديال العام المالي ${ex}` }),
        detail: T({ fr: "Bilan, compte de résultat et déclaration de résultat (2065), télétransmis par le cabinet.", en: "Balance sheet, profit and loss and profit return (2065), filed online by the firm.", ar: "الميزانية، وحساب النتائج، والتصريح بالنتيجة (2065)، يرسلها المكتب إلكترونيًا.", da: "الميزانية، حساب النتيجة والتصريح بالنتيجة (2065)، المكتب كيصيفطهم أونلاين." }) });
      push({ key: `is-solde-${y}`, date: dec ? `${y + 1}-05-15` : `${addMonths(ym(close), 4)}-15`, tag: "Impôts",
        label: T({ fr: "Solde de l’impôt sur les sociétés", en: "Corporation tax balance", ar: "رصيد الضريبة على الشركات", da: "الباقي ديال الضريبة على الشركات" }),
        detail: T({ fr: "Relevé de solde (2572) et paiement du reliquat d’impôt.", en: "Balance statement (2572) and payment of the remaining tax.", ar: "كشف الرصيد (2572) وأداء ما تبقى من الضريبة.", da: "كشف الباقي (2572) وخلاص داكشي اللي بقا من الضريبة." }) });
      push({ key: `ag-${y}`, date: lastDay(addMonths(ym(close), 6)), tag: "Juridique",
        label: T({ fr: "Approbation des comptes", en: "Approval of the accounts", ar: "المصادقة على الحسابات", da: "المصادقة على الحسابات" }),
        detail: T({ fr: "Assemblée générale dans les six mois qui suivent la clôture.", en: "General meeting within six months of the year-end.", ar: "جمع عام خلال الأشهر الستة التي تلي الإقفال.", da: "جمع عام فالستة د الشهور اللي من بعد الإغلاق." }) });
      push({ key: `greffe-${y}`, date: lastDay(addMonths(ym(close), 8)), tag: "Juridique",
        label: T({ fr: "Dépôt des comptes au greffe", en: "Filing the accounts at the registry", ar: "إيداع الحسابات لدى كتابة الضبط", da: "إيداع الحسابات فالمحكمة التجارية" }),
        detail: T({ fr: "Un mois après l’approbation, deux mois en cas de dépôt en ligne.", en: "One month after approval, two months when filed online.", ar: "بعد شهر من المصادقة، أو شهرين في حال الإيداع الإلكتروني.", da: "شهر من بعد المصادقة، ولا جوج شهور إلا تحطو أونلاين." }) });
    }
    if (p.forme === "ei") push({ key: `res-${y}`, date: dec ? midMay(y + 1) : in3, tag: "Impôts",
      label: T({ fr: `Déclaration de résultat ${y} (2031 ou 2035)`, en: `${y} profit return (2031 or 2035)`, ar: `التصريح بنتيجة ${y} (2031 أو 2035)`, da: `التصريح بالنتيجة ديال ${y} (2031 ولا 2035)` }),
      detail: T({ fr: "Déclaration professionnelle télétransmise par le cabinet ; elle alimente votre déclaration de revenus.", en: "Business return filed online by the firm; it feeds into your personal tax return.", ar: "تصريح مهني يرسله المكتب إلكترونيًا، وتُبنى عليه تصريحاتك بالدخل.", da: "تصريح مهني كيصيفطو المكتب أونلاين، ومنو كيتعمر التصريح بالمدخول ديالك." }) });
    if (p.tva === "annuelle") push({ key: `ca12-${y}`, date: dec ? midMay(y + 1) : in3, tag: "TVA",
      label: T({ fr: "Déclaration annuelle de TVA (CA12)", en: "Annual VAT return (CA12)", ar: "التصريح السنوي بضريبة القيمة المضافة (CA12)", da: "التصريح السنوي بالـTVA (CA12)" }),
      detail: T({ fr: "Régularisation de la TVA de l’exercice, déduction faite des acomptes versés.", en: "Settles the year’s VAT, less the instalments already paid.", ar: "تسوية ضريبة السنة المالية بعد خصم الدفعات المسبقة المؤداة.", da: "تسوية الـTVA ديال العام، من بعد ما ينقص داكشي اللي تسبق." }) });
  }
  push({ key: "efacture-2027", date: "2027-09-01", tag: "Réforme",
    label: T({ fr: "Facturation électronique : émission obligatoire", en: "E-invoicing: issuing becomes compulsory", ar: "الفوترة الإلكترونية: الإصدار يصبح إلزاميًا", da: "الفاكتورة الإلكترونية: الإصدار كيولي واجب" }),
    detail: T({ fr: "Pour les PME et les micro-entreprises, en même temps que le e-reporting.", en: "For SMEs and micro-enterprises, together with e-reporting.", ar: "بالنسبة للمقاولات الصغرى والمتوسطة والمقاولات الذاتية، بالتزامن مع التصريح الإلكتروني بالمعاملات.", da: "للشركات الصغيرة والمتوسطة والمقاولين الذاتيين، مع الـe-reporting فنفس الوقت." }) });
  return out.sort((a, b) => a.date.localeCompare(b.date) || a.key.localeCompare(b.key));
}

/** Profil type par statut, pour la frise des quatre-vingt-dix prochains jours (accueil). */
export const STATUT_PROFILES: Record<StatutId, { profile: Profile; note: Tx }> = {
  micro: { profile: { forme: "micro", tva: "franchise", tvaDay: 19, salaries: 0, closing: "12-31", microPeriod: "trimestrielle" }, note: { fr: "Micro-entreprise en franchise de TVA, déclaration URSSAF trimestrielle.", en: "Micro-enterprise exempt from VAT, quarterly URSSAF return.", ar: "مقاولة ذاتية معفاة من ضريبة القيمة المضافة، وتصريح فصلي لدى URSSAF.", da: "مقاول ذاتي معفي من الـTVA، وتصريح كل تلت شهور عند URSSAF." } },
  ei: { profile: { forme: "ei", tva: "annuelle", tvaDay: 19, salaries: 0, closing: "12-31", microPeriod: "trimestrielle" }, note: { fr: "Entreprise individuelle au réel, régime simplifié de TVA, sans salarié.", en: "Sole trader on the actual-profit basis, simplified VAT scheme, no employees.", ar: "مقاولة فردية بالنظام الحقيقي، نظام مبسط لضريبة القيمة المضافة، دون أجراء.", da: "شركة فردية فالنظام الحقيقي، النظام المبسط ديال الـTVA، بلا خدامة." } },
  eurl: { profile: { forme: "societe", tva: "mensuelle", tvaDay: 19, salaries: 0, closing: "12-31", microPeriod: "trimestrielle" }, note: { fr: "Société à l’impôt sur les sociétés, TVA mensuelle, gérant majoritaire sans salarié.", en: "Company paying corporation tax, monthly VAT, majority manager with no employees.", ar: "شركة خاضعة للضريبة على الشركات، ضريبة قيمة مضافة شهرية، ومسيّر أغلبي دون أجراء.", da: "شركة كتخلص الضريبة على الشركات، الـTVA كل شهر، والمسيّر عندو الأغلبية وبلا خدامة." } },
  sas: { profile: { forme: "societe", tva: "mensuelle", tvaDay: 19, salaries: 1, closing: "12-31", microPeriod: "trimestrielle" }, note: { fr: "Société à l’impôt sur les sociétés, TVA mensuelle, président rémunéré : une DSN chaque mois.", en: "Company paying corporation tax, monthly VAT, salaried president: a payroll filing every month.", ar: "شركة خاضعة للضريبة على الشركات، ضريبة قيمة مضافة شهرية، ورئيس يتقاضى أجرًا: تصريح اجتماعي كل شهر.", da: "شركة كتخلص الضريبة على الشركات، الـTVA كل شهر، والرئيس كيتخلص: تصريح اجتماعي كل شهر." } },
};

/** Les quatre-vingt-dix premiers jours d'un nouveau dossier. `from` et `to` sont des jours après le premier échange. */
export const FIRST_DAYS: { from: number; to?: number; when: Tx; title: Tx; text: Tx; proof: Tx }[] = [
  { from: 0, when: { fr: "Jour 1", en: "Day 1", ar: "اليوم 1", da: "النهار 1" }, title: { fr: "Le premier échange", en: "The first conversation", ar: "اللقاء الأول", da: "أول لقاء" }, text: { fr: "Trente minutes, au cabinet ou en visio. Vous parlez de votre activité, nous annonçons un prix.", en: "Thirty minutes, at the office or by video. You tell us about your business, we give you a price.", ar: "ثلاثون دقيقة في المكتب أو بالفيديو. تحدّثنا عن نشاطك، ونعلن لك السعر.", da: "تلاتين دقيقة فالمكتب ولا بالفيديو. كتهضر لينا على الخدمة ديالك، وحنا كنقولو ليك الثمن." }, proof: { fr: "Vous repartez avec un devis écrit.", en: "You leave with a written quote.", ar: "تغادر ومعك عرض سعر مكتوب.", da: "كتخرج وفيدك دوفي مكتوب." } },
  { from: 3, when: { fr: "Jour 3", en: "Day 3", ar: "اليوم 3", da: "النهار 3" }, title: { fr: "La lettre de mission", en: "The engagement letter", ar: "رسالة المهمة", da: "رسالة المهمة" }, text: { fr: "Elle fixe ce que nous faisons, le forfait de l’exercice et le nom de votre interlocuteur.", en: "It sets out what we do, the package for the year and the name of your contact.", ar: "تحدد ما سنقوم به، وباقة السنة المالية، واسم محاورك.", da: "فيها شنو غادي نديرو، الباقة ديال العام، والسمية ديال اللي غادي يتبع الملف ديالك." }, proof: { fr: "Signature en ligne, dix minutes.", en: "Signed online, in ten minutes.", ar: "توقيع إلكتروني في عشر دقائق.", da: "كتسنيها أونلاين، عشر دقايق." } },
  { from: 4, to: 30, when: { fr: "Jours 4 à 30", en: "Days 4 to 30", ar: "من اليوم 4 إلى 30", da: "من النهار 4 حتى ل 30" }, title: { fr: "La reprise du dossier", en: "Taking over your file", ar: "تسلّم الملف", da: "كنشدو الملف" }, text: { fr: "Nous écrivons à votre ancien cabinet, récupérons le fichier des écritures et branchons vos relevés bancaires.", en: "We write to your previous firm, collect the ledger file and connect your bank feeds.", ar: "نراسل مكتبك السابق، ونسترجع ملف القيود، ونربط كشوفك البنكية.", da: "كنكتبو للمكتب القديم ديالك، كنجيبو الملف ديال القيود، وكنربطو الكشوفات ديال البنكة." }, proof: { fr: "Vous n’avez rien à ressaisir.", en: "You don’t have to re-enter anything.", ar: "لا شيء عليك إعادة إدخاله.", da: "ما عندك حتى حاجة تعاود تكتبها." } },
  { from: 60, when: { fr: "Jour 60", en: "Day 60", ar: "اليوم 60", da: "النهار 60" }, title: { fr: "Le premier tableau de bord", en: "The first dashboard", ar: "أول لوحة قيادة", da: "أول تابلو" }, text: { fr: "Chiffre d’affaires, marge, trésorerie et TVA à prévoir, sur une page, commentés par votre interlocuteur.", en: "Revenue, margin, cash and upcoming VAT on one page, with comments from your contact.", ar: "رقم المعاملات، والهامش، والخزينة، والضريبة المرتقبة، في صفحة واحدة، مع تعليق من محاورك.", da: "رقم المعاملات، الربح، الفلوس اللي فالصندوق والـTVA اللي جاية، فصفحة وحدة، ومعاها تعليق من اللي متبع الملف ديالك." }, proof: { fr: "Puis le 10 de chaque mois.", en: "Then on the 10th of every month.", ar: "ثم يوم 10 من كل شهر.", da: "ومن بعد نهار 10 فكل شهر." } },
];
export const FIRST_DAYS_MARKS: [number, Tx][] = [
  [15, { fr: "Relevés bancaires connectés", en: "Bank feeds connected", ar: "ربط الكشوف البنكية", da: "الكشوفات ديال البنكة مربوطين" }],
  [45, { fr: "Première TVA validée ensemble", en: "First VAT return approved together", ar: "أول تصريح ضريبي نصادق عليه معًا", da: "أول TVA صادقنا عليها جميع" }],
  [90, { fr: "Point d’étape avec l’expert", en: "Progress review with the accountant", ar: "جلسة تقييم مع الخبير", da: "نقطة مع الخبير" }],
];

function icsDate(s: string) { return s.replaceAll("-", ""); }
function icsEscape(s: string) { return s.replace(/[⁦-⁩]/g, "").replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n"); }
/** Fichier .ics (RFC 5545) : événements sur la journée ou à heure fixe, avec rappel. */
export function ics(events: { uid: string; date: string; time?: string; mins?: number; title: string; detail: string; location?: string; alarmDays?: number }[]) {
  const stamp = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Cabinet Moreau//FR", "CALSCALE:GREGORIAN"];
  for (const e of events) {
    lines.push("BEGIN:VEVENT", `UID:${e.uid}@cabinet-moreau`, `DTSTAMP:${stamp}`);
    if (e.time) {
      const end = plus(e.time, e.mins ?? 30);
      lines.push(`DTSTART;TZID=Europe/Paris:${icsDate(e.date)}T${e.time.replace(":", "")}00`, `DTEND;TZID=Europe/Paris:${icsDate(e.date)}T${end.replace(":", "")}00`);
    } else {
      lines.push(`DTSTART;VALUE=DATE:${icsDate(e.date)}`, `DTEND;VALUE=DATE:${icsDate(addDays(e.date, 1))}`);
    }
    lines.push(`SUMMARY:${icsEscape(e.title)}`, `DESCRIPTION:${icsEscape(e.detail)}`);
    if (e.location) lines.push(`LOCATION:${icsEscape(e.location)}`);
    lines.push("BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${icsEscape(e.title)}`, `TRIGGER:-P${e.alarmDays ?? 3}D`, "END:VALARM", "END:VEVENT");
  }
  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}

/* ---------- rendez-vous ---------- */
export type RdvTypeId = "decouverte" | "creation" | "conseil";
const FREE: Tx = { fr: "Offert", en: "Free", ar: "مجاني", da: "فابور" };
export const RDV_TYPES: { id: RdvTypeId; label: Tx; mins: number; price: Tx; desc: Tx; bring: Tx[] }[] = [
  { id: "decouverte", mins: 30, price: FREE, label: { fr: "Premier échange", en: "First conversation", ar: "اللقاء الأول", da: "أول لقاء" },
    desc: { fr: "Vous présentez votre activité ; nous vous disons ce que nous pouvons faire pour vous et à quel prix.", en: "You tell us about your business; we tell you what we can do for you and at what price.", ar: "تعرّفنا بنشاطك، ونخبرك بما يمكننا فعله لك وبأي سعر.", da: "كتعرفنا بالخدمة ديالك، وحنا كنقولو ليك شنو نقدرو نديرو ليك وبشحال." },
    bring: [
      { fr: "Votre dernier bilan ou vos derniers chiffres d’affaires", en: "Your latest accounts or recent revenue figures", ar: "آخر حصيلة لديك أو آخر أرقام معاملاتك", da: "آخر حصيلة عندك ولا آخر أرقام المعاملات" },
      { fr: "Le nom de votre logiciel de facturation, si vous en avez un", en: "The name of your invoicing software, if you use one", ar: "اسم برنامج الفوترة لديك، إن وُجد", da: "السمية ديال اللوجيسيال ديال الفاكتورات، إلا كان عندك" },
      { fr: "Vos questions, même vagues", en: "Your questions, however vague", ar: "أسئلتك، ولو كانت عامة", da: "السوالات ديالك، واخا يكونو مازال ماشي واضحين" },
    ] },
  { id: "creation", mins: 45, price: FREE, label: { fr: "Projet de création", en: "Starting a business", ar: "مشروع تأسيس", da: "مشروع تأسيس" },
    desc: { fr: "Statut, rémunération, prévisionnel : on pose les bases avant d’immatriculer.", en: "Legal form, pay, forecast: we lay the groundwork before you register.", ar: "الشكل القانوني، والأجر، والتوقعات: نضع الأسس قبل التسجيل.", da: "الشكل القانوني، الخلصة، التوقعات: كنحطو الأساس قبل التسجيل." },
    bring: [
      { fr: "Une idée du chiffre d’affaires et des charges de la première année", en: "A rough idea of first-year revenue and costs", ar: "فكرة عن رقم المعاملات والتكاليف في السنة الأولى", da: "فكرة على رقم المعاملات والمصاريف ديال العام اللول" },
      { fr: "Les éventuels associés et leurs apports", en: "Any partners and what they are putting in", ar: "الشركاء المحتملون ومساهماتهم", da: "الشركاء إلا كانو، وشنو غادي يدخل كل واحد" },
      { fr: "Votre situation actuelle : salarié, demandeur d’emploi, étudiant…", en: "Your current situation: employed, job-seeking, studying…", ar: "وضعك الحالي: أجير، باحث عن عمل، طالب…", da: "الوضعية ديالك دابا: خدام، كتقلب على خدمة، طالب…" },
    ] },
  { id: "conseil", mins: 60, price: { fr: "120 € HT · inclus pour nos clients", en: "€120 excl. VAT · included for clients", ar: `${ltr("120 €")} قبل الضريبة · مجاني لعملائنا`, da: `${ltr("120 €")} بلا ضريبة · فابور للكليان ديالنا` },
    label: { fr: "Rendez-vous conseil", en: "Advice meeting", ar: "موعد استشارة", da: "موعد ديال النصيحة" },
    desc: { fr: "Rémunération du dirigeant, investissement, embauche, cession : une heure avec un expert-comptable.", en: "Paying yourself, investing, hiring, selling up: an hour with a chartered accountant.", ar: "أجر المسيّر، والاستثمار، والتوظيف، والتفويت: ساعة مع خبير محاسب.", da: "الخلصة ديال مول الشركة، الاستثمار، التشغيل، البيع: ساعة مع خبير فالمحاسبة." },
    bring: [
      { fr: "Vos derniers comptes annuels", en: "Your latest annual accounts", ar: "آخر حساباتك السنوية", da: "آخر الحسابات السنوية ديالك" },
      { fr: "Les documents liés à votre question (devis, offre de prêt, projet de contrat)", en: "Documents relating to your question (quote, loan offer, draft contract)", ar: "الوثائق المتعلقة بسؤالك (عرض سعر، عرض قرض، مشروع عقد)", da: "الوراق اللي عندهم علاقة بالسؤال ديالك (دوفي، عرض ديال الكريدي، مشروع عقدة)" },
    ] },
];
export const rdvType = (id: string) => RDV_TYPES.find((t) => t.id === id) ?? RDV_TYPES[0];
export type FormatId = "cabinet" | "visio" | "tel";
export const FORMATS: { id: FormatId; label: Tx; detail: Tx }[] = [
  { id: "cabinet", label: { fr: "Au cabinet", en: "At the office", ar: "في المكتب", da: "فالمكتب" }, detail: { fr: ADDRESS, en: ADDRESS, ar: ltr(ADDRESS), da: ltr(ADDRESS) } },
  { id: "visio", label: { fr: "En visio", en: "Video call", ar: "بالفيديو", da: "بالفيديو" }, detail: { fr: "Lien envoyé par e-mail la veille", en: "Link sent by email the day before", ar: "يُرسل الرابط بالبريد الإلكتروني في اليوم السابق", da: "الرابط كيوصلك فالإيميل نهار قبل" } },
  { id: "tel", label: { fr: "Par téléphone", en: "By phone", ar: "بالهاتف", da: "فالتيليفون" }, detail: { fr: "Nous vous appelons à l’heure dite", en: "We call you at the agreed time", ar: "نتصل بك في الموعد المحدد", da: "كنعيطو ليك فالوقت اللي تافقنا عليه" } },
];
export const formatById = (id: string) => FORMATS.find((f) => f.id === id) ?? FORMATS[0];
export const RDV_TIMES = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00"];
export type Rdv = { ref: string; type: RdvTypeId; format: FormatId; date: string; time: string; who: MemberId; name: string; email: string; phone: string; company: string; note: string; devis?: string; status: "confirmé" | "annulé"; createdAt: number };

/** Créneaux libres d'une journée, pour une durée donnée, avec l'expert disponible. */
export function rdvSlots(date: string, mins: number, who: MemberId | "any", taken: Rdv[] = []) {
  if (!isWorkingDay(date)) return [];
  const friday = weekday(date) === 4;
  const experts: MemberId[] = who === "any" ? ["helene", "karim"] : [who];
  const blocks = Math.ceil(mins / 30);
  return RDV_TIMES.flatMap((t) => {
    const need = Array.from({ length: blocks }, (_, i) => plus(t, i * 30));
    const end = plus(t, mins);
    if ((t < "12:30" && end > "12:30") || end > (friday ? "17:00" : "17:30")) return [];
    const ok = experts.find((w) => need.every((x) => hash(`${date}${x}${w}`) > 0.4) && !taken.some((r) => r.status === "confirmé" && r.date === date && r.who === w && r.time < end && plus(r.time, rdvType(r.type).mins) > t));
    return ok ? [{ time: t, who: ok }] : [];
  });
}

/* ---------- devis ---------- */
export type Devis = { ref: string; at: string; name: string; email: string; company: string; q: Quote; monthly: number };

/* ---------- espace client ---------- */
export type Slot = { id: string; label: Tx; hint: Tx; optional: boolean };
export const PIECES: Slot[] = [
  { id: "releves", optional: false, label: { fr: "Relevés bancaires", en: "Bank statements", ar: "الكشوف البنكية", da: "الكشوفات ديال البنكة" }, hint: { fr: "Tous vos comptes professionnels, en PDF.", en: "All your business accounts, as PDFs.", ar: "كل حساباتك المهنية، بصيغة PDF.", da: "جميع الحسابات المهنية ديالك، ب PDF." } },
  { id: "achats", optional: false, label: { fr: "Factures d’achat", en: "Purchase invoices", ar: "فواتير الشراء", da: "فاكتورات الشرا" }, hint: { fr: "Fournisseurs, abonnements, sous-traitance.", en: "Suppliers, subscriptions, subcontractors.", ar: "الموردون، والاشتراكات، والمناولة.", da: "الموردين، الأبونمونات، والسوترايتونس." } },
  { id: "ventes", optional: false, label: { fr: "Factures de vente", en: "Sales invoices", ar: "فواتير البيع", da: "فاكتورات البيع" }, hint: { fr: "Toutes les factures émises dans le mois.", en: "Every invoice issued during the month.", ar: "كل الفواتير الصادرة خلال الشهر.", da: "كاع الفاكتورات اللي خرجتي فالشهر." } },
  { id: "frais", optional: true, label: { fr: "Notes de frais", en: "Expense claims", ar: "بيانات المصاريف", da: "المصاريف" }, hint: { fr: "Repas, péages, carburant, petits achats.", en: "Meals, tolls, fuel, small purchases.", ar: "الوجبات، ورسوم الطرق، والوقود، والمشتريات الصغيرة.", da: "الماكلة، الأوطوروت، الليصانس، والشريات الصغار." } },
];
export const PAY_PIECE: Slot = { id: "variables", optional: true, label: { fr: "Éléments variables de paie", en: "Payroll variables", ar: "العناصر المتغيرة للأجور", da: "المتغيرات ديال الخلصة" }, hint: { fr: "Absences, heures supplémentaires, primes : avant le 20 du mois.", en: "Absences, overtime, bonuses: before the 20th of the month.", ar: "الغيابات، والساعات الإضافية، والمكافآت: قبل 20 من الشهر.", da: "الغيابات، السوايع الزايدة، البريمات: قبل 20 فالشهر." } };
const ID_PIECE: Slot = { id: "identite", optional: false, label: { fr: "Pièce d’identité du dirigeant", en: "Owner’s ID", ar: "بطاقة هوية المسيّر", da: "لاكارط ديال مول الشركة" }, hint: { fr: "Recto verso, en cours de validité.", en: "Both sides, still valid.", ar: "الوجهان، وصالحة.", da: "الوجه والظهر، وماشي فايتة." } };
/** Pièces demandées à l'ouverture du dossier : création ou reprise d'une entreprise existante. */
export function openingPieces(d: { creating: boolean; statut: StatutId; closing: string }): Slot[] {
  if (d.creating) return [
    ID_PIECE,
    { id: "domicile", optional: false, label: { fr: "Justificatif d’adresse du siège", en: "Proof of the registered address", ar: "إثبات عنوان المقر", da: "ورقة كتثبت العنوان ديال المقر" }, hint: { fr: "Facture de moins de trois mois, bail ou contrat de domiciliation.", en: "A bill under three months old, a lease or a registered-office agreement.", ar: "فاتورة لا يتجاوز عمرها ثلاثة أشهر، أو عقد كراء، أو عقد توطين.", da: "فاكتورة ما فايتاش تلت شهور، عقد الكرا، ولا عقد التوطين." } },
    { id: "fonds", optional: d.statut === "micro" || d.statut === "ei", label: { fr: "Attestation de dépôt des fonds", en: "Certificate of capital deposit", ar: "شهادة إيداع الرأسمال", da: "شهادة إيداع الرأسمال" }, hint: { fr: "Après le dépôt du capital, pour une société.", en: "Once the capital is deposited, for a company.", ar: "بعد إيداع الرأسمال، بالنسبة للشركة.", da: "من بعد ما تحط الرأسمال، إلا كانت شركة." } },
  ];
  return [
    { id: "kbis", optional: false, label: { fr: "Extrait Kbis ou avis de situation INSEE", en: "Kbis extract or INSEE registration notice", ar: "مستخرج Kbis أو إشعار الوضعية من INSEE", da: "Kbis ولا الإشعار ديال INSEE" }, hint: { fr: "De moins de trois mois.", en: "Under three months old.", ar: "لا يتجاوز عمره ثلاثة أشهر.", da: "ما فايتش تلت شهور." } },
    ...(d.statut === "eurl" || d.statut === "sas" ? [{ id: "statuts", optional: false, label: { fr: "Statuts à jour", en: "Up-to-date articles of association", ar: "النظام الأساسي المحيَّن", da: "القانون الأساسي محيّن" }, hint: { fr: "La dernière version signée.", en: "The latest signed version.", ar: "آخر نسخة موقعة.", da: "آخر نسخة مسنية." } }] : []),
    ID_PIECE,
    { id: "bilan", optional: true, label: { fr: "Derniers comptes annuels", en: "Latest annual accounts", ar: "آخر الحسابات السنوية", da: "آخر الحسابات السنوية" }, hint: { fr: "Si vous aviez déjà un expert-comptable.", en: "If you already had an accountant.", ar: "إذا كان لديك خبير محاسب من قبل.", da: "إلا كان عندك محاسب من قبل." } },
    { id: "releves", optional: false, label: { fr: "Relevés bancaires depuis le début de l’exercice", en: "Bank statements since the start of the financial year", ar: "الكشوف البنكية منذ بداية السنة المالية", da: "الكشوفات ديال البنكة من الأول ديال العام المالي" }, hint: { fr: "Nous reprenons la comptabilité à partir de l’ouverture de l’exercice en cours.", en: "We take over the books from the start of the current financial year.", ar: "نستأنف المحاسبة انطلاقًا من افتتاح السنة المالية الجارية.", da: "كنشدو الحسابات من الأول ديال العام المالي اللي دايز." } },
  ];
}

export type Dossier = {
  id: string; company: string; statut: StatutId; activity: string; siren: string; creating: boolean;
  first: string; last: string; email: string; phone: string;
  closing: string; tva: TvaRegime; tvaDay: number; salaries: number; microPeriod: "mensuelle" | "trimestrielle";
  q: Quote; monthly: number; start: string; signedAt: string; manager: MemberId; lm: string; previous: string;
};
export const SAMPLE: Dossier = {
  id: "bonnard", company: "Atelier Bonnard SARL", statut: "eurl", activity: "Ébénisterie et agencement sur mesure", siren: "", creating: false,
  first: "Camille", last: "Bonnard", email: "camille@atelier-bonnard.example", phone: "06 39 98 41 27",
  closing: "12-31", tva: "mensuelle", tvaDay: 24, salaries: 2, microPeriod: "trimestrielle",
  q: { statut: "eurl", ca: 290, factures: 45, salaries: 2, opts: ["paie", "tva"] }, monthly: 320, start: "2022-01-01", signedAt: "2021-12-14", manager: "helene", lm: "LM-2021-0147", previous: "",
};
export const formeOf = (s: StatutId): Forme => (s === "micro" ? "micro" : s === "ei" ? "ei" : "societe");
export const profileOf = (d: Dossier): Profile => ({ forme: formeOf(d.statut), tva: d.tva, tvaDay: d.tvaDay, salaries: d.salaries, closing: d.closing, microPeriod: d.microPeriod });
/** Libellés en milieu de phrase. */
export const TVA_TEXT: Record<TvaRegime, Tx> = {
  mensuelle: { fr: "TVA mensuelle (CA3)", en: "monthly VAT (CA3)", ar: "ضريبة القيمة المضافة شهريًا (CA3)", da: "الـTVA كل شهر (CA3)" },
  trimestrielle: { fr: "TVA trimestrielle (CA3)", en: "quarterly VAT (CA3)", ar: "ضريبة القيمة المضافة فصليًا (CA3)", da: "الـTVA كل تلت شهور (CA3)" },
  annuelle: { fr: "régime simplifié de TVA (CA12)", en: "simplified VAT scheme (CA12)", ar: "النظام المبسط لضريبة القيمة المضافة (CA12)", da: "النظام المبسط ديال الـTVA (CA12)" },
  franchise: { fr: "franchise en base de TVA", en: "VAT exemption", ar: "الإعفاء من ضريبة القيمة المضافة", da: "معفي من الـTVA" },
};
export const TVA_LABEL: Record<TvaRegime, Tx> = {
  mensuelle: { fr: "TVA mensuelle (CA3)", en: "Monthly VAT (CA3)", ar: "ضريبة القيمة المضافة شهريًا (CA3)", da: "الـTVA كل شهر (CA3)" },
  trimestrielle: { fr: "TVA trimestrielle (CA3)", en: "Quarterly VAT (CA3)", ar: "ضريبة القيمة المضافة فصليًا (CA3)", da: "الـTVA كل تلت شهور (CA3)" },
  annuelle: { fr: "Régime simplifié (CA12)", en: "Simplified scheme (CA12)", ar: "النظام المبسط (CA12)", da: "النظام المبسط (CA12)" },
  franchise: { fr: "Franchise en base de TVA", en: "VAT exemption", ar: "الإعفاء من ضريبة القيمة المضافة", da: "معفي من الـTVA" },
};

/** Montants de TVA d'un mois, stables d'une visite à l'autre. */
export function tvaFigures(seed: string, period: string) {
  const collectee = Math.round(7800 + hash(seed + period) * 4200);
  const deductible = Math.round(collectee * (0.5 + hash(period + seed) * 0.2));
  return { collectee, deductible, due: collectee - deductible };
}

/** Luhn : les numéros SIREN le respectent. */
export function sirenValid(raw: string) {
  const s = raw.replace(/\s/g, "");
  if (!/^\d{9}$/.test(s)) return false;
  let sum = 0;
  for (let i = 0; i < 9; i++) { let d = Number(s[8 - i]); if (i % 2 === 1) { d *= 2; if (d > 9) d -= 9; } sum += d; }
  return sum % 10 === 0;
}
export const sirenFormat = (raw: string) => raw.replace(/\D/g, "").slice(0, 9).replace(/(\d{3})(?=\d)/g, "$1 ");

/** Comptes 2025 de l'Atelier Bonnard, pour la synthèse et les comptes annuels. */
export const BONNARD_2025 = {
  ca: 286400, caPrev: 265100, achats: 98300, externes: 52800, impots: 4100, salaires: 64300, sociales: 24600, dotations: 6900, exploitation: 35400, financier: -1200, is: 5130, net: 29070,
  months: [18200, 19600, 24100, 25800, 27300, 26900, 22400, 12600, 26700, 28900, 27100, 26800],
  actif: [
    [{ fr: "Immobilisations nettes", en: "Net fixed assets", ar: "الأصول الثابتة الصافية", da: "الأصول الثابتة الصافية" }, 38600],
    [{ fr: "Stocks de bois et quincaillerie", en: "Timber and hardware stock", ar: "مخزون الخشب والخردوات", da: "السطوك ديال الخشب والقانكاي" }, 21800],
    [{ fr: "Créances clients", en: "Trade receivables", ar: "ديون العملاء", da: "الكريديات عند الكليان" }, 27400],
    [{ fr: "Autres créances", en: "Other receivables", ar: "ديون أخرى", da: "كريديات أخرى" }, 6200],
    [{ fr: "Trésorerie", en: "Cash", ar: "الخزينة", da: "الفلوس اللي فالصندوق" }, 41300],
  ] as [Tx, number][],
  passif: [
    [{ fr: "Capitaux propres", en: "Equity", ar: "الأموال الذاتية", da: "الأموال الذاتية" }, 96500],
    [{ fr: "Emprunts", en: "Loans", ar: "القروض", da: "الكريديات" }, 12400],
    [{ fr: "Dettes fournisseurs", en: "Trade payables", ar: "ديون الموردين", da: "الديون ديال الموردين" }, 18900],
    [{ fr: "Dettes fiscales et sociales", en: "Tax and social liabilities", ar: "الديون الضريبية والاجتماعية", da: "الديون ديال الضرائب والاجتماعي" }, 7500],
  ] as [Tx, number][],
  notes: [
    { fr: "Chiffre d’affaires en hausse de 8 %, porté par les agencements de cuisine sur mesure.", en: "Revenue up 8%, driven by made-to-measure kitchen fittings.", ar: "ارتفع رقم المعاملات بنسبة 8%، بفضل تجهيزات المطابخ حسب الطلب.", da: "رقم المعاملات طلع ب 8%، بفضل الكوزينات اللي كتتصاوب على القياس." },
    { fr: "Marge stable à 66 % malgré la hausse du prix du chêne et du noyer.", en: "Margin steady at 66% despite the rising price of oak and walnut.", ar: "استقر الهامش عند 66% رغم ارتفاع ثمن خشب البلوط والجوز.", da: "الربح بقا ثابت ف 66% واخا غلا الثمن ديال البلوط والكركاع." },
    { fr: "Trésorerie confortable, près de trois mois de charges d’avance : un bon niveau à garder avant l’embauche prévue au printemps.", en: "Comfortable cash position, nearly three months of costs in hand: a good level to keep before the hire planned for spring.", ar: "خزينة مريحة تغطي قرابة ثلاثة أشهر من التكاليف: مستوى جيد يجب الحفاظ عليه قبل التوظيف المرتقب في الربيع.", da: "الفلوس اللي فالصندوق مزيانين، كيغطيو تقريبا تلت شهور ديال المصاريف: مستوى مزيان خاصو يبقى قبل التشغيل اللي جاي فالربيع." },
  ] as Tx[],
};

/** Tableau de bord mensuel de l'Atelier Bonnard : septembre 2026, envoyé le 10 octobre. Douze mois glissants. */
export const TABLEAU = {
  period: "2026-09", sentOn: "2026-10-10", by: "helene" as MemberId,
  ca: 27900, caPrev: 26700, marge: 66, margePrev: 66, treso: 43800, tresoMonths: 2.9, tva: 3412, tvaDue: "2026-10-24",
  rolling: [28900, 27100, 26800, 19100, 20400, 25200, 26900, 28100, 27600, 23300, 13100, 27900],
  rollingFrom: "2025-10",
  note: {
    fr: "Septembre repart après la fermeture d’août : deux cuisines livrées, une troisième décalée à octobre. La marge tient malgré le chêne. Gardez la trésorerie au-dessus de deux mois avant l’embauche du printemps.",
    en: "September picks up after the August closure: two kitchens delivered, a third moved to October. The margin is holding despite the price of oak. Keep cash above two months before the spring hire.",
    ar: "عاد النشاط في شتنبر بعد إغلاق غشت: تسليم مطبخين وتأجيل ثالث إلى أكتوبر. الهامش صامد رغم ثمن البلوط. حافظوا على خزينة تفوق شهرين قبل توظيف الربيع.",
    da: "شتنبر رجعات فيه الخدمة من بعد السدة ديال غشت: سلمنا جوج كوزينات، والتالتة تأخرات لأكتوبر. الربح صامد واخا البلوط غالي. خلي الفلوس اللي فالصندوق فوق شهرين قبل التشغيل ديال الربيع.",
  } as Tx,
};

/* ---------- création ---------- */
export const CREATION_STEPS: [Tx, Tx][] = [
  [{ fr: "Choisir la forme juridique", en: "Choose the legal form", ar: "اختيار الشكل القانوني", da: "تختار الشكل القانوني" }, { fr: "Micro-entreprise, entreprise individuelle, EURL, SASU ou société à plusieurs : nous comparons avec vos chiffres, pas avec des généralités.", en: "Micro-enterprise, sole trader, EURL, SASU or a company with partners: we compare them using your numbers, not generalities.", ar: "مقاولة ذاتية، أو مقاولة فردية، أو EURL، أو SASU، أو شركة بعدة شركاء: نقارن بأرقامك، لا بالعموميات.", da: "مقاول ذاتي، شركة فردية، EURL، SASU ولا شركة مع شركاء: كنقارنو بالأرقام ديالك، ماشي بالهضرة العامة." }],
  [{ fr: "Rédiger les statuts", en: "Draft the articles of association", ar: "تحرير النظام الأساسي", da: "نكتبو القانون الأساسي" }, { fr: "Des statuts sur mesure : objet social, pouvoirs du dirigeant, entrée des associés, clauses de sortie.", en: "Tailored articles: business purpose, the manager’s powers, how partners join, exit clauses.", ar: "نظام أساسي حسب المقاس: الغرض الاجتماعي، وصلاحيات المسيّر، ودخول الشركاء، وبنود الخروج.", da: "قانون أساسي على القياس: النشاط، الصلاحيات ديال المسيّر، كيفاش يدخلو الشركاء، وشروط الخروج." }],
  [{ fr: "Déposer le capital", en: "Deposit the capital", ar: "إيداع الرأسمال", da: "تحط الرأسمال" }, { fr: "À la banque, chez un notaire ou à la Caisse des dépôts. Vous recevez une attestation de dépôt des fonds.", en: "At a bank, with a notary or at the Caisse des dépôts. You receive a certificate of deposit.", ar: "في البنك، أو لدى موثق، أو في صندوق الإيداع. وتتسلم شهادة إيداع الأموال.", da: "فالبنكة، عند الموثق ولا فصندوق الإيداع. وكتاخد شهادة الإيداع." }],
  [{ fr: "Publier l’annonce légale", en: "Publish the legal notice", ar: "نشر الإعلان القانوني", da: "ننشرو الإعلان القانوني" }, { fr: "Nous la rédigeons et la publions dans un journal d’annonces légales du Rhône.", en: "We write it and publish it in a legal-notices newspaper in the Rhône.", ar: "نحرره وننشره في جريدة للإعلانات القانونية بجهة الرون.", da: "كنكتبوه وكننشروه فجريدة ديال الإعلانات القانونية فالرون." }],
  [{ fr: "Immatriculer l’entreprise", en: "Register the business", ar: "تسجيل المقاولة", da: "تسجل الشركة" }, { fr: "Dossier déposé sur le guichet unique de l’INPI, obligatoire pour toutes les formalités depuis 2023.", en: "File submitted on the INPI one-stop portal, compulsory for every formality since 2023.", ar: "يودَع الملف في الشباك الوحيد لـINPI، الإلزامي لكل الإجراءات منذ 2023.", da: "الملف كيتحط فالشباك الوحيد ديال INPI، اللي ولا واجب لكاع الإجراءات من 2023." }],
  [{ fr: "Ouvrir votre dossier comptable", en: "Open your accounting file", ar: "فتح ملفك المحاسبي", da: "نحلو الملف المحاسبي ديالك" }, { fr: "Kbis reçu : votre espace client est prêt, la comptabilité démarre avec le premier relevé.", en: "Kbis received: your client area is ready and the books start with the first statement.", ar: "بعد استلام Kbis: فضاء العميل جاهز، وتبدأ المحاسبة مع أول كشف.", da: "وصلك الـKbis: الفضاء ديالك واجد، والحسابات كتبدا مع أول كشف." }],
];

/* ---------- actualités ---------- */
export type Cat = "Fiscalité" | "Création" | "Gestion";
export const CAT_LABEL: Record<Cat, Tx> = {
  Fiscalité: { fr: "Fiscalité", en: "Tax", ar: "الجبايات", da: "الضرائب" },
  Création: { fr: "Création", en: "Starting up", ar: "التأسيس", da: "التأسيس" },
  Gestion: { fr: "Gestion", en: "Management", ar: "التسيير", da: "التسيير" },
};
export type Block = ["p", Tx] | ["h2", Tx] | ["ul", Tx[]] | ["note", Tx];
export type Article = { slug: string; title: Tx; date: string; cat: Cat; mins: number; by: MemberId; excerpt: Tx; body: Block[] };
export const ARTICLES: Article[] = [
  { slug: "echeances-fin-2026", date: "2026-10-13", cat: "Fiscalité", mins: 4, by: "lea",
    title: { fr: "Fin d’année 2026 : les échéances à ne pas manquer", en: "End of 2026: the deadlines not to miss", ar: "نهاية سنة 2026: الآجال التي لا ينبغي تفويتها", da: "آخر 2026: الآجال اللي ما خاصكش تفوتهم" },
    excerpt: { fr: "CFE, dernier acompte d’impôt sur les sociétés, acompte de TVA du régime simplifié : le dernier trimestre est chargé. Le point, échéance par échéance.", en: "CFE, the last corporation tax instalment, the simplified-scheme VAT instalment: the last quarter is busy. Here they are, one by one.", ar: "الضريبة العقارية، وآخر دفعة من الضريبة على الشركات، ودفعة الضريبة على القيمة المضافة للنظام المبسط: الربع الأخير مزدحم. إليك الآجال واحدًا تلو الآخر.", da: "الـCFE، آخر تسبيق ديال الضريبة على الشركات، التسبيق ديال الـTVA فالنظام المبسط: التلت شهور اللخرين عامرين. ها هوما واحد بواحد." },
    body: [
      ["p", { fr: "Le dernier trimestre concentre plusieurs paiements importants. Rien de nouveau, mais tout tombe en même temps que les fêtes et la clôture : mieux vaut prévoir la trésorerie dès maintenant.", en: "The last quarter brings several large payments. Nothing new, but they all land at the same time as the holidays and the year-end: better to plan your cash now.", ar: "يتركز في الربع الأخير عدد من الأداءات المهمة. لا جديد في ذلك، لكن كل شيء يتزامن مع الأعياد والإقفال: الأفضل التخطيط للخزينة من الآن.", da: "فالتلت شهور اللخرين كاينين بزاف ديال الخلاصات الكبار. حتى حاجة جديدة، ولكن كلشي كيطيح مع العطل والإغلاق: حسن توجد الفلوس من دابا." }],
      ["h2", MONTHLY],
      ["ul", [
        { fr: "TVA mensuelle (CA3) : entre le 15 et le 24, selon la date propre à votre entreprise.", en: "Monthly VAT (CA3): between the 15th and the 24th, depending on your company’s own date.", ar: "ضريبة القيمة المضافة الشهرية (CA3): بين 15 و24، حسب التاريخ الخاص بمقاولتك.", da: "الـTVA ديال كل شهر (CA3): بين 15 و24، على حساب التاريخ ديال الشركة ديالك." },
        { fr: "DSN et cotisations sociales : le 15 du mois pour les entreprises de moins de 50 salariés.", en: "Payroll filing and social contributions: the 15th of the month for companies with fewer than 50 employees.", ar: "التصريح الاجتماعي والاشتراكات: يوم 15 من الشهر للمقاولات التي تشغّل أقل من 50 أجيرًا.", da: "التصريح الاجتماعي والاشتراكات: نهار 15 فالشهر للشركات اللي فيها أقل من 50 خدام." },
      ]],
      ["h2", { fr: "15 décembre", en: "15 December", ar: "15 دجنبر", da: "15 دجنبر" }],
      ["ul", [
        { fr: "Cotisation foncière des entreprises (CFE) : l’avis est disponible dans votre espace professionnel, le paiement se fait en ligne.", en: "Business property tax (CFE): the notice is in your online business account and payment is made online.", ar: "الضريبة العقارية على المقاولات (CFE): الإشعار متاح في فضائك المهني، والأداء يتم إلكترونيًا.", da: "الضريبة العقارية ديال الشركات (CFE): الإشعار كاين فالفضاء المهني ديالك، والخلاص أونلاين." },
        { fr: "Dernier acompte d’impôt sur les sociétés, pour les exercices clos le 31 décembre.", en: "Last corporation tax instalment, for financial years ending on 31 December.", ar: "آخر دفعة مسبقة من الضريبة على الشركات، للسنوات المالية التي تُقفل في 31 دجنبر.", da: "آخر تسبيق ديال الضريبة على الشركات، للعامات المالية اللي كيتسدو ف 31 دجنبر." },
      ]],
      ["h2", { fr: "En décembre, pour le régime simplifié de TVA", en: "In December, for the simplified VAT scheme", ar: "في دجنبر، بالنسبة للنظام المبسط لضريبة القيمة المضافة", da: "فدجنبر، للنظام المبسط ديال الـTVA" }],
      ["p", { fr: "L’acompte de décembre représente 40 % de la TVA due au titre de l’exercice précédent. Si votre activité a nettement baissé cette année, il peut être réduit : parlons-en avant de le payer.", en: "The December instalment is 40% of the VAT due for the previous year. If your business has dropped sharply this year, it can be reduced: let’s talk before you pay it.", ar: "تمثل دفعة دجنبر 40% من الضريبة المستحقة عن السنة المالية السابقة. وإذا تراجع نشاطك بوضوح هذه السنة، يمكن تخفيضها: لنتحدث قبل أدائها.", da: "التسبيق ديال دجنبر هو 40% من الـTVA ديال العام اللي فات. إلا الخدمة ديالك نقصات بزاف هاد العام، يقدر ينقص: نهضرو قبل ما تخلصو." }],
      ["h2", { fr: "Pour les micro-entrepreneurs", en: "For micro-entrepreneurs", ar: "بالنسبة للمقاولين الذاتيين", da: "للمقاولين الذاتيين" }],
      ["p", { fr: "La déclaration du troisième trimestre se fait fin octobre, celle du quatrième fin janvier 2027. Profitez-en pour vérifier où vous en êtes par rapport aux seuils : 83 600 € pour les prestations de services, 203 100 € pour la vente, de 2026 à 2028.", en: "The third-quarter return is due at the end of October, the fourth at the end of January 2027. Use it to check where you stand against the thresholds: €83,600 for services and €203,100 for sales, from 2026 to 2028.", ar: `يتم تصريح الربع الثالث نهاية أكتوبر، وتصريح الربع الرابع نهاية يناير 2027. اغتنم ذلك لتعرف موقعك من السقوف: ${ltr("83,600 €")} للخدمات، و${ltr("203,100 €")} للبيع، من 2026 إلى 2028.`, da: `التصريح ديال الربع التالت كيكون فآخر أكتوبر، والرابع فآخر يناير 2027. استغلها باش تشوف فين وصلتي مع السقف: ${ltr("83,600 €")} للخدمات، و${ltr("203,100 €")} للبيع، من 2026 حتى ل 2028.` }],
      ["note", { fr: "Les dates exactes de TVA dépendent de votre entreprise : elles figurent dans votre espace professionnel sur impots.gouv.fr, et dans votre espace client si vous êtes suivi par le cabinet.", en: "Exact VAT dates depend on your company: they appear in your business account on impots.gouv.fr, and in your client area if the firm looks after you.", ar: `تختلف التواريخ الدقيقة لضريبة القيمة المضافة حسب مقاولتك: تجدها في فضائك المهني على ${ltr("impots.gouv.fr")}، وفي فضاء العميل إن كان المكتب يتابع ملفك.`, da: `التواريخ بالضبط ديال الـTVA كتختلف على حساب الشركة ديالك: كتلقاهم فالفضاء المهني ديالك ف ${ltr("impots.gouv.fr")}، وفالفضاء ديال الكليان إلا كان المكتب متبع الملف ديالك.` }],
    ] },
  { slug: "creer-son-entreprise-2026", date: "2026-10-06", cat: "Création", mins: 6, by: "karim",
    title: { fr: "Créer son entreprise en 2026 : du statut au Kbis", en: "Starting a business in 2026: from legal form to Kbis", ar: "تأسيس مقاولتك في 2026: من الشكل القانوني إلى Kbis", da: "تسسّس الشركة ديالك ف 2026: من الشكل القانوني حتى للـKbis" },
    excerpt: { fr: "Forme juridique, statuts, capital, annonce légale, guichet unique : les étapes d’une création, et le temps qu’il faut compter pour chacune.", en: "Legal form, articles, capital, legal notice, one-stop portal: the steps to start a business, and how long to allow for each.", ar: "الشكل القانوني، والنظام الأساسي، والرأسمال، والإعلان القانوني، والشباك الوحيد: مراحل التأسيس، والمدة اللازمة لكل منها.", da: "الشكل القانوني، القانون الأساسي، الرأسمال، الإعلان القانوني، الشباك الوحيد: المراحل ديال التأسيس، وشحال كتاخد كل وحدة." },
    body: [
      ["p", { fr: "Créer une entreprise prend rarement plus de trois semaines. Ce qui prend du temps, c’est de bien choisir avant de signer : la forme juridique décide de votre protection sociale, de votre imposition et de la façon dont vous vous rémunérerez.", en: "Starting a business rarely takes more than three weeks. What takes time is choosing well before you sign: the legal form decides your social cover, your taxes and how you will pay yourself.", ar: "نادرًا ما يستغرق تأسيس مقاولة أكثر من ثلاثة أسابيع. ما يأخذ الوقت هو حسن الاختيار قبل التوقيع: فالشكل القانوني يحدد حمايتك الاجتماعية وضرائبك وطريقة أجرك.", da: "تأسيس الشركة نادرا فين كيفوت تلت سيمانات. داكشي اللي كياخد الوقت هو تختار مزيان قبل ما تسني: الشكل القانوني هو اللي كيقرر التغطية الاجتماعية ديالك، الضرائب، وكيفاش غادي تخلص راسك." }],
      ["h2", { fr: "1. Choisir la forme juridique", en: "1. Choose the legal form", ar: "1. اختيار الشكل القانوني", da: "1. تختار الشكل القانوني" }],
      ["ul", [
        { fr: "Micro-entreprise : la plus simple, tant que le chiffre d’affaires reste sous 83 600 € (services) ou 203 100 € (vente) — seuils fixés pour 2026 à 2028.", en: "Micro-enterprise: the simplest, as long as revenue stays below €83,600 (services) or €203,100 (sales), the thresholds set for 2026 to 2028.", ar: `المقاولة الذاتية: الأبسط، ما دام رقم المعاملات أقل من ${ltr("83,600 €")} (خدمات) أو ${ltr("203,100 €")} (بيع)، وهي السقوف المحددة من 2026 إلى 2028.`, da: `المقاول الذاتي: الساهل فيهم، ما دام رقم المعاملات تحت ${ltr("83,600 €")} (خدمات) ولا ${ltr("203,100 €")} (بيع)، وهادو هوما السقف ديال 2026 حتى ل 2028.` },
        { fr: "Entreprise individuelle au réel : vous déduisez vos frais réels, sans créer de société.", en: "Sole trader on the actual-profit basis: you deduct your real costs without setting up a company.", ar: "المقاولة الفردية بالنظام الحقيقي: تخصم مصاريفك الحقيقية دون تأسيس شركة.", da: "الشركة الفردية فالنظام الحقيقي: كتنقص المصاريف الحقيقية ديالك بلا ما تدير شركة." },
        { fr: "EURL ou SARL : le gérant majoritaire relève de la Sécurité sociale des indépendants, avec des cotisations plus faibles.", en: "EURL or SARL: the majority manager is covered by the self-employed social security scheme, with lower contributions.", ar: "EURL أو SARL: يخضع المسيّر الأغلبي لنظام الضمان الاجتماعي للمستقلين، باشتراكات أقل.", da: "EURL ولا SARL: المسيّر اللي عندو الأغلبية كيدخل فالضمان الاجتماعي ديال المستقلين، والاشتراكات قلال." },
        { fr: "SASU ou SAS : le président est assimilé salarié ; mieux protégé, mais plus cher, et sans assurance chômage.", en: "SASU or SAS: the president is treated as an employee; better covered, but more expensive, and with no unemployment insurance.", ar: "SASU أو SAS: يُعامَل الرئيس معاملة الأجير؛ حماية أفضل لكن بتكلفة أعلى، ودون تأمين عن البطالة.", da: "SASU ولا SAS: الرئيس كيتحسب بحال شي خدام؛ محمي كثر ولكن غالي، وبلا تأمين على البطالة." },
      ]],
      ["h2", { fr: "2. Rédiger les statuts et déposer le capital", en: "2. Draft the articles and deposit the capital", ar: "2. تحرير النظام الأساسي وإيداع الرأسمال", da: "2. نكتبو القانون الأساسي ونحطو الرأسمال" }],
      ["p", { fr: "Pour une société, les statuts fixent les règles du jeu entre associés. Le capital est déposé à la banque, chez un notaire ou à la Caisse des dépôts, qui remet une attestation de dépôt des fonds.", en: "For a company, the articles set the rules between partners. The capital is deposited at a bank, with a notary or at the Caisse des dépôts, which issues a certificate of deposit.", ar: "بالنسبة للشركة، يحدد النظام الأساسي قواعد اللعبة بين الشركاء. ويودَع الرأسمال في البنك أو لدى موثق أو في صندوق الإيداع، الذي يسلّم شهادة إيداع الأموال.", da: "إلا كانت شركة، القانون الأساسي هو اللي كيحدد القواعد بين الشركاء. والرأسمال كيتحط فالبنكة، عند الموثق ولا فصندوق الإيداع، اللي كيعطيك شهادة الإيداع." }],
      ["h2", { fr: "3. Publier une annonce légale", en: "3. Publish a legal notice", ar: "3. نشر إعلان قانوني", da: "3. تنشر إعلان قانوني" }],
      ["p", { fr: "Toute création de société fait l’objet d’une annonce dans un journal habilité du département du siège. Son prix est fixé par un tarif forfaitaire selon la forme de la société.", en: "Every new company must be announced in an authorised newspaper in the département of its registered office. The price is a flat rate depending on the type of company.", ar: "يخضع تأسيس كل شركة لإعلان في جريدة مؤهلة في إقليم المقر، وثمنه محدد بتعريفة جزافية حسب شكل الشركة.", da: "كل شركة جديدة خاصها إعلان فجريدة مرخصة فالمنطقة ديال المقر. والثمن ديالو ثابت على حساب الشكل ديال الشركة." }],
      ["h2", { fr: "4. Déclarer l’entreprise sur le guichet unique", en: "4. Register the business on the one-stop portal", ar: "4. التصريح بالمقاولة في الشباك الوحيد", da: "4. تصرّح بالشركة فالشباك الوحيد" }],
      ["p", { fr: "Depuis le 1er janvier 2023, toutes les formalités passent par le guichet unique de l’INPI. L’entreprise est inscrite au registre national des entreprises, reçoit son numéro SIREN, puis son extrait Kbis s’il s’agit d’une société commerciale.", en: "Since 1 January 2023, every formality goes through the INPI one-stop portal. The business is entered in the national business register, receives its SIREN number, then its Kbis extract if it is a trading company.", ar: "منذ فاتح يناير 2023، تمر كل الإجراءات عبر الشباك الوحيد لـINPI. تُسجَّل المقاولة في السجل الوطني للمقاولات، وتحصل على رقم SIREN، ثم على مستخرج Kbis إن كانت شركة تجارية.", da: "من فاتح يناير 2023، كاع الإجراءات كيدوزو من الشباك الوحيد ديال INPI. الشركة كتتسجل فالسجل الوطني ديال الشركات، كتاخد الرقم SIREN، ومن بعد الـKbis إلا كانت شركة تجارية." }],
      ["note", { fr: "Comptez en général une à trois semaines entre la signature des statuts et le Kbis, selon la réactivité de la banque et du greffe.", en: "Generally allow one to three weeks between signing the articles and receiving the Kbis, depending on how quickly the bank and the registry respond.", ar: "احسب عمومًا من أسبوع إلى ثلاثة أسابيع بين توقيع النظام الأساسي والحصول على Kbis، حسب سرعة البنك وكتابة الضبط.", da: "غالبا حسب من سيمانة حتى لتلت سيمانات بين ما تسني القانون الأساسي وتاخد الـKbis، على حساب البنكة والمحكمة واش زربانين." }],
    ] },
  { slug: "conserver-documents-comptables", date: "2026-09-22", cat: "Gestion", mins: 4, by: "helene",
    title: { fr: "Combien de temps conserver vos documents comptables ?", en: "How long should you keep your accounting records?", ar: "كم من الوقت يجب الاحتفاظ بوثائقك المحاسبية؟", da: "شحال ديال الوقت خاصك تحتافظ بالوراق ديال الحسابات؟" },
    excerpt: { fr: "Factures, relevés, bulletins de paie, statuts : les durées légales de conservation, et ce que change la numérisation.", en: "Invoices, statements, payslips, articles of association: the legal retention periods, and what going digital changes.", ar: "الفواتير، والكشوف، وكشوف الأجور، والنظام الأساسي: مدد الحفظ القانونية، وما الذي تغيّره الرقمنة.", da: "الفاكتورات، الكشوفات، ورقات الخلصة، القانون الأساسي: المدة القانونية باش تحتافظ بيهم، وشنو كتبدل الرقمنة." },
    body: [
      ["p", { fr: "La question revient à chaque déménagement de bureau. Voici les durées qui comptent pour une petite entreprise.", en: "The question comes up every time an office moves. Here are the periods that matter for a small business.", ar: "يتكرر هذا السؤال مع كل انتقال للمكتب. إليك المدد المهمة بالنسبة لمقاولة صغيرة.", da: "هاد السؤال كيرجع كل مرة كتبدل فيها المكتب. ها هي المدة اللي مهمة لشركة صغيرة." }],
      ["h2", { fr: "Les durées à retenir", en: "The periods to remember", ar: "المدد التي يجب تذكّرها", da: "المدة اللي خاصك تعقل عليها" }],
      ["ul", [
        { fr: "Pièces justificatives et livres comptables : 10 ans à compter de la clôture de l’exercice (Code de commerce).", en: "Supporting documents and accounting books: 10 years from the end of the financial year (Commercial Code).", ar: "المستندات المثبتة والدفاتر المحاسبية: 10 سنوات ابتداءً من إقفال السنة المالية (مدونة التجارة).", da: "الوراق اللي كتثبت والدفاتر ديال الحسابات: 10 سنين من الإغلاق ديال العام المالي (مدونة التجارة)." },
        { fr: "Documents fiscaux : l’administration peut contrôler sur 6 ans ; la règle des 10 ans les couvre.", en: "Tax documents: the tax authority can audit up to 6 years back; the 10-year rule covers them.", ar: "الوثائق الضريبية: يمكن للإدارة المراقبة على مدى 6 سنوات، وقاعدة السنوات العشر تغطيها.", da: "الوراق ديال الضرائب: الإدارة تقدر تراقب 6 سنين لور؛ والقاعدة ديال 10 سنين كتغطيهم." },
        { fr: "Doubles des bulletins de paie : 5 ans pour l’employeur. Registre unique du personnel : 5 ans après le départ du salarié.", en: "Copies of payslips: 5 years for the employer. Staff register: 5 years after the employee leaves.", ar: "نسخ كشوف الأجور: 5 سنوات بالنسبة للمشغّل. السجل الموحد للمستخدمين: 5 سنوات بعد مغادرة الأجير.", da: "النسخ ديال ورقات الخلصة: 5 سنين للمشغّل. السجل ديال الخدامة: 5 سنين من بعد ما يخرج الخدام." },
        { fr: "Statuts et procès-verbaux d’assemblée : toute la vie de la société, puis 5 ans après sa radiation.", en: "Articles of association and meeting minutes: for the whole life of the company, then 5 years after it is struck off.", ar: "النظام الأساسي ومحاضر الجموع: طوال حياة الشركة، ثم 5 سنوات بعد شطبها.", da: "القانون الأساسي والمحاضر ديال الجمع العام: طول ما الشركة عايشة، ومن بعد 5 سنين من بعد ما تتشطب." },
      ]],
      ["h2", { fr: "Papier ou numérique ?", en: "Paper or digital?", ar: "ورقي أم رقمي؟", da: "كاغيط ولا رقمي؟" }],
      ["p", { fr: "Depuis 2017, une facture papier peut être numérisée puis détruite, à condition que la copie soit fidèle et produite selon un procédé encadré (signature électronique ou cachet serveur, horodatage). Avec la facturation électronique, la question disparaît peu à peu : les factures naîtront numériques.", en: "Since 2017, a paper invoice can be scanned and then destroyed, provided the copy is faithful and made by an approved process (electronic signature or server seal, timestamp). With e-invoicing, the question is gradually disappearing: invoices will be born digital.", ar: "منذ 2017، يمكن رقمنة الفاتورة الورقية ثم إتلافها، بشرط أن تكون النسخة مطابقة ومُنتجة وفق مسطرة مؤطرة (توقيع إلكتروني أو ختم خادم، وختم زمني). ومع الفوترة الإلكترونية، يختفي السؤال تدريجيًا: ستولد الفواتير رقمية.", da: "من 2017، الفاكتورة ديال الكاغيط تقدر تسكانيها ومن بعد تقطعها، بشرط النسخة تكون مطابقة ومصاوبة بطريقة معترف بيها (توقيع إلكتروني ولا ختم سيرفور، والتوقيت). ومع الفاكتورة الإلكترونية، هاد السؤال غادي يمشي بشوية: الفاكتورات غادي يتولدو رقميين." }],
      ["h2", { fr: "Dans votre espace client", en: "In your client area", ar: "في فضاء العميل", da: "فالفضاء ديالك" }],
      ["p", { fr: "Tout ce que vous déposez reste archivé pendant toute la durée de notre mission et vous est remis, classé par exercice, à la fin de celle-ci.", en: "Everything you upload stays archived for as long as we work together and is handed back to you, sorted by year, when we stop.", ar: "كل ما تودعه يبقى مؤرشفًا طوال مدة مهمتنا، ويُسلَّم إليك مرتبًا حسب السنة المالية عند انتهائها.", da: "كلشي اللي كتحط كيبقى مأرشف طول ما حنا خدامين معاك، وفاللخر كيرجع ليك مرتب على حساب العام." }],
    ] },
  { slug: "facturation-electronique-septembre-2026", date: "2026-09-03", cat: "Gestion", mins: 5, by: "helene",
    title: { fr: "Facturation électronique : ce qui a changé le 1er septembre", en: "E-invoicing: what changed on 1 September", ar: "الفوترة الإلكترونية: ما الذي تغيّر في فاتح شتنبر", da: "الفاكتورة الإلكترونية: شنو تبدل ف فاتح شتنبر" },
    excerpt: { fr: "Toutes les entreprises doivent désormais pouvoir recevoir des factures électroniques. Les PME et micro-entreprises émettront à partir de septembre 2027.", en: "Every business must now be able to receive e-invoices. SMEs and micro-enterprises will start issuing them from September 2027.", ar: "أصبح على كل المقاولات الآن أن تكون قادرة على استقبال الفواتير الإلكترونية. وستبدأ المقاولات الصغرى والمتوسطة والذاتية في إصدارها ابتداءً من شتنبر 2027.", da: "دابا كاع الشركات خاصهم يقدرو يستقبلو الفاكتورات الإلكترونية. والشركات الصغيرة والمتوسطة والمقاولين الذاتيين غادي يبداو يصيفطوهم من شتنبر 2027." },
    body: [
      ["p", { fr: "Depuis le 1er septembre 2026, toutes les entreprises assujetties à la TVA en France doivent être en mesure de recevoir des factures électroniques. Les grandes entreprises et les entreprises de taille intermédiaire doivent en outre les émettre. Pour les PME et les micro-entreprises, l’obligation d’émettre arrive le 1er septembre 2027.", en: "Since 1 September 2026, every VAT-registered business in France must be able to receive e-invoices. Large and mid-sized companies must also issue them. For SMEs and micro-enterprises, the obligation to issue them arrives on 1 September 2027.", ar: "منذ فاتح شتنبر 2026، يجب على كل المقاولات الخاضعة لضريبة القيمة المضافة في فرنسا أن تكون قادرة على استقبال الفواتير الإلكترونية. وعلى المقاولات الكبرى والمتوسطة الحجم أيضًا إصدارها. أما المقاولات الصغرى والمتوسطة والذاتية، فيبدأ إلزام الإصدار في فاتح شتنبر 2027.", da: "من فاتح شتنبر 2026، كاع الشركات اللي خاضعين للـTVA ففرنسا خاصهم يقدرو يستقبلو الفاكتورات الإلكترونية. والشركات الكبار والمتوسطين خاصهم حتى يصيفطوهم. أما الشركات الصغيرة والمقاولين الذاتيين، الإصدار غادي يولي واجب ف فاتح شتنبر 2027." }],
      ["h2", { fr: "Ce qui change dès maintenant", en: "What changes right now", ar: "ما الذي يتغيّر منذ الآن", da: "شنو تبدل من دابا" }],
      ["ul", [
        { fr: "Vos fournisseurs soumis à l’obligation vous adressent des factures structurées, transmises par une plateforme agréée.", en: "Suppliers already covered by the obligation send you structured invoices through an approved platform.", ar: "يرسل إليك مورّدوك الخاضعون للإلزام فواتير مهيكلة عبر منصة معتمدة.", da: "الموردين ديالك اللي ولا عليهم واجب كيصيفطو ليك فاكتورات منظمة من منصة معتمدة." },
        { fr: "Vous devez donc disposer d’une plateforme agréée pour les recevoir : un simple PDF envoyé par e-mail n’est pas une facture électronique au sens de la réforme.", en: "So you need an approved platform to receive them: a PDF sent by email is not an e-invoice under the reform.", ar: "لذا يجب أن تتوفر على منصة معتمدة لاستقبالها: ملف PDF بسيط مرسل بالبريد الإلكتروني ليس فاتورة إلكترونية بمفهوم الإصلاح.", da: "إذن خاصك منصة معتمدة باش تستقبلهم: PDF عادي مصيفط فالإيميل ماشي فاكتورة إلكترونية فهاد الإصلاح." },
        { fr: "Vos propres factures peuvent garder leur format actuel jusqu’au 1er septembre 2027 si vous êtes une PME ou une micro-entreprise.", en: "Your own invoices can stay in their current format until 1 September 2027 if you are an SME or a micro-enterprise.", ar: "يمكن لفواتيرك الخاصة أن تحتفظ بصيغتها الحالية حتى فاتح شتنبر 2027 إن كنت مقاولة صغرى أو متوسطة أو ذاتية.", da: "الفاكتورات ديالك يقدرو يبقاو بحال دابا حتى ل فاتح شتنبر 2027 إلا كنتي شركة صغيرة ولا مقاول ذاتي." },
      ]],
      ["h2", { fr: "Le e-reporting, l’autre volet", en: "E-reporting, the other half", ar: "التصريح الإلكتروني بالمعاملات، الشق الآخر", da: "الـe-reporting، الجهة الأخرى" }],
      ["p", { fr: "Les opérations qui ne donnent pas lieu à une facture électronique entre entreprises françaises, comme les ventes aux particuliers ou les échanges avec l’étranger, seront transmises à l’administration selon le même calendrier que l’émission.", en: "Transactions that don’t involve an e-invoice between French businesses, such as sales to consumers or trade with other countries, will be reported to the tax authority on the same timetable as issuing.", ar: "العمليات التي لا تستلزم فاتورة إلكترونية بين مقاولات فرنسية، كالبيع للأفراد أو المبادلات مع الخارج، ستُرسل إلى الإدارة وفق الجدول الزمني نفسه للإصدار.", da: "العمليات اللي ما فيهاش فاكتورة إلكترونية بين شركات فرنسية، بحال البيع للناس العاديين ولا التعامل مع الخارج، غادي يتصيفطو للإدارة بنفس الجدول ديال الإصدار." }],
      ["h2", { fr: "De nouvelles mentions sur les factures", en: "New details on invoices", ar: "بيانات جديدة على الفواتير", da: "معلومات جداد فالفاكتورات" }],
      ["p", { fr: "La réforme ajoute plusieurs mentions obligatoires : le numéro SIREN du client, l’adresse de livraison si elle diffère, la nature de l’opération (biens, services ou les deux) et, le cas échéant, l’option pour le paiement de la TVA d’après les débits.", en: "The reform adds several compulsory details: the customer’s SIREN number, the delivery address if it differs, the nature of the transaction (goods, services or both) and, where relevant, the option to pay VAT on invoicing.", ar: "يضيف الإصلاح عدة بيانات إلزامية: رقم SIREN للعميل، وعنوان التسليم إن كان مختلفًا، وطبيعة العملية (سلع أو خدمات أو كلاهما)، وعند الاقتضاء، اختيار أداء الضريبة على أساس الفوترة.", da: "الإصلاح زاد شي معلومات واجبة: الرقم SIREN ديال الكليان، العنوان ديال التوصيل إلا كان مختلف، النوع ديال العملية (سلعة، خدمة ولا بجوج)، وإلا كان، الاختيار باش تخلص الـTVA على حساب الفوترة." }],
      ["note", { fr: "Pour nos clients : nous avons vérifié la plateforme de réception de chaque dossier et récupérons désormais les factures d’achat directement depuis celle-ci. Moins de pièces à déposer.", en: "For our clients: we have checked the receiving platform for every file and now collect purchase invoices straight from it. Fewer documents to upload.", ar: "لعملائنا: تحققنا من منصة الاستقبال لكل ملف، وأصبحنا نسترجع فواتير الشراء منها مباشرة. وثائق أقل للإيداع.", da: "للكليان ديالنا: تأكدنا من المنصة ديال الاستقبال ديال كل ملف، ودابا كنجيبو فاكتورات الشرا نيشان منها. وراق قلال باش تحطهم." }],
    ] },
];
export const articleBySlug = (s: string) => ARTICLES.find((a) => a.slug === s);
