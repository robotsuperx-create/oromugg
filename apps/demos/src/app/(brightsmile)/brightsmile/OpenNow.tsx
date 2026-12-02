"use client";
import { useI18n } from "@/kit/i18n/client";
import { addDays, clock, fmt, openHours, toTime } from "./data";
import { useNow } from "./ui";

/** "Open now until 6:00 pm" or when the doors next open, worked out from the opening hours. */
export function OpenNow({ className = "" }: { className?: string }) {
  const i = useI18n();
  const { t } = i;
  const now = useNow();
  let text = t({ en: "Mon to Fri 8 to 6 · Sat 9 to 1", fr: "Lun. au ven. 8 h – 18 h · sam. 9 h – 13 h", ar: "الاثنين إلى الجمعة 8:00–18:00 · السبت 9:00–13:00", da: "التنين للجمعة 8:00–18:00 · السبت 9:00–13:00" });
  let open = false;
  if (now) {
    const h = openHours(now.today);
    if (h && now.min >= h[0] && now.min < h[1]) { open = true; const c = clock(i, toTime(h[1])); text = t({ en: `Open now until ${c}`, fr: `Ouvert jusqu’à ${c}`, ar: `مفتوح الآن حتى ${c}`, da: `حالّين دابا حتى ${c}` }); }
    else if (h && now.min < h[0]) { const c = clock(i, toTime(h[0])); text = t({ en: `Opens today at ${c}`, fr: `Ouvre aujourd’hui à ${c}`, ar: `يفتح اليوم الساعة ${c}`, da: `كنحلّو اليوم مع ${c}` }); }
    else {
      for (let k = 1; k <= 7; k++) {
        const d = addDays(now.today, k);
        const n = openHours(d);
        if (n) {
          const c = clock(i, toTime(n[0]));
          const day = k === 1 ? t({ en: "tomorrow", fr: "demain", ar: "غدًا", da: "غدّا" }) : fmt(i, d, { weekday: "long" });
          text = t({ en: `Opens ${day} at ${c}`, fr: `Ouvre ${day} à ${c}`, ar: `يفتح ${day} الساعة ${c}`, da: `كنحلّو ${day} مع ${c}` });
          break;
        }
      }
    }
  }
  return <span className={`bs-open ${className}`} data-open={open || undefined}><i aria-hidden="true" />{text}</span>;
}
