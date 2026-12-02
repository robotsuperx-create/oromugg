"use client";
import Link from "@/kit/i18n/client";
import { useEffect, useState } from "react";
import { ADDRESS, BASE, EMAIL, PHONE, addDays, offerById, offerFor, price } from "./data";
import { useDevis, useFx } from "./ui";

export function DevisView({ refId }: { refId: string }) {
  const { l, t, eur, keur, fmt, ht } = useFx();
  const [list] = useDevis();
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  const d = list.find((x) => x.ref === refId);
  if (!mounted) return <div className="cm-section"><div className="cm-skel" aria-hidden="true" /></div>;
  if (!d) {
    return (
      <div className="cm-section cm-empty">
        <h2>{t({ fr: "Devis introuvable", en: "Quote not found", ar: "عرض السعر غير موجود", da: "الدوفي ما كاينش" })}</h2>
        <p className="cm-muted">{t({
          fr: <>Le devis <bdi>{refId}</bdi> n’est pas enregistré sur cet appareil. Les devis restent disponibles pendant 24 heures dans le navigateur où ils ont été établis.</>,
          en: <>Quote <bdi>{refId}</bdi> isn’t saved on this device. Quotes stay available for 24 hours in the browser where they were made.</>,
          ar: <>عرض السعر <bdi dir="ltr">{refId}</bdi> غير محفوظ على هذا الجهاز. تبقى عروض الأسعار متاحة لمدة 24 ساعة في المتصفح الذي أُعدّت فيه.</>,
          da: <>الدوفي <bdi dir="ltr">{refId}</bdi> ما متسجلش فهاد الجهاز. الدوفيات كيبقاو 24 ساعة فالمتصفح اللي تصاوبو فيه.</>,
        })}</p>
        <Link className="cm-btn" href={`${BASE}/honoraires`}>{t({ fr: "Refaire une simulation", en: "Run the calculator again", ar: "أعد المحاكاة", da: "عاود الحساب" })}</Link>
      </div>
    );
  }
  const r = price(d.q, l);
  const offer = offerById(offerFor(d.q));
  const n = d.q.salaries;
  return (
    <div className="cm-section cm-devis">
      <div className="cm-doc-actions no-print">
        <button type="button" className="cm-btn cm-btn-ghost cm-btn-sm" onClick={() => window.print()}>{t({ fr: "Imprimer ou enregistrer en PDF", en: "Print or save as PDF", ar: "اطبع أو احفظ بصيغة PDF", da: "طبع ولا سجل ب PDF" })}</button>
        <Link className="cm-link" href={`${BASE}/honoraires?devis=${d.ref}`}>{t({ fr: "Ajuster les paramètres", en: "Adjust the settings", ar: "عدّل الإعدادات", da: "بدل الاختيارات" })}</Link>
      </div>
      <article className="cm-paper">
        <header className="cm-paper-head">
          <div><p className="cm-paper-logo">Cabinet <em>Moreau</em></p><p>{t({ fr: "Expertise comptable", en: "Chartered accountants", ar: "خبرة محاسبية", da: "خبرة فالمحاسبة" })}<br /><bdi>{ADDRESS}</bdi><br /><bdi dir="ltr">{PHONE}</bdi> · <bdi dir="ltr">{EMAIL}</bdi></p></div>
          <div className="cm-paper-ref">
            <p><b>{t({ fr: "Devis n° ", en: "Quote no. ", ar: "عرض السعر رقم ", da: "الدوفي رقم " })}<bdi dir="ltr">{d.ref}</bdi></b></p>
            <p>{t({ fr: `Établi le ${fmt(d.at)}`, en: `Issued ${fmt(d.at)}`, ar: `صدر في ${fmt(d.at)}`, da: `تصاوب ف ${fmt(d.at)}` })}</p>
            <p>{t({ fr: `Valable jusqu’au ${fmt(addDays(d.at, 30))}`, en: `Valid until ${fmt(addDays(d.at, 30))}`, ar: `صالح حتى ${fmt(addDays(d.at, 30))}`, da: `صالح حتى ل ${fmt(addDays(d.at, 30))}` })}</p>
          </div>
          <h1>{t({ fr: "Devis d’honoraires", en: "Fee quote", ar: "عرض سعر الأتعاب", da: "دوفي ديال الأتعاب" })}</h1>
        </header>
        <section className="cm-paper-to">
          <p className="cm-eyebrow">{t({ fr: "Établi pour", en: "Prepared for", ar: "أُعدّ لفائدة", da: "تصاوب ل" })}</p>
          <p><b>{d.name}</b>{d.company && <><br />{d.company}</>}<br /><bdi dir="ltr">{d.email}</bdi></p>
        </section>
        <h2>{t({ fr: "Offre", en: "Package", ar: "عرض", da: "العرض" })} {t(offer.name)} — {t(r.s.label)}</h2>
        <p>{t(offer.intro)}</p>
        <table className="cm-table cm-table-money">
          <thead><tr><th scope="col">{t({ fr: "Désignation", en: "Item", ar: "البيان", da: "البيان" })}</th><th scope="col">{ht} / {t({ fr: "mois", en: "month", ar: "شهر", da: "شهر" })}</th></tr></thead>
          <tbody>{r.lines.map((x) => <tr key={x.label}><th scope="row">{x.label}</th><td>{eur(x.amount)}</td></tr>)}</tbody>
          <tfoot>
            <tr data-strong><th scope="row">{t({ fr: "Total HT par mois", en: "Total excl. VAT per month", ar: "المجموع قبل الضريبة شهريًا", da: "المجموع بلا ضريبة فالشهر" })}</th><td>{eur(r.monthly)}</td></tr>
            <tr><th scope="row">{t({ fr: "TVA à 20 %", en: "VAT at 20%", ar: "الضريبة 20%", da: "TVA ب 20%" })}</th><td>{eur(r.monthly * 0.2, 2)}</td></tr>
            <tr data-strong><th scope="row">{t({ fr: "Total TTC par mois", en: "Total incl. VAT per month", ar: "المجموع شاملًا الضريبة شهريًا", da: "المجموع بالضريبة فالشهر" })}</th><td>{eur(r.ttc, 2)}</td></tr>
          </tfoot>
        </table>
        <p>{t({ fr: <>Soit <b>{eur(r.yearly)} HT</b> pour un exercice de douze mois.</>, en: <>That is <b>{eur(r.yearly)} excl. VAT</b> for a twelve-month year.</>, ar: <>أي <b>{eur(r.yearly)} قبل الضريبة</b> لسنة مالية من اثني عشر شهرًا.</>, da: <>يعني <b>{eur(r.yearly)} بلا ضريبة</b> لعام ديال 12 شهر.</> })}</p>
        <div className="cm-paper-cols">
          <div><h3>{t({ fr: "Compris dans le forfait", en: "Included in the package", ar: "مشمول في الباقة", da: "داخل فالباقة" })}</h3><ul>{offer.includes.map((x) => <li key={x.fr}>{t(x)}</li>)}</ul></div>
          <div>
            <h3>{t({ fr: "Conditions", en: "Terms", ar: "الشروط", da: "الشروط" })}</h3>
            <ul>
              <li>{t({ fr: "Forfait fixe pour l’exercice, révisé uniquement en cas de changement important d’activité, avec votre accord écrit.", en: "Fixed package for the year, reviewed only if your business changes significantly, with your written agreement.", ar: "باقة ثابتة للسنة المالية، لا تُراجع إلا عند تغيّر مهم في النشاط، وبموافقتك الكتابية.", da: "باقة ثابتة للعام، ما كتتبدل غير إلا تبدلات الخدمة بزاف، وبالموافقة ديالك بالكتابة." })}</li>
              <li>{t({ fr: "Prélèvement mensuel le 5 de chaque mois.", en: "Monthly direct debit on the 5th.", ar: "اقتطاع شهري يوم 5 من كل شهر.", da: "كيتقطعو نهار 5 فكل شهر." })}</li>
              <li>{t({ fr: "Lettre de mission signée avant tout démarrage ; sans engagement au-delà de l’exercice en cours.", en: "Engagement letter signed before any work starts; no commitment beyond the current year.", ar: "توقيع رسالة المهمة قبل أي انطلاق؛ دون التزام بعد السنة المالية الجارية.", da: "رسالة المهمة كتتسنى قبل ما نبداو؛ وبلا التزام من بعد هاد العام." })}</li>
              <li>{t({
                fr: `Hypothèses retenues : ${keur(d.q.ca)} de chiffre d’affaires, ${d.q.factures} factures par mois${d.q.opts.includes("paie") ? `, ${n} salarié${n > 1 ? "s" : ""}` : ""}.`,
                en: `Assumptions: ${keur(d.q.ca)} revenue, ${d.q.factures} invoices a month${d.q.opts.includes("paie") ? `, ${n} employee${n > 1 ? "s" : ""}` : ""}.`,
                ar: `الفرضيات المعتمدة: رقم معاملات ${keur(d.q.ca)}، و${d.q.factures} فاتورة شهريًا${d.q.opts.includes("paie") ? `، و${n} ${n === 1 ? "أجير" : "أجراء"}` : ""}.`,
                da: `الفرضيات: رقم معاملات ${keur(d.q.ca)}، ${d.q.factures} فاكتورة فالشهر${d.q.opts.includes("paie") ? `، ${n} ${n === 1 ? "خدام" : "خدامة"}` : ""}.`,
              })}</li>
            </ul>
          </div>
        </div>
        <footer className="cm-paper-foot">{t({ fr: "Cabinet Moreau · Expertise comptable · Lyon", en: "Cabinet Moreau · Chartered accountants · Lyon", ar: "Cabinet Moreau · خبرة محاسبية · ليون", da: "Cabinet Moreau · خبرة فالمحاسبة · ليون" })}</footer>
      </article>
      <section className="cm-next no-print" aria-labelledby="cm-next-h">
        <h2 id="cm-next-h" className="cm-h3">{t({ fr: "Et maintenant ?", en: "What next?", ar: "وماذا بعد؟", da: "ودابا شنو؟" })}</h2>
        <div className="cm-next-grid">
          <Link className="cm-next-card" href={`${BASE}/devenir-client?devis=${d.ref}`}><b>{t({ fr: "Accepter et devenir client", en: "Accept and become a client", ar: "اقبل وكن عميلًا", da: "قبل وولي كليان" })}</b><span>{t({ fr: "Signez la lettre de mission en ligne, en dix minutes.", en: "Sign the engagement letter online in ten minutes.", ar: "وقّع رسالة المهمة عبر الإنترنت في عشر دقائق.", da: "سني رسالة المهمة أونلاين ف عشر دقايق." })}</span></Link>
          <Link className="cm-next-card" href={`${BASE}/rendez-vous?type=decouverte&devis=${d.ref}`}><b>{t({ fr: "En parler avec un expert", en: "Talk to an accountant", ar: "ناقشه مع خبير", da: "هضر مع خبير" })}</b><span>{t({ fr: "Trente minutes offertes, au cabinet, en visio ou par téléphone.", en: "Thirty minutes free, at the office, by video or by phone.", ar: "ثلاثون دقيقة مجانًا، في المكتب أو بالفيديو أو بالهاتف.", da: "تلاتين دقيقة فابور، فالمكتب، بالفيديو ولا فالتيليفون." })}</span></Link>
          <Link className="cm-next-card" href={`${BASE}/honoraires?devis=${d.ref}`}><b>{t({ fr: "Ajuster le devis", en: "Adjust the quote", ar: "عدّل عرض السعر", da: "بدل الدوفي" })}</b><span>{t({ fr: "Changez le statut, le volume ou les options.", en: "Change the legal form, the volume or the options.", ar: "غيّر الشكل القانوني أو الحجم أو الخيارات.", da: "بدل الشكل القانوني، الحجم ولا الخيارات." })}</span></Link>
        </div>
      </section>
    </div>
  );
}
