"use client";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import type { I18n } from "@/kit/i18n/core";
import { BASE, LATE_CANCEL_HOURS, addDays, arrow, classById, clock, coachById, fmt, liftName, sessionById, startsAt, usd, type Booking, type PR } from "./data";
import { useForge, useNow } from "./ui";

const LIFT_ORDER = ["Back squat", "Bench press", "Deadlift"];
const kgOf = (p: PR) => (p.unit === "lb" ? p.oneRm / 2.2046 : p.oneRm);
const late = (i: I18n) => i.t({ en: `${LATE_CANCEL_HOURS} hours before it starts`, fr: `${LATE_CANCEL_HOURS} heures avant le début`, ar: "ساعتين قبل بدايتها", da: "جوج سوايع قبل ما تبدا" });
const months = (i: I18n, n: number) => i.t({ en: `${n} month${n > 1 ? "s" : ""}`, fr: `${n} mois`, ar: n === 1 ? "شهر واحد" : n === 2 ? "شهرين" : `${n} أشهر`, da: n === 1 ? "شهر واحد" : n === 2 ? "جوج شهور" : `${n} شهور` });

/** The lift log: one card per lift, latest estimate first, the history drawn as bars scaled to the best. */
function LiftLog({ prs, remove }: { prs: PR[]; remove: (p: PR) => void }) {
  const i = useI18n();
  const { t } = i;
  if (!prs.length) {
    const calc = <Link href={`${BASE}/#max`}>{t({ en: "max calculator", fr: "calculateur de max", ar: "حاسبة الحد الأقصى", da: "الحاسبة ديال الماكس" })}</Link>;
    return (
      <div className="fg-log-empty">
        <p>{t({
          en: <>Nothing logged yet. Put in a set you did recently and the {calc} works out your one-rep max, your working weight and the warm-up to get there. Save it and it lands here.</>,
          fr: <>Rien de noté pour l’instant. Saisissez une série récente et le {calc} calcule votre maximum, votre charge de travail et l’échauffement pour y arriver. Enregistrez-la et elle arrive ici.</>,
          ar: <>لا شيء مسجّل بعد. أدخل مجموعة أدّيتها مؤخرًا وستحسب {calc} أقصى رفعة لك ووزن عملك والإحماء الذي يوصلك إليه. احفظها لتظهر هنا.</>,
          da: <>باقي ما تسجل والو. دخّل سيري درتيها قريب و{calc} كتحسب الماكس ديالك، وزن الخدمة والتسخين باش توصل ليه. حفظها وتبان هنا.</>,
        })}</p>
        <Link className="fg-btn fg-btn-sm fg-btn-ghost" href={`${BASE}/#max`}>{t({ en: "Work out a max", fr: "Calculer un max", ar: "احسب أقصى رفعة", da: "حسب الماكس" })}<span className="fg-arr" aria-hidden="true">{arrow(i)}</span></Link>
      </div>
    );
  }
  const lifts = [...new Set(prs.map((p) => p.lift))].sort((x, y) => (LIFT_ORDER.indexOf(x) + 1 || 9) - (LIFT_ORDER.indexOf(y) + 1 || 9));
  return (
    <div className="fg-log">
      {lifts.map((lift) => {
        const list = prs.filter((p) => p.lift === lift).sort((x, y) => x.date.localeCompare(y.date));
        const latest = list[list.length - 1];
        const best = list.reduce((m, p) => (kgOf(p) > kgOf(m) ? p : m), list[0]);
        const top = kgOf(best);
        const shown = list.slice(-8);
        const name = liftName(i, lift);
        return (
          <article key={lift} className="fg-log-lift">
            <header><h3>{name}</h3><span>{t({ en: `${list.length} ${list.length === 1 ? "entry" : "entries"}`, fr: `${list.length} ${list.length === 1 ? "entrée" : "entrées"}`, ar: list.length === 1 ? "إدخال واحد" : `${list.length} إدخالات`, da: list.length === 1 ? "تسجيل واحد" : `${list.length} تسجيلات` })}</span></header>
            <p className="fg-log-now"><small>{t({ en: "Latest estimated max", fr: "Dernier max estimé", ar: "آخر حد أقصى تقديري", da: "آخر ماكس تقريبي" })} · {fmt(i, latest.date)}</small><b dir="ltr">{latest.oneRm}<i>{latest.unit ?? "kg"}</i></b></p>
            <div className="fg-log-bars" role="img" aria-label={`${name}: ${shown.map((p) => `${p.oneRm} ${p.unit ?? "kg"}, ${fmt(i, p.date)}`).join(i.rtl ? "؛ " : "; ")}`}>
              {shown.map((p) => <i key={p.date} style={{ ["--h" as string]: (kgOf(p) / top).toFixed(3) }} data-best={p === best || undefined} />)}
            </div>
            <p className="fg-log-best">{t({ en: "Best", fr: "Record", ar: "الأفضل", da: "الأحسن" })} <b dir="ltr">{best.oneRm} {best.unit ?? "kg"}</b> {t({ en: "on", fr: "le", ar: "في", da: "نهار" })} {fmt(i, best.date)}</p>
            <ul className="fg-log-rows">
              {[...list].reverse().map((p) => (
                <li key={p.date}><span>{fmt(i, p.date)}</span><b dir="ltr">{p.oneRm} {p.unit ?? "kg"}</b><button type="button" onClick={() => remove(p)} aria-label={t({ en: `Remove ${name}, ${fmt(i, p.date)}`, fr: `Supprimer ${name}, ${fmt(i, p.date)}`, ar: `احذف ${name}، ${fmt(i, p.date)}`, da: `حيّد ${name}، ${fmt(i, p.date)}` })}>{t({ en: "Remove", fr: "Supprimer", ar: "حذف", da: "حيّد" })}</button></li>
              ))}
            </ul>
          </article>
        );
      })}
    </div>
  );
}

