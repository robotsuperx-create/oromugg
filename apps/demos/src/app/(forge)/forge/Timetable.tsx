"use client";
import { useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import { BASE, CAP, CLASSES, COACHES, DAY_NAMES, LEVEL, TIMETABLE, W, addDays, arrow, away, classById, clock, coachById, fmt, hourText, initials, leftN, mins, nextSession, sessionsOn, spotsLeft, startsAt, toMin, weekday, type Session } from "./data";
import { Cap, SessionCard, useForge, useNow, useSessionBooking } from "./ui";

/** The day is drawn in three bands so the long gaps without classes do not waste the page. Minutes from midnight. */
const BANDS = [
  { id: "am", from: 6 * 60, to: 11 * 60 + 15 },
  { id: "mid", from: 11 * 60 + 45, to: 13 * 60 },
  { id: "pm", from: 17 * 60 + 30, to: 20 * 60 + 45 },
];
type Item = { time: string; classId: string; coach: string; s?: Session };
type Col = { key: string; top: string; sub: string; num: string; long: string; today?: boolean; items: Item[] };


/** The week as an instrument: seven days across, time down, one block per class sized by its minutes. */
export function Timetable({ full }: { full?: boolean }) {
  const i = useI18n();
  const { t } = i;
  const now = useNow();
  const f = useForge();
  const [week, setWeek] = useState(0);
  const [cls, setCls] = useState("all");
  const [coach, setCoach] = useState("all");
  const [day, setDay] = useState(0);
  const [sel, setSel] = useState<string | null>(null);

  const cols: Col[] = now
    ? Array.from({ length: 7 }, (_, n) => {
        const date = addDays(now.today, n + week * 7);
        return { key: date, top: fmt(i, date, { weekday: "short" }), sub: fmt(i, date, { month: "short", day: "numeric" }), num: fmt(i, date, { day: "numeric" }), long: fmt(i, date, { weekday: "long" }), today: date === now.today, items: sessionsOn(date).map((s) => ({ time: s.time, classId: s.classId, coach: s.coach, s })) };
      })
    : t(DAY_NAMES).map((d, n) => ({ key: d, top: i.lang === "en" ? d.slice(0, 3) : d, sub: t({ en: "Weekly", fr: "Chaque semaine", ar: "كل أسبوع", da: "كل سيمانة" }), num: "", long: d, items: TIMETABLE[n].map(([time, classId, c]) => ({ time, classId, coach: c })) }));

  const all = cols.flatMap((c) => c.items).filter((x) => x.s).map((x) => x.s!);
  const fallback = now ? (week === 0 ? nextSession(now.today, now.ms, f.bookings) : null) ?? all.find((s) => startsAt(s) > now.ms) ?? null : null;
  const selected = all.find((s) => s.id === sel) ?? fallback;
  const hit = (it: Item) => (cls === "all" || it.classId === cls) && (coach === "all" || it.coach === coach);
  const nowMin = now ? new Date(now.ms).getHours() * 60 + new Date(now.ms).getMinutes() : -1;
  const dayCol = cols[day];
  const dayItems = dayCol.items.filter(hit);
  const jump = cols.findIndex((c, i) => i > day && c.items.some(hit));

  return (
    <div className="fg-tt" data-live={now ? true : undefined}>
      <div className="fg-tt-tools">
        <div className="fg-pills" role="group" aria-label={t({ en: "Which week", fr: "Quelle semaine", ar: "أي أسبوع", da: "شمن سيمانة" })}>
          <button type="button" aria-pressed={week === 0} onClick={() => { setWeek(0); setSel(null); }}>{t({ en: "Next 7 days", fr: "7 prochains jours", ar: "الأيام السبعة القادمة", da: "السبعة أيام الجايين" })}</button>
          <button type="button" aria-pressed={week === 1} onClick={() => { setWeek(1); setSel(null); }}>{t({ en: "The week after", fr: "La semaine suivante", ar: "الأسبوع الذي يليه", da: "السيمانة من بعد" })}</button>
        </div>
        <div className="fg-pills fg-tt-filter" role="group" aria-label={t({ en: "Filter by class", fr: "Filtrer par cours", ar: "تصفية حسب الحصة", da: "فرز على حساب الحصة" })}>
          <button type="button" aria-pressed={cls === "all"} onClick={() => setCls("all")}>{t({ en: "All", fr: "Tous", ar: "الكل", da: "كلشي" })}</button>
          {CLASSES.map((c) => <button key={c.id} type="button" data-tone={c.tone} aria-pressed={cls === c.id} onClick={() => setCls(cls === c.id ? "all" : c.id)}><i aria-hidden="true" />{c.name}</button>)}
        </div>
        {full && (
          <label className="fg-select"><span className="fg-sr">{t({ en: "Coach", fr: "Coach", ar: "المدرّب", da: "الكوتش" })}</span>
            <select value={coach} onChange={(e) => setCoach(e.target.value)}><option value="all">{t({ en: "Any coach", fr: "Tous les coachs", ar: "أي مدرّب", da: "أي كوتش" })}</option>{COACHES.map((c) => <option key={c.id} value={c.id}>{t(c.name)}</option>)}</select>
          </label>
        )}
      </div>

      {/* desktop: the grid */}
      <div className="fg-tt-grid">
        <div className="fg-tt-head">
          <span className="fg-tt-corner">{t({ en: "Time", fr: "Heure", ar: "الوقت", da: "الوقت" })}</span>
          {cols.map((c) => <p key={c.key} className="fg-tt-dh" data-today={c.today || undefined}><b>{c.top}</b><span>{c.today ? t(W.today) : c.sub}</span></p>)}
        </div>
        {BANDS.map((band, bi) => (
          <div key={band.id} className="fg-tt-part">
            {bi === 1 && <p className="fg-tt-gap" aria-hidden="true" />}
            {bi === 2 && <p className="fg-tt-gap" data-wide>{t({ en: <><b>1pm to 5:30pm</b> No classes. The floor is open gym for members.</>, fr: <><b>13 h – 17 h 30</b> Pas de cours. La salle est en accès libre pour les membres.</>, ar: <><b>13:00 – 17:30</b> لا حصص. الصالة مفتوحة للأعضاء.</>, da: <><b>13:00 – 17:30</b> ما كاين حصص. الصالة حرة للأعضاء.</> })}</p>}
            <div className="fg-tt-band" style={{ ["--m" as string]: band.to - band.from, ["--o" as string]: (60 - (band.from % 60)) % 60 }}>
              <div className="fg-tt-rail" aria-hidden="true">
                {Array.from({ length: Math.ceil((band.to - band.from) / 60) + 1 }, (_, i) => Math.ceil(band.from / 60) * 60 + i * 60).filter((m) => m < band.to).map((m) => <span key={m} style={{ ["--s" as string]: m - band.from }}>{hourText(i, m / 60)}</span>)}
              </div>
              {cols.map((c) => {
                const items = c.items.filter((it) => toMin(it.time) >= band.from && toMin(it.time) < band.to);
                return (
                  <div key={c.key} className="fg-tt-col" data-today={c.today || undefined}>
                    {!items.length && <span className="fg-tt-none">{t({ en: "Open gym only", fr: "Accès libre seulement", ar: "الصالة المفتوحة فقط", da: "غير الصالة الحرة" })}</span>}
                    {items.map((it) => {
                      const k = classById(it.classId)!;
                      const who = coachById(it.coach)!;
                      const left = it.s ? spotsLeft(it.s, f.bookings) : CAP;
                      const past = !!it.s && !!now && startsAt(it.s) < now.ms;
                      const mine = it.s ? f.bookings.find((b) => b.session === it.s!.id && (b.status === "booked" || b.status === "waitlist")) : undefined;
                      const state = !it.s ? "" : past ? t({ en: "Done", fr: "Fini", ar: "انتهت", da: "سالات" }) : mine ? (mine.status === "waitlist" ? t({ en: "Waitlist", fr: "Attente", ar: "انتظار", da: "انتظار" }) : t({ en: "Booked", fr: "Réservé", ar: "محجوزة", da: "محجوزة" })) : left <= 0 ? t(W.full) : leftN(i, left);
                      return (
                        <button key={it.time + it.classId} type="button" className="fg-tt-s" data-tone={k.tone} data-size={k.mins <= 30 ? "s" : k.mins <= 45 ? "m" : "l"}
                          data-past={past || undefined} data-mine={mine ? true : undefined} data-low={!past && !mine && left > 0 && left <= 3 ? true : undefined} data-dim={!hit(it) || undefined}
                          aria-pressed={!!it.s && selected?.id === it.s.id} style={{ ["--s" as string]: toMin(it.time) - band.from, ["--d" as string]: k.mins }}
                          aria-label={t({ en: `${c.long} ${clock(i, it.time)}, ${k.name} with ${t(who.name)}, ${k.mins} minutes${state ? `, ${state}` : ""}`, fr: `${c.long} ${clock(i, it.time)}, ${k.name} avec ${t(who.name)}, ${k.mins} minutes${state ? `, ${state}` : ""}`, ar: `${c.long} ${clock(i, it.time)}، ${k.name} مع ${t(who.name)}، ${k.mins} دقيقة${state ? `، ${state}` : ""}`, da: `${c.long} ${clock(i, it.time)}، ${k.name} مع ${t(who.name)}، ${k.mins} دقيقة${state ? `، ${state}` : ""}` })}
                          onClick={() => it.s && setSel(it.s.id)}>
                          <span className="fg-tt-t">{clock(i, it.time)}{state && <em>{state}</em>}</span>
                          <span className="fg-tt-n"><b>{k.name}</b><i title={t(who.name)}>{initials(who.name.en)}</i></span>
                          {it.s && !past && <Cap taken={CAP - left} />}
                        </button>
                      );
                    })}
                    {c.today && nowMin >= band.from && nowMin < band.to && <i className="fg-tt-now" style={{ ["--s" as string]: nowMin - band.from }} aria-hidden="true" />}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
        <p className="fg-tt-key">{t({ en: `Colour follows the plates: red is the hardest hour, white the easiest. Block height is the length of the class. Each tick is one of the ${CAP} spots.`, fr: `La couleur suit les disques : rouge pour l’heure la plus dure, blanc pour la plus douce. La hauteur d’un bloc est la durée du cours. Chaque trait est l’une des ${CAP} places.`, ar: `يتبع اللون الأقراص: الأحمر أصعب ساعة، والأبيض أسهلها. ارتفاع الكتلة هو مدة الحصة. وكل علامة هي واحد من الأماكن الـ${CAP}.`, da: `اللون كيتبع الصيكان: الحمر هو أصعب ساعة، والبيض أسهلها. العلو ديال البلوك هو المدة ديال الحصة. وكل علامة هي بلاصة من ${CAP}.` })}</p>
        {selected ? <Tray key={selected.id} s={selected} /> : <div className="fg-tray fg-tray-idle"><p>{t({ en: "Pick a class to book it. Your first one is free, no card.", fr: "Choisissez un cours pour le réserver. Le premier est offert, sans carte.", ar: "اختر حصة لتحجزها. الأولى مجانية، دون بطاقة.", da: "ختار حصة باش تحجزها. اللولة بلاش، بلا كارطة." })}</p><Link className="fg-btn fg-btn-sm" href={`${BASE}/trial`}>{t({ en: "How the free class works", fr: "Comment marche le cours offert", ar: "كيف تعمل الحصة المجانية", da: "كيفاش خدامة الحصة اللي بلاش" })}</Link></div>}
      </div>

      {/* phones: one day at a time */}
      <div className="fg-tt-phone">
        <div className="fg-daytabs" role="tablist" aria-label={t({ en: "Day", fr: "Jour", ar: "اليوم", da: "النهار" })}>
          {cols.map((c, n) => <button key={c.key} type="button" role="tab" aria-selected={n === day} data-today={c.today || undefined} onClick={() => setDay(n)}><small>{c.top}</small><b>{now ? c.num : c.items.length}</b></button>)}
        </div>
        <p className="fg-tt-dayname">{dayCol.today ? t(W.today) : dayCol.long}<span>{t({ en: `${dayCol.items.length} classes`, fr: `${dayCol.items.length} cours`, ar: `${dayCol.items.length} حصص`, da: `${dayCol.items.length} حصص` })}</span></p>
        <div className="fg-tt-list">
          {dayItems.map((it) => it.s
            ? <SessionCard key={it.s.id} s={it.s} />
            : <div key={it.time + it.classId} className="fg-class" data-tone={classById(it.classId)!.tone}><p className="fg-time">{clock(i, it.time)}</p><div className="fg-class-what"><p className="fg-name">{classById(it.classId)!.name}</p><p className="fg-meta">{t(coachById(it.coach)!.first)} · {mins(i, classById(it.classId)!.mins)}</p></div></div>)}
          {!dayItems.length && (
            <p className="fg-none">{t({ en: `Nothing matches on ${dayCol.long}.`, fr: `Rien ne correspond ${dayCol.long}.`, ar: `لا شيء يطابق يوم ${dayCol.long}.`, da: `والو ما كيناسب نهار ${dayCol.long}.` })} {jump >= 0 ? <button type="button" className="fg-linkbtn" onClick={() => setDay(jump)}>{t({ en: `Next one is ${cols[jump].long} at ${clock(i, cols[jump].items.find(hit)!.time)}`, fr: `Le prochain : ${cols[jump].long} à ${clock(i, cols[jump].items.find(hit)!.time)}`, ar: `التالية يوم ${cols[jump].long} الساعة ${clock(i, cols[jump].items.find(hit)!.time)}`, da: `اللي جاية نهار ${cols[jump].long} مع ${clock(i, cols[jump].items.find(hit)!.time)}` })}</button> : <button type="button" className="fg-linkbtn" onClick={() => { setCls("all"); setCoach("all"); }}>{t({ en: "Show every class", fr: "Afficher tous les cours", ar: "اعرض كل الحصص", da: "بيّن كاع الحصص" })}</button>}</p>
          )}
        </div>
      </div>
    </div>
  );
}

/** The selected class, pinned under the grid: what it is, how full it is and the booking step. */
function Tray({ s }: { s: Session }) {
  const i = useI18n();
  const { t } = i;
  const b = useSessionBooking(s);
  const now = useNow();
  const { c, coach, mine, left, past } = b;
  const today = now?.today;
  const when = s.date === today ? t(W.today) : today && s.date === addDays(today, 1) ? t(W.tomorrow) : `${t(DAY_NAMES)[weekday(s.date)]}${i.rtl ? "، " : ", "}${fmt(i, s.date, { month: "short", day: "numeric" })}`;
  return (
    <div className="fg-tray" data-tone={c.tone} data-past={past || undefined}>
      <p className="fg-tray-when"><b>{clock(i, s.time)}</b><span>{when}{now && !past ? ` · ${away(i, startsAt(s) - now.ms)}` : ""}</span></p>
      <p className="fg-tray-what"><Link href={`${BASE}/classes/${c.slug}`}>{c.name}</Link><span>{t({ en: "with", fr: "avec", ar: "مع", da: "مع" })} <Link href={`${BASE}/coaches/${coach.slug}`}>{t(coach.name)}</Link> · {mins(i, c.mins)} · {t(LEVEL[c.level])}</span></p>
      <p className="fg-tray-cap"><Cap taken={past ? CAP : CAP - left} /><span>{past ? t(W.finished) : left <= 0 ? t({ en: "Full. The waitlist is open.", fr: "Complet. La liste d’attente est ouverte.", ar: "ممتلئة. قائمة الانتظار مفتوحة.", da: "عامرة. لائحة الانتظار محلولة." }) : t({ en: `${left} of ${CAP} spots left`, fr: `${left} places sur ${CAP} restantes`, ar: `${left} من ${CAP} أماكن متاحة`, da: `${left} من ${CAP} بلايص باقيين` })}</span></p>
      <div className="fg-tray-act">
        {past ? <span className="fg-tray-note">{t({ en: "This one is done. Pick another.", fr: "Celui-ci est passé. Choisissez-en un autre.", ar: "انتهت هذه. اختر غيرها.", da: "هادي سالات. ختار وحدة أخرى." })}</span>
          : mine ? <><span className="fg-booked">{mine.status === "waitlist" ? t({ en: `Waitlist #${mine.position}`, fr: `Attente n° ${mine.position}`, ar: `الانتظار رقم ${mine.position}`, da: `الانتظار رقم ${mine.position}` }) : t(W.booked)}</span><button type="button" className="fg-btn fg-btn-sm fg-btn-ghost" onClick={b.cancel}>{mine.status === "waitlist" ? t(W.leave) : t(W.cancel)}</button></>
          : b.ask ? (
            <div className="fg-tray-ask">
              <label className="fg-sr" htmlFor="tray-n">{t(W.name)}</label><input id="tray-n" placeholder={t(W.name)} autoComplete="name" value={b.d.name} onChange={(e) => b.setD({ ...b.d, name: e.target.value })} autoFocus />
              <label className="fg-sr" htmlFor="tray-e">{t(W.email)}</label><input id="tray-e" placeholder={t(W.email)} type="email" autoComplete="email" value={b.d.email} onChange={(e) => b.setD({ ...b.d, email: e.target.value })} onKeyDown={(e) => { if (e.key === "Enter") b.go(); }} />
              <button type="button" className="fg-btn fg-btn-sm" onClick={b.go}>{t(W.bookFreeClass)}</button>
              <button type="button" className="fg-linkbtn" onClick={() => b.setAsk(false)}>{t(W.cancel)}</button>
            </div>
          ) : <button type="button" className="fg-btn" onClick={b.go}>{left <= 0 ? t({ en: "Join the waitlist", fr: "Rejoindre la liste d’attente", ar: "انضم إلى قائمة الانتظار", da: "دخل للائحة الانتظار" }) : b.hasAccount ? t({ en: "Book this class", fr: "Réserver ce cours", ar: "احجز هذه الحصة", da: "حجز هاد الحصة" }) : t({ en: "Book this class free", fr: "Réserver ce cours gratuitement", ar: "احجز هذه الحصة مجانًا", da: "حجز هاد الحصة بلاش" })}<span className="fg-arr" aria-hidden="true">{arrow(i)}</span></button>}
      </div>
      {(b.msg || b.err || (b.ask && !b.err) || (b.note && !mine && !past && b.hasAccount)) && <p className="fg-tray-msg" role="status" data-err={b.err ? true : undefined}>{b.err || b.msg || (b.ask ? t(W.firstFreeLine) : b.note)}</p>}
    </div>
  );
}
