"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "@/kit/i18n/client";
import type { Lang, Tx } from "@/kit/i18n/core";
import { useToast } from "@/kit/Toast";
import { uid } from "@/kit/useDemoStore";
import { BASE, COST_LABEL, DEAL, HOMES, PHOTOS, WHY, agentById, areaByName, costOf, costValue, dateIn, floorArea, minTx, pct, perFloor, portraitSrc, priorityLabel, type Home } from "./data";
import { Arrow, HomeTile, NeighbourhoodMap, Photo, SaveButton, listedFor, useNg, useViewings } from "./ui";

const VIEWS: { label: Tx; crop: string | undefined }[] = [
  { label: { en: "Exterior", fr: "Extérieur", ar: "الواجهة", da: "من برا" }, crop: undefined },
  { label: { en: "Detail", fr: "Détail", ar: "تفصيل", da: "تفصيل" }, crop: "30% 40%" },
  { label: { en: "Setting", fr: "Environnement", ar: "المحيط", da: "المحيط" }, crop: "75% 70%" },
];
const TIMES = ["10:00", "11:30", "13:00", "16:30", "18:00"];
const YEARS = (y: number): Tx => ({ en: `${y} years`, fr: `${y} ans`, ar: `${y} سنة`, da: `${y} عام` });

function nextDays(n: number, l: Lang) {
  const out: { key: string; label: string; day: string }[] = [];
  const d = new Date();
  for (let i = 1; out.length < n; i++) {
    const x = new Date(d); x.setDate(d.getDate() + i);
    if (x.getDay() === 0) continue;
    out.push({ key: x.toISOString().slice(0, 10), label: dateIn(x, l, { weekday: "short" }), day: dateIn(x, l, { month: "short", day: "numeric" }) });
  }
  return out;
}

