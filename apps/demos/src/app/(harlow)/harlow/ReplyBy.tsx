"use client";
import { useEffect, useState } from "react";
import { useI18n } from "@/kit/i18n/client";
import type { I18n } from "@/kit/i18n/core";
import { clockOf, fmt, replyBy } from "./data";

type Reply = ReturnType<typeof replyBy>;

/** The reply promise worked out from the clock in Boston. Null until mounted, so the server render stays generic. */
export function useReply() {
  const [r, setR] = useState<Reply | null>(null);
  useEffect(() => {
    const tick = () => setR(replyBy());
    tick();
    const t = setInterval(tick, 20000);
    return () => clearInterval(t);
  }, []);
  return r;
}

/** Dates and times in the page's language, Western digits. */
export function useWhen() {
  const i = useI18n();
  const loc = i.lang === "en" ? "en-US" : i.locale;
  return {
    long: (s: string) => fmt(s, { weekday: "long", month: "long", day: "numeric" }, loc),
    short: (s: string) => fmt(s, { weekday: "short", month: "short", day: "numeric" }, loc),
    weekday: (s: string) => fmt(s, { weekday: "long" }, loc),
    clock: (h: number, m: number) => clockOf(i.lang, h, m),
    left: (min: number) => (min >= 60 ? `${Math.floor(min / 60)} ${i.t({ en: "h", fr: "h", ar: "س", da: "س" })} ${String(min % 60).padStart(2, "0")} ${i.t({ en: "min", fr: "min", ar: "د", da: "د" })}` : `${min} ${i.t({ en: "min", fr: "min", ar: "دقيقة", da: "دقيقة" })}`),
  };
}
export type When = ReturnType<typeof useWhen>;
export type { I18n };

/** One sentence under the hero buttons. */
export function ReplyLine() {
  const { t } = useI18n();
  const w = useWhen();
  const r = useReply();
  return (
    <p className="hp-reply" data-state={r ? (r.open ? "open" : "closed") : "idle"} aria-live="polite">
      <i className="hp-reply-dot" aria-hidden="true" />
      {!r && <span>{t({ en: "Write before 5 pm on a working day and a lawyer replies by the end of the next one.", fr: "Écrivez avant 17:00 un jour ouvré et un avocat vous répond avant la fin du jour ouvré suivant.", ar: "اكتب قبل الخامسة مساءً في يوم عمل، ويردّ عليك محامٍ قبل نهاية يوم العمل التالي.", da: "كتب قبل الخمسة د العشية ف نهار ديال الخدمة، والمحامي غادي يجاوبك قبل ما يسالي النهار اللي من بعدو." })}</span>}
      {r?.open && <span>{t({
        en: <>Write today before 5 pm and a lawyer replies by <b>{w.long(r.by)}</b>. <small>It is {w.clock(r.hour, r.minute)} in Boston, {w.left(r.left)} to go.</small></>,
        fr: <>Écrivez aujourd’hui avant 17:00 et un avocat vous répond au plus tard le <b>{w.long(r.by)}</b>. <small>Il est {w.clock(r.hour, r.minute)} à Boston, encore {w.left(r.left)}.</small></>,
        ar: <>اكتب اليوم قبل الخامسة مساءً ويردّ عليك محامٍ بحلول <b>{w.long(r.by)}</b>. <small>الساعة الآن {w.clock(r.hour, r.minute)} في بوسطن، وبقي {w.left(r.left)}.</small></>,
        da: <>كتب ليوم قبل الخمسة د العشية والمحامي غادي يجاوبك قبل <b>{w.long(r.by)}</b>. <small>دابا {w.clock(r.hour, r.minute)} ف بوسطن، باقي {w.left(r.left)}.</small></>,
      })}</span>}
      {r && !r.open && !r.weekend && <span>{t({
        en: <>Write tonight: it is read first thing {w.weekday(r.received)}, and a lawyer replies by <b>{w.long(r.by)}</b>. <small>It is {w.clock(r.hour, r.minute)} in Boston.</small></>,
        fr: <>Écrivez ce soir : votre message est lu dès {w.weekday(r.received)} matin, et un avocat vous répond au plus tard le <b>{w.long(r.by)}</b>. <small>Il est {w.clock(r.hour, r.minute)} à Boston.</small></>,
        ar: <>اكتب الليلة: تُقرأ رسالتك أول شيء صباح {w.weekday(r.received)}، ويردّ عليك محامٍ بحلول <b>{w.long(r.by)}</b>. <small>الساعة الآن {w.clock(r.hour, r.minute)} في بوسطن.</small></>,
        da: <>كتب الليلة: الرسالة ديالك كتتقرا أول حاجة نهار {w.weekday(r.received)} الصباح، والمحامي غادي يجاوبك قبل <b>{w.long(r.by)}</b>. <small>دابا {w.clock(r.hour, r.minute)} ف بوسطن.</small></>,
      })}</span>}
      {r && !r.open && r.weekend && <span>{t({
        en: <>Write now: it is read first thing {w.weekday(r.received)}, and a lawyer replies by <b>{w.long(r.by)}</b>. <small>The office is closed today.</small></>,
        fr: <>Écrivez maintenant : votre message est lu dès {w.weekday(r.received)} matin, et un avocat vous répond au plus tard le <b>{w.long(r.by)}</b>. <small>Le bureau est fermé aujourd’hui.</small></>,
        ar: <>اكتب الآن: تُقرأ رسالتك أول شيء صباح {w.weekday(r.received)}، ويردّ عليك محامٍ بحلول <b>{w.long(r.by)}</b>. <small>المكتب مغلق اليوم.</small></>,
        da: <>كتب دابا: الرسالة ديالك كتتقرا أول حاجة نهار {w.weekday(r.received)} الصباح، والمحامي غادي يجاوبك قبل <b>{w.long(r.by)}</b>. <small>المكتب مسدود ليوم.</small></>,
      })}</span>}
    </p>
  );
}

