"use client";
import { useEffect, useState } from "react";
import { useI18n } from "@/kit/i18n/client";
import { STATIONS, STATION_NAME } from "./data";

const pad = (n: number) => String(n).padStart(2, "0");
const CONTACT = 491; // seconds between ground-station contacts across the fleet
const RATE = 1_400_000 / 86_400; // km² imaged per second, from the daily figure

/**
 * The line of live read-outs under the hero. Everything on it is worked out from the clock, so it is
 * the same for every visitor at the same second; before the clock is known it shows a fixed line.
 */
export function Telemetry() {
  const { t, num } = useI18n();
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);

  if (now === null) {
    return <p className="vt-mono vt-readout"><span className="vt-live" aria-hidden="true" /><span>{t({ en: "VO-17 · 512 km · pass 4417 · downlink in 06:12", fr: "VO-17 · 512 km · passage 4417 · transmission dans 06:12", ar: "VO-17 · 512 كم · المرور 4417 · الإرسال بعد 06:12", da: "VO-17 · 512 كم · الدوزة 4417 · الإرسال من دابا 06:12" })}</span></p>;
  }
  const d = new Date(now);
  const sec = Math.floor(now / 1000);
  const ofDay = d.getUTCHours() * 3600 + d.getUTCMinutes() * 60 + d.getUTCSeconds();
  const k = Math.floor(sec / CONTACT);
  const left = CONTACT - (sec % CONTACT);
  const station = t(STATION_NAME[STATIONS[k % STATIONS.length][0]]);
  const sat = `VO-${pad(1 + ((k * 7) % 48))}`;
  return (
    <p className="vt-mono vt-readout" data-live>
      <span className="vt-live" aria-hidden="true" />
      <span><i>UTC</i> <bdi dir="ltr">{pad(d.getUTCHours())}:{pad(d.getUTCMinutes())}:{pad(d.getUTCSeconds())}</bdi></span>
      <span><i>{t({ en: "Imaged today", fr: "Imagé aujourd’hui", ar: "صُوّر اليوم", da: "تصوّر اليوم" })}</i> {t({ en: `${num(Math.floor(ofDay * RATE))} km²`, fr: `${num(Math.floor(ofDay * RATE))} km²`, ar: `${num(Math.floor(ofDay * RATE))} كم²`, da: `${num(Math.floor(ofDay * RATE))} كم²` })}</span>
      <span><i>{t({ en: "Next downlink", fr: "Prochaine transmission", ar: "الإرسال التالي", da: "الإرسال الجاي" })}</i> {t({ en: <>{sat} to {station} in {pad(Math.floor(left / 60))}:{pad(left % 60)}</>, fr: <>{sat} vers {station} dans {pad(Math.floor(left / 60))}:{pad(left % 60)}</>, ar: <><bdi dir="ltr">{sat}</bdi> إلى {station} بعد <bdi dir="ltr">{pad(Math.floor(left / 60))}:{pad(left % 60)}</bdi></>, da: <><bdi dir="ltr">{sat}</bdi> ل {station} من دابا <bdi dir="ltr">{pad(Math.floor(left / 60))}:{pad(left % 60)}</bdi></> })}</span>
    </p>
  );
}
