"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import type { I18n } from "@/kit/i18n/core";
import { CARE, insurerLabel } from "./BookingFlow";
import { ADDRESS, BASE, LATE_CANCEL_FEE, PHONE, clock, fmtLong, personById, priceText, toMin, toTime, treatmentById, usd, type Appt } from "./data";
import { Avatar, useAppts } from "./ui";

function ics(i: I18n, a: Appt) {
  const t = treatmentById(a.treatment)!;
  const p = personById(a.person)!;
  const dt = (d: string, m: number) => `${d.replaceAll("-", "")}T${toTime(m).replace(":", "")}00`;
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
  const summary = i.t({ en: `${i.t(t.visit.name)} with ${i.t(p.name)}`, fr: `${i.t(t.visit.name)} avec ${i.t(p.name)}`, ar: `${i.t(t.visit.name)} مع ${i.t(p.name)}`, da: `${i.t(t.visit.name)} مع ${i.t(p.name)}` });
  const desc = i.t({ en: `Brightsmile Dental appointment ${a.ref}.`, fr: `Rendez-vous Brightsmile Dental ${a.ref}.`, ar: `موعد Brightsmile Dental رقم ${a.ref}.`, da: `موعد Brightsmile Dental رقم ${a.ref}.` });
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Brightsmile Dental//Appointments//EN", "BEGIN:VEVENT", `UID:${a.ref}@brightsmile.example`, `DTSTAMP:${stamp}`,
    `DTSTART;TZID=America/Los_Angeles:${dt(a.date, toMin(a.time))}`, `DTEND;TZID=America/Los_Angeles:${dt(a.date, toMin(a.time) + a.mins)}`,
    `SUMMARY:${summary}`, `LOCATION:${ADDRESS.replaceAll(",", "\\,")}`, `DESCRIPTION:${desc} ${PHONE}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
}

export function AppointmentView({ refId }: { refId: string }) {
  const i = useI18n();
  const { t, lang } = i;
  const [appts, setAppts] = useAppts();
  const params = useSearchParams();
  const [ask, setAsk] = useState(false);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { const x = setTimeout(() => setLoaded(true), 60); return () => clearTimeout(x); }, []);
  const a = appts.find((x) => x.ref === refId);
  const tel = <a href="tel:+15035550142" dir="ltr">{PHONE}</a>;
  const ref = (r: string) => <bdi dir="ltr">{r}</bdi>;

  if (!a) {
    if (!loaded) return <div className="bs-wrap"><div className="bs-skeleton" /></div>;
    const mine = <Link href={`${BASE}/appointments`}>{t({ en: "My appointments", fr: "Mes rendez-vous", ar: "مواعيدي", da: "المواعيد ديالي" })}</Link>;
    return (
      <section className="bs-wrap bs-narrow">
        <h1 className="bs-h1">{t({ en: <>We couldn&apos;t find {ref(refId)}</>, fr: <>Nous n’avons pas trouvé {ref(refId)}</>, ar: <>لم نعثر على {ref(refId)}</>, da: <>ما لقيناش {ref(refId)}</> })}</h1>
        <p className="bs-lead">{t({
          en: <>Appointments are kept in the browser they were booked in. Try {mine}, or call {tel}.</>,
          fr: <>Les rendez-vous sont conservés dans le navigateur où ils ont été pris. Essayez {mine}, ou appelez le {tel}.</>,
          ar: <>تُحفظ المواعيد في المتصفح الذي حُجزت منه. جرّب {mine}، أو اتصل على {tel}.</>,
          da: <>المواعيد كيتحفظو ف البراوزر اللي تحجزو منو. جرّب {mine}، ولا عيّط لـ{tel}.</>,
        })}</p>
        <Link className="bs-btn" href={`${BASE}/book`}>{t({ en: "Book an appointment", fr: "Prendre rendez-vous", ar: "احجز موعدًا", da: "حجز موعد" })}</Link>
      </section>
    );
  }
  const x = treatmentById(a.treatment)!;
  const p = personById(a.person)!;
  const start = new Date(`${a.date}T${a.time}:00`);
  const hoursLeft = (start.getTime() - Date.now()) / 36e5;
  const late = hoursLeft < 24;
  const past = hoursLeft < 0;
  const who = a.patient.forWhom === "child" ? a.patient.childName : a.patient.first;
  const update = (patch: Partial<Appt>) => setAppts((l) => l.map((y) => (y.ref === a.ref ? { ...y, ...patch } : y)));
  function download() {
    const url = URL.createObjectURL(new Blob([ics(i, a!)], { type: "text/calendar" }));
    const el = document.createElement("a"); el.href = url; el.download = `brightsmile-${a!.ref}.ics`; el.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  const ins = a.patient.insurer;
  const insName = ins && insurerLabel[ins] ? t(insurerLabel[ins]) : ins;
  const fee = usd(i, LATE_CANCEL_FEE);
  const before = [
    a.patient.isNew
      ? t({ en: "Arrive 10 minutes early so we can take a few details and say hello.", fr: "Arrivez 10 minutes en avance pour que nous prenions quelques informations et fassions connaissance.", ar: "احضر قبل الموعد بعشر دقائق لنأخذ بعض البيانات ونتعرّف إليك.", da: "جي 10 دقايق قبل باش ناخدو شي معلومات ونتعرفو عليك." })
      : t({ en: "Arrive a few minutes early so you're not rushed.", fr: "Arrivez quelques minutes en avance pour ne pas être pressé.", ar: "احضر قبل الموعد ببضع دقائق كي لا تستعجل.", da: "جي شي دقايق قبل باش ما تكونش مزروب." }),
    ins && ins !== CARE
      ? t({ en: `Bring your ${insName} card, or a photo of it.`, fr: `Apportez votre carte ${insName}, ou une photo.`, ar: `أحضر بطاقة ${insName} أو صورة منها.`, da: `جيب الكارطة ديال ${insName}، ولا تصويرة ديالها.` })
      : t({ en: "No insurance? We'll give you a written estimate before any treatment.", fr: "Pas d’assurance ? Nous vous remettons un devis écrit avant tout soin.", ar: "بلا تأمين؟ سنعطيك تقديرًا مكتوبًا قبل أي علاج.", da: "ما عندكش تأمين؟ غادي نعطيوك تقدير مكتوب قبل أي علاج." }),
    t({ en: "Bring a list of any medicines you take.", fr: "Apportez la liste de vos médicaments.", ar: "أحضر قائمة بالأدوية التي تتناولها.", da: "جيب لائحة ديال الدوا اللي كتاخد." }),
    x.id === "whitening"
      ? t({ en: "Have a professional cleaning in the last six months? Great. If not, tell us and we'll check first.", fr: "Un détartrage professionnel ces six derniers mois ? Parfait. Sinon, dites-le-nous et nous vérifierons d’abord.", ar: "أجريت تنظيفًا احترافيًا خلال الأشهر الستة الماضية؟ ممتاز. وإن لم تفعل، أخبرنا وسنفحص أولًا.", da: "درتي تنظيف عند الطبيب ف آخر ستة شهور؟ مزيان. إلا لا، قولها لينا ونشوفو هو اللول." })
      : x.id === "kids"
        ? t({ en: "Bring a favourite toy if it helps. Morning visits suit most young children.", fr: "Apportez un jouet préféré si cela aide. Les visites du matin conviennent à la plupart des jeunes enfants.", ar: "أحضر لعبته المفضلة إن كان ذلك يساعد. تناسب زيارات الصباح معظم الأطفال الصغار.", da: "جيب اللعبة اللي كيبغي إلا كتعاون. مواعيد الصباح كيناسبو أغلب الدراري الصغار." })
        : x.id === "emergency"
          ? t({ en: "If the pain gets worse or you have swelling that affects breathing or swallowing, go to the emergency room.", fr: "Si la douleur s’aggrave ou si un gonflement gêne la respiration ou la déglutition, allez aux urgences.", ar: "إذا اشتدّ الألم أو ظهر تورّم يؤثّر في التنفس أو البلع، فتوجّه إلى قسم الطوارئ.", da: "إلا زاد الحريق ولا كاين نفخة كتأثر على التنفس ولا البلع، سير للمستعجلات." })
          : t({ en: "Eat normally beforehand and brush your teeth if you can.", fr: "Mangez normalement avant et brossez-vous les dents si possible.", ar: "تناول طعامك كالمعتاد قبل الموعد ونظّف أسنانك إن استطعت.", da: "كول عادي قبل وغسل سنانك إلا قدرتي." }),
  ];
  const name = lang === "en" || lang === "fr" ? t(x.visit.name).toLowerCase() : t(x.visit.name);
  const when = fmtLong(i, a.date);

  return (
    <section className="bs-wrap bs-appt">
      <header className="bs-appt-head">
        {a.status === "cancelled" ? (
          <>
            <p className="bs-kicker">{t({ en: <>Appointment {ref(a.ref)}</>, fr: <>Rendez-vous {ref(a.ref)}</>, ar: <>الموعد {ref(a.ref)}</>, da: <>الموعد {ref(a.ref)}</> })}</p>
            <h1 className="bs-h1">{a.replacedBy ? t({ en: "This appointment was moved", fr: "Ce rendez-vous a été déplacé", ar: "نُقل هذا الموعد", da: "هاد الموعد تبدّل" }) : t({ en: "This appointment is cancelled", fr: "Ce rendez-vous est annulé", ar: "أُلغي هذا الموعد", da: "هاد الموعد تلغى" })}</h1>
            <p className="bs-lead">{a.replacedBy ? (() => { const l = <Link href={`${BASE}/appointment/${a.replacedBy}`}><bdi dir="ltr">{a.replacedBy}</bdi></Link>; return t({ en: <>The new time is in {l}.</>, fr: <>Le nouveau créneau est dans {l}.</>, ar: <>الموعد الجديد في {l}.</>, da: <>الوقت الجديد كاين ف {l}.</> }); })()
              : a.fee ? t({ en: `A late cancellation fee of $${a.fee} applies.`, fr: `Des frais d’annulation tardive de ${usd(i, a.fee)} s’appliquent.`, ar: `تُطبَّق رسوم إلغاء متأخر قدرها ${usd(i, a.fee)}.`, da: `كاين ${usd(i, a.fee)} ديال الخلاص حيت الإلغاء جا معطّل.` })
              : t({ en: "There's nothing to pay.", fr: "Il n’y a rien à payer.", ar: "لا شيء عليك دفعه.", da: "ما كاين والو باش تخلص." })}</p>
            {!a.replacedBy && <Link className="bs-btn" href={`${BASE}/book?treatment=${a.treatment}&person=${a.person}`}>{t({ en: "Book a new time", fr: "Réserver un nouveau créneau", ar: "احجز موعدًا جديدًا", da: "حجز وقت جديد" })}</Link>}
          </>
        ) : (
          <>
            <div className="bs-tick-circle" aria-hidden="true">✓</div>
            <p className="bs-kicker">{t({ en: <>Appointment {ref(a.ref)} · confirmed</>, fr: <>Rendez-vous {ref(a.ref)} · confirmé</>, ar: <>الموعد {ref(a.ref)} · مؤكَّد</>, da: <>الموعد {ref(a.ref)} · مأكَّد</> })}</p>
            <h1 className="bs-h1">{params.get("new")
              ? t({ en: `You're booked${who ? `, ${who}` : ""}.`, fr: `C’est réservé${who ? `, ${who}` : ""}.`, ar: `تمّ حجزك${who ? ` يا ${who}` : ""}.`, da: `الحجز ديالك تدار${who ? `، ${who}` : ""}.` })
              : params.get("moved") ? t({ en: "Your new time is confirmed.", fr: "Votre nouveau créneau est confirmé.", ar: "تأكّد موعدك الجديد.", da: "الوقت الجديد ديالك تأكّد." })
              : past ? t({ en: "This appointment has passed.", fr: "Ce rendez-vous est passé.", ar: "انقضى هذا الموعد.", da: "هاد الموعد فات." })
              : t({ en: `See you ${when}.`, fr: `À ${when}.`, ar: `نراك ${when}.`, da: `نتشافو ${when}.` })}</h1>
            {(params.get("new") || params.get("moved")) && (() => {
              const em = <bdi dir="ltr">{a.patient.email}</bdi>;
              return <p className="bs-lead">{t({
                en: <>We&apos;ve emailed the details to {em}{a.patient.sms ? " and we'll text a reminder the day before" : ""}.</>,
                fr: <>Nous avons envoyé les détails à {em}{a.patient.sms ? " et vous recevrez un SMS de rappel la veille" : ""}.</>,
                ar: <>أرسلنا التفاصيل إلى {em}{a.patient.sms ? " وسنرسل تذكيرًا برسالة نصية في اليوم السابق" : ""}.</>,
                da: <>صيفطنا التفاصيل لـ{em}{a.patient.sms ? " وغادي نصيفطو ليك ميساج يفكّرك نهار قبل" : ""}.</>,
              })}</p>;
            })()}
          </>
        )}
      </header>

      <div className="bs-appt-grid">
        <article className="bs-appt-card">
          <div className="bs-appt-when"><b>{when}</b><span><bdi>{clock(i, a.time)} – {clock(i, toTime(toMin(a.time) + a.mins))}</bdi></span></div>
          <dl>
            <div><dt>{t({ en: "Treatment", fr: "Soin", ar: "العلاج", da: "العلاج" })}</dt><dd>{t(x.visit.name)}<small>{priceText(i, x)} · {t({ en: `${a.mins} minutes`, fr: `${a.mins} minutes`, ar: `${a.mins} دقيقة`, da: `${a.mins} دقيقة` })}</small></dd></div>
            <div><dt>{t({ en: "With", fr: "Avec", ar: "مع", da: "مع" })}</dt><dd className="bs-appt-with"><Avatar p={p} size={36} />{t(p.name)}</dd></div>
            <div><dt>{t({ en: "Patient", fr: "Patient", ar: "المريض", da: "المريض" })}</dt><dd>{a.patient.forWhom === "child"
              ? t({ en: `${a.patient.childName} (booked by ${a.patient.first} ${a.patient.last})`, fr: `${a.patient.childName} (réservé par ${a.patient.first} ${a.patient.last})`, ar: `${a.patient.childName} (حجزه ${a.patient.first} ${a.patient.last})`, da: `${a.patient.childName} (حجز ليه ${a.patient.first} ${a.patient.last})` })
              : `${a.patient.first} ${a.patient.last}`}<small>{a.patient.isNew ? t({ en: "New patient", fr: "Nouveau patient", ar: "مريض جديد", da: "مريض جديد" }) : t({ en: "Returning patient", fr: "Patient déjà suivi", ar: "مريض سابق", da: "مريض قديم" })}{ins ? <> · {insName}</> : <> · {t({ en: "Self-pay", fr: "Sans assurance", ar: "دفع ذاتي", da: "كيخلص من جيبو" })}</>}</small></dd></div>
            <div><dt>{t({ en: "Where", fr: "Où", ar: "المكان", da: "فين" })}</dt><dd><bdi dir="ltr">{ADDRESS}</bdi><small>{t({ en: "Free parking behind the building", fr: "Parking gratuit derrière le bâtiment", ar: "موقف مجاني خلف المبنى", da: "باركينگ بلاش مور البني" })}</small></dd></div>
          </dl>
          {a.status === "booked" && !past && (
            <div className="bs-actions">
              <button type="button" className="bs-btn bs-btn-ghost" onClick={download}>{t({ en: "Add to calendar", fr: "Ajouter au calendrier", ar: "أضف إلى التقويم", da: "زيد للأجندة" })}</button>
              <Link className="bs-btn bs-btn-ghost" href={`${BASE}/book?reschedule=${a.ref}`}>{t({ en: "Move appointment", fr: "Déplacer le rendez-vous", ar: "انقل الموعد", da: "بدّل الموعد" })}</Link>
              <Link className="bs-btn bs-btn-ghost" href={`${BASE}/visit`}>{t({ en: "Directions", fr: "Itinéraire", ar: "الاتجاهات", da: "الطريق" })}</Link>
            </div>
          )}
        </article>

        <div className="bs-appt-side">
          {a.status === "booked" && !past && (
            <section className="bs-panel">
              <h2>{t({ en: "Before your visit", fr: "Avant votre visite", ar: "قبل زيارتك", da: "قبل الزيارة" })}</h2>
              <ul className="bs-ticks">{before.map((y) => <li key={y}>{y}</li>)}</ul>
              {a.patient.isNew && <Link className="bs-link" href={`${BASE}/new-patients#before`}>{t({ en: "Tell us a little about you", fr: "Parlez-nous un peu de vous", ar: "حدّثنا عنك قليلًا", da: "عاود لينا شوية عليك" })} {i.rtl ? "←" : "→"}</Link>}
            </section>
          )}
          {a.status === "booked" && !past && (
            <section className="bs-panel bs-cancel">
              <h2>{t({ en: "Need to cancel?", fr: "Besoin d’annuler ?", ar: "تحتاج إلى الإلغاء؟", da: "خاصك تلغي؟" })}</h2>
              {!ask ? (
                <>
                  <p className="bs-muted">{late
                    ? t({ en: `Your appointment is less than 24 hours away, so cancelling now has a $${LATE_CANCEL_FEE} fee. Moving it to another time is free.`, fr: `Votre rendez-vous a lieu dans moins de 24 heures : une annulation maintenant coûte ${fee}. Le déplacer est gratuit.`, ar: `موعدك بعد أقل من 24 ساعة، لذا يكلّف الإلغاء الآن ${fee}. أما نقله إلى وقت آخر فمجاني.`, da: `الموعد ديالك باقي ليه أقل من 24 ساعة، داكشي علاش الإلغاء دابا فيه ${fee}. تبديلو لوقت آخر بلاش.` })
                    : t({ en: "Free until 24 hours before your appointment.", fr: "Gratuit jusqu’à 24 heures avant votre rendez-vous.", ar: "مجاني حتى 24 ساعة قبل موعدك.", da: "بلاش حتى 24 ساعة قبل الموعد." })}</p>
                  <button type="button" className="bs-btn bs-btn-danger" onClick={() => setAsk(true)}>{t({ en: "Cancel appointment", fr: "Annuler le rendez-vous", ar: "ألغِ الموعد", da: "لغي الموعد" })}</button>
                </>
              ) : (
                <div className="bs-confirm" role="alertdialog" aria-labelledby="bs-cancel-q">
                  <p id="bs-cancel-q"><b>{t({ en: `Cancel ${name} on ${when}?`, fr: `Annuler « ${name} » le ${when} ?`, ar: `هل تريد إلغاء ${name} يوم ${when}؟`, da: `واش بغيتي تلغي ${name} نهار ${when}؟` })}</b> {late
                    ? t({ en: `A $${LATE_CANCEL_FEE} fee applies.`, fr: `Des frais de ${fee} s’appliquent.`, ar: `تُطبَّق رسوم قدرها ${fee}.`, da: `كاين ${fee} ديال الخلاص.` })
                    : t({ en: "There's no charge.", fr: "C’est gratuit.", ar: "دون أي رسوم.", da: "بلا خلاص." })}</p>
                  <div className="bs-cta">
                    <button type="button" className="bs-btn bs-btn-danger" onClick={() => { update({ status: "cancelled", cancelledAt: Date.now(), fee: late ? LATE_CANCEL_FEE : 0 }); setAsk(false); scrollTo({ top: 0, behavior: "smooth" }); }}>{t({ en: "Yes, cancel", fr: "Oui, annuler", ar: "نعم، ألغِه", da: "إيه، لغيه" })}</button>
                    <button type="button" className="bs-btn bs-btn-ghost" onClick={() => setAsk(false)}>{t({ en: "Keep it", fr: "Le garder", ar: "أبقِه", da: "خليه" })}</button>
                  </div>
                </div>
              )}
            </section>
          )}
          <p className="bs-muted bs-small">{t({ en: <>Questions? Call {tel}.</>, fr: <>Des questions ? Appelez le {tel}.</>, ar: <>أسئلة؟ اتصل على {tel}.</>, da: <>عندك شي سؤال؟ عيّط لـ{tel}.</> })}</p>
        </div>
      </div>
    </section>
  );
}
