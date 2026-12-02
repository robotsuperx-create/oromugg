"use client";
import { useState } from "react";
import { useI18n } from "@/kit/i18n/client";
import { useDemoStore } from "@/kit/useDemoStore";
import { PHOTOS } from "./data";

export function Newsletter() {
  const { t } = useI18n();
  const [subscribed, setSubscribed] = useDemoStore<string | null>("ml-news", null);
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const knit = PHOTOS.knit;
  return (
    <section className="ml-news" aria-labelledby="ml-news-h">
      <figure className="ml-news-fig" data-rise="">
        <img src={knit.src} alt={t(knit.alt)} width={knit.width} height={knit.height} loading="lazy" decoding="async" />
        <figcaption>
          <span>{t({ en: "Next on the table", fr: "Bientôt sur la table", ar: "التالي على الطاولة", da: "الجاي فوق الطابلة" })}</span>
          <b>{t({ en: "Collection 05, piece one", fr: "Collection 05, pièce une", ar: "المجموعة 05، القطعة الأولى", da: "المجموعة 05، الحويجة اللولة" })}</b>
          {t({ en: "A crew neck in undyed merino, 12 gauge. Two hundred of them, cut in March.", fr: "Un col rond en mérinos non teint, jauge 12. Deux cents pièces, coupées en mars.", ar: "كنزة بياقة دائرية من ميرينو غير مصبوغ، مقياس 12. مئتا قطعة، تُقصّ في مارس.", da: "تريكو بعنق دايري ديال الميرينو بلا صباغة، مقياس 12. ميتين حويجة، غادي يتقصو فمارس." })}
        </figcaption>
      </figure>
      <div className="ml-news-copy">
        <p className="ml-eyebrow">{t({ en: "Four letters a year", fr: "Quatre lettres par an", ar: "أربع رسائل في السنة", da: "ربعة د الرسائل فالعام" })}</p>
        <h2 id="ml-news-h">{t({ en: <>Letters from <em>the atelier</em></>, fr: <>Lettres de <em>l’atelier</em></>, ar: <>رسائل من <em>المشغل</em></>, da: <>رسائل من <em>الأتولي</em></> })}</h2>
      </div>
      <div className="ml-news-form">
        <p>{t({ en: "One email when a new collection is cut, a day before it goes on the shelf. No discounts, because there are none.", fr: "Un e-mail quand une nouvelle collection est coupée, la veille de sa mise en rayon. Pas de remises, puisqu’il n’y en a pas.", ar: "رسالة واحدة حين تُقصّ مجموعة جديدة، قبل يوم من عرضها. لا تخفيضات، لأنه لا توجد تخفيضات.", da: "إيميل واحد ملي كتتقص مجموعة جديدة، نهار قبل ما تطلع للرف. بلا تخفيضات، حيت ما كايناش." })}</p>
        {subscribed ? (
          <p className="ml-news-done" role="status">{t({ en: <>Thank you. The next letter goes to <b>{subscribed}</b>.</>, fr: <>Merci. La prochaine lettre partira à <b>{subscribed}</b>.</>, ar: <>شكرًا. ستُرسل الرسالة القادمة إلى <b dir="ltr">{subscribed}</b>.</>, da: <>شكرا. الرسالة الجاية غادي توصل ل <b dir="ltr">{subscribed}</b>.</> })}</p>
        ) : (
          <form noValidate onSubmit={(e) => { e.preventDefault(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { setErr(t({ en: "Enter a valid email address.", fr: "Saisissez une adresse e-mail valide.", ar: "أدخل عنوان بريد إلكتروني صحيحًا.", da: "دخّل إيميل صحيح." })); return; } setSubscribed(email); }}>
            <label htmlFor="ml-news-e" className="ml-sr">{t({ en: "Email address", fr: "Adresse e-mail", ar: "البريد الإلكتروني", da: "الإيميل" })}</label>
            <input id="ml-news-e" type="email" value={email} onChange={(e) => { setEmail(e.target.value); setErr(""); }} placeholder={t({ en: "Your email", fr: "Votre e-mail", ar: "بريدك الإلكتروني", da: "الإيميل ديالك" })} autoComplete="email" aria-invalid={err ? true : undefined} aria-describedby={err ? "ml-news-err" : undefined} />
            <button className="ml-btn" type="submit">{t({ en: "Subscribe", fr: "S’abonner", ar: "اشترك", da: "تابع معانا" })}</button>
            {err && <p id="ml-news-err" className="ml-err">{err}</p>}
          </form>
        )}
      </div>
    </section>
  );
}
