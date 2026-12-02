"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import { L, isFree, priceText } from "./copy";
import { ADDRESS, BASE, CALL_TIMES, PHONE, ampm, areaById, callFree, fmt, lawyerById, nextWorkingDay, replyBy as replyDue, type Matter } from "./data";
import { prefLabel } from "./Intake";
import { Monogram, useMatters, useNow } from "./ui";

/** The calendar file stays in English: it is read by calendar software, not shown on the page. */
function ics(m: Matter) {
  if (!m.call) return "";
  const l = lawyerById(m.lawyer)!;
  const [h, mm] = m.call.time.split(":").map(Number);
  const end = h * 60 + mm + 20;
  const t = (x: number) => `${String(Math.floor(x / 60)).padStart(2, "0")}${String(x % 60).padStart(2, "0")}00`;
  const d = m.call.day.replaceAll("-", "");
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Harlow & Price//Calls//EN", "BEGIN:VEVENT", `UID:${m.ref}-call@harlowprice.example`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "")}`,
    `DTSTART;TZID=America/New_York:${d}T${t(h * 60 + mm)}`, `DTEND;TZID=America/New_York:${d}T${t(end)}`, `SUMMARY:${m.call.how} call with ${l.name} (Harlow & Price)`,
    `DESCRIPTION:Free 20-minute review of request ${m.ref}. ${m.call.how === "Phone" ? `We'll call ${m.phone || "you"}.` : "A video link will be emailed."}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
}

