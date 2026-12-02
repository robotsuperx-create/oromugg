"use client";
import { useState } from "react";
import { useI18n } from "@/kit/i18n/client";
import { ltr } from "@/kit/i18n/core";
import { useDemoStore } from "@/kit/useDemoStore";

/** The seasonal letter: four emails a year, with an honest unsubscribe. */
export function Newsletter() {
  const { t } = useI18n();
  const [list, setList] = useDemoStore<string[]>("ah-letters", []);
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);
  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { setErr(t({ en: "Enter a valid email, like name@example.com.", fr: "Saisissez un e-mail valide, par exemple nom@exemple.com.", ar: `أدخل بريدًا إلكترونيًا صالحًا، مثل ${ltr("name@example.com")}.`, da: `دخّل إيميل صحيح، بحال ${ltr("name@example.com")}.` })); return; }
    setErr("");
    if (!list.includes(email)) setList((l) => [...l, email]);
    setDone(true);
  }
  return (
    <section className="ah-letter">
      <div>
        <p className="ah-eyebrow">{t({ en: "The seasonal letter", fr: "La lettre des saisons", ar: "رسالة الفصول", da: "الرسالة ديال الفصول" })}</p>
        <h2>{t({ en: "Four letters a year from the house", fr: "Quatre lettres par an, depuis la maison", ar: "أربع رسائل في السنة من البيت", da: "ربعة د الرسائل ف العام من الدار" })}</h2>
        <p>{t({ en: "What's growing, what's on the menu and the midweek dates that are still open. Nothing else, and one click to stop.", fr: "Ce qui pousse, ce qui est au menu et les dates en semaine encore libres. Rien d’autre, et un clic pour arrêter.", ar: "ما الذي ينمو، وما في القائمة، وتواريخ وسط الأسبوع التي لا تزال متاحة. لا شيء غير ذلك، ونقرة واحدة للإيقاف.", da: "شنو كيطلع ف الجردة، شنو كاين ف المنيو، والتواريخ ديال وسط السيمانة اللي مازال خاويين. والو من غير هادشي، وكليكة وحدة باش توقفها." })}</p>
      </div>
      {done ? (
        <p className="ah-letter-done" role="status">{t({ en: <>Thank you. The next letter goes out at the turn of the season, to {email}.</>, fr: <>Merci. La prochaine lettre partira au changement de saison, à {email}.</>, ar: <>شكرًا لك. تُرسل الرسالة التالية مع تبدّل الفصل إلى <bdi dir="ltr">{email}</bdi>.</>, da: <>شكرا. الرسالة الجاية غادي تمشي مع تبدال الفصل ل <bdi dir="ltr">{email}</bdi>.</> })}</p>
      ) : (
        <form onSubmit={submit} noValidate>
          <label htmlFor="ah-letter-email">{t({ en: "Email address", fr: "Adresse e-mail", ar: "البريد الإلكتروني", da: "الإيميل" })}</label>
          <div><input id="ah-letter-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!err} aria-describedby={err ? "ah-letter-err" : undefined} /><button className="ah-btn" type="submit">{t({ en: "Subscribe", fr: "S’abonner", ar: "اشترك", da: "تسجّل" })}</button></div>
          {err && <p id="ah-letter-err" className="ah-err">{err}</p>}
        </form>
      )}
    </section>
  );
}
