"use client";
import Link from "@/kit/i18n/client";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ADDRESS, BASE, PHONE, PHONE_HREF, formatById, ics, member, plus, rdvType } from "./data";
import { Avatar } from "./parts";
import { download, useFx, useRdvs, useToday } from "./ui";

export function RdvView({ refId }: { refId: string }) {
  const sp = useSearchParams();
  const { t, fmtDay, hh } = useFx();
  const [rdvs, setRdvs] = useRdvs();
  const today = useToday();
  const [ask, setAsk] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  const r = rdvs.find((x) => x.ref === refId);
  if (!mounted || !today) return <div className="cm-section"><div className="cm-skel" aria-hidden="true" /></div>;
  if (!r) {
    return (
      <div className="cm-section cm-empty">
        <h2>{t({ fr: "Rendez-vous introuvable", en: "Meeting not found", ar: "الموعد غير موجود", da: "الموعد ما كاينش" })}</h2>
        <p className="cm-muted">{t({
          fr: <>Ce lien ne correspond à aucun rendez-vous enregistré sur cet appareil. Vérifiez la référence <bdi>{refId}</bdi> dans votre e-mail de confirmation, ou appelez-nous au <a href={`tel:${PHONE_HREF}`}>{PHONE}</a>.</>,
          en: <>This link doesn’t match any meeting saved on this device. Check reference <bdi>{refId}</bdi> in your confirmation email, or call us on <a href={`tel:${PHONE_HREF}`}>{PHONE}</a>.</>,
          ar: <>لا يطابق هذا الرابط أي موعد محفوظ على هذا الجهاز. تحقق من المرجع <bdi dir="ltr">{refId}</bdi> في رسالة التأكيد، أو اتصل بنا على <a href={`tel:${PHONE_HREF}`} dir="ltr">{PHONE}</a>.</>,
          da: <>هاد الرابط ما كيوافق حتى موعد متسجل فهاد الجهاز. شوف المرجع <bdi dir="ltr">{refId}</bdi> فالإيميل ديال التأكيد، ولا عيط لينا ف <a href={`tel:${PHONE_HREF}`} dir="ltr">{PHONE}</a>.</>,
        })}</p>
        <Link className="cm-btn" href={`${BASE}/rendez-vous`}>{t({ fr: "Prendre rendez-vous", en: "Book a meeting", ar: "احجز موعدًا", da: "خود موعد" })}</Link>
      </div>
    );
  }
  const rt = rdvType(r.type), fm = formatById(r.format), m = member(r.who);
  const past = r.date < today;
  const cancelled = r.status === "annulé";
  const title = `${t(rt.label)} — Cabinet Moreau`;
  const where = r.format === "cabinet" ? ADDRESS : r.format === "visio" ? t({ fr: "Visio (lien envoyé la veille)", en: "Video call (link sent the day before)", ar: "بالفيديو (يُرسل الرابط في اليوم السابق)", da: "بالفيديو (الرابط كيوصل نهار قبل)" }) : t({ fr: `Appel au ${r.phone}`, en: `Call to ${r.phone}`, ar: `مكالمة على ${r.phone}`, da: `مكالمة ف ${r.phone}` });
  const detail = t({ fr: `Avec ${m.name}. Référence ${r.ref}.`, en: `With ${m.name}. Reference ${r.ref}.`, ar: `مع ${m.name}. المرجع ${r.ref}.`, da: `مع ${m.name}. المرجع ${r.ref}.` });
  const g = (s: string) => s.replace(/[-:]/g, "");
  const gcal = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${g(r.date)}T${g(r.time)}00/${g(r.date)}T${g(plus(r.time, rt.mins))}00&ctz=Europe/Paris&details=${encodeURIComponent(detail)}&location=${encodeURIComponent(where)}`;
  const state = cancelled ? t({ fr: "Rendez-vous annulé", en: "Meeting cancelled", ar: "تم إلغاء الموعد", da: "الموعد تلغى" })
    : past ? t({ fr: "Rendez-vous passé", en: "Past meeting", ar: "موعد سابق", da: "موعد فات" })
    : sp.get("modifie") ? t({ fr: "Rendez-vous modifié", en: "Meeting changed", ar: "تم تعديل الموعد", da: "الموعد تبدل" })
    : t({ fr: "Rendez-vous confirmé", en: "Meeting confirmed", ar: "تم تأكيد الموعد", da: "الموعد تأكد" });
  const withW = t({ fr: "Avec", en: "With", ar: "مع", da: "مع" });
  return (
    <div className="cm-section cm-rv">
      <div className="cm-rv-card" data-state={cancelled ? "off" : past ? "past" : "on"}>
        <p className="cm-eyebrow">{state} · <bdi dir="ltr">{r.ref}</bdi></p>
        <h2>{fmtDay(r.date)}<br /><em><bdi dir="ltr">{hh(r.time)} – {hh(plus(r.time, rt.mins))}</bdi></em></h2>
        <dl className="cm-facts">
          <div><dt>{t({ fr: "Objet", en: "About", ar: "الموضوع", da: "الموضوع" })}</dt><dd>{t(rt.label)} · {t(rt.price)}</dd></div>
          <div><dt>{t({ fr: "Format", en: "Format", ar: "الصيغة", da: "الطريقة" })}</dt><dd>{t(fm.label)} — <bdi>{where}</bdi></dd></div>
          <div><dt>{t({ fr: "Pour", en: "For", ar: "لفائدة", da: "ل" })}</dt><dd>{r.name}{r.company ? `, ${r.company}` : ""} · <bdi dir="ltr">{r.email}</bdi></dd></div>
        </dl>
        <div className="cm-ob-mgr"><Avatar m={m} size="md" /><p><small>{withW}</small><b>{m.name}</b><small>{t(m.role)}</small></p></div>
        {!cancelled && !past && (
          <div className="cm-rv-actions">
            <button type="button" className="cm-btn" onClick={() => download(`rendez-vous-${r.ref}.ics`, ics([{ uid: r.ref, date: r.date, time: r.time, mins: rt.mins, title, detail, location: where, alarmDays: 1 }]))}>{t({ fr: "Ajouter à mon agenda", en: "Add to my calendar", ar: "أضف إلى رزنامتي", da: "زيد للأجندة ديالي" })}</button>
            <a className="cm-btn cm-btn-ghost" href={gcal} target="_blank" rel="noopener noreferrer">Google Agenda</a>
            <Link className="cm-link" href={`${BASE}/rendez-vous?modifier=${r.ref}`}>{t({ fr: "Modifier", en: "Change", ar: "تعديل", da: "بدل" })}</Link>
            {!ask ? <button type="button" className="cm-link" onClick={() => setAsk(true)}>{t({ fr: "Annuler", en: "Cancel", ar: "إلغاء", da: "ألغي" })}</button> : (
              <span className="cm-rv-confirm" role="alert">{t({ fr: "Annuler ce rendez-vous ?", en: "Cancel this meeting?", ar: "إلغاء هذا الموعد؟", da: "نلغيو هاد الموعد؟" })}
                <button type="button" className="cm-btn cm-btn-sm" onClick={() => { setRdvs((l) => l.map((x) => (x.ref === r.ref ? { ...x, status: "annulé" } : x))); setAsk(false); }}>{t({ fr: "Oui, annuler", en: "Yes, cancel", ar: "نعم، ألغِه", da: "آه، ألغيه" })}</button>
                <button type="button" className="cm-link" onClick={() => setAsk(false)}>{t({ fr: "Non, le garder", en: "No, keep it", ar: "لا، احتفظ به", da: "لا، خليه" })}</button>
              </span>
            )}
          </div>
        )}
        {cancelled && <p><Link className="cm-btn" href={`${BASE}/rendez-vous?type=${r.type}`}>{t({ fr: "Choisir un autre créneau", en: "Choose another slot", ar: "اختر موعدًا آخر", da: "ختار وقت آخر" })}</Link></p>}
      </div>
      <div className="cm-rv-side">
        <section>
          <h2 className="cm-h3">{t({ fr: "À préparer", en: "What to bring", ar: "ما يجب تحضيره", da: "شنو توجد" })}</h2>
          <ul className="cm-ticks">{rt.bring.map((b) => <li key={b.fr}>{t(b)}</li>)}</ul>
        </section>
        {r.format === "cabinet" ? (
          <section>
            <h2 className="cm-h3">{t({ fr: "Venir au cabinet", en: "Getting to the office", ar: "القدوم إلى المكتب", da: "كيفاش تجي للمكتب" })}</h2>
            <p>{t({ fr: <>{ADDRESS}, deuxième étage, interphone « Moreau ».</>, en: <>{ADDRESS}, second floor, buzzer “Moreau”.</>, ar: <><bdi>{ADDRESS}</bdi>، الطابق الثاني، الجرس «Moreau».</>, da: <><bdi>{ADDRESS}</bdi>، الطبقة التانية، الصونيط «Moreau».</> })}</p>
            <p className="cm-muted">{t({ fr: "Métro A : stations Foch et Masséna, à quelques minutes à pied. Stationnement payant dans la rue.", en: "Metro line A: Foch and Masséna stations, a few minutes’ walk. Paid street parking.", ar: "الميترو A: محطتا Foch وMasséna، على بعد دقائق مشيًا. وقوف السيارات بالأداء في الشارع.", da: "الميترو A: محطة Foch وMasséna، شي دقايق على رجليك. الباركينغ بالفلوس فالزنقة." })}</p>
            <p><a className="cm-link" href={`https://www.openstreetmap.org/search?query=${encodeURIComponent(ADDRESS)}`} target="_blank" rel="noopener noreferrer">{t({ fr: "Voir l’itinéraire", en: "Get directions", ar: "عرض المسار", da: "شوف الطريق" })}</a></p>
          </section>
        ) : r.format === "visio" ? (
          <section><h2 className="cm-h3">{t({ fr: "En visio", en: "By video", ar: "بالفيديو", da: "بالفيديو" })}</h2><p className="cm-muted">{t({ fr: <>Le lien de connexion vous est envoyé la veille à {r.email}. Un ordinateur ou un téléphone suffit, sans installation.</>, en: <>The joining link is sent the day before to {r.email}. A computer or phone is enough, nothing to install.</>, ar: <>يُرسل إليك رابط الاتصال في اليوم السابق على <bdi dir="ltr">{r.email}</bdi>. يكفي حاسوب أو هاتف، دون تثبيت أي برنامج.</>, da: <>الرابط كيوصلك نهار قبل ف <bdi dir="ltr">{r.email}</bdi>. يكفي بورطابل ولا تيليفون، بلا ما تنزل والو.</> })}</p></section>
        ) : (
          <section><h2 className="cm-h3">{t({ fr: "Par téléphone", en: "By phone", ar: "بالهاتف", da: "فالتيليفون" })}</h2><p className="cm-muted">{t({ fr: <>{m.first} vous appelle au {r.phone} à {hh(r.time)}.</>, en: <>{m.first} will call you on {r.phone} at {hh(r.time)}.</>, ar: <>{m.he ? "سيتصل" : "ستتصل"} بك {m.first} على <bdi dir="ltr">{r.phone}</bdi> على الساعة {hh(r.time)}.</>, da: <>{m.first} {m.he ? "غادي يعيط" : "غادي تعيط"} ليك ف <bdi dir="ltr">{r.phone}</bdi> مع {hh(r.time)}.</> })}</p></section>
        )}
      </div>
    </div>
  );
}