/** The same promise as a slip of paper: when you write, when it is read, when the answer is due. */
export function ReplySlip() {
  const { t } = useI18n();
  const w = useWhen();
  const r = useReply();
  return (
    <div className="hp-slip" data-no-motion>
      <p className="hp-slip-h"><span>{t({ en: "Reply slip", fr: "Bon de réponse", ar: "قسيمة الرد", da: "ورقة الجواب" })}</span><span data-open={r?.open || undefined}>{r ? (r.open ? t({ en: "Open now", fr: "Ouvert", ar: "مفتوح الآن", da: "محلول دابا" }) : t({ en: "Closed now", fr: "Fermé", ar: "مغلق الآن", da: "مسدود دابا" })) : t({ en: "One working day", fr: "Un jour ouvré", ar: "يوم عمل واحد", da: "نهار ديال الخدمة" })}</span></p>
      <dl>
        <div><dt>{t({ en: "You write", fr: "Vous écrivez", ar: "تكتب", da: "كتكتب" })}</dt><dd>{r ? `${w.short(r.day)} · ${w.clock(r.hour, r.minute)}` : t({ en: "Before 5 pm on a working day", fr: "Avant 17:00 un jour ouvré", ar: "قبل الخامسة مساءً في يوم عمل", da: "قبل الخمسة د العشية ف نهار ديال الخدمة" })}</dd></div>
        <div><dt>{t({ en: "A lawyer reads it", fr: "Un avocat la lit", ar: "يقرؤها محامٍ", da: "المحامي كيقراها" })}</dt><dd>{r ? (r.open ? t({ en: "Today", fr: "Aujourd’hui", ar: "اليوم", da: "ليوم" }) : `${w.short(r.received)} · ${t({ en: "from 8:30 am", fr: "dès 8:30", ar: "من 8:30 صباحًا", da: "من 8:30 الصباح" })}`) : t({ en: "The same day", fr: "Le jour même", ar: "في اليوم نفسه", da: "ف نفس النهار" })}</dd></div>
        <div className="hp-slip-due"><dt>{t({ en: "Your answer is due", fr: "Votre réponse arrive", ar: "موعد جوابك", da: "الجواب ديالك" })}</dt><dd>{r ? w.long(r.by) : t({ en: "The next working day", fr: "Le jour ouvré suivant", ar: "يوم العمل التالي", da: "نهار الخدمة اللي من بعد" })}</dd></div>
      </dl>
      <p className="hp-slip-foot"><span>{t({ en: "Boston time", fr: "Heure de Boston", ar: "بتوقيت بوسطن", da: "بالوقت ديال بوسطن" })}</span><span>{t({ en: "Usually sooner", fr: "Souvent plus tôt", ar: "غالبًا أبكر", da: "غالبا قبل" })}</span></p>
    </div>
  );
}

/** Short form for forms and side panels. */
export function ReplyNote({ urgent }: { urgent?: boolean }) {
  const { t } = useI18n();
  const w = useWhen();
  const r = useReply();
  if (urgent) return <>{t({ en: "Urgent: a lawyer calls you back the same working day.", fr: "Urgent : un avocat vous rappelle le jour ouvré même.", ar: "عاجل: يتصل بك محامٍ في يوم العمل نفسه.", da: "مستعجل: المحامي غادي يعيط ليك ف نفس نهار الخدمة." })}</>;
  if (!r) return <>{t({ en: "A lawyer replies within one working day.", fr: "Un avocat répond sous un jour ouvré.", ar: "يردّ محامٍ خلال يوم عمل واحد.", da: "المحامي كيجاوب ف ظرف نهار ديال الخدمة." })}</>;
  return t({
    en: <>Send it {r.open ? "before 5 pm today" : "now"} and a lawyer replies by <b>{w.long(r.by)}</b>.</>,
    fr: <>Envoyez-le {r.open ? "avant 17:00 aujourd’hui" : "maintenant"} et un avocat vous répond au plus tard le <b>{w.long(r.by)}</b>.</>,
    ar: <>أرسله {r.open ? "قبل الخامسة مساء اليوم" : "الآن"} ويردّ عليك محامٍ بحلول <b>{w.long(r.by)}</b>.</>,
    da: <>صيفطو {r.open ? "ليوم قبل الخمسة د العشية" : "دابا"} والمحامي غادي يجاوبك قبل <b>{w.long(r.by)}</b>.</>,
  });
}
