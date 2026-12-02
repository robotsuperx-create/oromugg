"use client";
import { useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import type { Tx } from "@/kit/i18n/core";
import { BASE, PHONE, clock, dayWord, mins, nextSlots, personById, ppoWith, priceText, shortName, slotHref, treatmentById } from "./data";
import { useAppts, useNow } from "./ui";

const NEEDS: { id: string; label: Tx; line: Tx }[] = [
  { id: "checkup", label: { en: "Checkup and clean", fr: "Bilan et détartrage", ar: "فحص وتنظيف", da: "فحص وتنظيف" }, line: { en: "Exam, cleaning and X-rays when they are due.", fr: "Examen, détartrage et radios quand elles sont dues.", ar: "فحص وتنظيف، وأشعة عند موعدها.", da: "فحص، تنظيف، والراديو ملي يجي الوقت ديالو." } },
  { id: "emergency", label: { en: "Something hurts", fr: "J’ai mal", ar: "أشعر بألم", da: "كيضرني شي حاجة" }, line: { en: "Pain, a break or swelling. Seen the same day where we can.", fr: "Douleur, dent cassée ou gonflement. Reçu le jour même quand c’est possible.", ar: "ألم أو كسر أو تورّم. نستقبلك في اليوم نفسه متى أمكن.", da: "وجع، سنة مهرسة ولا نفخة. كنشوفوك ف نفس النهار إلا قدرنا." } },
  { id: "kids", label: { en: "A child's visit", fr: "Pour un enfant", ar: "زيارة طفل", da: "زيارة ديال درّي" }, line: { en: "From the first tooth, at their pace.", fr: "Dès la première dent, à son rythme.", ar: "منذ السن الأولى، على مهله.", da: "من أول سنة، على راحتو." } },
  { id: "whitening", label: { en: "Whiter teeth", fr: "Des dents plus blanches", ar: "أسنان أكثر بياضًا", da: "سنان بيضين كثر" }, line: { en: "In the chair, with a shade check first.", fr: "Au fauteuil, avec un contrôle de teinte d’abord.", ar: "في العيادة، مع فحص اللون أولًا.", da: "ف الكرسي، ومع تشييك ديال اللون هو اللول." } },
  { id: "aligners", label: { en: "Straighter teeth", fr: "Des dents alignées", ar: "أسنان أكثر استقامة", da: "سنان مقادين" }, line: { en: "A free 3D scan and a plan you can see.", fr: "Un scan 3D gratuit et un plan que vous pouvez voir.", ar: "مسح ثلاثي الأبعاد مجاني وخطة تراها بعينك.", da: "سكانير 3D بلاش وخطة تشوفها بعينيك." } },
];

/** The booking card: say what you need, see the next three free times, and go straight to your details. */
export function HeroBooker() {
  const i = useI18n();
  const { t } = i;
  const now = useNow();
  const [appts] = useAppts();
  const [need, setNeed] = useState<string>("checkup");
  const x = treatmentById(need)!;
  const picked = NEEDS.find((n) => n.id === need)!;
  const slots = now ? nextSlots(need, appts, now.today, now.min, 3) : null;
  const ppo = ppoWith(i, x);
  return (
    <section className="bs-booker" aria-labelledby="bk-h">
      <div className="bs-booker-head">
        <h2 id="bk-h">{t({ en: "What do you need?", fr: "De quoi avez-vous besoin ?", ar: "ماذا تحتاج؟", da: "شنو محتاج؟" })}</h2>
        <p>{t({ en: "Pick one and we show the next free times.", fr: "Choisissez, et nous affichons les prochains créneaux libres.", ar: "اختر واحدًا ونعرض لك أقرب المواعيد المتاحة.", da: "ختار وحدة ونورّيوك أقرب المواعيد الخاويين." })}</p>
      </div>
      <fieldset className="bs-booker-needs">
        <legend className="bs-sr">{t({ en: "Reason for your visit", fr: "Motif de votre visite", ar: "سبب زيارتك", da: "علاش جاي" })}</legend>
        {NEEDS.map((n) => (
          <label key={n.id}>
            <input type="radio" name="bk-need" value={n.id} checked={need === n.id} onChange={() => setNeed(n.id)} />
            <span>{t(n.label)}</span>
          </label>
        ))}
      </fieldset>
      <div className="bs-booker-out" aria-live="polite">
        <p className="bs-booker-meta">
          <b>{t(x.visit.name)}</b>
          <span>{mins(i, x.visit.mins)} · {priceText(i, x)}{ppo ? ` · ${ppo}` : ""}</span>
        </p>
        <p className="bs-booker-line">{t(picked.line)}</p>
        {slots && slots.length === 0 ? (
          <p className="bs-booker-none">{t({
            en: <>No online times in the next three weeks. Call <a href="tel:+15035550142" dir="ltr">{PHONE}</a> and we will find one.</>,
            fr: <>Aucun créneau en ligne dans les trois prochaines semaines. Appelez le <a href="tel:+15035550142" dir="ltr">{PHONE}</a> et nous en trouverons un.</>,
            ar: <>لا مواعيد أونلاين في الأسابيع الثلاثة القادمة. اتصل على <a href="tel:+15035550142" dir="ltr">{PHONE}</a> وسنجد لك موعدًا.</>,
            da: <>ما كاين حتى موعد أونلاين ف التلت سيمانات الجايين. عيّط لـ<a href="tel:+15035550142" dir="ltr">{PHONE}</a> ونلقاو ليك واحد.</>,
          })}</p>
        ) : (
          <ol className="bs-booker-slots">
            {slots ? slots.map((s) => {
              const p = personById(s.person)!;
              return (
                <li key={s.date + s.time}>
                  <Link href={slotHref(need, s)}>
                    <span>{dayWord(i, s.date, now!.today)}</span>
                    <b>{clock(i, s.time)}</b>
                    <small>{t({ en: `with ${shortName(i, p)}`, fr: `avec ${shortName(i, p)}`, ar: `مع ${shortName(i, p)}`, da: `مع ${shortName(i, p)}` })}</small>
                  </Link>
                </li>
              );
            }) : [0, 1, 2].map((k) => <li key={k} className="bs-booker-wait" aria-hidden="true"><span /></li>)}
          </ol>
        )}
      </div>
      <p className="bs-booker-foot">
        <Link className="bs-link" href={`${BASE}/book?treatment=${need}`}>{t({ en: "See every time", fr: "Voir tous les créneaux", ar: "اعرض كل المواعيد", da: "شوف كاع المواعيد" })}</Link>
        <span>{t({ en: "No payment now. Free to move or cancel up to 24 hours before.", fr: "Rien à payer maintenant. Déplacement ou annulation gratuits jusqu’à 24 heures avant.", ar: "لا دفع الآن. التغيير أو الإلغاء مجاني حتى 24 ساعة قبل الموعد.", da: "ما كتخلص والو دابا. تبدل ولا تلغي بلاش حتى 24 ساعة قبل." })}</span>
      </p>
    </section>
  );
}