export function Listing({ h }: { h: Home }) {
  const { t, lang, usd } = useNg();
  const { show, node } = useToast();
  const [view, setView] = useState(0);
  const agent = agentById(h.agent);
  const area = areaByName(h.area);
  const similar = HOMES.filter((x) => x.id !== h.id && x.deal === h.deal).sort((a, b) => Number(b.area === h.area) - Number(a.area === h.area)).slice(0, 3);
  const perArea = h.deal === "buy" ? h.price / h.sqft : null;
  const title = t(h.title);

  return (
    <>
      <ol className="kit-crumbs ng-crumbs" aria-label={t({ en: "Breadcrumb", fr: "Fil d’Ariane", ar: "مسار التنقل", da: "مسار التنقل" })}>
        <li><Link href={BASE}>{t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" })}</Link></li>
        <li><Link href={`${BASE}/homes`}>{t({ en: "Homes", fr: "Biens", ar: "المنازل", da: "الديور" })}</Link></li>
        <li><Link href={`${BASE}/areas/${area.slug}`}>{h.area}</Link></li>
        <li><span aria-current="page">{title}</span></li>
      </ol>

      <section className="ng-listing-top">
        <div className="ng-gallery">
          <div className="ng-gallery-main"><Photo h={h} big crop={VIEWS[view].crop} /></div>
          <div className="ng-gallery-thumbs" role="tablist" aria-label={t({ en: "Photos", fr: "Photos", ar: "الصور", da: "التصاور" })}>
            {VIEWS.map((v, i) => <button key={v.label.en} role="tab" aria-selected={view === i} aria-label={t(v.label)} onClick={() => setView(i)}><Photo h={h} crop={v.crop} /></button>)}
          </div>
        </div>
        <div className="ng-listing-head">
          <p className="ng-chip-row"><span className="ng-tag">{t(DEAL[h.deal])}</span><span className={h.days <= 7 ? "ng-tag ng-tag-red" : "ng-tag ng-tag-line"}>{listedFor(h, lang)}</span></p>
          <h1>{title}</h1>
          <p className="ng-address"><bdi dir="ltr">{h.address}</bdi>{lang === "ar" || lang === "da" ? "، " : ", "}{h.area}</p>
          <p className="ng-listing-price">{usd(h.price, h.deal)}{perArea && <small>{t({ en: `${perFloor(perArea, lang)} per sq ft · ${h.area} median ${perFloor(area.ppsf, lang)}`, fr: `${perFloor(perArea, lang)} le m² · médiane ${h.area} ${perFloor(area.ppsf, lang)}`, ar: `${perFloor(perArea, lang)} للمتر المربع · الوسيط في ${h.area} ${perFloor(area.ppsf, lang)}`, da: `${perFloor(perArea, lang)} للمتر المربع · الوسطي ف ${h.area} ${perFloor(area.ppsf, lang)}` })}</small>}</p>
          <ul className="ng-facts">
            <li><b>{h.beds}</b><span>{t({ en: "Bedrooms", fr: "Chambres", ar: "غرف النوم", da: "بيوت النعاس" })}</span></li>
            <li><b>{h.baths}</b><span>{t({ en: "Bathrooms", fr: "Salles de bains", ar: "الحمّامات", da: "الحمامات" })}</span></li>
            <li><b>{lang === "en" ? h.sqft.toLocaleString("en-US") : floorArea(h.sqft, lang).split(" ")[0]}</b><span>{t({ en: "Sq ft", fr: "m²", ar: "م²", da: "م²" })}</span></li>
            <li><b>{h.built}</b><span>{t({ en: "Built", fr: "Construit en", ar: "سنة البناء", da: "عام البني" })}</span></li>
          </ul>
          <div className="ng-listing-actions">
            <a href="#viewing" className="ng-btn">{t({ en: "Book a viewing", fr: "Réserver une visite", ar: "احجز زيارة", da: "حجز زيارة" })}</a>
            <SaveButton h={h} />
            <button className="ng-icon-btn" onClick={() => { navigator.clipboard?.writeText(location.href).then(() => show(t({ en: "Link copied", fr: "Lien copié", ar: "تم نسخ الرابط", da: "تكوبيا الرابط" })), () => show(t({ en: "Copy the address bar to share", fr: "Copiez la barre d’adresse pour partager", ar: "انسخ شريط العنوان للمشاركة", da: "كوبي الرابط من الفوق باش تبارطاجيه" }))); }} aria-label={t({ en: "Copy link to this home", fr: "Copier le lien de ce bien", ar: "انسخ رابط هذا المنزل", da: "كوبي الرابط ديال هاد الدار" })}>
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 1 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 1 0 5.7 5.7l1-1" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            </button>
          </div>
        </div>
      </section>

      <section className="ng-listing-body">
        <div className="ng-listing-main">
          <h2>{t({ en: "About this home", fr: "À propos de ce bien", ar: "عن هذا المنزل", da: "على هاد الدار" })}</h2>
          <p className="ng-summary">{t(h.summary)}</p>
          <h3>{t({ en: "Highlights", fr: "Points forts", ar: "أبرز المزايا", da: "أحسن ما فيها" })}</h3>
          <ul className="ng-features">{h.features.map((f) => <li key={f.en}>{t(f)}</li>)}</ul>
          <h3>{t({ en: "Why it ranks", fr: "Pourquoi il ressort", ar: "لماذا يتصدّر", da: "علاش طالعة فالترتيب" })}</h3>
          <ul className="ng-why">
            {h.tags.map((x) => <li key={x}><b>{t(priorityLabel(x))}</b><span>{t(WHY[x])}</span></li>)}
          </ul>
          <h3>{t({ en: "Details", fr: "Détails", ar: "التفاصيل", da: "التفاصيل" })}</h3>
          <dl className="ng-details">
            <div><dt>{t({ en: "Neighbourhood", fr: "Quartier", ar: "الحي", da: "الحومة" })}</dt><dd><Link href={`${BASE}/areas/${area.slug}`}>{h.area}</Link></dd></div>
            <div><dt>{t({ en: "Year built", fr: "Année de construction", ar: "سنة البناء", da: "عام البني" })}</dt><dd>{h.built}</dd></div>
            <div><dt>{t({ en: "Parking", fr: "Stationnement", ar: "موقف السيارات", da: "الباركينغ" })}</dt><dd>{t(h.parking)}</dd></div>
            <div><dt>{t({ en: "Outdoor space", fr: "Extérieur", ar: "المساحة الخارجية", da: "البلاصة برا" })}</dt><dd>{t(h.outdoor)}</dd></div>
            {h.costs.map(([k, v]) => <div key={k}><dt>{t(COST_LABEL[k])}</dt><dd>{costValue(k, v, lang)}</dd></div>)}
            <div><dt>{t({ en: "Days on market", fr: "Jours sur le marché", ar: "أيام في السوق", da: "أيام فالسوق" })}</dt><dd>{h.days}</dd></div>
          </dl>
          <h3>{t({ en: "Location", fr: "Emplacement", ar: "الموقع", da: "البلاصة" })}</h3>
          <div className="ng-listing-map"><NeighbourhoodMap homes={[h]} active={h.id} focus={h.area} /></div>
          <p className="ng-muted">{t(area.line)} {t({
            en: `${area.commute} minutes to downtown; ${area.stop.en} is a ${area.transit}-minute walk from the middle of the quarter. Nearest school: ${area.schools}.`,
            fr: `${area.commute} minutes jusqu’au centre ; ${area.stop.fr} est à ${area.transit} minutes à pied du centre du quartier. École la plus proche : ${area.schools}.`,
            ar: `${t(minTx(area.commute))} إلى وسط المدينة؛ و${area.stop.ar} على بعد ${t(minTx(area.transit))} مشيًا من وسط الحي. أقرب مدرسة: ${area.schools}.`,
            da: `${t(minTx(area.commute))} لوسط المدينة؛ و${area.stop.da ?? area.stop.ar} على بعد ${t(minTx(area.transit))} على رجليك من وسط الحومة. أقرب مدرسة: ${area.schools}.`,
          })}</p>
          {h.deal === "buy" ? <Payment h={h} /> : <MoveIn h={h} />}
        </div>
        <aside className="ng-listing-side">
          <Viewing h={h} onDone={() => show(t({ en: "Viewing requested", fr: "Visite demandée", ar: "تم طلب الزيارة", da: "الزيارة تطلبات" }))} />
          <div className="ng-agent-card" data-photo={PHOTOS.portraits || undefined}>
            {PHOTOS.portraits ? <img src={portraitSrc(agent)} alt="" width={960} height={1200} loading="lazy" decoding="async" /> : <span aria-hidden="true" dir="ltr">{agent.initials}</span>}
            <div><b>{agent.name}</b><small>{t(agent.role)}</small></div>
            <p>{t(agent.line)}</p>
            <a href={`tel:+1${agent.phone.replace(/\D/g, "")}`} dir="ltr">{agent.phone}</a>
            <a href={`mailto:${agent.email}?subject=${encodeURIComponent(h.address)}`} dir="ltr">{agent.email}</a>
          </div>
        </aside>
      </section>

      <section className="ng-block">
        <div className="ng-block-head"><h2>{t({ en: "Similar homes", fr: "Biens similaires", ar: "منازل مشابهة", da: "ديور بحالها" })}</h2><Link className="ng-arrow" href={`${BASE}/homes`}>{t({ en: "See all homes", fr: "Voir tous les biens", ar: "شاهد كل المنازل", da: "شوف كاع الديور" })} <Arrow /></Link></div>
        <ul className="ng-tiles ng-tiles-3">{similar.map((x) => <li key={x.id}><HomeTile h={x} /></li>)}</ul>
      </section>
      {node}
    </>
  );
}

function Payment({ h }: { h: Home }) {
  const { t, lang, usd } = useNg();
  const [down, setDown] = useState(20);
  const [rate, setRate] = useState(6.4);
  const [years, setYears] = useState(30);
  const tax = costOf(h, "tax") / 12;
  const hoa = costOf(h, "hoa");
  const loan = h.price * (1 - down / 100);
  const r = rate / 100 / 12;
  const n = years * 12;
  const pi = r === 0 ? loan / n : (loan * r) / (1 - Math.pow(1 + r, -n));
  return (
    <div className="ng-calc">
      <h3>{t({ en: "Monthly cost", fr: "Coût mensuel", ar: "التكلفة الشهرية", da: "التكلفة فالشهر" })}</h3>
      <label htmlFor="ng-down">{t({ en: "Down payment", fr: "Apport", ar: "الدفعة الأولى", da: "التسبيق" })} <b>{pct(down, lang, 0)} · {usd(Math.round(h.price * down / 100))}</b></label>
      <input id="ng-down" type="range" min={5} max={50} value={down} onChange={(e) => setDown(Number(e.target.value))} />
      <label htmlFor="ng-rate">{t({ en: "Interest rate", fr: "Taux d’intérêt", ar: "سعر الفائدة", da: "نسبة الفائدة" })} <b>{pct(rate, lang)}</b></label>
      <input id="ng-rate" type="range" min={3} max={9} step={0.1} value={rate} onChange={(e) => setRate(Number(e.target.value))} />
      <div className="ng-seg ng-seg-sm" role="group" aria-label={t({ en: "Loan term", fr: "Durée du prêt", ar: "مدة القرض", da: "مدة الكريدي" })}>{[15, 30].map((y) => <button key={y} aria-pressed={years === y} onClick={() => setYears(y)}>{t(YEARS(y))}</button>)}</div>
      <p className="ng-pay"><b>{usd(Math.round(pi + tax + hoa))}</b>{t({ en: "/month", fr: "/mois", ar: " شهريًا", da: " فالشهر" })}</p>
      <p className="ng-muted">{t({
        en: `${usd(Math.round(pi))} principal & interest · ${usd(Math.round(tax))} tax${hoa ? ` · ${usd(hoa)} HOA` : ""}.`,
        fr: `${usd(Math.round(pi))} de capital et intérêts · ${usd(Math.round(tax))} de taxe foncière${hoa ? ` · ${usd(hoa)} de charges` : ""}.`,
        ar: `${usd(Math.round(pi))} أصل القرض والفوائد · ${usd(Math.round(tax))} ضريبة${hoa ? ` · ${usd(hoa)} رسوم الملكية المشتركة` : ""}.`,
        da: `${usd(Math.round(pi))} الكريدي والفوائد · ${usd(Math.round(tax))} الضريبة${hoa ? ` · ${usd(hoa)} مصاريف السانديك` : ""}.`,
      })} <Link href={`${BASE}/affordability`}>{t({ en: "Full calculator", fr: "Calculateur complet", ar: "الحاسبة الكاملة", da: "الحاسبة كاملة" })}</Link></p>
    </div>
  );
}

function MoveIn({ h }: { h: Home }) {
  const { t, usd } = useNg();
  const deposit = h.price;
  return (
    <div className="ng-calc">
      <h3>{t({ en: "To move in", fr: "Pour emménager", ar: "للانتقال إلى المنزل", da: "باش تدخل للدار" })}</h3>
      <dl className="ng-details ng-details-tight">
        <div><dt>{t({ en: "First month", fr: "Premier mois", ar: "الشهر الأول", da: "الشهر اللول" })}</dt><dd>{usd(h.price)}</dd></div>
        <div><dt>{t({ en: "Security deposit", fr: "Dépôt de garantie", ar: "الضمانة", da: "الضمانة" })}</dt><dd>{usd(deposit)}</dd></div>
        <div><dt>{t({ en: "Application fee", fr: "Frais de dossier", ar: "رسوم الطلب", da: "مصاريف الملف" })}</dt><dd>{usd(0)}</dd></div>
        <div><dt>{t({ en: "Total due at signing", fr: "Total à la signature", ar: "المجموع عند التوقيع", da: "المجموع ملي توقّع" })}</dt><dd><b>{usd(h.price + deposit)}</b></dd></div>
      </dl>
    </div>
  );
}

function Viewing({ h, onDone }: { h: Home; onDone: () => void }) {
  const { t, lang } = useNg();
  const { viewings, setViewings } = useViewings();
  const [days, setDays] = useState<ReturnType<typeof nextDays>>([]);
  useEffect(() => { setDays(nextDays(6, lang)); }, [lang]);
  const [day, setDay] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const booked = useMemo(() => viewings.find((v) => v.home === h.id), [viewings, h.id]);
  const taken = (d: string, x: string) => (d.charCodeAt(9) + x.charCodeAt(1) + h.id.charCodeAt(1)) % 5 === 0;
  const agentName = agentById(h.agent).name;

  if (booked) {
    const when = dateIn(new Date(booked.day + "T12:00:00"), lang, { weekday: "long", month: "long", day: "numeric" });
    const mail = <bdi dir="ltr">{booked.email}</bdi>;
    return (
      <div className="ng-viewing ng-viewing-done" id="viewing" role="status">
        <p className="ng-kicker-dark">{t({ en: "Viewing requested", fr: "Visite demandée", ar: "تم طلب الزيارة", da: "الزيارة تطلبات" })}</p>
        <p className="ng-when">{t({ en: `${when} at ${booked.time}`, fr: `${when} à ${booked.time}`, ar: `${when} على الساعة ${booked.time}`, da: `${when} مع ${booked.time}` })}</p>
        <p className="ng-muted">{t({
          en: <>{agentName} will confirm by email to {mail} within two hours.</>,
          fr: <>{agentName} vous confirmera par e-mail à {mail} d’ici deux heures.</>,
          ar: <>سيؤكّد {agentName} الموعد عبر البريد الإلكتروني على {mail} خلال ساعتين.</>,
          da: <>{agentName} غادي يأكد ليك بالإيميل على {mail} فأقل من جوج سوايع.</>,
        })}</p>
        <button className="ng-link" onClick={() => setViewings((v) => v.filter((x) => x.id !== booked.id))}>{t({ en: "Cancel this viewing", fr: "Annuler cette visite", ar: "إلغاء هذه الزيارة", da: "ألغي هاد الزيارة" })}</button>
      </div>
    );
  }
  return (
    <form className="ng-viewing" id="viewing" noValidate onSubmit={(e) => {
      e.preventDefault();
      if (!day || !time) return setErr(t({ en: "Pick a day and a time.", fr: "Choisissez un jour et un horaire.", ar: "اختر يومًا ووقتًا.", da: "ختار نهار ووقت." }));
      if (!name.trim()) return setErr(t({ en: "Add your name.", fr: "Indiquez votre nom.", ar: "أضف اسمك.", da: "زيد السمية ديالك." }));
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return setErr(t({ en: "Add a valid email so the agent can confirm.", fr: "Indiquez un e-mail valide pour que l’agent puisse confirmer.", ar: "أضف بريدًا إلكترونيًا صحيحًا ليتمكّن الوكيل من التأكيد.", da: "زيد إيميل صحيح باش الوكيل يقدر يأكد." }));
      setViewings((v) => [...v, { id: uid(), home: h.id, day, time, name, email }]);
      onDone();
    }}>
      <h2>{t({ en: "Book a viewing", fr: "Réserver une visite", ar: "احجز زيارة", da: "حجز زيارة" })}</h2>
      <p className="ng-label">{t({ en: "Day", fr: "Jour", ar: "اليوم", da: "النهار" })}</p>
      <div className="ng-days" role="radiogroup" aria-label={t({ en: "Day", fr: "Jour", ar: "اليوم", da: "النهار" })}>
        {days.map((d) => <button type="button" role="radio" key={d.key} aria-checked={day === d.key} onClick={() => { setDay(d.key); setTime(null); setErr(""); }}><small>{d.label}</small><b>{d.day}</b></button>)}
      </div>
      {day && (
        <>
          <p className="ng-label">{t({ en: "Time", fr: "Horaire", ar: "الوقت", da: "الوقت" })}</p>
          <div className="ng-times" role="radiogroup" aria-label={t({ en: "Time", fr: "Horaire", ar: "الوقت", da: "الوقت" })}>
            {TIMES.map((x) => { const off = taken(day, x); return <button type="button" role="radio" key={x} aria-checked={time === x} disabled={off} onClick={() => { setTime(x); setErr(""); }}>{x}{off && <span className="ng-sr"> ({t({ en: "booked", fr: "complet", ar: "محجوز", da: "محجوز" })})</span>}</button>; })}
          </div>
        </>
      )}
      <label className="ng-label" htmlFor="v-name">{t({ en: "Your name", fr: "Votre nom", ar: "اسمك", da: "السمية ديالك" })}</label>
      <input id="v-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
      <label className="ng-label" htmlFor="v-email">{t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" })}</label>
      <input id="v-email" type="email" dir="ltr" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
      {err && <p className="ng-err" role="alert">{err}</p>}
      <button type="submit" className="ng-btn">{t({ en: "Request viewing", fr: "Demander la visite", ar: "اطلب الزيارة", da: "طلب الزيارة" })}</button>
      <p className="ng-muted ng-small">{t({ en: "Free, no obligation. Usually confirmed within two hours.", fr: "Gratuit et sans engagement. Confirmée en général sous deux heures.", ar: "مجانًا ودون أي التزام. يتم التأكيد عادةً خلال ساعتين.", da: "فابور وبلا حتى التزام. عادة كيتأكد فأقل من جوج سوايع." })}</p>
    </form>
  );
}

