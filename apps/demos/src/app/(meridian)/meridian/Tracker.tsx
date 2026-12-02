"use client";
import { useEffect, useId, useState } from "react";
import { useI18n } from "@/kit/i18n/client";
import type { Tx } from "@/kit/i18n/core";
import { EuropeMap } from "./EuropeMap";
import { HUB_NODES, node, polyPath, splitRoute, viewAround, pct, type View } from "./map";
import { BASE, MODE_LABEL, PHONE, PHONE_HREF, REF_PATTERN, SHIPMENTS, STAGES, city, dayLabel, findShipment, lane, normaliseRef, whenLabel, type Shipment, type StageKey } from "./data";

const STATUS: Record<StageKey, Tx> = {
  booked: { en: "Booked", fr: "Réservé", ar: "محجوز", da: "محجوز" },
  collected: { en: "Collected", fr: "Enlevé", ar: "تم الاستلام", da: "تهزّات" },
  hub: { en: "At the hub", fr: "En plateforme", ar: "في المركز", da: "ف المركز" },
  linehaul: { en: "In transit", fr: "En transit", ar: "في الطريق", da: "فالطريق" },
  out: { en: "Out for delivery", fr: "En livraison", ar: "خرج للتسليم", da: "خارج للتسليم" },
  delivered: { en: "Delivered", fr: "Livré", ar: "تم التسليم", da: "توصّلات" },
};
/** The whole network, cropped to the same 4:3 box a shipment view uses, so the panel never changes size. */
const NETWORK: View = { x: 60, y: 0, w: 853, h: 640 };
export const TRACK_EVENT = "meridian:track";

type Result = { kind: "found"; s: Shipment } | { kind: "unknown"; ref: string } | { kind: "format"; ref: string };
const lookup = (raw: string): Result => {
  const ref = normaliseRef(raw);
  const s = findShipment(ref);
  if (s) return { kind: "found", s };
  return REF_PATTERN.test(ref) ? { kind: "unknown", ref } : { kind: "format", ref: raw.trim() };
};

/**
 * Track a load: type a reference (or pick a sample) and read where the shipment is: the six stages
 * with times and places, its route on the map with the leg already travelled, the delivery window,
 * weight and pieces, and the proof of delivery once it is signed for.
 */
