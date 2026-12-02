"use client";
/**
 * The landing page's three working miniatures: a day schedule you can drag (hero), a patient file
 * that locks its notes by role, and a finished session that turns into a printable invoice.
 * Everything here is local state: nothing is sent anywhere.
 */
import { useI18n, type TxObj } from "@orom/saas-kit";
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";
import { LANES } from "@/lib/data";
import { IconCheck, IconCoins, IconEye, IconLock, IconPrint, IconWaiting, IconX, Mark } from "@/lib/icons";
import { fmtMinutes, plainDollar } from "@/lib/time";

/* ------------------------------------------------------------------ shared words */
const SVC = {
  assess: { en: "Initial assessment", fr: "Bilan initial", ar: "تقييم أولي", da: "الفحص الأول" },
  follow: { en: "Follow-up", fr: "Suivi", ar: "متابعة", da: "متابعة" },
  massage: { en: "Sports massage", fr: "Massage sportif", ar: "تدليك رياضي", da: "ماساج رياضي" },
  needling: { en: "Dry needling", fr: "Dry needling", ar: "الإبر الجافة", da: "الإبر الناشفة" },
  rehab: { en: "Post-surgery rehab", fr: "Rééducation post-op", ar: "تأهيل بعد الجراحة", da: "ترويض من بعد العملية" },
  video: { en: "Video check-in", fr: "Téléconsultation", ar: "متابعة بالفيديو", da: "متابعة بالفيديو" },
} satisfies Record<string, TxObj>;
type SvcKey = keyof typeof SVC;

const PEOPLE = [
  { name: "Alex Rivera", short: "Alex", color: LANES[0] },
  { name: "Sam Patel", short: "Sam", color: LANES[1] },
  { name: "Lena Hoffmann", short: "Lena", color: LANES[2] },
];

/* ------------------------------------------------------------------ hero: the day schedule */
type Appt = { id: string; lane: number; start: number; dur: number; who: string; svc: SvcKey; price: number };
const OPEN = 8 * 60, CLOSE = 13 * 60, NOW = 10 * 60 + 15, SNAP = 15, SOON = 30;
const DAY: Appt[] = [
  { id: "a1", lane: 0, start: 480, dur: 60, who: "Maya L.", svc: "assess", price: 120 },
  { id: "a2", lane: 0, start: 555, dur: 30, who: "Owen F.", svc: "follow", price: 75 },
  { id: "a3", lane: 0, start: 630, dur: 60, who: "Priya N.", svc: "rehab", price: 130 },
  { id: "a4", lane: 0, start: 720, dur: 30, who: "Leo M.", svc: "follow", price: 75 },
  { id: "b1", lane: 1, start: 510, dur: 60, who: "Daniel B.", svc: "assess", price: 120 },
  { id: "b2", lane: 1, start: 600, dur: 30, who: "Chloe D.", svc: "needling", price: 70 },
  { id: "b3", lane: 1, start: 675, dur: 30, who: "Marcus R.", svc: "follow", price: 75 },
  { id: "b4", lane: 1, start: 750, dur: 30, who: "Sofia R.", svc: "video", price: 60 },
  { id: "c1", lane: 2, start: 480, dur: 45, who: "Hannah K.", svc: "massage", price: 85 },
  { id: "c2", lane: 2, start: 540, dur: 45, who: "Lucas M.", svc: "massage", price: 85 },
  { id: "c3", lane: 2, start: 615, dur: 45, who: "Amara O.", svc: "massage", price: 85 },
  { id: "c4", lane: 2, start: 705, dur: 45, who: "Ethan W.", svc: "massage", price: 85 },
];
type Phase = "done" | "now" | "waiting" | "later";
const phaseOf = (a: Pick<Appt, "start" | "dur">): Phase =>
  a.start + a.dur <= NOW ? "done" : a.start < NOW ? "now" : a.start <= NOW + SOON ? "waiting" : "later";
const overlaps = (a: Pick<Appt, "start" | "dur">, b: Pick<Appt, "start" | "dur">) => a.start < b.start + b.dur && b.start < a.start + a.dur;