export function MatterView({ refId }: { refId: string }) {
  const i = useI18n();
  const { t, lang } = i;
  const loc = lang === "en" ? "en-US" : i.locale;
  const [matters, setMatters] = useMatters();
  const now = useNow();
  const params = useSearchParams();
  const [day, setDay] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [how, setHow] = useState<"Phone" | "Video">("Video");
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState("");
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { const x = setTimeout(() => setLoaded(true), 60); return () => clearTimeout(x); }, []);
  const m = matters.find((x) => x.ref === refId);
  const days = useMemo(() => { if (!now) return []; const out: string[] = []; let d = now.today; while (out.length < 6) { d = nextWorkingDay(d); out.push(d); } return out; }, [now?.today]); // eslint-disable-line react-hooks/exhaustive-deps
  const HOW = { Video: t({ en: "Video", fr: "Vidéo", ar: "فيديو", da: "فيديو" }), Phone: t({ en: "Phone", fr: "Téléphone", ar: "هاتف", da: "تيليفون" }) };

  if (!m || !now) {
    if (!loaded || !now) return <div className="hp-wrap"><div className="hp-skeleton" /></div>;
    return (
      <section className="hp-wrap hp-narrow">
        <h1 className="hp-h1">{t({ en: <>We couldn&apos;t find {refId}</>, fr: <>Nous n’avons pas trouvé {refId}</>, ar: <>لم نعثر على <bdi>{refId}</bdi></>, da: <>ما لقيناش <bdi>{refId}</bdi></> })}</h1>
        <p className="hp-lead">{t({
          en: <>Requests are kept in the browser they were sent from. Try <Link href={`${BASE}/matters`}>Your requests</Link>, or call {PHONE}.</>,
          fr: <>Les demandes sont conservées dans le navigateur d’où elles ont été envoyées. Essayez <Link href={`${BASE}/matters`}>Vos demandes</Link>, ou appelez le {PHONE}.</>,
          ar: <>تُحفظ الطلبات في المتصفح الذي أُرسلت منه. جرّب <Link href={`${BASE}/matters`}>طلباتك</Link>، أو اتصل على <bdi dir="ltr">{PHONE}</bdi>.</>,
          da: <>الطلبات كيتحفظو ف المتصفح اللي تصيفطو منو. جرّب <Link href={`${BASE}/matters`}>الطلبات ديالك</Link>، ولا عيط ل <bdi dir="ltr">{PHONE}</bdi>.</>,
        })}</p>
        <Link className="hp-btn" href={`${BASE}/start`}>{t({ en: "Start a new request", fr: "Faire une nouvelle demande", ar: "ابدأ طلبًا جديدًا", da: "بدا طلب جديد" })}</Link>
      </section>
    );
  }
  const a = areaById(m.area);
  const l = lawyerById(m.lawyer)!;
  const secs = (now.ms - m.createdAt) / 1000;
  // the same promise the home page and the intake form make: one working day, on Boston time
  const replyBy = m.urgent ? t({ en: "today", fr: "aujourd’hui", ar: "اليوم", da: "ليوم" }) : fmt(replyDue(new Date(m.createdAt)).by, { weekday: "long", month: "long", day: "numeric" }, loc);
  const received = new Date(m.createdAt).toLocaleString(loc, { weekday: "short", hour: "numeric", minute: "2-digit", ...(lang === "fr" ? { hourCycle: "h23" as const } : {}) });
  const stages = [
    { h: t({ en: "Received", fr: "Reçue", ar: "تم الاستلام", da: "توصلنا بيه" }), p: received, done: true },
    { h: t({ en: "Conflict check", fr: "Vérification des conflits", ar: "فحص تعارض المصالح", da: "التحقق من التعارض" }),
      p: secs < 8 ? t({ en: "Checking the other side's name against our clients…", fr: "Vérification du nom de la partie adverse parmi nos clients…", ar: "نتحقق من اسم الطرف الآخر في قائمة موكّلينا…", da: "كنشوفو السمية ديال الطرف الآخر ف اللائحة ديال الكليان ديالنا…" })
        : m.conflict ? t({ en: "We may already act for the other side. A partner will check and email you; nobody has read your story.", fr: "Il se peut que nous représentions déjà la partie adverse. Un associé va vérifier et vous écrire ; personne n’a lu votre récit.", ar: "قد نكون نمثّل الطرف الآخر بالفعل. سيتحقق أحد الشركاء ويراسلك، ولم يقرأ أحد قصتك.", da: "يمكن حنا ديجا خدامين مع الطرف الآخر. شي شريك غادي يتأكد ويكتب ليك؛ وحتى واحد ما قرا الحكاية ديالك." })
          : t({ en: "Clear. No conflict of interest.", fr: "Aucun conflit d’intérêts.", ar: "سليم. لا تعارض في المصالح.", da: "مزيان. ما كاين حتى تعارض ف المصالح." }),
      done: secs >= 8, warn: secs >= 8 && m.conflict },
    { h: m.conflict ? t({ en: "Partner review", fr: "Examen par un associé", ar: "مراجعة أحد الشركاء", da: "مراجعة الشريك" }) : t({ en: `With ${l.name}`, fr: `Chez ${l.name}`, ar: `لدى ${l.name}`, da: `عند ${l.name}` }),
      p: secs < 8 ? t({ en: "Waiting for the conflict check", fr: "En attente de la vérification des conflits", ar: "بانتظار فحص تعارض المصالح", da: "كنتسناو التحقق من التعارض" })
        : secs < 20 ? t({ en: "Assigning…", fr: "Attribution…", ar: "جارٍ الإسناد…", da: "كنعطيوه لمحامي…" })
          : m.conflict ? t({ en: "Within one working day", fr: "Sous un jour ouvré", ar: "خلال يوم عمل واحد", da: "ف ظرف نهار ديال الخدمة" }) : t({ en: "Reading your request", fr: "Lecture de votre demande", ar: "يقرأ طلبك", da: "كيقرا الطلب ديالك" }),
      done: secs >= 20 },
    { h: t({ en: "Our reply", fr: "Notre réponse", ar: "ردّنا", da: "الجواب ديالنا" }), p: m.urgent ? t({ en: "We'll call you today.", fr: "Nous vous appelons aujourd’hui.", ar: "سنتصل بك اليوم.", da: "غادي نعيطو ليك ليوم." }) : t({ en: `By end of day, ${replyBy}.`, fr: `Avant la fin de la journée, ${replyBy}.`, ar: `قبل نهاية يوم ${replyBy}.`, da: `قبل ما يسالي نهار ${replyBy}.` }), done: false },
  ];
  const update = (patch: Partial<Matter>) => setMatters((list) => list.map((x) => (x.ref === m.ref ? { ...x, ...patch } : x)));
  const first = a?.fees[0];
  function download() {
    const url = URL.createObjectURL(new Blob([ics(m!)], { type: "text/calendar" }));
    const el = document.createElement("a"); el.href = url; el.download = `harlow-price-call-${m!.ref}.ics`; el.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  const longDay = (d: string) => fmt(d, { weekday: "long", month: "long", day: "numeric" }, loc);
  const areaName = a ? t(a.name) : t({ en: "General intake", fr: "Accueil général", ar: "استقبال عام", da: "استقبال عام" });

  return (
    <section className="hp-wrap hp-matter">
      <header className="hp-matter-head">
        <p className="hp-eyebrow">{t({ en: "Request", fr: "Demande", ar: "الطلب", da: "الطلب" })} <bdi dir="ltr">{m.ref}</bdi>{m.status === "withdrawn" ? t({ en: " · withdrawn", fr: " · retirée", ar: " · مسحوب", da: " · تسحب" }) : ""}</p>
        <h1 className="hp-h1">{m.status === "withdrawn" ? t({ en: "You withdrew this request.", fr: "Vous avez retiré cette demande.", ar: "سحبت هذا الطلب.", da: "سحبتي هاد الطلب." }) : params.get("new") ? t({ en: `Thank you, ${m.name.split(" ")[0]}.`, fr: `Merci, ${m.name.split(" ")[0]}.`, ar: `شكرًا لك يا ${m.name.split(" ")[0]}.`, da: `شكرا، ${m.name.split(" ")[0]}.` }) : a ? t({ en: `${a.name.en} request`, fr: `Demande : ${a.name.fr}`, ar: `طلب في مجال ${a.name.ar}`, da: `طلب ف ${a.name.da}` }) : t({ en: "General request", fr: "Demande générale", ar: "طلب عام", da: "طلب عام" })}</h1>
        {m.status === "open" && <p className="hp-lead">{m.urgent ? t({ en: "Because it's time-sensitive, a lawyer will call you today.", fr: "Comme c’est urgent, un avocat vous appellera aujourd’hui.", ar: "لأن الأمر مستعجل، سيتصل بك محامٍ اليوم.", da: "حيت الأمر مستعجل، المحامي غادي يعيط ليك ليوم." }) : t({ en: `You'll hear from us by end of day, ${replyBy}.`, fr: `Vous aurez de nos nouvelles avant la fin de la journée, ${replyBy}.`, ar: `ستصلك أخبارنا قبل نهاية يوم ${replyBy}.`, da: `غادي توصلك الأخبار ديالنا قبل ما يسالي نهار ${replyBy}.` })} {t({ en: <>We&apos;ve sent a copy to <bdi>{m.email}</bdi>.</>, fr: <>Nous avons envoyé une copie à <bdi>{m.email}</bdi>.</>, ar: <>أرسلنا نسخة إلى <bdi dir="ltr">{m.email}</bdi>.</>, da: <>صيفطنا نسخة ل <bdi dir="ltr">{m.email}</bdi>.</> })}</p>}
      </header>

      <div className="hp-matter-grid">
        <div className="hp-matter-main">
          <ol className="hp-status">
            {stages.map((s, n) => <li key={n} data-done={s.done || undefined} data-warn={s.warn || undefined} data-now={!s.done && (n === 0 || stages[n - 1].done) ? true : undefined}><b>{s.h}</b><span>{s.p}</span></li>)}
          </ol>

          {m.status === "open" && !m.conflict && (
            <section className="hp-panel" aria-labelledby="mv-call">
              <h2 id="mv-call">{first && isFree(first.price) ? t({ en: "Book your free 20-minute call", fr: "Réservez votre appel gratuit de 20 minutes", ar: "احجز مكالمتك المجانية لمدة 20 دقيقة", da: "حجز المكالمة الفابور ديالك ديال 20 دقيقة" }) : t({ en: "Book a call with your lawyer", fr: "Réservez un appel avec votre avocat", ar: "احجز مكالمة مع محاميك", da: "حجز مكالمة مع المحامي ديالك" })}</h2>
              {m.call ? (
                <div className="hp-booked">
                  <p><b>{t({ en: `${longDay(m.call.day)} at ${ampm(m.call.time, lang)}`, fr: `${longDay(m.call.day)} à ${ampm(m.call.time, lang)}`, ar: `${longDay(m.call.day)} الساعة ${ampm(m.call.time, lang)}`, da: `${longDay(m.call.day)} مع ${ampm(m.call.time, lang)}` })}</b> · {m.call.how === "Phone" ? t({ en: `${l.name} will call ${m.phone || "you"}`, fr: `${l.name} appellera ${m.phone ? `le ${m.phone}` : "votre numéro"}`, ar: `${l.name} سيتصل ${m.phone ? `على ${m.phone}` : "بك"}`, da: `${l.name} غادي يعيط ${m.phone ? `ل ${m.phone}` : "ليك"}` }) : t({ en: "Video call, link by email", fr: "Appel vidéo, lien par e-mail", ar: "مكالمة فيديو، والرابط بالبريد الإلكتروني", da: "مكالمة فيديو، والرابط ف الإيميل" })}</p>
                  <div className="hp-cta"><button type="button" className="hp-btn hp-btn-ghost hp-btn-sm" onClick={download}>{t({ en: "Add to calendar", fr: "Ajouter à l’agenda", ar: "أضف إلى التقويم", da: "زيدها للأجندة" })}</button><button type="button" className="hp-link" onClick={() => { update({ call: undefined }); setDay(null); setTime(null); }}>{t({ en: "Change time", fr: "Changer l’heure", ar: "غيّر الموعد", da: "بدّل الوقت" })}</button></div>
                </div>
              ) : (
                <>
                  <p className="hp-muted">{first ? `${t(first.name)}: ${priceText(i, first.price)}. ` : ""}{t({ en: `Pick a time that suits you; ${l.first} has these free.`, fr: `Choisissez un moment qui vous convient ; ${l.first} a ces créneaux libres.`, ar: `اختر وقتًا يناسبك؛ هذه هي الأوقات المتاحة لدى ${l.first}.`, da: `ختار الوقت اللي كيناسبك؛ هادو هوما الأوقات اللي خاوية عند ${l.first}.` })}</p>
                  <div className="hp-days" role="radiogroup" aria-label={t({ en: "Day", fr: "Jour", ar: "اليوم", da: "النهار" })}>
                    {days.map((d) => { const n = CALL_TIMES.filter((x) => callFree(l.id, d, x)).length; return <button key={d} type="button" role="radio" aria-checked={day === d} disabled={!n} onClick={() => { setDay(d); setTime(null); }}><small>{fmt(d, { weekday: "short" }, loc)}</small><b>{fmt(d, { day: "numeric" }, loc)}</b><small>{fmt(d, { month: "short" }, loc)}</small></button>; })}
                  </div>
                  {day && <div className="hp-times" role="radiogroup" aria-label={t({ en: "Time", fr: "Heure", ar: "الوقت", da: "الوقت" })}>{CALL_TIMES.filter((x) => callFree(l.id, day, x)).map((x) => <button key={x} type="button" role="radio" aria-checked={time === x} onClick={() => setTime(x)} dir="ltr">{ampm(x, lang)}</button>)}</div>}
                  <div className="hp-seg" role="radiogroup" aria-label={t({ en: "Call type", fr: "Type d’appel", ar: "نوع المكالمة", da: "نوع المكالمة" })}>{(["Video", "Phone"] as const).map((k) => <button key={k} type="button" role="radio" aria-checked={how === k} onClick={() => setHow(k)}>{HOW[k]}</button>)}</div>
                  <button type="button" className="hp-btn" disabled={!day || !time || (how === "Phone" && !m.phone)} onClick={() => { update({ call: { day: day!, time: time!, how } }); setSaved(t({ en: "Call booked. We've emailed you a confirmation.", fr: "Appel réservé. Nous vous avons envoyé une confirmation par e-mail.", ar: "تم حجز المكالمة. أرسلنا إليك تأكيدًا بالبريد الإلكتروني.", da: "المكالمة تحجزات. صيفطنا ليك تأكيد ف الإيميل." })); }}>{day && time ? t({ en: `Book ${fmt(day, undefined, loc)} at ${ampm(time, lang)}`, fr: `Réserver le ${fmt(day, undefined, loc)} à ${ampm(time, lang)}`, ar: `احجز ${fmt(day, undefined, loc)} الساعة ${ampm(time, lang)}`, da: `حجز ${fmt(day, undefined, loc)} مع ${ampm(time, lang)}` }) : t({ en: "Choose a day and time", fr: "Choisissez un jour et une heure", ar: "اختر يومًا ووقتًا", da: "ختار النهار والوقت" })}</button>
                  {how === "Phone" && !m.phone && <p className="hp-help">{t({ en: "Add a phone number below, or choose a video call.", fr: "Ajoutez un numéro de téléphone ci-dessous, ou choisissez un appel vidéo.", ar: "أضف رقم هاتف أدناه، أو اختر مكالمة فيديو.", da: "زيد نمرة التيليفون لتحت، ولا ختار مكالمة فيديو." })}</p>}
                </>
              )}
              {saved && <p className="hp-ok" role="status">{saved}</p>}
            </section>
          )}

          {m.status === "open" && (
            <section className="hp-panel" aria-labelledby="mv-add">
              <h2 id="mv-add">{t({ en: "Add something", fr: "Ajouter quelque chose", ar: "أضف شيئًا", da: "زيد شي حاجة" })}</h2>
              <p className="hp-muted">{t({ en: "Remembered a date or a detail? Add it here and it goes to your lawyer with your request.", fr: "Une date ou un détail vous revient ? Ajoutez-le ici, il partira chez votre avocat avec votre demande.", ar: "تذكّرت تاريخًا أو تفصيلًا؟ أضفه هنا وسيصل إلى محاميك مع طلبك.", da: "تفكرتي شي تاريخ ولا شي تفصيل؟ زيدو هنا ويمشي للمحامي ديالك مع الطلب." })}</p>
              {m.notes.length > 0 && <ul className="hp-notes">{m.notes.map((n) => <li key={n.at}><small>{new Date(n.at).toLocaleString(loc, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}</small>{n.text}</li>)}</ul>}
              <label htmlFor="mv-note" className="hp-sr">{t({ en: "Add a note", fr: "Ajouter une note", ar: "أضف ملاحظة", da: "زيد ملاحظة" })}</label>
              <textarea id="mv-note" rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder={m.phone ? t({ en: "Add a detail…", fr: "Ajouter un détail…", ar: "أضف تفصيلًا…", da: "زيد شي تفصيل…" }) : t({ en: "Add a detail, or a phone number we can call…", fr: "Ajoutez un détail, ou un numéro où vous appeler…", ar: "أضف تفصيلًا، أو رقم هاتف يمكننا الاتصال به…", da: "زيد شي تفصيل، ولا نمرة نقدرو نعيطو ليك فيها…" })} />
              <button type="button" className="hp-btn hp-btn-ghost" disabled={!note.trim()} onClick={() => { const phone = !m.phone ? (note.match(/[\d()+.\-\s]{9,}/)?.[0].trim() ?? "") : m.phone; update({ notes: [...m.notes, { at: Date.now(), text: note.trim() }], phone }); setNote(""); setSaved(t({ en: "Added to your request.", fr: "Ajouté à votre demande.", ar: "أُضيف إلى طلبك.", da: "تزاد للطلب ديالك." })); }}>{t({ en: "Add to my request", fr: "Ajouter à ma demande", ar: "أضف إلى طلبي", da: "زيدها للطلب ديالي" })}</button>
            </section>
          )}
        </div>

        <aside className="hp-matter-side">
          <div className="hp-panel">
            <p className="hp-route-label">{t(L.yourLawyer)}</p>
            <div className="hp-lawyer-line"><Monogram l={l} size={48} /><span><Link href={`${BASE}/attorneys/${l.slug}`}>{l.name}</Link><small>{t(l.role)} · {areaName}</small></span></div>
          </div>
          <div className="hp-panel">
            <p className="hp-route-label">{t({ en: "What you told us", fr: "Ce que vous nous avez dit", ar: "ما أخبرتنا به", da: "شنو قلتي لينا" })}</p>
            <blockquote className="hp-story">{m.story}</blockquote>
            <dl className="hp-mini">
              <div><dt>{t({ en: "Other side", fr: "Partie adverse", ar: "الطرف الآخر", da: "الطرف الآخر" })}</dt><dd>{m.otherParty}</dd></div>
              {m.deadline && <div><dt>{t({ en: "Deadline", fr: "Délai", ar: "المهلة", da: "الأجل" })}</dt><dd>{fmt(m.deadline, { weekday: "short", month: "long", day: "numeric" }, loc)}</dd></div>}
              <div><dt>{t({ en: "Contact", fr: "Contact", ar: "التواصل", da: "التواصل" })}</dt><dd>{t(prefLabel[m.contactPref] ?? prefLabel.Email)} · <bdi dir="ltr">{m.email}</bdi>{m.phone ? <> · <bdi dir="ltr">{m.phone}</bdi></> : ""}</dd></div>
            </dl>
          </div>
          {m.status === "open" && <button type="button" className="hp-link hp-withdraw" onClick={() => update({ status: "withdrawn" })}>{t({ en: "Withdraw this request", fr: "Retirer cette demande", ar: "اسحب هذا الطلب", da: "سحب هاد الطلب" })}</button>}
          <p className="hp-muted hp-small"><bdi>{ADDRESS}</bdi> · <bdi dir="ltr">{PHONE}</bdi></p>
        </aside>
      </div>
    </section>
  );
}
