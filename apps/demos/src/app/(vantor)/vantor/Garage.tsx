"use client";
import { useEffect, useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import { useDemoStore } from "@/kit/useDemoStore";
import { PaintedCar } from "./Car";
import { BASE, INTERIORS, PAINTS, ROUTES, SHOWROOMS, WHEELS, modelById, priceLines, type Booking, type Build } from "./data";
import { STORE } from "./ui";

/** Saved builds and booked drives, kept in this browser. */
export function Garage() {
  const { t, money, date } = useI18n();
  const eur = (v: number) => money(v, "EUR", { maximumFractionDigits: 0 });
  const [builds, setBuilds] = useDemoStore<Build[]>(STORE.builds, []);
  const [bookings, setBookings] = useDemoStore<Booking[]>(STORE.bookings, []);
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(true); }, []);
  if (!ready) return <div className="vm-garage-wait" aria-hidden="true" />;

  return (
    <div className="vm-garage-page">
      <section aria-labelledby="vm-g-drives">
        <h2 id="vm-g-drives">{t({ en: "Night drives", fr: "Essais de nuit", ar: "القيادات الليلية", da: "التجارب ف الليل" })}</h2>
        {bookings.length === 0 ? (
          <div className="vm-empty">
            <p>{t({ en: "No drive booked yet. Drives start at 19:30, 21:00 or 22:30 and cost nothing.", fr: "Aucun essai réservé pour l’instant. Départs à 19 h 30, 21 h ou 22 h 30, sans frais.", ar: "لا توجد تجربة محجوزة بعد. تنطلق التجارب في 19:30 أو 21:00 أو 22:30 ومجانًا.", da: "مازال ما حجزتي حتى تجربة. كيخرجو ف 19:30، 21:00 ولا 22:30 وفابور." })}</p>
            <Link className="vm-btn vm-btn-sm" href={`${BASE}/test-drive`}>{t({ en: "Book a night drive", fr: "Réserver un essai de nuit", ar: "احجز قيادة ليلية", da: "حجز تجربة ف الليل" })}</Link>
          </div>
        ) : (
          <ul className="vm-g-list">
            {bookings.map((b) => {
              const m = modelById(b.model)!;
              const room = SHOWROOMS.find((s) => s.id === b.showroom)!;
              const r = ROUTES.find((x) => x.id === b.route)!;
              return (
                <li key={b.id} className="vm-g-drive">
                  <div>
                    <p className="vm-g-when">{date(b.date, { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" })}, <bdi dir="ltr">{b.slot}</bdi></p>
                    <h3 dir="ltr">{m.name}</h3>
                    <p className="vm-muted">{t(r.name)}, {t(room.city)}. {t({ en: "Reference", fr: "Référence", ar: "المرجع", da: "المرجع" })} <b dir="ltr">{b.id}</b></p>
                  </div>
                  <button type="button" className="vm-link" onClick={() => setBookings((xs) => xs.filter((x) => x.id !== b.id))}>{t({ en: "Cancel drive", fr: "Annuler l’essai", ar: "ألغِ التجربة", da: "لغي التجربة" })}</button>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section aria-labelledby="vm-g-builds">
        <h2 id="vm-g-builds">{t({ en: "Saved builds", fr: "Configurations enregistrées", ar: "التهيئات المحفوظة", da: "التركيبات المسجّلين" })}</h2>
        {builds.length === 0 ? (
          <div className="vm-empty">
            <p>{t({ en: "Nothing saved yet. Configure a car and save it here to compare paints and prices side by side.", fr: "Rien d’enregistré pour l’instant. Configurez une voiture et enregistrez-la ici pour comparer teintes et prix.", ar: "لا شيء محفوظ بعد. هيّئ سيارة واحفظها هنا لتقارن الألوان والأسعار جنبًا إلى جنب.", da: "مازال ما سجّلتي والو. ركّب طوموبيل وسجّلها هنا باش تقارن الصباغات والأثمنة." })}</p>
            <Link className="vm-btn vm-btn-sm" href={`${BASE}/configure`}>{t({ en: "Configure your car", fr: "Configurer votre voiture", ar: "هيّئ سيارتك", da: "ركّب الطوموبيل ديالك" })}</Link>
          </div>
        ) : (
          <ul className="vm-g-builds">
            {builds.map((b) => {
              const m = modelById(b.model)!;
              const paint = PAINTS.find((p) => p.id === b.paint)!;
              const wheel = WHEELS.find((w) => w.id === b.wheel)!;
              const inside = INTERIORS.find((i) => i.id === b.interior)!;
              return (
                <li key={b.id} className="vm-g-build">
                  <PaintedCar model={b.model} paint={b.paint} wheel={b.wheel} label={`${m.name}, ${t(paint.name)}`} />
                  <h3 dir="ltr">{m.name}</h3>
                  <p className="vm-muted">{t(paint.name)}, {t(wheel.name)}, {t(inside.name)}</p>
                  <p className="vm-g-price" dir="ltr">{eur(priceLines(b).total)}</p>
                  <div className="vm-actions">
                    <Link className="vm-btn vm-btn-sm" href={`${BASE}/configure?build=${b.id}`}>{t({ en: "Edit", fr: "Modifier", ar: "عدّل", da: "بدّل" })}</Link>
                    <Link className="vm-link" href={`${BASE}/test-drive?build=${b.id}`}>{t({ en: "Drive this build", fr: "Essayer cette configuration", ar: "جرّب هذه التهيئة", da: "جرّب هاد التركيب" })}</Link>
                    <button type="button" className="vm-link vm-link-quiet" onClick={() => setBuilds((xs) => xs.filter((x) => x.id !== b.id))}>{t({ en: "Remove", fr: "Supprimer", ar: "احذف", da: "حيّد" })}</button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