const HS = {
  today: { en: "Today at Harbor Physio", fr: "Aujourd’hui chez Harbor Physio", ar: "اليوم في عيادة Harbor Physio", da: "اليوم ف Harbor Physio" },
  waiting: { en: "Waiting room", fr: "Salle d’attente", ar: "قاعة الانتظار", da: "قاعة الانتظار" },
  revenue: { en: "Today’s revenue", fr: "Recettes du jour", ar: "إيرادات اليوم", da: "مدخول اليوم" },
  now: { en: "Now", fr: "Maintenant", ar: "الآن", da: "دابا" },
  hint: { en: "Drag a session to another time or practitioner. It snaps to the quarter hour.", fr: "Glissez une séance vers une autre heure ou un autre praticien. Elle se cale au quart d’heure.", ar: "اسحب جلسة إلى وقت آخر أو معالج آخر، وستستقر على أقرب ربع ساعة.", da: "جرّ شي حصة لوقت آخر ولا لمعالج آخر، وغادي تتحط على أقرب ربع ساعة." },
  keys: { en: "Keyboard: focus a session, then use the arrow keys.", fr: "Au clavier : sélectionnez une séance puis utilisez les flèches.", ar: "بلوحة المفاتيح: حدّد جلسة ثم استخدم الأسهم.", da: "بالكلافي: ختار حصة ومن بعد استعمل الفليشات." },
  reset: { en: "Reset the day", fr: "Réinitialiser la journée", ar: "إعادة اليوم كما كان", da: "رجّع النهار كيف كان" },
  label: { en: "A clinic’s day schedule you can rearrange", fr: "L’agenda du jour d’un cabinet, à réorganiser", ar: "جدول يوم في عيادة يمكنك إعادة ترتيبه", da: "أجندة النهار ديال عيادة تقدر تبدّلها" },
  phase: {
    done: { en: "Done", fr: "Terminé", ar: "انتهت", da: "سالات" },
    now: { en: "In session", fr: "En séance", ar: "في الجلسة", da: "ف الحصة" },
    waiting: { en: "Waiting", fr: "En attente", ar: "ينتظر", da: "كيتسنى" },
    later: { en: "Later today", fr: "Plus tard", ar: "لاحقًا اليوم", da: "من بعد اليوم" },
  } satisfies Record<Phase, TxObj>,
  apptLabel: { en: "{who}, {svc}, {time} with {prac}. {phase}.", fr: "{who}, {svc}, {time} avec {prac}. {phase}.", ar: "{who}، {svc}، الساعة {time} مع {prac}. {phase}.", da: "{who}، {svc}، مع {time} عند {prac}. {phase}." },
  moved: { en: "{who} moved to {time} with {prac}. Waiting room: {n}. Today’s revenue: {sum}.", fr: "{who} déplacé·e à {time} avec {prac}. Salle d’attente : {n}. Recettes du jour : {sum}.", ar: "نُقل {who} إلى الساعة {time} مع {prac}. قاعة الانتظار: {n}. إيرادات اليوم: {sum}.", da: "تبدّل {who} ل {time} عند {prac}. قاعة الانتظار: {n}. مدخول اليوم: {sum}." },
  clash: { en: "{prac} already has someone at {time}. Pick a free slot.", fr: "{prac} a déjà quelqu’un à {time}. Choisissez un créneau libre.", ar: "لدى {prac} موعد آخر الساعة {time}. اختر وقتًا فارغًا.", da: "{prac} عندو شي حد آخر مع {time}. ختار وقت خاوي." },
} satisfies Record<string, TxObj | Record<string, TxObj>>;

type Drag = { id: string; pointer: number; grabDy: number; lane: number; start: number; moved: boolean; x0: number; y0: number };