export function Tracker() {
  const { t } = useI18n();
  const uid = useId();
  const [query, setQuery] = useState(SHIPMENTS[0].ref);
  const [res, setRes] = useState<Result>({ kind: "found", s: SHIPMENTS[0] });

  const run = (raw: string) => {
    if (!raw.trim()) return;
    const r = lookup(raw);
    setRes(r);
    setQuery(r.kind === "format" ? raw : r.kind === "found" ? r.s.ref : r.ref);
  };

  useEffect(() => {
    // a reference in the address (from the form at the top of the page, or a shared link)
    const fromUrl = new URLSearchParams(location.search).get("ref");
    if (fromUrl) run(fromUrl);
    const onTrack = (e: Event) => run((e as CustomEvent<string>).detail);
    window.addEventListener(TRACK_EVENT, onTrack);
    return () => window.removeEventListener(TRACK_EVENT, onTrack);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  let summary: string;
  if (res.kind === "found") {
    const x = res.s, from = t(city(x.from)), to = t(city(x.to)), day = t(dayLabel(x.eta.day)), when = t(whenLabel(x.eta)), st = t(STATUS[x.status]);
    summary = x.status === "delivered"
      ? t({ en: `${x.ref}: ${st}. ${from} to ${to}. Delivered ${when}.`, fr: `${x.ref} : ${st}. De ${from} à ${to}. Livré ${when}.`, ar: `${x.ref}: ${st}. من ${from} إلى ${to}. سُلّمت ${when}.`, da: `${x.ref}: ${st}. من ${from} حتى ل ${to}. توصّلات ${when}.` })
      : t({ en: `${x.ref}: ${st}. ${from} to ${to}. Estimated delivery ${day} between ${x.eta.time} and ${x.eta.until}.`, fr: `${x.ref} : ${st}. De ${from} à ${to}. Livraison prévue ${day} entre ${x.eta.time} et ${x.eta.until}.`, ar: `${x.ref}: ${st}. من ${from} إلى ${to}. التسليم المتوقّع ${day} بين ${x.eta.time} و${x.eta.until}.`, da: `${x.ref}: ${st}. من ${from} حتى ل ${to}. التسليم المتوقع ${day} بين ${x.eta.time} و ${x.eta.until}.` });
  } else summary = res.kind === "unknown"
    ? t({ en: `No load found for ${res.ref}.`, fr: `Aucun envoi trouvé pour ${res.ref}.`, ar: `لم نجد أي شحنة بالمرجع ${res.ref}.`, da: `ما لقينا حتى شحنة ب ${res.ref}.` })
    : t({ en: "That does not look like a Meridian reference.", fr: "Cela ne ressemble pas à une référence Meridian.", ar: "هذا لا يبدو مرجعًا من Meridian.", da: "هادا ما باينش مرجع ديال Meridian." });

  return (
    <div className="md-tk" data-no-motion>
      <form className="md-tk-form" role="search" action={`${BASE}#track`} method="get" onSubmit={(e) => { e.preventDefault(); run(query); }}>
        <label className="md-mono" htmlFor={`${uid}-ref`}>{t({ en: "Reference", fr: "Référence", ar: "المرجع", da: "المرجع" })}</label>
        <div className="md-tk-field">
          <input id={`${uid}-ref`} name="ref" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="MRD-51977" dir="ltr" inputMode="text" autoComplete="off" autoCapitalize="characters" spellCheck={false} aria-describedby={`${uid}-hint`} />
          <button type="submit" className="md-btn">{t({ en: "Track", fr: "Suivre", ar: "تتبّع", da: "تبّع" })}</button>
        </div>
        <p className="md-tk-samples" id={`${uid}-hint`}>
          <span className="md-mono">{t({ en: "Loads on the road now", fr: "Envois en route en ce moment", ar: "شحنات على الطريق الآن", da: "شحنات فالطريق دابا" })}</span>
          {SHIPMENTS.map((s) => (
            <button key={s.ref} type="button" className="md-chip" aria-pressed={res.kind === "found" && res.s.ref === s.ref} onClick={() => run(s.ref)}>
              <bdi dir="ltr">{s.ref}</bdi><span>{t(lane(s.from, s.to))}</span>
            </button>
          ))}
        </p>
      </form>
      <p className="md-sr" role="status">{summary}</p>
      {res.kind === "found" ? <Found s={res.s} /> : <Missing res={res} onPick={run} />}
    </div>
  );
}

function Found({ s }: { s: Shipment }) {
  const { t, num } = useI18n();
  const view = viewAround(s.route, 4 / 3);
  const { done, todo, at } = splitRoute(s.route, s.progress);
  const routeNodes = s.route.map(node);
  const others = HUB_NODES.filter((h) => !s.route.includes(h.name));
  const idx = STAGES.findIndex(([k]) => k === s.status);
  const delivered = s.status === "delivered";
  const pos = pct(view, at);
  return (
    <div className="md-tk-out" data-status={s.status}>
      <div className="md-tk-side">
        <header className="md-tk-head">
          <p className="md-tk-ref md-mono"><bdi dir="ltr">{s.ref}</bdi><span className="md-pill" data-s={s.status}>{t(STATUS[s.status])}</span></p>
          <h3 className="md-tk-lane">{t(city(s.from))} <span aria-hidden="true">{t({ en: "→", fr: "→", ar: "←" })}</span><span className="md-sr">{t({ en: " to ", fr: " à ", ar: " إلى ", da: " حتى ل " })}</span> {t(city(s.to))}</h3>
          <p className="md-tk-note">{t(s.statusNote)}</p>
        </header>
        <dl className="md-tk-eta">
          <div>
            <dt className="md-mono">{delivered ? t({ en: "Delivered", fr: "Livré", ar: "تم التسليم", da: "توصّلات" }) : t({ en: "Estimated delivery", fr: "Livraison prévue", ar: "التسليم المتوقّع", da: "التسليم المتوقع" })}</dt>
            <dd>{t(dayLabel(s.eta.day))}{t({ en: ", ", fr: ", ", ar: "، " })}<bdi dir="ltr">{s.eta.time}{s.eta.until ? ` – ${s.eta.until}` : ""}</bdi></dd>
          </div>
          <div>
            <dt className="md-mono">{t({ en: "Load", fr: "Chargement", ar: "الحمولة", da: "الشارجة" })}</dt>
            <dd>{t(s.pieces)}<span>{t({ en: `${num(s.weightKg)} kg`, fr: `${num(s.weightKg)} kg`, ar: `${num(s.weightKg)} كغ`, da: `${num(s.weightKg)} كيلو` })}</span></dd>
          </div>
        </dl>
        <ol className="md-tl">
          {STAGES.map(([k, label], i) => {
            const st = s.stages[k];
            const state = i < idx || delivered ? "done" : i === idx ? "now" : "next";
            return (
              <li key={k} data-state={state} aria-current={i === idx ? "step" : undefined}>
                <span className="md-tl-mark" aria-hidden="true" />
                <div>
                  <p className="md-tl-label">{t(label)}<span className="md-sr">{state === "done" ? t({ en: " (done)", fr: " (fait)", ar: " (تمّ)", da: " (تدار)" }) : state === "now" ? t({ en: " (current)", fr: " (en cours)", ar: " (الآن)", da: " (دابا)" }) : t({ en: " (to come)", fr: " (à venir)", ar: " (لاحقًا)", da: " (من بعد)" })}</span></p>
                  <p className="md-tl-place">{t(st.place)}<span> · {t(st.note)}</span></p>
                </div>
                <time className="md-mono">{st.at ? t(whenLabel(st.at)) : k === "delivered" || k === "out" ? t({ en: "Planned", fr: "Prévu", ar: "مبرمج", da: "مبرمج" }) : "—"}</time>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="md-tk-left">
        <div className="md-tk-mapbox">
          <EuropeMap
            id="tk"
            view={view}
            nodes={[...others, ...routeNodes]}
            active={[s.from, s.to]}
            label={t({ en: `Route of ${s.ref} from ${s.from} to ${s.to} via ${s.route.slice(1, -1).join(" and ")}`, fr: `Itinéraire de ${s.ref} de ${t(city(s.from))} à ${t(city(s.to))} via ${s.route.slice(1, -1).map((n) => t(city(n))).join(" et ")}`, ar: `مسار ${s.ref} من ${t(city(s.from))} إلى ${t(city(s.to))} مرورًا بـ${s.route.slice(1, -1).map((n) => t(city(n))).join(" و")}`, da: `الطريق ديال ${s.ref} من ${t(city(s.from))} حتى ل ${t(city(s.to))} دايز من ${s.route.slice(1, -1).map((n) => t(city(n))).join(" و")}` })}
            overlay={!delivered && (
              <span className="md-pos" data-flip={parseFloat(pos.left) > 56 || undefined} style={pos}>
                <i aria-hidden="true" />
                <b className="md-mono">{t({ en: `${Math.round(s.progress * 100)}% of ${num(s.km)} km`, fr: `${Math.round(s.progress * 100)} % de ${num(s.km)} km`, ar: `${Math.round(s.progress * 100)}% من ${num(s.km)} كم`, da: `${Math.round(s.progress * 100)}% من ${num(s.km)} كم` })}</b>
              </span>
            )}
          >
            <path className="md-rt-todo" d={polyPath(todo)} />
            <path className="md-rt-done" d={polyPath(done)} />
          </EuropeMap>
          <p className="md-tk-hud md-mono"><span dir="ltr">{s.ref}</span><span>{t(s.service)}</span></p>
          <p className="md-tk-hud md-tk-hud-b md-mono"><span className="md-dot" aria-hidden="true" />{delivered ? t({ en: "Journey closed", fr: "Trajet clôturé", ar: "انتهت الرحلة", da: "الرحلة سالات" }) : t({ en: "Position reported every 5 minutes", fr: "Position transmise toutes les 5 minutes", ar: "يُرسَل الموقع كل 5 دقائق", da: "البلاصة كتوصل كل 5 دقايق" })}</p>
        </div>
        <div className="md-tk-under">
          <dl className="md-tk-facts">
            <div><dt className="md-mono">{t({ en: "Mode", fr: "Mode", ar: "الوسيلة", da: "الوسيلة" })}</dt><dd>{t(MODE_LABEL[s.mode])} · {t(s.service)}</dd></div>
            <div><dt className="md-mono">{t({ en: "Cargo", fr: "Marchandise", ar: "البضاعة", da: "السلعة" })}</dt><dd>{t(s.cargo)}</dd></div>
            <div><dt className="md-mono">{t({ en: "Emissions", fr: "Émissions", ar: "الانبعاثات", da: "التلوث" })}</dt><dd>{t({ en: `${s.co2Kg} kg CO₂e over ${num(s.km)} km`, fr: `${s.co2Kg} kg CO₂e sur ${num(s.km)} km`, ar: `${s.co2Kg} كغ CO₂e على ${num(s.km)} كم`, da: `${s.co2Kg} كيلو CO₂e على ${num(s.km)} كم` })}</dd></div>
            <div><dt className="md-mono">{t({ en: "Your planner", fr: "Votre planificateur", ar: "مخطّطك", da: "الپلانيفيكاتور ديالك" })}</dt><dd>{t(s.planner)}</dd></div>
          </dl>
          {s.pod ? (
            <div className="md-pod">
              <svg viewBox="0 0 120 44" aria-hidden="true"><path d="M6 30c8-14 12-20 15-17 3 4-7 22-3 22 5 0 9-19 14-19 4 0-2 15 2 15 5 0 6-12 11-12 3 0 1 9 5 9 6 0 9-13 16-13 5 0 2 10 8 10 7 0 12-6 30-9" /></svg>
              <p>{t({ en: <><b>Proof of delivery</b>Signed {s.eta.time} by {t(s.pod.by)} · {s.pod.photos} photos on file</>, fr: <><b>Preuve de livraison</b>Signée à {s.eta.time} par {t(s.pod.by)} · {s.pod.photos} photos au dossier</>, ar: <><b>إثبات التسليم</b>وُقّع عند {s.eta.time} من {t(s.pod.by)} · {s.pod.photos} صورة في الملف</>, da: <><b>الدليل ديال التسليم</b>تسنا ف {s.eta.time} من {t(s.pod.by)} · {s.pod.photos} تصاور ف الملف</> })}</p>
            </div>
          ) : (
            <p className="md-tk-foot">{t({ en: <>Something not where it should be? Call {s.plannerName} on <a href={PHONE_HREF}>{PHONE}</a>.</>, fr: <>Quelque chose n’est pas là où il devrait ? Appelez {s.plannerName} au <a href={PHONE_HREF}>{PHONE}</a>.</>, ar: <>شيء ليس حيث يجب أن يكون؟ اتصل بـ{t(s.planner).split("،")[0]} على <a href={PHONE_HREF} dir="ltr">{PHONE}</a>.</>, da: <>شي حاجة ماشي فين خاصها تكون؟ عيّط ل{t(s.planner).split("،")[0]} ف <a href={PHONE_HREF} dir="ltr">{PHONE}</a>.</> })}</p>
          )}
        </div>
      </div>
    </div>
  );
}

function Missing({ res, onPick }: { res: Exclude<Result, { kind: "found" }>; onPick: (ref: string) => void }) {
  const { t } = useI18n();
  return (
    <div className="md-tk-out" data-status="none">
      <div className="md-tk-side md-tk-missing">
        <p className="md-mono md-tk-ref">{res.kind === "unknown" ? <bdi dir="ltr">{res.ref}</bdi> : t({ en: "Reference not recognised", fr: "Référence non reconnue", ar: "مرجع غير معروف", da: "المرجع ما تعرفش" })}</p>
        <h3 className="md-tk-lane">{res.kind === "unknown" ? t({ en: "No load under that reference.", fr: "Aucun envoi sous cette référence.", ar: "لا توجد شحنة بهذا المرجع.", da: "ما كاينة حتى شحنة بهاد المرجع." }) : t({ en: "That is not a Meridian reference.", fr: "Ce n’est pas une référence Meridian.", ar: "هذا ليس مرجعًا من Meridian.", da: "هادا ماشي مرجع ديال Meridian." })}</h3>
        {res.kind === "unknown" ? (
          <p>{t({ en: "Loads stay trackable for 90 days after delivery. Check the digits against your booking confirmation, or the reference may belong to another carrier on a shared lane.", fr: "Les envois restent consultables 90 jours après la livraison. Vérifiez les chiffres sur votre confirmation de réservation : la référence appartient peut-être à un autre transporteur sur une ligne partagée.", ar: "تبقى الشحنات قابلة للتتبّع 90 يومًا بعد التسليم. طابِق الأرقام مع تأكيد الحجز، فقد يعود المرجع إلى ناقل آخر على خط مشترك.", da: "الشحنات كيبقاو كيتّبعو 90 يوم من بعد التسليم. شوف الأرقام ف التأكيد ديال الحجز، ولا يمكن المرجع ديال شي ناقل آخر ف خط مشترك." })}</p>
        ) : (
          <p>{t({ en: <>References are <b>MRD-</b> followed by five digits, for example MRD-51977. You will find yours in the booking confirmation and on the CMR note.</>, fr: <>Les références commencent par <b>MRD-</b> suivi de cinq chiffres, par exemple MRD-51977. Vous trouverez la vôtre dans la confirmation de réservation et sur la lettre de voiture CMR.</>, ar: <>تبدأ المراجع بـ <b dir="ltr">MRD-</b> تليها خمسة أرقام، مثل <bdi dir="ltr">MRD-51977</bdi>. ستجد مرجعك في تأكيد الحجز وعلى وثيقة CMR.</>, da: <>المراجع كيبداو ب <b dir="ltr">MRD-</b> ومن بعد خمسة ديال الأرقام، بحال <bdi dir="ltr">MRD-51977</bdi>. غادي تلقى المرجع ديالك ف التأكيد ديال الحجز وف الورقة ديال CMR.</> })}</p>
        )}
        <ul className="md-tk-help">
          <li>
            <span className="md-mono">{t({ en: "Try a load on the road now", fr: "Essayez un envoi en route", ar: "جرّب شحنة على الطريق الآن", da: "جرّب شي شحنة فالطريق دابا" })}</span>
            <span className="md-tk-picks">{SHIPMENTS.map((s) => <button key={s.ref} type="button" className="md-chip" onClick={() => onPick(s.ref)}>{s.ref}</button>)}</span>
          </li>
          <li><span className="md-mono">{t({ en: "Or ask the desk, 06:00 – 22:00 CET", fr: "Ou demandez au bureau, 06:00 – 22:00 CET", ar: "أو اسأل المكتب، 06:00 – 22:00 CET", da: "ولا سوّل البيرو، 06:00 – 22:00 CET" })}</span><a href={PHONE_HREF} dir="ltr">{PHONE}</a></li>
        </ul>
      </div>
      <div className="md-tk-left">
        <div className="md-tk-mapbox">
          <EuropeMap id="tk" view={NETWORK} sea label={t({ en: "The Meridian network: six European hubs and ocean lanes to Chicago and Singapore", fr: "Le réseau Meridian : six plateformes européennes et des lignes maritimes vers Chicago et Singapour", ar: "شبكة Meridian: ستة مراكز أوروبية وخطوط بحرية إلى شيكاغو وسنغافورة", da: "الشبكة ديال Meridian: ستة ديال المراكز ف أوروبا وخطوط فالبحر لشيكاغو وسنغافورة" })} />
          <p className="md-tk-hud md-mono"><span>{t({ en: "No load selected", fr: "Aucun envoi choisi", ar: "لم تُختر شحنة", da: "ما ختاريتي حتى شحنة" })}</span><span>{t({ en: "Network overview", fr: "Vue du réseau", ar: "نظرة على الشبكة", da: "الشبكة كاملة" })}</span></p>
        </div>
        <div className="md-tk-under">
          <p className="md-mono md-tk-legend-k">{t({ en: "On the map", fr: "Sur la carte", ar: "على الخريطة", da: "ف الخريطة" })}</p>
          <ul className="md-tk-legend">
            <li><i data-l="road" aria-hidden="true" />{t({ en: "Road lanes, on our own fleet", fr: "Lignes routières, avec notre propre flotte", ar: "خطوط برية، بأسطولنا الخاص", da: "خطوط الطريق، بالكاميوات ديالنا" })}</li>
            <li><i data-l="rail" aria-hidden="true" />{t({ en: "Block trains, every night", fr: "Trains complets, chaque nuit", ar: "قطارات كاملة، كل ليلة", da: "ترانات كاملين، كل ليلة" })}</li>
            <li><i data-l="sea" aria-hidden="true" />{t({ en: "Ocean, weekly to Chicago and Singapore", fr: "Maritime, chaque semaine vers Chicago et Singapour", ar: "بحري، أسبوعيًا إلى شيكاغو وسنغافورة", da: "البحر، كل سيمانة لشيكاغو وسنغافورة" })}</li>
          </ul>
          <p className="md-tk-foot">{t({ en: "Every load on these lanes reports its position every five minutes, from the dock scan to the signature.", fr: "Chaque envoi sur ces lignes transmet sa position toutes les cinq minutes, du scan à quai jusqu’à la signature.", ar: "كل شحنة على هذه الخطوط ترسل موقعها كل خمس دقائق، من المسح عند الرصيف حتى التوقيع.", da: "كل شحنة ف هاد الخطوط كتصيفط البلاصة ديالها كل خمسة دقايق، من السكان عند الكاي حتى للسينياتور." })}</p>
        </div>
      </div>
    </div>
  );
}

/** The short tracking field in the hero: hands the reference to the tracker below and scrolls to it. */
export function HeroTrack() {
  const { t } = useI18n();
  const uid = useId();
  const [v, setV] = useState("");
  return (
    <form
      className="md-herotrack"
      action={`${BASE}#track`}
      method="get"
      onSubmit={(e) => {
        e.preventDefault();
        window.dispatchEvent(new CustomEvent(TRACK_EVENT, { detail: v.trim() || SHIPMENTS[0].ref }));
        document.getElementById("track")?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      }}
    >
      <label className="md-mono" htmlFor={`${uid}-h`}>{t({ en: "Track a load", fr: "Suivre un envoi", ar: "تتبّع شحنة", da: "تبّع شحنة" })}</label>
      <div>
        <input id={`${uid}-h`} name="ref" value={v} onChange={(e) => setV(e.target.value)} placeholder="MRD-51977" dir="ltr" autoComplete="off" autoCapitalize="characters" spellCheck={false} />
        <button type="submit" aria-label={t({ en: "Track this reference", fr: "Suivre cette référence", ar: "تتبّع هذا المرجع", da: "تبّع هاد المرجع" })}><svg className="md-flip" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
      </div>
    </form>
  );
}

/** A link that opens one reference in the tracker: scrolls there with JavaScript, loads the page with it without. */
export function TrackLink({ reference, className, children }: { reference: string; className?: string; children: React.ReactNode }) {
  return (
    <a
      className={className}
      href={`${BASE}?ref=${reference}#track`}
      onClick={(e) => {
        const target = document.getElementById("track");
        if (!target) return;
        e.preventDefault();
        window.dispatchEvent(new CustomEvent(TRACK_EVENT, { detail: reference }));
        target.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      }}
    >
      {children}
    </a>
  );
}
