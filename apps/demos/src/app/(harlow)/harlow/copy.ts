import type { I18n, Tx } from "@/kit/i18n/core";
import { CONTINGENCY, FREE, type Price } from "./data";

/** Copy shared by several pages and components of Harlow & Price. */
export const L = {
  home: { en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" },
  practice: { en: "Practice areas", fr: "Domaines d’intervention", ar: "مجالات الممارسة", da: "المجالات ديالنا" },
  attorneys: { en: "Attorneys", fr: "Avocats", ar: "المحامون", da: "المحامين" },
  fees: { en: "Fees", fr: "Honoraires", ar: "الأتعاب", da: "الأتعاب" },
  insights: { en: "Insights", fr: "Guides", ar: "أدلة", da: "الأدلة" },
  contact: { en: "Contact", fr: "Contact", ar: "اتصل بنا", da: "تواصل معانا" },
  requests: { en: "Your requests", fr: "Vos demandes", ar: "طلباتك", da: "الطلبات ديالك" },
  start: { en: "Start a matter", fr: "Ouvrir un dossier", ar: "افتح قضية", da: "حلّ ملف" },
  describe: { en: "Describe your situation", fr: "Décrire votre situation", ar: "صِف وضعك", da: "شرح الحالة ديالك" },
  needLawyer: { en: "Do I need a lawyer?", fr: "Ai-je besoin d’un avocat ?", ar: "هل أحتاج إلى محامٍ؟", da: "واش محتاج محامي؟" },
  beforeSpend: { en: "Before you spend anything", fr: "Avant de dépenser quoi que ce soit", ar: "قبل أن تنفق أي شيء", da: "قبل ما تخسر حتى ريال" },
  minRead: { en: "min read", fr: "min de lecture", ar: "دقائق قراءة", da: "دقايق ديال القراية" },
  readGuide: { en: "Read the guide →", fr: "Lire le guide →", ar: "اقرأ الدليل ←", da: "قرا الدليل ←" },
  admitted: { en: "Admitted", fr: "Inscription au barreau", ar: "القيد في نقابة المحامين", da: "التسجيل ف الهيئة" },
  practiceLbl: { en: "Practice", fr: "Domaine", ar: "المجال", da: "المجال" },
  speaks: { en: "Speaks", fr: "Langues", ar: "اللغات", da: "اللغات" },
  hourly: { en: "Hourly rate", fr: "Taux horaire", ar: "الأجر بالساعة", da: "الثمن بالساعة" },
  focus: { en: "Focus", fr: "Spécialités", ar: "التخصص", da: "التخصص" },
  yourLawyer: { en: "Your lawyer", fr: "Votre avocat", ar: "محاميك", da: "المحامي ديالك" },
  courtFees: { en: "Court and government fees are passed on at cost.", fr: "Les frais de justice et taxes officielles sont refacturés à prix coûtant.", ar: "تُحمَّل رسوم المحاكم والرسوم الحكومية بتكلفتها الفعلية.", da: "الرسوم ديال المحكمة والدولة كتخلصهم بالثمن ديالهم بلا زيادة." },
} satisfies Record<string, Tx>;

/** "Massachusetts, 2004". */
export const admittedIn = (year: number): Tx => ({ en: `Massachusetts, ${year}`, fr: `Massachusetts, ${year}`, ar: `ماساتشوستس، ${year}`, da: `ماساتشوستس، ${year}` });
/** "$425, only where a fixed fee does not fit". */
export const rateLine = (i: I18n, rate: number) => i.t({
  en: `${i.money(rate, "USD", { maximumFractionDigits: 0 })}, only where a fixed fee does not fit`,
  fr: `${i.money(rate, "USD", { maximumFractionDigits: 0 })}, seulement quand un forfait ne convient pas`,
  ar: `${i.money(rate, "USD", { maximumFractionDigits: 0 })}، فقط حين لا تناسب الأتعاب الثابتة`,
  da: `${i.money(rate, "USD", { maximumFractionDigits: 0 })}، غير إلا ما صلحش الثمن الثابت`,
});
/** "Write to Margaret →". */
export const writeTo = (first: string, arrow = true): Tx => ({
  en: `Write to ${first}${arrow ? " →" : ""}`, fr: `Écrire à ${first}${arrow ? " →" : ""}`, ar: `راسل ${first}${arrow ? " ←" : ""}`, da: `كتب ل${first}${arrow ? " ←" : ""}`,
});
/** "(617) 555-0136, ext. 101". */
export const extLine = (phone: string, ext: string): Tx => ({ en: `${phone}, ext. ${ext}`, fr: `${phone}, poste ${ext}`, ar: `${phone}، تحويلة ${ext}`, da: `${phone}، الرقم الداخلي ${ext}` });

/** The parts of a price on the schedule, in the page's language. */
export function priceParts(i: I18n, p: Price) {
  if (p.word) return { pre: "", amount: i.t(p.word), post: "" };
  return {
    pre: p.from ? i.t({ en: "from", fr: "à partir de", ar: "ابتداءً من", da: "من" }) : "",
    amount: i.money(p.n ?? 0, "USD", { maximumFractionDigits: 0 }),
    post: p.fixed ? i.t({ en: "fixed", fr: "forfait", ar: "ثابتة", da: "ثابتة" }) : "",
  };
}
export const isFree = (p: Price) => p.word === FREE;
export const isContingency = (p: Price) => p.word === CONTINGENCY;
/** "First review: Free", "Lease review: $450 fixed". */
export const priceText = (i: I18n, p: Price) => { const x = priceParts(i, p); return [x.pre, x.amount, x.post].filter(Boolean).join(" "); };