export function HeroSchedule() {
  const { tx, num, money, locale, rtl } = useI18n();
  const [appts, setAppts] = useState<Appt[]>(DAY);
  const [drag, setDrag] = useState<Drag | null>(null);
  const [message, setMessage] = useState<{ text: string; bad?: boolean } | null>(null);
  const [shake, setShake] = useState<string | null>(null);
  const body = useRef<HTMLDivElement>(null);
  const lanesRef = useRef<(HTMLDivElement | null)[]>([]);

  const waiting = appts.filter((a) => phaseOf(a) === "waiting").length;
  const revenue = appts.filter((a) => phaseOf(a) === "done").reduce((s, a) => s + a.price, 0);
  const usd = useCallback((n: number) => plainDollar(money(n, "USD", { maximumFractionDigits: 0 })), [money]);
  const time = useCallback((m: number) => fmtMinutes(m, locale), [locale]);
  const hours = useMemo(() => Array.from({ length: (CLOSE - OPEN) / 60 + 1 }, (_, i) => OPEN + i * 60), []);
  const hourLabel = (m: number) => new Date(Date.UTC(2026, 0, 5, m / 60)).toLocaleTimeString(locale, { timeZone: "UTC", hour: "numeric" });

  /** Pixels per minute, read from the rendered body so CSS stays in charge of the size. */
  const ppm = () => (body.current ? body.current.getBoundingClientRect().height / (CLOSE - OPEN) : 1.2);

  /** Tries to move an appointment; refuses a clash in the target lane like the database does. */
  const place = useCallback((id: string, lane: number, start: number) => {
    const a = appts.find((x) => x.id === id);
    if (!a) return;
    const s = Math.max(OPEN, Math.min(CLOSE - a.dur, Math.round(start / SNAP) * SNAP));
    if (s === a.start && lane === a.lane) return;
    const clash = appts.find((x) => x.id !== id && x.lane === lane && overlaps(x, { start: s, dur: a.dur }));
    if (clash) {
      setShake(id);
      setTimeout(() => setShake(null), 450);
      setMessage({ text: tx(HS.clash, { prac: PEOPLE[lane].short, time: time(s) }), bad: true });
      return;
    }
    const next = appts.map((x) => (x.id === id ? { ...x, lane, start: s } : x));
    setAppts(next);
    const n = next.filter((x) => phaseOf(x) === "waiting").length;
    const sum = next.filter((x) => phaseOf(x) === "done").reduce((t, x) => t + x.price, 0);
    setMessage({ text: tx(HS.moved, { who: a.who, time: time(s), prac: PEOPLE[lane].short, n, sum: usd(sum) }) });
  }, [appts, time, tx, usd]);

  function laneAt(clientX: number, fallback: number) {
    const rects = lanesRef.current.map((el) => el?.getBoundingClientRect());
    const hit = rects.findIndex((r) => r && clientX >= r.left && clientX <= r.right);
    if (hit >= 0) return hit;
    // outside the lanes: the nearest one, whichever side it is on (works left-to-right and right-to-left)
    let best = fallback, d = Infinity;
    rects.forEach((r, i) => { if (!r) return; const c = (r.left + r.right) / 2; if (Math.abs(clientX - c) < d) { d = Math.abs(clientX - c); best = i; } });
    return best;
  }

  function onDown(e: RPointerEvent<HTMLButtonElement>, a: Appt) {
    if (e.button !== 0) return;
    const top = (e.currentTarget as HTMLElement).getBoundingClientRect().top;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDrag({ id: a.id, pointer: e.pointerId, grabDy: e.clientY - top, lane: a.lane, start: a.start, moved: false, x0: e.clientX, y0: e.clientY });
  }
  function onMove(e: RPointerEvent<HTMLButtonElement>) {
    if (!drag || e.pointerId !== drag.pointer || !body.current) return;
    const moved = drag.moved || Math.abs(e.clientX - drag.x0) > 4 || Math.abs(e.clientY - drag.y0) > 4;
    if (!moved) return;
    const a = appts.find((x) => x.id === drag.id)!;
    const y = e.clientY - drag.grabDy - body.current.getBoundingClientRect().top;
    const start = Math.max(OPEN, Math.min(CLOSE - a.dur, Math.round((OPEN + y / ppm()) / SNAP) * SNAP));
    setDrag({ ...drag, moved, start, lane: laneAt(e.clientX, drag.lane) });
  }
  function onUp(e: RPointerEvent<HTMLButtonElement>) {
    const d = drag;
    if (!d || e.pointerId !== d.pointer) return;
    setDrag(null);
    if (d.moved) place(d.id, d.lane, d.start);
  }
  function onKey(e: RKeyboardEvent<HTMLButtonElement>, a: Appt) {
    const forward = rtl ? -1 : 1;
    const moves: Record<string, [number, number]> = { ArrowUp: [0, -SNAP], ArrowDown: [0, SNAP], ArrowRight: [forward, 0], ArrowLeft: [-forward, 0] };
    const m = moves[e.key];
    if (!m) return;
    e.preventDefault();
    const lane = Math.max(0, Math.min(PEOPLE.length - 1, a.lane + m[0]));
    place(a.id, lane, a.start + m[1]);
  }

  const reset = () => { setAppts(DAY); setMessage(null); };
  const style = (a: Appt, lane: number, start: number): CSSProperties => ({ ["--t" as string]: start - OPEN, ["--d" as string]: a.dur, ["--c" as string]: PEOPLE[lane].color });

  return (
    <figure className="hs" aria-label={tx(HS.label)}>
      <header className="hs-top">
        <div className="hs-title">
          <span className="hs-dot" aria-hidden />
          <p>{tx(HS.today)}</p>
        </div>
        <dl className="hs-stats">
          <div className="hs-stat" data-tone="wait">
            <dt><IconWaiting />{tx(HS.waiting)}</dt>
            <dd key={`w${waiting}`} className="hs-pop">{num(waiting)}</dd>
          </div>
          <div className="hs-stat" data-tone="money">
            <dt><IconCoins />{tx(HS.revenue)}</dt>
            <dd key={`r${revenue}`} className="hs-pop">{usd(revenue)}</dd>
          </div>
        </dl>
      </header>

      <div className="hs-grid">
        <div className="hs-heads" aria-hidden>
          <span />
          {PEOPLE.map((p) => (
            <span key={p.name} className="hs-person" style={{ ["--c" as string]: p.color }}>
              <i>{p.name.split(" ").map((w) => w[0]).join("")}</i>
              <b className="hs-full">{p.name}</b><b className="hs-short">{p.short}</b>
            </span>
          ))}
        </div>
        <div className="hs-body" ref={body} data-dragging={drag?.moved || undefined}>
          <div className="hs-axis" aria-hidden>
            {hours.map((m) => <span key={m} style={{ ["--t" as string]: m - OPEN }}>{hourLabel(m)}</span>)}
          </div>
          {PEOPLE.map((p, lane) => (
            <div key={p.name} className="hs-lane" ref={(el) => { lanesRef.current[lane] = el; }} style={{ ["--c" as string]: p.color }} data-target={drag?.moved && drag.lane === lane || undefined}>
              {drag?.moved && drag.lane === lane && (() => {
                const a = appts.find((x) => x.id === drag.id)!;
                return <span className="hs-slot" style={style(a, lane, drag.start)} aria-hidden />;
              })()}
              {appts.filter((a) => a.lane === lane).map((a) => {
                const dragging = drag?.id === a.id && drag.moved;
                const phase = phaseOf(dragging ? { start: drag.start, dur: a.dur } : a);
                const shownLane = dragging ? drag.lane : a.lane;
                const shownStart = dragging ? drag.start : a.start;
                return (
                  <button
                    key={a.id} type="button" className="hs-appt" data-phase={phase} data-short={a.dur < 45 || undefined}
                    data-dragging={dragging || undefined} data-shake={shake === a.id || undefined}
                    style={{ ...style(a, shownLane, shownStart), ...(dragging ? { ["--shift" as string]: shownLane - lane } : {}) }}
                    aria-label={tx(HS.apptLabel, { who: a.who, svc: tx(SVC[a.svc]), time: time(a.start), prac: PEOPLE[a.lane].short, phase: tx(HS.phase[phaseOf(a)]) })}
                    onPointerDown={(e) => onDown(e, a)} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={() => setDrag(null)}
                    onKeyDown={(e) => onKey(e, a)}
                  >
                    <span className="hs-time">{time(shownStart)}</span>
                    <bdi className="hs-who">{a.who}</bdi>
                    <span className="hs-svc">{tx(SVC[a.svc])}</span>
                    {phase === "done" && <span className="hs-flag" aria-hidden><IconCheck /></span>}
                    {phase === "waiting" && <span className="hs-flag hs-flag-wait" aria-hidden>{tx(HS.phase.waiting)}</span>}
                    {phase === "now" && <span className="hs-flag hs-flag-now" aria-hidden />}
                  </button>
                );
              })}
            </div>
          ))}
          <div className="hs-now" style={{ ["--t" as string]: NOW - OPEN }} aria-hidden><span>{tx(HS.now)} · {time(NOW)}</span></div>
        </div>
      </div>

      <figcaption className="hs-foot">
        <p className="hs-msg" role="status" aria-live="polite" data-bad={message?.bad || undefined}>{message?.text ?? tx(HS.hint)}</p>
        <p className="hs-keys">{tx(HS.keys)}</p>
        <button type="button" className="hs-reset" onClick={reset} disabled={appts === DAY}>{tx(HS.reset)}</button>
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ the patient file */
type ViewRole = "owner" | "practitioner" | "front_desk";
const PF = {
  label: { en: "A patient file, seen through each role", fr: "Un dossier patient, vu par chaque rôle", ar: "ملف مريض كما يراه كل دور", da: "ملف ديال مريض كيف كيشوفو كل دور" },
  viewAs: { en: "Viewing as", fr: "Vu en tant que", ar: "العرض بصفة", da: "كتشوف بحال" },
  roles: {
    owner: { en: "Owner", fr: "Titulaire", ar: "المالك", da: "مول العيادة" },
    practitioner: { en: "Practitioner", fr: "Praticien", ar: "المعالِج", da: "المعالج" },
    front_desk: { en: "Front desk", fr: "Accueil", ar: "الاستقبال", da: "الاستقبال" },
  } satisfies Record<ViewRole, TxObj>,
  age: { en: "34 years old", fr: "34 ans", ar: "34 سنة", da: "34 عام" },
  next: { en: "Next visit Thursday, 9:30", fr: "Prochaine visite jeudi, 9 h 30", ar: "الزيارة القادمة الخميس 9:30", da: "الزيارة الجاية نهار الخميس 9:30" },
  tabs: { visits: { en: "Visits", fr: "Visites", ar: "الزيارات", da: "الزيارات" }, notes: { en: "Notes", fr: "Notes", ar: "الملاحظات", da: "الملاحظات" }, invoices: { en: "Invoices", fr: "Factures", ar: "الفواتير", da: "الفاكتورات" } },
  locked: { en: "Hidden for the front desk", fr: "Masquées pour l’accueil", ar: "مخفية عن الاستقبال", da: "مخبّية على الاستقبال" },
  lockedBody: { en: "The database never sends clinical notes to this role, so there is nothing on this screen to hide or to leak.", fr: "La base de données n’envoie jamais les notes cliniques à ce rôle : il n’y a rien à masquer ni à divulguer à l’écran.", ar: "لا ترسل قاعدة البيانات الملاحظات السريرية إلى هذا الدور أبدًا، فلا شيء على الشاشة يُخفى أو يتسرّب.", da: "قاعدة البيانات عمرها ما كتصيفط الملاحظات الطبية لهاد الدور، إذن ما كاين حتى حاجة ف الشاشة باش تتخبّى ولا تخرج." },
  private: { en: "Private: owner and practitioners only", fr: "Privé : titulaire et praticiens uniquement", ar: "خاص: للمالك والمعالجين فقط", da: "خاص: غير مول العيادة والمعالجين" },
  whoReads: { en: "Who can read these notes", fr: "Qui peut lire ces notes", ar: "من يمكنه قراءة هذه الملاحظات", da: "شكون يقدر يقرا هاد الملاحظات" },
  yes: { en: "can read", fr: "peut lire", ar: "يمكنه القراءة", da: "يقدر يقرا" },
  no: { en: "cannot read", fr: "ne peut pas lire", ar: "لا يمكنه القراءة", da: "ما يقدرش يقرا" },
} satisfies Record<string, TxObj | Record<string, TxObj>>;

const VISITS: { when: TxObj; svc: SvcKey; who: number; state: TxObj; tone: "good" | "accent" }[] = [
  { when: { en: "Thu, 9:30", fr: "jeu. 9 h 30", ar: "الخميس 9:30", da: "الخميس 9:30" }, svc: "follow", who: 0, state: { en: "Confirmed", fr: "Confirmé", ar: "مؤكَّد", da: "متأكد" }, tone: "accent" },
  { when: { en: "Last Tuesday", fr: "Mardi dernier", ar: "الثلاثاء الماضي", da: "الثلاثاء اللي فات" }, svc: "follow", who: 0, state: { en: "Completed", fr: "Terminé", ar: "مكتمل", da: "سالا" }, tone: "good" },
  { when: { en: "3 weeks ago", fr: "Il y a 3 semaines", ar: "قبل 3 أسابيع", da: "هادي 3 سيمانات" }, svc: "assess", who: 0, state: { en: "Completed", fr: "Terminé", ar: "مكتمل", da: "سالا" }, tone: "good" },
];
const NOTES: { when: TxObj; text: TxObj }[] = [
  {
    when: { en: "Last Tuesday · Alex Rivera", fr: "Mardi dernier · Alex Rivera", ar: "الثلاثاء الماضي · Alex Rivera", da: "الثلاثاء اللي فات · Alex Rivera" },
    text: {
      en: "Knee flexion up to 125°, no swelling after runs. Progress to single-leg strength work; review in two weeks.",
      fr: "Flexion du genou jusqu’à 125°, plus de gonflement après la course. Passer au renforcement unipodal ; revoir dans deux semaines.",
      ar: "انثناء الركبة حتى 125°، ولا تورّم بعد الجري. الانتقال إلى تمارين التقوية على رجل واحدة، والمراجعة بعد أسبوعين.",
      da: "الركبة ولّات كتحني حتى ل 125°، وما بقاش كتنفخ من بعد الجري. نبداو تمارين التقوية على رجل وحدة، ونشوفوها من هنا جوج سيمانات.",
    },
  },
  {
    when: { en: "3 weeks ago · Alex Rivera", fr: "Il y a 3 semaines · Alex Rivera", ar: "قبل 3 أسابيع · Alex Rivera", da: "هادي 3 سيمانات · Alex Rivera" },
    text: {
      en: "Right knee stiff after 10 km. Mild effusion, patellofemoral irritation. Cut mileage by 30%, quad strengthening, ice after runs.",
      fr: "Genou droit raide après 10 km. Léger épanchement, irritation fémoro-patellaire. Réduire le kilométrage de 30 %, renforcer le quadriceps, glace après la course.",
      ar: "تيبّس في الركبة اليمنى بعد 10 كم. انصباب خفيف وتهيّج رضفي فخذي. تقليل المسافة 30%، تقوية الفخذ، وثلج بعد الجري.",
      da: "الركبة اليمنى كتقصح من بعد 10 كيلو. شوية ديال الما وتهيّج ف الرضفة. ينقّص الجري ب 30%، يقوّي الفخذ، والثلج من بعد الجري.",
    },
  },
];
const INVOICES = [
  { n: "INV-0241", amount: 75, paid: false },
  { n: "INV-0218", amount: 120, paid: true },
];
const INV_STATE = { paid: { en: "Paid", fr: "Payée", ar: "مدفوعة", da: "تخلّصات" }, open: { en: "Awaiting payment", fr: "En attente", ar: "بانتظار الدفع", da: "كتسنى الخلاص" } } satisfies Record<string, TxObj>;

export function FileDemo() {
  const { tx, money } = useI18n();
  const [role, setRole] = useState<ViewRole>("practitioner");
  const [tab, setTab] = useState<"visits" | "notes" | "invoices">("notes");
  const locked = role === "front_desk";
  const tabs = ["visits", "notes", "invoices"] as const;
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  return (
    <figure className="pf" aria-label={tx(PF.label)}>
      <div className="pf-role" role="radiogroup" aria-label={tx(PF.viewAs)}>
        <span className="pf-role-label" aria-hidden>{tx(PF.viewAs)}</span>
        {(Object.keys(PF.roles) as ViewRole[]).map((r) => (
          <button key={r} type="button" role="radio" aria-checked={role === r} onClick={() => setRole(r)}>{tx(PF.roles[r])}</button>
        ))}
      </div>
      <div className="pf-card">
        <header className="pf-head">
          <span className="pf-avatar" aria-hidden>ML</span>
          <div>
            <p className="pf-name">Maya Lin</p>
            <p className="pf-meta">{tx(PF.age)} · <bdi dir="ltr">(555) 010-2231</bdi></p>
          </div>
          <span className="pf-next">{tx(PF.next)}</span>
        </header>
        <div className="pf-tabs" role="tablist" aria-label="Maya Lin">
          {tabs.map((t, i) => (
            <button
              key={t} ref={(el) => { tabRefs.current[i] = el; }} type="button" role="tab" id={`pf-tab-${t}`} aria-controls={tab === t ? `pf-panel-${t}` : undefined}
              aria-selected={tab === t} tabIndex={tab === t ? 0 : -1} onClick={() => setTab(t)}
              onKeyDown={(e) => {
                const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
                if (!d) return;
                const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
                const j = (i + (rtl ? -d : d) + tabs.length) % tabs.length;
                setTab(tabs[j]); tabRefs.current[j]?.focus();
              }}
            >
              {tx(PF.tabs[t])}{t === "notes" && <span className={`pf-tab-lock${locked ? " on" : ""}`} aria-hidden><IconLock /></span>}
            </button>
          ))}
        </div>
        <div className="pf-panel" role="tabpanel" id={`pf-panel-${tab}`} aria-labelledby={`pf-tab-${tab}`}>
          {tab === "visits" && (
            <ul className="pf-visits">
              {VISITS.map((v, i) => (
                <li key={i} style={{ ["--c" as string]: PEOPLE[v.who].color }}>
                  <span className="pf-when">{tx(v.when)}</span>
                  <span className="pf-what">{tx(SVC[v.svc])}<small>{PEOPLE[v.who].name}</small></span>
                  <span className={`pf-badge pf-badge-${v.tone}`}>{tx(v.state)}</span>
                </li>
              ))}
            </ul>
          )}
          {tab === "notes" && (locked ? (
            <div className="pf-locked">
              <span className="pf-lock-icon" aria-hidden><IconLock /></span>
              <p><b>{tx(PF.locked)}</b>{tx(PF.lockedBody)}</p>
            </div>
          ) : (
            <>
              <p className="pf-private"><IconEye />{tx(PF.private)}</p>
              <ul className="pf-notes">
                {NOTES.map((n, i) => <li key={i}><p>{tx(n.text)}</p><small>{tx(n.when)}</small></li>)}
              </ul>
            </>
          ))}
          {tab === "invoices" && (
            <ul className="pf-invoices">
              {INVOICES.map((v) => (
                <li key={v.n}>
                  <bdi dir="ltr" className="pf-inv-n">{v.n}</bdi>
                  <span className="pf-inv-amt">{plainDollar(money(v.amount, "USD", { maximumFractionDigits: 0 }))}</span>
                  <span className={`pf-badge pf-badge-${v.paid ? "good" : "warn"}`}>{tx(v.paid ? INV_STATE.paid : INV_STATE.open)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <footer className="pf-who">
          <p>{tx(PF.whoReads)}</p>
          <ul>
            {(Object.keys(PF.roles) as ViewRole[]).map((r) => {
              const ok = r !== "front_desk";
              return (
                <li key={r} data-ok={ok || undefined} data-current={role === r || undefined}>
                  {ok ? <IconCheck /> : <IconX />}
                  <span>{tx(PF.roles[r])}</span>
                  <span className="k-sr">{tx(ok ? PF.yes : PF.no)}</span>
                </li>
              );
            })}
          </ul>
        </footer>
      </div>
    </figure>
  );
}

/* ------------------------------------------------------------------ one-click invoice */
const IV = {
  label: { en: "A finished session becomes an invoice", fr: "Une séance terminée devient une facture", ar: "جلسة منتهية تتحول إلى فاتورة", da: "حصة سالات كتولّي فاكتورة" },
  finished: { en: "Session finished · 11:30", fr: "Séance terminée · 11 h 30", ar: "انتهت الجلسة · 11:30", da: "سالات الحصة · 11:30" },
  with: { en: "with Alex Rivera · 60 min", fr: "avec Alex Rivera · 60 min", ar: "مع Alex Rivera · 60 دقيقة", da: "مع Alex Rivera · 60 دقيقة" },
  create: { en: "Create invoice", fr: "Créer la facture", ar: "إنشاء الفاتورة", da: "صايب الفاكتورة" },
  invoice: { en: "Invoice", fr: "Facture", ar: "فاتورة", da: "فاكتورة" },
  billed: { en: "Billed to", fr: "Facturé à", ar: "إلى", da: "باسم" },
  issued: { en: "Issued", fr: "Émise le", ar: "تاريخ الإصدار", da: "تاريخ الإصدار" },
  today: { en: "Today", fr: "Aujourd’hui", ar: "اليوم", da: "اليوم" },
  due: { en: "Due", fr: "Échéance", ar: "الاستحقاق", da: "آخر أجل" },
  in14: { en: "In 14 days", fr: "Sous 14 jours", ar: "خلال 14 يومًا", da: "من هنا 14 يوم" },
  desc: { en: "Description", fr: "Désignation", ar: "الوصف", da: "الوصف" },
  qty: { en: "Qty", fr: "Qté", ar: "الكمية", da: "العدد" },
  amount: { en: "Amount", fr: "Montant", ar: "المبلغ", da: "المبلغ" },
  total: { en: "Total", fr: "Total", ar: "المجموع", da: "المجموع" },
  thanks: { en: "Thank you. Payment is due within 14 days of the invoice date.", fr: "Merci. Paiement à régler sous 14 jours à compter de la date de facture.", ar: "شكرًا لك. يُستحق الدفع خلال 14 يومًا من تاريخ الفاتورة.", da: "شكرا. خاص الخلاص يكون من هنا 14 يوم من تاريخ الفاكتورة." },
  print: { en: "Print", fr: "Imprimer", ar: "طباعة", da: "طبع" },
  markPaid: { en: "Mark as paid", fr: "Marquer payée", ar: "تحديد كمدفوعة", da: "علّم بلي تخلّصات" },
  paid: { en: "Paid", fr: "Payée", ar: "مدفوعة", da: "تخلّصات" },
  again: { en: "Start again", fr: "Recommencer", ar: "البدء من جديد", da: "عاود من الأول" },
  created: { en: "Invoice INV-0242 created for {sum}.", fr: "Facture INV-0242 créée pour {sum}.", ar: "أُنشئت الفاتورة INV-0242 بمبلغ {sum}.", da: "تصايبات الفاكتورة INV-0242 ب {sum}." },
} satisfies Record<string, TxObj>;

export function InvoiceDemo() {
  const { tx, money } = useI18n();
  const [stage, setStage] = useState<"session" | "invoice" | "paid">("session");
  const price = plainDollar(money(120, "USD", { maximumFractionDigits: 0 }));
  const live = useRef<HTMLParagraphElement>(null);
  const paper = useRef<HTMLDivElement>(null);
  useEffect(() => { if (stage === "invoice") paper.current?.focus(); }, [stage]);

  function print() {
    const html = document.documentElement;
    html.setAttribute("data-print", "invoice");
    const done = () => { html.removeAttribute("data-print"); removeEventListener("afterprint", done); };
    addEventListener("afterprint", done);
    window.print();
  }

  return (
    <figure className="iv" aria-label={tx(IV.label)} data-stage={stage}>
      {stage === "session" ? (
        <div className="iv-session">
          <p className="iv-kicker"><IconCheck />{tx(IV.finished)}</p>
          <div className="iv-row">
            <span className="iv-avatar" aria-hidden>ML</span>
            <div>
              <p className="iv-name">Maya Lin</p>
              <p className="iv-svc">{tx(SVC.assess)} <small>{tx(IV.with)}</small></p>
            </div>
            <b className="iv-price">{price}</b>
          </div>
          <button type="button" className="iv-create" onClick={() => setStage("invoice")}>{tx(IV.create)}</button>
        </div>
      ) : (
        <div className="iv-paper" ref={paper} tabIndex={-1}>
          <header className="iv-letter">
            <div className="iv-brand"><Mark size={30} /><span><b>Harbor Physio</b><small dir="ltr">12 Harbor Street, Suite 4</small></span></div>
            <div className="iv-num"><small>{tx(IV.invoice)}</small><b dir="ltr">INV-0242</b></div>
          </header>
          <dl className="iv-facts">
            <div><dt>{tx(IV.billed)}</dt><dd>Maya Lin</dd></div>
            <div><dt>{tx(IV.issued)}</dt><dd>{tx(IV.today)}</dd></div>
            <div><dt>{tx(IV.due)}</dt><dd>{tx(IV.in14)}</dd></div>
          </dl>
          <table className="iv-lines">
            <thead><tr><th>{tx(IV.desc)}</th><th className="num">{tx(IV.qty)}</th><th className="num">{tx(IV.amount)}</th></tr></thead>
            <tbody><tr><td>{tx(SVC.assess)}<small>{tx(IV.with)}</small></td><td className="num">1</td><td className="num">{price}</td></tr></tbody>
            <tfoot><tr><td colSpan={2}>{tx(IV.total)}</td><td className="num">{price}</td></tr></tfoot>
          </table>
          <p className="iv-thanks">{tx(IV.thanks)}</p>
          {stage === "paid" && <span className="iv-stamp" aria-hidden>{tx(IV.paid)}</span>}
          <div className="iv-actions">
            <button type="button" onClick={print}><IconPrint />{tx(IV.print)}</button>
            {stage === "invoice" && <button type="button" className="iv-pay" onClick={() => setStage("paid")}>{tx(IV.markPaid)}</button>}
            <button type="button" className="iv-again" onClick={() => setStage("session")}>{tx(IV.again)}</button>
          </div>
        </div>
      )}
      <p className="k-sr" role="status" ref={live}>{stage === "invoice" ? tx(IV.created, { sum: price }) : stage === "paid" ? tx(IV.paid) : ""}</p>
    </figure>
  );
}
