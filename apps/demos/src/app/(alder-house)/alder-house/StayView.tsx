"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "@/kit/i18n/client";
import { L } from "./copy";
import {
  ADDRESS, ARRIVALS, ARRIVAL_LABEL, BASE, EXTRA_INFO, PHONE, adultsTx, cancellationFee, childrenTx, fmtLong, freeCancelUntil, nightsBetween, quote, roomById, supperEvenings,
  type Booking, type Extras,
} from "./data";
import { Photo, Stepper, useBookings, useFmt, useToday } from "./ui";

/** The calendar file stays in English: it is read by calendar software, not shown on the page. */
function icsFor(b: Booking) {
  const r = roomById(b.room)!;
  const d = (s: string) => s.replaceAll("-", "");
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
  return [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//The Alder House//Booking//EN", "CALSCALE:GREGORIAN", "BEGIN:VEVENT",
    `UID:${b.ref}@alderhouse.example`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${d(b.from)}`, `DTEND;VALUE=DATE:${d(b.to)}`,
    `SUMMARY:Stay at The Alder House (${r.name})`, `LOCATION:${ADDRESS.replaceAll(",", "\\,")}`,
    `DESCRIPTION:Booking ${b.ref}. Check-in from 3pm\\, check-out by 11am. ${PHONE}`, "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n");
}

export function StayView({ ref_ }: { ref_: string }) {
  const { t, usd, d: fd, loc } = useFmt();
  const [bookings, setBookings] = useBookings();
  const today = useToday();
  const params = useSearchParams();
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [draft, setDraft] = useState<Extras | null>(null);
  const [note, setNote] = useState("");
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { const x = setTimeout(() => setLoaded(true), 50); return () => clearTimeout(x); }, []);

  const b = bookings.find((x) => x.ref === ref_);
  if (!b) {
    if (!loaded) return <div className="ah-section"><div className="ah-cal-skeleton" /></div>;
    return (
      <section className="ah-section ah-narrow">
        <h1 className="ah-h1">{t({ en: <>We couldn&apos;t find booking {ref_}</>, fr: <>Nous n’avons pas trouvé la réservation {ref_}</>, ar: <>لم نعثر على الحجز <bdi dir="ltr">{ref_}</bdi></>, da: <>ما لقيناش الحجز <bdi dir="ltr">{ref_}</bdi></> })}</h1>
        <p className="ah-lead">{t({
          en: <>Bookings are kept in the browser they were made in. Try <Link href={`${BASE}/my-stays`}>My stays</Link>, or call us on {PHONE} and we&apos;ll find it.</>,
          fr: <>Les réservations sont conservées dans le navigateur où elles ont été faites. Essayez <Link href={`${BASE}/my-stays`}>Mes séjours</Link>, ou appelez-nous au {PHONE} et nous la retrouverons.</>,
          ar: <>تُحفظ الحجوزات في المتصفح الذي أُجريت منه. جرّب <Link href={`${BASE}/my-stays`}>إقاماتي</Link>، أو اتصل بنا على <bdi dir="ltr">{PHONE}</bdi> وسنجده.</>,
          da: <>الحجوزات كيتحفظو ف المتصفح اللي تدارو منو. جرّب <Link href={`${BASE}/my-stays`}>الإقامات ديالي</Link>، ولا عيط لينا ف <bdi dir="ltr">{PHONE}</bdi> ونلقاوه.</>,
        })}</p>
        <Link className="ah-btn" href={`${BASE}/book`}>{t(L.book)}</Link>
      </section>
    );
  }

  const r = roomById(b.room)!;
  const guests = b.adults + b.children;
  const extras = draft ?? b.extras;
  const q = quote(r, b.from, b.to, guests, extras, b.offer);
  const fee = today ? cancellationFee(b, today) : 0;
  const past = today ? b.to < today : false;
  const daysOut = today ? nightsBetween(today, b.from) : 0;
  const active = b.status === "confirmed" && !past;
  const update = (patch: Partial<Booking>) => setBookings((list) => list.map((x) => (x.ref === b.ref ? { ...x, ...patch } : x)));
  const fresh = params.get("new") === "1";
  const changed = params.get("changed") === "1";
  const refB = <bdi dir="ltr">{b.ref}</bdi>;
  const bookingWord = t({ en: "Booking", fr: "Réservation", ar: "الحجز", da: "الحجز" });
  const arrival = ARRIVAL_LABEL[b.guest.arrival] ? t(ARRIVAL_LABEL[b.guest.arrival]) : b.guest.arrival;

  function download() {
    const url = URL.createObjectURL(new Blob([icsFor(b!)], { type: "text/calendar" }));
    const a = document.createElement("a");
    a.href = url; a.download = `alder-house-${b!.ref}.ics`; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  const when = daysOut === 0 ? t({ en: "today", fr: "aujourd’hui", ar: "اليوم", da: "ليوم" }) : daysOut === 1 ? t({ en: "tomorrow", fr: "demain", ar: "غدًا", da: "غدا" }) : t({ en: `in ${daysOut} days`, fr: `dans ${daysOut} jours`, ar: `بعد ${daysOut} ${daysOut <= 10 ? "أيام" : "يومًا"}`, da: `من هنا ${daysOut} يام` });

  return (
    <section className="ah-section ah-stay">
      <header className="ah-stay-head">
        {b.status === "cancelled" ? (
          <>
            <p className="ah-eyebrow">{bookingWord} {refB}</p>
            <h1 className="ah-h1">{b.replacedBy ? t({ en: "This booking was changed", fr: "Cette réservation a été modifiée", ar: "عُدّل هذا الحجز", da: "هاد الحجز تبدل" }) : t({ en: "This booking is cancelled", fr: "Cette réservation est annulée", ar: "أُلغي هذا الحجز", da: "هاد الحجز تلغى" })}</h1>
            <p className="ah-lead">{b.replacedBy
              ? t({ en: <>It was replaced by <Link href={`${BASE}/stay/${b.replacedBy}`}>{b.replacedBy}</Link>.</>, fr: <>Elle a été remplacée par <Link href={`${BASE}/stay/${b.replacedBy}`}>{b.replacedBy}</Link>.</>, ar: <>حلّ محلّه الحجز <Link href={`${BASE}/stay/${b.replacedBy}`} dir="ltr">{b.replacedBy}</Link>.</>, da: <>تبدل بالحجز <Link href={`${BASE}/stay/${b.replacedBy}`} dir="ltr">{b.replacedBy}</Link>.</> })
              : <>{t({ en: "Cancelled on", fr: "Annulée le", ar: "أُلغي في", da: "تلغى نهار" })} {b.cancelledAt ? new Date(b.cancelledAt).toLocaleDateString(loc, { month: "long", day: "numeric" }) : "—"}. {b.fee ? t({ en: `A cancellation charge of ${usd(b.fee)} applies.`, fr: `Des frais d’annulation de ${usd(b.fee)} s’appliquent.`, ar: `تُطبَّق رسوم إلغاء قدرها ${usd(b.fee)}.`, da: `كاينين مصاريف ديال الإلغاء: ${usd(b.fee)}.` }) : t({ en: "There is nothing to pay.", fr: "Il n’y a rien à payer.", ar: "لا شيء عليك دفعه.", da: "ما عليك والو." })}</>}</p>
          </>
        ) : (
          <>
            <p className="ah-eyebrow">{bookingWord} {refB} · {t({ en: "confirmed", fr: "confirmée", ar: "مؤكَّد", da: "مأكّد" })}</p>
            <h1 className="ah-h1">{fresh ? t({ en: `You're booked, ${b.guest.first}.`, fr: `C’est réservé, ${b.guest.first}.`, ar: `تم حجزك يا ${b.guest.first}.`, da: `الحجز ديالك تدار، ${b.guest.first}.` }) : changed ? t({ en: "Your new dates are confirmed.", fr: "Vos nouvelles dates sont confirmées.", ar: "تأكدت تواريخك الجديدة.", da: "التواريخ الجداد ديالك تأكدو." }) : past ? t({ en: "Thank you for staying with us.", fr: "Merci d’avoir séjourné chez nous.", ar: "شكرًا لإقامتك معنا.", da: "شكرا حيت بتّي عندنا." }) : t({ en: `See you ${when}, ${b.guest.first}.`, fr: `À ${daysOut === 0 ? "tout à l’heure" : daysOut === 1 ? "demain" : `dans ${daysOut} jours`}, ${b.guest.first}.`, ar: `نراك ${when} يا ${b.guest.first}.`, da: `نتلاقاو ${when}، ${b.guest.first}.` })}</h1>
            <p className="ah-lead">{fresh || changed
              ? t({ en: <>A confirmation is on its way to {b.guest.email}. Keep this page: you can add extras, change your dates or cancel from here.</>, fr: <>Une confirmation part vers {b.guest.email}. Gardez cette page : vous pouvez y ajouter des options, changer vos dates ou annuler.</>, ar: <>رسالة التأكيد في طريقها إلى <bdi dir="ltr">{b.guest.email}</bdi>. احتفظ بهذه الصفحة: يمكنك منها إضافة الإضافات أو تغيير التواريخ أو الإلغاء.</>, da: <>التأكيد غادي يوصلك ف <bdi dir="ltr">{b.guest.email}</bdi>. خلّي هاد الصفحة: من هنا تقدر تزيد شي حوايج، تبدل التواريخ ولا تلغي.</> })
              : t({ en: "Everything about your stay is on this page.", fr: "Tout sur votre séjour est sur cette page.", ar: "كل ما يخص إقامتك موجود في هذه الصفحة.", da: "كلشي على الإقامة ديالك كاين ف هاد الصفحة." })}</p>
          </>
        )}
      </header>

      <div className="ah-stay-grid">
        <div className="ah-stay-main">
          <article className="ah-stay-card">
            <Photo r={r} />
            <div>
              <h2><bdi>{r.name}</bdi> <small>{t(r.kind)}</small></h2>
              <dl className="ah-stay-facts">
                <div><dt>{t(L.checkIn)}</dt><dd>{fmtLong(b.from, loc)}<small>{t({ en: `from 3pm · arriving ${arrival}`, fr: `dès 15:00 · arrivée ${arrival}`, ar: `من 3 عصرًا · الوصول ${arrival}`, da: `من 3 د العشية · الوصول ${arrival}` })}</small></dd></div>
                <div><dt>{t(L.checkOut)}</dt><dd>{fmtLong(b.to, loc)}<small>{extras.late ? t({ en: "by 2pm (late check-out)", fr: "avant 14:00 (départ tardif)", ar: "قبل 2 ظهرًا (مغادرة متأخرة)", da: "قبل 2 د العشية (خروج معطّل)" }) : t({ en: "by 11am", fr: "avant 11:00", ar: "قبل 11 صباحًا", da: "قبل 11 د الصباح" })}</small></dd></div>
                <div><dt>{t({ en: "Guests", fr: "Voyageurs", ar: "الضيوف", da: "الضياف" })}</dt><dd>{t(adultsTx(b.adults))}{b.children ? `${t({ en: ", ", fr: ", ", ar: "، ", da: "، " })}${t(childrenTx(b.children))}` : ""}</dd></div>
                <div><dt>{t({ en: "Name", fr: "Nom", ar: "الاسم", da: "السمية" })}</dt><dd>{b.guest.first} {b.guest.last}<small><bdi dir="ltr">{b.guest.email}</bdi> · <bdi dir="ltr">{b.guest.phone}</bdi></small></dd></div>
              </dl>
            </div>
          </article>

          {b.status === "confirmed" && (
            <div className="ah-actions">
              <button type="button" className="ah-btn ah-btn-ghost" onClick={download}>{t({ en: "Add to calendar", fr: "Ajouter à l’agenda", ar: "أضف إلى التقويم", da: "زيدها للأجندة" })}</button>
              <Link className="ah-btn ah-btn-ghost" href={`${BASE}/getting-here`}>{t({ en: "Directions", fr: "Itinéraire", ar: "الاتجاهات", da: "الطريق" })}</Link>
              <button type="button" className="ah-btn ah-btn-ghost" onClick={() => print()}>{t({ en: "Print", fr: "Imprimer", ar: "طباعة", da: "طبع" })}</button>
              {active && <Link className="ah-btn ah-btn-ghost" href={`${BASE}/book?modify=${b.ref}&room=${b.room}`}>{t({ en: "Change dates", fr: "Changer les dates", ar: "غيّر التواريخ", da: "بدّل التواريخ" })}</Link>}
            </div>
          )}

          {active && (
            <section className="ah-stay-block" aria-labelledby="st-extras">
              <h2 id="st-extras">{t({ en: "Extras for your stay", fr: "Options pour votre séjour", ar: "إضافات لإقامتك", da: "زيادات للإقامة ديالك" })}</h2>
              <div className="ah-extras ah-extras-compact">
                <div className="ah-extra">
                  <p className="ah-extra-h">{t(EXTRA_INFO.supper.name)} <span>{usd(EXTRA_INFO.supper.price)} {t({ en: "per person", fr: "par personne", ar: "للشخص", da: "للواحد" })}</span></p>
                  {supperEvenings(b.from, b.to).length ? (
                    <div className="ah-chips">{supperEvenings(b.from, b.to).map((n) => { const on = extras.supper.includes(n); return <button key={n} type="button" aria-pressed={on} onClick={() => setDraft({ ...extras, supper: on ? extras.supper.filter((x) => x !== n) : [...extras.supper, n].sort() })}>{fd(n)}</button>; })}</div>
                  ) : <p className="ah-muted ah-small">{t({ en: "Not served on the evenings of your stay.", fr: "Pas servi les soirs de votre séjour.", ar: "لا يُقدَّم في أمسيات إقامتك.", da: "ما كيتقدّمش ف العشيات ديال الإقامة ديالك." })}</p>}
                </div>
                {(["sauna", "picnic", "bike"] as const).map((k) => (
                  <div className="ah-extra" key={k}>
                    <p className="ah-extra-h">{t(EXTRA_INFO[k].name)} <span>{usd(EXTRA_INFO[k].price)}</span></p>
                    <Stepper label={k === "sauna" ? t({ en: "Hours", fr: "Heures", ar: "الساعات", da: "السوايع" }) : k === "picnic" ? t({ en: "Baskets", fr: "Paniers", ar: "السلال", da: "القفف" }) : t({ en: "Bikes", fr: "Vélos", ar: "الدراجات", da: "البيكالات" })} value={extras[k]} min={0} max={k === "bike" ? guests : 6} onChange={(n) => setDraft({ ...extras, [k]: n })} />
                  </div>
                ))}
                {(["late", "flowers"] as const).map((k) => (
                  <label className="ah-extra ah-extra-toggle" key={k}>
                    <input type="checkbox" checked={extras[k]} onChange={(e) => setDraft({ ...extras, [k]: e.target.checked })} />
                    <span><span className="ah-extra-h">{t(EXTRA_INFO[k].name)} <span>{usd(EXTRA_INFO[k].price)}</span></span></span>
                  </label>
                ))}
              </div>
              {draft && (
                <div className="ah-save-bar">
                  <span>{t({ en: "New total", fr: "Nouveau total", ar: "المجموع الجديد", da: "المجموع الجديد" })} {usd(q.total)}</span>
                  <button type="button" className="ah-btn" onClick={() => { update({ extras: draft, total: q.total }); setDraft(null); setNote(t({ en: "Extras updated. We'll have everything ready.", fr: "Options mises à jour. Tout sera prêt.", ar: "حُدّثت الإضافات. سيكون كل شيء جاهزًا.", da: "الزيادات تبدلو. غادي يكون كلشي واجد." })); }}>{t({ en: "Save extras", fr: "Enregistrer les options", ar: "احفظ الإضافات", da: "سجّل الزيادات" })}</button>
                  <button type="button" className="ah-link" onClick={() => setDraft(null)}>{t({ en: "Undo", fr: "Annuler", ar: "تراجع", da: "رجّع" })}</button>
                </div>
              )}
              {note && <p className="ah-ok" role="status">{note}</p>}
            </section>
          )}

          {active && (
            <section className="ah-stay-block" aria-labelledby="st-arrive">
              <h2 id="st-arrive">{t({ en: "Before you arrive", fr: "Avant votre arrivée", ar: "قبل وصولك", da: "قبل ما توصل" })}</h2>
              <div className="ah-form-grid">
                <div className="ah-field"><label htmlFor="st-arrival">{t({ en: "Arrival time", fr: "Heure d’arrivée", ar: "وقت الوصول", da: "وقت الوصول" })}</label><select id="st-arrival" value={b.guest.arrival} onChange={(e) => { update({ guest: { ...b.guest, arrival: e.target.value } }); setNote(t({ en: "Arrival time saved.", fr: "Heure d’arrivée enregistrée.", ar: "حُفظ وقت الوصول.", da: "وقت الوصول تسجّل." })); }}>{ARRIVALS.map((x) => <option key={x} value={x}>{ARRIVAL_LABEL[x] ? t(ARRIVAL_LABEL[x]) : x}</option>)}</select></div>
                <div className="ah-field" data-wide><label htmlFor="st-req">{t({ en: "Requests", fr: "Demandes", ar: "الطلبات", da: "الطلبات" })}</label><textarea id="st-req" rows={3} defaultValue={b.guest.requests} onBlur={(e) => { if (e.target.value !== b.guest.requests) { update({ guest: { ...b.guest, requests: e.target.value } }); setNote(t({ en: "Requests saved.", fr: "Demandes enregistrées.", ar: "حُفظت الطلبات.", da: "الطلبات تسجّلو." })); } }} placeholder={t({ en: "Allergies, a cot, an anniversary…", fr: "Allergies, un lit bébé, un anniversaire…", ar: "حساسية، سرير طفل، ذكرى سنوية…", da: "حساسية، ناموسية ديال البيبي، ذكرى…" })} /></div>
              </div>
            </section>
          )}

          {active && (
            <section className="ah-stay-block ah-cancel" aria-labelledby="st-cancel">
              <h2 id="st-cancel">{t({ en: "Cancel", fr: "Annuler", ar: "الإلغاء", da: "الإلغاء" })}</h2>
              {!confirmCancel ? (
                <>
                  <p className="ah-muted">{fee ? t({ en: `Your arrival is less than 7 days away, so cancelling now costs the first night (${usd(fee)}).`, fr: `Votre arrivée est dans moins de 7 jours : annuler maintenant coûte la première nuit (${usd(fee)}).`, ar: `يفصلك عن الوصول أقل من 7 أيام، لذا يكلّفك الإلغاء الآن الليلة الأولى (${usd(fee)}).`, da: `باقي ليك قل من 7 أيام باش توصل، داكشي علاش الإلغاء دابا كيكلفك الليلة اللولة (${usd(fee)}).` }) : t({ en: `Free until ${fd(freeCancelUntil(b.from))}. After that, the first night is charged.`, fr: `Gratuit jusqu’au ${fd(freeCancelUntil(b.from))}. Ensuite, la première nuit est facturée.`, ar: `مجاني حتى ${fd(freeCancelUntil(b.from))}. وبعدها تُحتسب الليلة الأولى.`, da: `فابور حتى ل ${fd(freeCancelUntil(b.from))}. من بعد، كتتحسب الليلة اللولة.` })}</p>
                  <button type="button" className="ah-btn ah-btn-danger" onClick={() => setConfirmCancel(true)}>{t({ en: "Cancel this booking", fr: "Annuler cette réservation", ar: "ألغِ هذا الحجز", da: "لغي هاد الحجز" })}</button>
                </>
              ) : (
                <div className="ah-confirm" role="alertdialog" aria-labelledby="st-cancel-q">
                  <p id="st-cancel-q"><b>{t({ en: "Cancel", fr: "Annuler", ar: "إلغاء", da: "تلغي" })} {refB}{t({ en: "?", fr: " ?", ar: "؟", da: "؟" })}</b> {fee ? t({ en: `A charge of ${usd(fee)} applies.`, fr: `Des frais de ${usd(fee)} s’appliquent.`, ar: `تُطبَّق رسوم قدرها ${usd(fee)}.`, da: `كاينين مصاريف ديال ${usd(fee)}.` }) : t({ en: "You won't be charged.", fr: "Rien ne vous sera facturé.", ar: "لن يُحتسب عليك شيء.", da: "ما غادي تخلص والو." })}</p>
                  <div className="ah-cta">
                    <button type="button" className="ah-btn ah-btn-danger" onClick={() => { update({ status: "cancelled", cancelledAt: Date.now(), fee }); setConfirmCancel(false); scrollTo({ top: 0, behavior: "smooth" }); }}>{t({ en: "Yes, cancel it", fr: "Oui, annuler", ar: "نعم، ألغِه", da: "إيه، لغيه" })}</button>
                    <button type="button" className="ah-btn ah-btn-ghost" onClick={() => setConfirmCancel(false)}>{t({ en: "Keep my booking", fr: "Garder ma réservation", ar: "احتفظ بحجزي", da: "خلّي الحجز ديالي" })}</button>
                  </div>
                </div>
              )}
            </section>
          )}
        </div>

        <aside className="ah-summary">
          <h2>{t({ en: "Price", fr: "Prix", ar: "السعر", da: "الثمن" })}</h2>
          <details className="ah-nights" open>
            <summary>{t(L.room)} · {usd(q.room)}</summary>
            <ul>{q.nights.map((n) => <li key={n.date}><span>{fd(n.date)}</span><span>{usd(n.price)}</span></li>)}</ul>
          </details>
          <dl className="ah-lines">
            {q.extras.map((x) => <div key={x.key}><dt>{t(x.label)}</dt><dd>{usd(x.amount)}</dd></div>)}
            {q.offer && q.offer.amount > 0 && <div className="ah-save"><dt>{t(q.offer.label)}</dt><dd>−{usd(q.offer.amount)}</dd></div>}
            {q.offer?.perk && <div className="ah-save"><dt>{t(q.offer.perk)}</dt><dd>{t(L.included)}</dd></div>}
            <div><dt>{t(L.taxes)}</dt><dd>{usd(q.tax)}</dd></div>
            <div className="ah-lines-total"><dt>{b.status === "cancelled" ? t({ en: "Was", fr: "Montant initial", ar: "كان", da: "كان" }) : t(L.total)}</dt><dd>{usd(q.total)}</dd></div>
          </dl>
          <p className="ah-muted ah-small">{t({ en: "Paid at the end of your stay. Breakfast included.", fr: "Réglé à la fin de votre séjour. Petit-déjeuner compris.", ar: "يُدفع في نهاية إقامتك. الفطور مشمول.", da: "كتخلص ف اللخر ديال الإقامة. والفطور داخل." })}</p>
          <p className="ah-muted ah-small">{t({ en: <>Questions? Call {PHONE} or reply to your confirmation email.</>, fr: <>Des questions ? Appelez le {PHONE} ou répondez à votre e-mail de confirmation.</>, ar: <>أسئلة؟ اتصل على <bdi dir="ltr">{PHONE}</bdi> أو ردّ على رسالة التأكيد.</>, da: <>عندك شي سؤال؟ عيط ل <bdi dir="ltr">{PHONE}</bdi> ولا جاوب على الإيميل ديال التأكيد.</> })}</p>
        </aside>
      </div>
    </section>
  );
}