export function AccountView() {
  const i = useI18n();
  const { t } = i;
  const f = useForge();
  const now = useNow();
  const params = useSearchParams();
  const [freeze, setFreeze] = useState(1);
  const [msg, setMsg] = useState("");
  if (!now) return <div className="fg-section"><div className="fg-skeleton" /></div>;
  const a = f.account;
  const welcome = params.get("welcome");
  const remove = (p: PR) => f.setPrs(f.prs.filter((x) => !(x.lift === p.lift && x.date === p.date)));
  const logH = t({ en: "Lift log", fr: "Carnet de charges", ar: "سجل الرفعات", da: "السجل ديال الرفعات" });
  const cancelText = t({ en: "Cancel", fr: "Annuler", ar: "إلغاء", da: "لغي" });
  const leaveText = t({ en: "Leave", fr: "Quitter", ar: "مغادرة", da: "خرج" });

  if (!a) {
    return (
      <section className="fg-section fg-section-tight fg-account">
        <div className="fg-empty-grid">
          <div className="fg-empty">
            <h2>{t({ en: "Nothing booked yet", fr: "Rien de réservé pour l’instant", ar: "لا شيء محجوز بعد", da: "باقي ما حجزتي والو" })}</h2>
            <p>{t({ en: `My Forge is where your classes, your lift log and your membership live. Book your first class and it starts here, with a cancel button until ${late(i)}.`, fr: `Mon Forge réunit vos cours, votre carnet de charges et votre abonnement. Réservez votre premier cours et tout commence ici, avec un bouton d’annulation jusqu’à ${late(i)}.`, ar: `حسابك في Forge هو مكان حصصك وسجل رفعاتك واشتراكك. احجز حصتك الأولى لتبدأ هنا، مع زر إلغاء حتى ${late(i)}.`, da: `Forge ديالي فيه الحصص ديالك، السجل ديال الرفعات والاشتراك. حجز أول حصة وكلشي كيبدا هنا، مع زر الإلغاء حتى ${late(i)}.` })}</p>
            <div className="fg-cta"><Link className="fg-btn" href={`${BASE}/trial`}>{t({ en: "Book a free class", fr: "Réserver un cours offert", ar: "احجز حصة مجانية", da: "حجز حصة بلاش" })}<span className="fg-arr" aria-hidden="true">{arrow(i)}</span></Link><Link className="fg-btn fg-btn-ghost" href={`${BASE}/membership`}>{t({ en: "See plans", fr: "Voir les formules", ar: "اعرض الخطط", da: "شوف الاشتراكات" })}</Link></div>
          </div>
          <ol className="fg-here">
            <li><b>01</b><span><strong>{t({ en: "Your classes", fr: "Vos cours", ar: "حصصك", da: "الحصص ديالك" })}</strong>{t({ en: "Booked, waitlisted and finished, with the late-cancel rule worked out for you.", fr: "Réservés, en attente et terminés, avec la règle d’annulation tardive calculée pour vous.", ar: "المحجوزة وقيد الانتظار والمنتهية، مع حساب قاعدة الإلغاء المتأخر لك.", da: "المحجوزين، اللي ف الانتظار واللي سالاو، والقاعدة ديال الإلغاء المعطل محسوبة ليك." })}</span></li>
            <li><b>02</b><span><strong>{logH}</strong>{t({ en: "Every estimated max you save from the calculator, by lift and by date.", fr: "Chaque max estimé enregistré depuis le calculateur, par mouvement et par date.", ar: "كل حد أقصى تقديري تحفظه من الحاسبة، حسب الرفعة والتاريخ.", da: "كل ماكس تقريبي كتحفظو من الحاسبة، على حساب الرفعة والتاريخ." })}</span></li>
            <li><b>03</b><span><strong>{t({ en: "Membership", fr: "Abonnement", ar: "الاشتراك", da: "الاشتراك" })}</strong>{t({ en: "Freeze, switch or cancel yourself. No phone call, no retention script.", fr: "Suspendez, changez ou résiliez vous-même. Sans appel, sans discours pour vous retenir.", ar: "جمّد أو بدّل أو ألغِ بنفسك. دون مكالمة، ودون محاولات لإبقائك.", da: "جمّد، بدّل ولا لغي براسك. بلا تيليفون، بلا محاولات باش يحبسوك." })}</span></li>
          </ol>
        </div>
        <h2 id="log">{logH}</h2>
        <LiftLog prs={f.prs} remove={remove} />
      </section>
    );
  }
  const rows = f.bookings.map((b) => ({ b, s: sessionById(b.session) })).filter((x) => x.s) as { b: Booking; s: NonNullable<ReturnType<typeof sessionById>> }[];
  const upcoming = rows.filter((x) => (x.b.status === "booked" || x.b.status === "waitlist") && startsAt(x.s) > now.ms).sort((x, y) => startsAt(x.s) - startsAt(y.s));
  const history = rows.filter((x) => !upcoming.includes(x)).sort((x, y) => startsAt(y.s) - startsAt(x.s)).slice(0, 8);
  const frozen = a.frozenUntil && a.frozenUntil > now.today;
  const first = a.name.split(" ")[0];
  const planName = f.plan ? t(f.plan.name) : "";
  const other = f.plan?.id === "core" ? t({ en: "Unlimited", fr: "Illimité", ar: "غير محدود", da: "بلا حدود" }) : "Core";

  return (
    <section className="fg-section fg-section-tight fg-account">
      {welcome && <p className="fg-welcome" role="status">{t({ en: `Welcome to Forge, ${first}.`, fr: `Bienvenue chez Forge, ${first}.`, ar: `مرحبًا بك في Forge يا ${first}.`, da: `مرحبا بيك ف Forge، ${first}.` })} {welcome === "pack" ? t({ en: "Your 10 classes are ready to book.", fr: "Vos 10 cours sont prêts à être réservés.", ar: "حصصك العشر جاهزة للحجز.", da: "العشرة ديال الحصص ديالك واجدين للحجز." }) : t({ en: "Your membership is active. Book your first class below.", fr: "Votre abonnement est actif. Réservez votre premier cours ci-dessous.", ar: "اشتراكك فعّال. احجز حصتك الأولى في الأسفل.", da: "الاشتراك ديالك خدام. حجز أول حصة لتحت." })}</p>}
      {msg && <p className="fg-welcome" role="status">{msg}</p>}
      <div className="fg-account-grid">
        <div className="fg-account-main">
          <h2>{t({ en: "Upcoming", fr: "À venir", ar: "القادمة", da: "اللي جايين" })}</h2>
          {upcoming.length ? (
            <ul className="fg-rows">{upcoming.map(({ b, s }) => { const c = classById(s.classId)!; const coach = coachById(s.coach); return (
              <li key={b.id} data-tone={c.tone}>
                <span><b>{fmt(i, s.date)} · {clock(i, s.time)}</b><small>{c.name} {t({ en: "with", fr: "avec", ar: "مع", da: "مع" })} {coach ? t(coach.first) : ""} · {b.status === "waitlist" ? t({ en: `Waitlist #${b.position}`, fr: `Attente n° ${b.position}`, ar: `الانتظار رقم ${b.position}`, da: `الانتظار رقم ${b.position}` }) : b.kind === "trial" ? t({ en: "Free trial class", fr: "Cours d’essai offert", ar: "حصة تجريبية مجانية", da: "حصة تجريبية بلاش" }) : b.kind === "dropin" ? t({ en: "Drop-in, $25 at the desk", fr: `À l’unité, ${usd(i, 25)} à l’accueil`, ar: `منفردة، ${usd(i, 25)} عند الاستقبال`, da: `بوحدها، ${usd(i, 25)} ف الاستقبال` }) : b.kind === "pack" ? t({ en: "From your pack", fr: "Pris sur votre carnet", ar: "من باقتك", da: "من الباقة ديالك" }) : t({ en: "Included", fr: "Inclus", ar: "مشمولة", da: "داخلة" })}</small></span>
                <button type="button" onClick={() => { const wasLate = f.cancel(b); setMsg(wasLate ? t({ en: "Cancelled within 2 hours, so it counts as used.", fr: "Annulé moins de 2 heures avant : le cours est décompté.", ar: "أُلغيت قبل أقل من ساعتين، لذا تُحتسب مستخدمة.", da: "تلغات قبل أقل من جوج سوايع، داكشي علاش كتتحسب." }) : t({ en: "Cancelled. No charge.", fr: "Annulé. Sans frais.", ar: "أُلغيت. دون رسوم.", da: "تلغات. بلا خلاص." })); }}>{b.status === "waitlist" ? leaveText : cancelText}</button>
              </li>
            ); })}</ul>
          ) : <p className="fg-muted">{t({ en: "Nothing booked.", fr: "Rien de réservé.", ar: "لا شيء محجوز.", da: "ما حاجز والو." })} <Link href={`${BASE}/schedule`}>{t({ en: "Find a class", fr: "Trouver un cours", ar: "ابحث عن حصة", da: "قلّب على حصة" })} {arrow(i)}</Link></p>}

          <h2 id="log">{logH}</h2>
          <LiftLog prs={f.prs} remove={remove} />

          {history.length > 0 && <>
            <h2>{t({ en: "History", fr: "Historique", ar: "السجل السابق", da: "اللي فات" })}</h2>
            <ul className="fg-rows fg-rows-muted">{history.map(({ b, s }) => <li key={b.id}><span><b>{fmt(i, s.date)} · {clock(i, s.time)}</b><small>{classById(s.classId)?.name} · {b.status === "late" ? t({ en: "Late cancel, counted", fr: "Annulation tardive, décomptée", ar: "إلغاء متأخر، محتسبة", da: "إلغاء معطل، تحسبات" }) : b.status === "cancelled" ? t({ en: "Cancelled", fr: "Annulé", ar: "ملغاة", da: "ملغية" }) : t({ en: "Attended", fr: "Présent", ar: "حضرت", da: "حضرتي" })}</small></span></li>)}</ul>
          </>}
        </div>

        <aside className="fg-panel fg-member-card">
          <p className="fg-label">{a.name}</p>
          <p className="fg-join-plan">{f.plan ? planName : a.packLeft > 0 ? t({ en: "Class pack", fr: "Carnet de cours", ar: "باقة حصص", da: "باقة حصص" }) : t({ en: "No plan", fr: "Aucune formule", ar: "بلا خطة", da: "بلا اشتراك" })}</p>
          {f.isMember ? (
            <>
              <p className="fg-status" data-state={frozen ? "frozen" : a.cancelOn ? "ending" : "active"}>{frozen ? t({ en: `Frozen until ${fmt(i, a.frozenUntil!)}`, fr: `Suspendu jusqu’au ${fmt(i, a.frozenUntil!)}`, ar: `مجمّد حتى ${fmt(i, a.frozenUntil!)}`, da: `مجمّد حتى ${fmt(i, a.frozenUntil!)}` }) : a.cancelOn ? t({ en: `Ends ${fmt(i, a.cancelOn)}`, fr: `Se termine le ${fmt(i, a.cancelOn)}`, ar: `ينتهي ${fmt(i, a.cancelOn)}`, da: `كيسالي ${fmt(i, a.cancelOn)}` }) : t({ en: "Active", fr: "Actif", ar: "فعّال", da: "خدام" })}</p>
              {f.plan?.classes && <div className="fg-usage"><span>{t({ en: `${f.memberUsed} of ${f.plan.classes} classes used this month`, fr: `${f.memberUsed} cours sur ${f.plan.classes} utilisés ce mois-ci`, ar: `استُخدمت ${f.memberUsed} من ${f.plan.classes} حصص هذا الشهر`, da: `ستعملتي ${f.memberUsed} من ${f.plan.classes} حصص هاد الشهر` })}</span><i style={{ width: `${Math.min(100, (f.memberUsed / f.plan.classes) * 100)}%` }} /></div>}
              {a.renews && !a.cancelOn && <p className="fg-muted">{t({ en: "Renews", fr: "Renouvellement le", ar: "يتجدد في", da: "كيتجدد نهار" })} {fmt(i, a.renews, { month: "long", day: "numeric" })} · {usd(i, f.plan?.price ?? 0)}</p>}
              <div className="fg-actions">
                {!frozen && !a.cancelOn && (
                  <div className="fg-freeze">
                    <label htmlFor="fz">{t({ en: "Freeze for", fr: "Suspendre pendant", ar: "جمّد لمدة", da: "جمّد لمدة" })}</label>
                    <select id="fz" value={freeze} onChange={(e) => setFreeze(Number(e.target.value))}>{[1, 2, 3].map((n) => <option key={n} value={n}>{months(i, n)}</option>)}</select>
                    <button type="button" onClick={() => { f.setAccount({ ...a, frozenUntil: addDays(now.today, freeze * 30), renews: a.renews ? addDays(a.renews, freeze * 30) : null }); setMsg(t({ en: `Frozen for ${months(i, freeze)}. Your renewal moves back too.`, fr: `Suspendu pour ${months(i, freeze)}. Votre renouvellement est décalé d’autant.`, ar: `تم التجميد لمدة ${months(i, freeze)}. ويتأخر تجديدك بالمدة نفسها.`, da: `تجمّد لمدة ${months(i, freeze)}. والتجديد ديالك حتى هو كيتأخر.` })); }}>{t({ en: "Freeze", fr: "Suspendre", ar: "جمّد", da: "جمّد" })}</button>
                  </div>
                )}
                {frozen && <button type="button" className="fg-btn fg-btn-sm" onClick={() => { f.setAccount({ ...a, frozenUntil: null }); setMsg(t({ en: "Welcome back. Your membership is active again.", fr: "Bon retour. Votre abonnement est de nouveau actif.", ar: "أهلًا بعودتك. اشتراكك فعّال من جديد.", da: "مرحبا بيك من جديد. الاشتراك ديالك رجع خدام." })); }}>{t({ en: "Unfreeze now", fr: "Réactiver maintenant", ar: "ألغِ التجميد الآن", da: "رجّعو دابا" })}</button>}
                {!a.cancelOn ? <button type="button" className="fg-linkbtn" onClick={() => { f.setAccount({ ...a, cancelOn: addDays(now.today, 30) }); setMsg(t({ en: `Cancellation scheduled. You can train until ${fmt(i, addDays(now.today, 30))}.`, fr: `Résiliation programmée. Vous pouvez vous entraîner jusqu’au ${fmt(i, addDays(now.today, 30))}.`, ar: `تمت جدولة الإلغاء. يمكنك التدرّب حتى ${fmt(i, addDays(now.today, 30))}.`, da: `الإلغاء تبرمج. تقدر تدرب حتى ${fmt(i, addDays(now.today, 30))}.` })); }}>{t({ en: "Cancel membership (30 days' notice)", fr: "Résilier l’abonnement (30 jours de préavis)", ar: "ألغِ الاشتراك (بإشعار قبل 30 يومًا)", da: "لغي الاشتراك (إشعار قبل 30 يوم)" })}</button>
                  : <button type="button" className="fg-btn fg-btn-sm" onClick={() => { f.setAccount({ ...a, cancelOn: null }); setMsg(t({ en: "Cancellation withdrawn. Glad you're staying.", fr: "Résiliation annulée. Ravis que vous restiez.", ar: "سُحب الإلغاء. يسعدنا بقاؤك.", da: "الإلغاء تحيد. فرحانين بلي باقي معانا." })); }}>{t({ en: "Keep my membership", fr: "Garder mon abonnement", ar: "أبقِ اشتراكي", da: "خلي الاشتراك ديالي" })}</button>}
                <Link className="fg-linkbtn" href={`${BASE}/join?plan=${f.plan?.id === "core" ? "unl" : "core"}`}>{t({ en: `Switch to ${other}`, fr: `Passer à ${other}`, ar: `انتقل إلى ${other}`, da: `بدّل لـ${other}` })}</Link>
              </div>
            </>
          ) : (
            <>
              <p className="fg-muted">{a.packLeft > 0 ? t({ en: `${a.packLeft} classes left in your pack.`, fr: `${a.packLeft} cours restants sur votre carnet.`, ar: `متبقٍّ ${a.packLeft} حصص في باقتك.`, da: `باقي ${a.packLeft} حصص ف الباقة ديالك.` }) : a.trialUsed ? t({ en: "You've had your free class. Drop-ins are $25.", fr: `Vous avez eu votre cours offert. La séance à l’unité coûte ${usd(i, 25)}.`, ar: `حصلت على حصتك المجانية. الحصة المنفردة بـ${usd(i, 25)}.`, da: `خديتي الحصة ديالك اللي بلاش. الحصة بوحدها ب${usd(i, 25)}.` }) : t({ en: "Your first class is free.", fr: "Votre premier cours est offert.", ar: "حصتك الأولى مجانية.", da: "أول حصة ديالك بلاش." })}</p>
              <Link className="fg-btn" href={`${BASE}/membership`}>{t({ en: "Start a membership", fr: "Prendre un abonnement", ar: "ابدأ اشتراكًا", da: "بدا اشتراك" })}</Link>
            </>
          )}
          <p className="fg-muted fg-small"><bdi dir="ltr">{a.email}</bdi>{a.phone ? <> · <bdi dir="ltr">{a.phone}</bdi></> : ""}</p>
        </aside>
      </div>
    </section>
  );
}
