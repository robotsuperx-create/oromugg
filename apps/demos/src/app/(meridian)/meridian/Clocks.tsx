"use client";
import { useEffect, useState } from "react";
import { useI18n } from "@/kit/i18n/client";
import { DESK, HUBS, city, dockLabel, type Hub } from "./data";

const clock = (d: Date, tz: string) => new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: tz }).format(d);

function useNow() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const t = setInterval(tick, 20_000);
    return () => clearInterval(t);
  }, []);
  return now;
}

/** Whether a hub's dock is staffed at this moment, read from its posted hours. */
function dockOpen(h: Hub, now: Date) {
  const m = h.dock.match(/(\d\d):\d\d\D+(\d\d):\d\d/);
  if (!m) return true; // "24 hours"
  const hour = Number(clock(now, h.tz).slice(0, 2));
  return hour >= Number(m[1]) && hour < Number(m[2]);
}

/**
 * The time at our docks. Six hubs share Central European Time, so they share one clock and each
 * shows whether its dock is staffed; Chicago and Singapore keep their own. Until the page is live
 * the clocks are blank and the posted hours stand in.
 */
export function HubClocks() {
  const { t } = useI18n();
  const now = useNow();
  const europe = HUBS.filter((h) => !h.overseas);
  const away = HUBS.filter((h) => h.overseas);
  return (
    <ul className="md-clocks" data-no-motion aria-label={t({ en: "Local time at our hubs", fr: "Heure locale dans nos plateformes", ar: "التوقيت المحلي في مراكزنا", da: "الساعة المحلية ف المراكز ديالنا" })}>
      <li>
        <span className="md-mono">{t({ en: "Rotterdam time · six European hubs", fr: "Heure de Rotterdam · six plateformes européennes", ar: "توقيت روتردام · ستة مراكز أوروبية", da: "الساعة ديال روتردام · ستة ديال المراكز ف أوروبا" })}</span>
        <b dir="ltr">{now ? clock(now, DESK.tz) : "––:––"}</b>
        <ul>
          {europe.map((h) => {
            const open = now ? dockOpen(h, now) : null;
            return <li key={h.id} data-open={open ?? undefined}><i aria-hidden="true" />{t(city(h.name))}<span className="md-sr">{open === null ? "" : open ? t({ en: ", dock open", fr: ", quai ouvert", ar: "، الرصيف مفتوح", da: "، الكاي محلول" }) : t({ en: ", dock closed", fr: ", quai fermé", ar: "، الرصيف مغلق", da: "، الكاي مسدود" })}</span></li>;
          })}
        </ul>
      </li>
      {away.map((h) => {
        const open = now ? dockOpen(h, now) : null;
        return (
          <li key={h.id}>
            <span className="md-mono">{t(city(h.name))} · {t(h.role)}</span>
            <b dir="ltr">{now ? clock(now, h.tz) : "––:––"}</b>
            <em data-open={open ?? undefined}><i aria-hidden="true" />{open === null ? t({ en: `Dock ${t(dockLabel(h.dock))}`, fr: `Quai ${t(dockLabel(h.dock))}`, ar: `الرصيف ${t(dockLabel(h.dock))}`, da: `الكاي ${t(dockLabel(h.dock))}` }) : open ? t({ en: `Dock open until ${h.dock.slice(-5)}`, fr: `Quai ouvert jusqu’à ${h.dock.slice(-5)}`, ar: `الرصيف مفتوح حتى ${h.dock.slice(-5)}`, da: `الكاي محلول حتى ل ${h.dock.slice(-5)}` }) : t({ en: `Dock opens ${h.dock.slice(0, 5)}`, fr: `Quai ouvert dès ${h.dock.slice(0, 5)}`, ar: `يُفتح الرصيف عند ${h.dock.slice(0, 5)}`, da: `الكاي كيتحل ف ${h.dock.slice(0, 5)}` })}</em>
          </li>
        );
      })}
    </ul>
  );
}

/** Whether the planning desk in Rotterdam is answering right now. */
export function DeskStatus() {
  const { t } = useI18n();
  const now = useNow();
  if (!now) return <>{t({ en: "Planning desk", fr: "Bureau de planification", ar: "مكتب التخطيط", da: "بيرو التخطيط" })} · <bdi dir="ltr">{DESK.label}</bdi></>;
  const hour = Number(clock(now, DESK.tz).slice(0, 2));
  const isOpen = hour >= DESK.opens && hour < DESK.closes;
  const open = `${String(DESK.opens).padStart(2, "0")}:00`, close = `${String(DESK.closes).padStart(2, "0")}:00`;
  return isOpen
    ? <>{t({ en: `Desk open now · until ${close} in Rotterdam`, fr: `Bureau ouvert · jusqu’à ${close}, heure de Rotterdam`, ar: `المكتب مفتوح الآن · حتى ${close} بتوقيت روتردام`, da: `البيرو محلول دابا · حتى ل ${close} بالساعة ديال روتردام` })}</>
    : <>{t({ en: `Desk opens ${open} in Rotterdam · quotes sent now are priced first`, fr: `Ouverture du bureau à ${open}, heure de Rotterdam · les demandes envoyées maintenant passent en premier`, ar: `يفتح المكتب عند ${open} بتوقيت روتردام · الطلبات المرسلة الآن تُسعَّر أولًا`, da: `البيرو كيتحل ف ${open} بالساعة ديال روتردام · الطلبات اللي صيفطتي دابا كيتحسب الثمن ديالها هي اللولة` })}</>;
}
