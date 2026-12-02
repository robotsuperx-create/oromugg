"use client";
import Link from "@/kit/i18n/client";
import { useEffect, useState, type CSSProperties } from "react";
import { useToast } from "@/kit/Toast";
import type { Lang } from "@/kit/i18n/core";
import { useDemoStore } from "@/kit/useDemoStore";
import { BASE, CATEGORIES, CAT_LABEL, LOOKS, PRODUCTS, RUN, SIZES, byId, type Product } from "./data";
import { useBag, useWishlist } from "./store";
import { Garment, Heart, ProductCard, useMl } from "./ui";

const GUIDE = [["XS", "80-84", "62-66", "86-90"], ["S", "84-88", "66-70", "90-94"], ["M", "88-94", "70-76", "94-100"], ["L", "94-100", "76-82", "100-106"], ["XL", "100-106", "82-88", "106-112"]];
const LOC: Record<Lang, string> = { en: "en-GB", fr: "fr-FR", ar: "ar-u-nu-latn", da: "ar-MA-u-nu-latn" };

function deliveryWindow(l: Lang) {
  const d = new Date();
  const add = (n: number) => { const x = new Date(d); let k = 0; while (k < n) { x.setDate(x.getDate() + 1); if (x.getDay() % 6) k++; } return x; };
  const f = (x: Date) => x.toLocaleDateString(LOC[l], { weekday: "short", day: "numeric", month: "short" });
  return { from: f(add(3)), to: f(add(5)) };
}

export function ProductView({ p }: { p: Product }) {
  const { t, lang, price, color: cn, rtl } = useMl();
  const bag = useBag();
  const wish = useWishlist();
  const { show, node } = useToast();
  const [view, setView] = useState(0);
  const [color, setColor] = useState(p.colors[0][0]);
  const [size, setSize] = useState<string | null>(null);
  const [needSize, setNeedSize] = useState(false);
  const [guide, setGuide] = useState(false);
  const [open, setOpen] = useState<string>("details");
  const [recent, setRecent] = useDemoStore<string[]>("ml-recent", []);
  const [when, setWhen] = useState<{ from: string; to: string } | null>(null);
  useEffect(() => { setWhen(deliveryWindow(lang)); setRecent((r) => [p.id, ...r.filter((x) => x !== p.id)].slice(0, 6)); }, [p.id, lang]); // eslint-disable-line react-hooks/exhaustive-deps

  const name = t(p.name);
  const views = [
    { label: t({ en: "Front", fr: "Face", ar: "الأمام", da: "القدام" }), note: t({ en: "The whole piece", fr: "La pièce entière", ar: "القطعة كاملة", da: "الحويجة كاملة" }), crop: undefined, zoom: 1 },
    { label: t({ en: "Detail", fr: "Détail", ar: "تفصيل", da: "تفصيل" }), note: t(p.detail.note), crop: p.detail.at, zoom: 1.9 },
    { label: t({ en: "Hem", fr: "Ourlet", ar: "الطرف", da: "الطرف" }), note: t({ en: "Hem and finish", fr: "Ourlet et finitions", ar: "الطرف والتشطيب", da: "الطرف والفينيسيون" }), crop: "50% 86%", zoom: 1.8 },
  ];
  // Pieces that were photographed worn get that photograph as a fourth view.
  const worn = LOOKS.find((l) => l.photo && (l.main === p.id || l.second === p.id));
  const add = () => {
    if (!size) { setNeedSize(true); document.getElementById("ml-sizes")?.focus(); return; }
    bag.add({ id: p.id, color, size });
    show(t({ en: `Added: ${name}, ${cn(color)}, ${size}`, fr: `Ajouté : ${name}, ${cn(color)}, ${size}`, ar: `تمت الإضافة: ${name}، ${cn(color)}، ${size}`, da: `تزادت: ${name}، ${cn(color)}، ${size}` }));
  };
  // The piece this one is paired with in the lookbook comes first, then pieces from other categories.
  const pairing = LOOKS.find((l) => l.main === p.id || l.second === p.id);
  const partner = pairing ? byId(pairing.main === p.id ? pairing.second : pairing.main) : undefined;
  const look = [...(partner ? [partner] : []), ...PRODUCTS.filter((x) => x.id !== p.id && x.id !== partner?.id && x.cat !== p.cat)].slice(0, 3);
  const seen = recent.filter((id) => id !== p.id).map((id) => PRODUCTS.find((x) => x.id === id)!).filter(Boolean).slice(0, 4);
  const cat = CATEGORIES.find((c) => c.cat === p.cat)!;
  const lower = (s: string) => (lang === "en" || lang === "fr" ? s.toLowerCase() : s);
  const cut = new Date(`${p.cut}T12:00:00`).toLocaleDateString(LOC[lang], { day: "numeric", month: "short" });

  return (
    <>
      <ol className="kit-crumbs ml-pdp-crumbs" aria-label={t({ en: "Breadcrumb", fr: "Fil d’Ariane", ar: "مسار التنقل", da: "فين كاين" })}>
        <li><Link href={BASE}>{t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" })}</Link></li>
        <li><Link href={`${BASE}/shop/${cat.slug}`}>{t(CAT_LABEL[p.cat])}</Link></li>
        <li><span aria-current="page">{name}</span></li>
      </ol>
      <section className="ml-pdp">
        <div className="ml-gallery">
          <div className="ml-frame ml-frame-big">
            {worn?.photo && view === 3
              ? <img src={worn.photo.src} alt={t(worn.photo.alt)} width={worn.photo.width} height={worn.photo.height} className="ml-worn" decoding="async" />
              : <Garment p={p} eager crop={views[view].crop} zoom={views[view].zoom} />}
            {color !== p.colors[0][0] && view !== 3 && <span className="ml-shown">{t({ en: `Shown in ${cn(p.colors[0][0])}`, fr: `Photo en ${cn(p.colors[0][0])}`, ar: `الصورة باللون ${cn(p.colors[0][0])}`, da: `التصويرة باللون ${cn(p.colors[0][0])}` })}</span>}
            <span className="ml-view-note"><b dir="ltr">{String(view + 1).padStart(2, "0")} / {String(worn ? 4 : 3).padStart(2, "0")}</b>{view === 3 && worn ? t({ en: `Worn: look ${worn.n}, ${lower(t(worn.title))}`, fr: `Porté : look ${worn.n}, ${lower(t(worn.title))}`, ar: `ملبوسة: الإطلالة ${worn.n}، ${t(worn.title)}`, da: `ملبوسة: اللوك ${worn.n}، ${t(worn.title)}` }) : views[view].note}</span>
          </div>
          <div className="ml-thumbs" role="tablist" aria-label={t({ en: "Views", fr: "Vues", ar: "المشاهد", da: "الزوايا" })} data-n={worn ? 4 : 3}>
            {views.map((v, i) => (
              <button key={i} type="button" role="tab" aria-selected={view === i} aria-label={v.label} onClick={() => setView(i)} className="ml-frame"><Garment p={p} crop={v.crop} zoom={v.zoom} alt="" /></button>
            ))}
            {worn?.photo && (
              <button type="button" role="tab" aria-selected={view === 3} aria-label={t({ en: "Worn", fr: "Porté", ar: "ملبوسة", da: "ملبوسة" })} onClick={() => setView(3)} className="ml-frame"><img src={worn.photo.src} alt="" width={worn.photo.width} height={worn.photo.height} loading="lazy" decoding="async" /></button>
            )}
          </div>
        </div>
        <div className="ml-pd">
          <p className="ml-eyebrow">{t(CAT_LABEL[p.cat])}{p.isNew ? ` · ${t({ en: "New", fr: "Nouveau", ar: "جديد", da: "جديد" })}` : ""}</p>
          <h1>{name}</h1>
          <p className="ml-pd-price">{price(p.price)} <small>{t({ en: "Tax included", fr: "TVA incluse", ar: "شامل الضريبة", da: "بالضريبة" })}</small></p>
          <p className="ml-pd-run">
            <span className="ml-runbar" style={{ ["--sold" as string]: `${((RUN - p.left) / RUN) * 100}%` } as CSSProperties} aria-hidden="true"><i /></span>
            <span>{t({
              en: <><b>{p.left} of {RUN}</b> left in this run, cut {cut}. It will not be made again.</>,
              fr: <><b>{p.left} sur {RUN}</b> restants dans cette série, coupée le {cut}. Elle ne sera pas refaite.</>,
              ar: <><b>{p.left} من {RUN}</b> متبقية في هذه الدفعة، قُصّت في {cut}. لن تُصنع مرة أخرى.</>,
              da: <><b>{p.left} من {RUN}</b> اللي بقاو فهاد الدفعة، تقصّات ف {cut}. ما غاديش تعاود تتصاوب.</>,
            })}</span>
          </p>
          <p className="ml-pd-blurb">{t(p.blurb)}</p>

          <p className="ml-label">{t({ en: "Colour", fr: "Couleur", ar: "اللون", da: "اللون" })}: {cn(color)}</p>
          <div className="ml-colors">{p.colors.map(([n, c]) => <button key={n} type="button" aria-pressed={color === n} aria-label={cn(n)} title={cn(n)} style={{ background: c }} onClick={() => setColor(n)} />)}</div>

          <div className="ml-size-head"><p className="ml-label" id="ml-size-l">{t({ en: "Size", fr: "Taille", ar: "المقاس", da: "القياس" })}{size ? `: ${size}` : ""}</p><button className="ml-link" onClick={() => setGuide(true)}>{t({ en: "Size guide", fr: "Guide des tailles", ar: "دليل المقاسات", da: "دليل القياسات" })}</button></div>
          <div className="ml-sizes" id="ml-sizes" role="radiogroup" aria-labelledby="ml-size-l" tabIndex={-1}>
            {SIZES.map((s) => {
              const out = p.soldOut?.includes(s);
              return <button key={s} role="radio" aria-checked={size === s} aria-pressed={size === s} onClick={() => { setSize(s); setNeedSize(false); }} disabled={out} aria-label={out ? t({ en: `${s}, sold out`, fr: `${s}, épuisé`, ar: `${s}، نفد`, da: `${s}، سالا` }) : s}>{s}</button>;
            })}
          </div>
          {needSize && <p className="ml-err" role="alert">{t({ en: "Choose a size first.", fr: "Choisissez d’abord une taille.", ar: "اختر مقاسًا أولًا.", da: "ختار القياس الأول." })}</p>}

          <div className="ml-buy">
            <button className="ml-btn" onClick={add}>{t({ en: "Add to bag", fr: "Ajouter au panier", ar: "أضف إلى السلة", da: "زيد للسلة" })} · {price(p.price)}</button>
            <button className="ml-btn ml-btn-ghost ml-wish-big" aria-pressed={wish.has(p.id)} onClick={() => wish.toggle(p.id)} aria-label={wish.has(p.id) ? t({ en: "Remove from wishlist", fr: "Retirer des favoris", ar: "إزالة من المفضلة", da: "حيد من المفضلة" }) : t({ en: "Save to wishlist", fr: "Ajouter aux favoris", ar: "حفظ في المفضلة", da: "زيد للمفضلة" })}><Heart on={wish.has(p.id)} /></button>
          </div>
          {bag.count > 0 && <Link href={`${BASE}/bag`} className="ml-goto">{t({ en: `View bag (${bag.count}) and check out`, fr: `Voir le panier (${bag.count}) et commander`, ar: `عرض السلة (${bag.count}) وإتمام الطلب`, da: `شوف السلة (${bag.count}) وكمّل الطلبية` })} {rtl ? "←" : "→"}</Link>}
          <p className="ml-fine">{when ? t({ en: <>Order today, delivered <b>{when.from} to {when.to}</b>.</>, fr: <>Commandez aujourd’hui, livraison <b>du {when.from} au {when.to}</b>.</>, ar: <>اطلب اليوم، يصلك <b>بين {when.from} و{when.to}</b>.</>, da: <>طلب اليوم، توصلك <b>بين {when.from} و{when.to}</b>.</> }) : t({ en: "Delivered in 3 to 5 working days.", fr: "Livraison en 3 à 5 jours ouvrés.", ar: "التوصيل خلال 3 إلى 5 أيام عمل.", da: "التوصيل ف 3 حتى ل 5 أيام ديال الخدمة." })} {t({ en: "Free returns within 30 days.", fr: "Retours gratuits sous 30 jours.", ar: "إرجاع مجاني خلال 30 يومًا.", da: "الرجوع فابور ف 30 يوم." })}</p>

          <div className="ml-acc">
            {[
              { id: "details", t: t({ en: "Details & fabric", fr: "Détails et tissu", ar: "التفاصيل والقماش", da: "التفاصيل والثوب" }), b: <><p>{t(p.fabric)}</p><p>{t({ en: `${t(p.detail.note)}. Cut and sewn in our Lisbon atelier in a single run of ${RUN} pieces.`, fr: `${t(p.detail.note)}. Coupée et cousue dans notre atelier de Lisbonne, en une seule série de ${RUN} pièces.`, ar: `${t(p.detail.note)}. قُصّت وخيطت في مشغلنا بلشبونة ضمن دفعة واحدة من ${RUN} قطعة.`, da: `${t(p.detail.note)}. تقصّات وتخيطات فالأتولي ديالنا فلشبونة، فدفعة وحدة ديال ${RUN} حويجة.` })}</p></> },
              { id: "fit", t: t({ en: "Size & fit", fr: "Taille et coupe", ar: "المقاس والقَصّة", da: "القياس والتفصالة" }), b: <p>{t(p.fit)}</p> },
              { id: "care", t: t({ en: "Care", fr: "Entretien", ar: "العناية", da: "العناية" }), b: <p>{t(p.care)} {t({ en: "Free repairs for life: send it back and we mend it.", fr: "Réparations gratuites à vie : renvoyez-la et nous la réparons.", ar: "إصلاحات مجانية مدى الحياة: أعِدها إلينا ونصلحها.", da: "الترقاع فابور طول العمر: رجعها لينا ونصلحوها." })}</p> },
              { id: "ship", t: t({ en: "Shipping & returns", fr: "Livraison et retours", ar: "الشحن والإرجاع", da: "التوصيل والرجوع" }), b: <p>{t({ en: `Free standard shipping over ${price(200)} across the EU and UK. Returns are free within 30 days with the prepaid label in your parcel.`, fr: `Livraison standard offerte dès ${price(200)} dans l’UE et au Royaume-Uni. Retours gratuits sous 30 jours avec l’étiquette prépayée glissée dans votre colis.`, ar: `شحن عادي مجاني فوق ${price(200)} داخل الاتحاد الأوروبي والمملكة المتحدة. الإرجاع مجاني خلال 30 يومًا بالملصق المدفوع مسبقًا الموجود في طردك.`, da: `التوصيل العادي فابور من فوق ${price(200)} فأوروبا والنجليز. الرجوع فابور ف 30 يوم بالإتيكيت المخلصة اللي كاينة فالكولي ديالك.` })} <Link href={`${BASE}/help`}>{t({ en: "Full policy", fr: "Conditions complètes", ar: "السياسة كاملة", da: "الشروط كاملة" })}</Link></p> },
            ].map((s) => (
              <div key={s.id} className="ml-acc-item">
                <button aria-expanded={open === s.id} aria-controls={`ml-acc-${s.id}`} onClick={() => setOpen(open === s.id ? "" : s.id)}>{s.t}<span aria-hidden="true">{open === s.id ? "−" : "+"}</span></button>
                <div id={`ml-acc-${s.id}`} hidden={open !== s.id}>{s.b}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="ml-sticky-buy" aria-hidden={false}>
        <span><b>{name}</b><small>{size ? `${cn(color)} · ${size}` : t({ en: "Choose a size", fr: "Choisissez une taille", ar: "اختر مقاسًا", da: "ختار القياس" })}</small></span>
        <button className="ml-btn" onClick={add}>{size ? t({ en: "Add to bag", fr: "Ajouter au panier", ar: "أضف إلى السلة", da: "زيد للسلة" }) : t({ en: "Select size", fr: "Choisir la taille", ar: "اختر المقاس", da: "ختار القياس" })}</button>
      </div>

      <section className="ml-section">
        <div className="ml-section-head"><div><p className="ml-eyebrow">{pairing ? t({ en: `Look ${pairing.n} · ${t(pairing.title)}`, fr: `Look ${pairing.n} · ${t(pairing.title)}`, ar: `الإطلالة ${pairing.n} · ${t(pairing.title)}`, da: `اللوك ${pairing.n} · ${t(pairing.title)}` }) : t({ en: "From the same collection", fr: "De la même collection", ar: "من المجموعة نفسها", da: "من نفس المجموعة" })}</p><h2>{t({ en: "Pairs with", fr: "À porter avec", ar: "يتناسق مع", da: "كيمشي مع" })}</h2></div></div>
        <div className="ml-grid ml-grid-3">{look.map((x, i) => <ProductCard key={x.id} p={x} rise={i} />)}</div>
      </section>
      {seen.length > 0 && (
        <section className="ml-section">
          <div className="ml-section-head"><h2>{t({ en: "Recently viewed", fr: "Vus récemment", ar: "شوهدت مؤخرًا", da: "اللي شفتي مؤخرا" })}</h2></div>
          <div className="ml-grid">{seen.map((x) => <ProductCard key={x.id} p={x} />)}</div>
        </section>
      )}

      {guide && (
        <div className="ml-modal" role="dialog" aria-modal="true" aria-label={t({ en: "Size guide", fr: "Guide des tailles", ar: "دليل المقاسات", da: "دليل القياسات" })} onClick={(e) => e.target === e.currentTarget && setGuide(false)}>
          <div className="ml-modal-in ml-guide">
            <button className="ml-x" onClick={() => setGuide(false)} aria-label={t({ en: "Close", fr: "Fermer", ar: "إغلاق", da: "سد" })}>×</button>
            <h2>{t({ en: "Size guide", fr: "Guide des tailles", ar: "دليل المقاسات", da: "دليل القياسات" })}</h2>
            <p className="ml-fine">{t({ en: "Body measurements in centimetres. Between sizes? Take the larger for a relaxed fit.", fr: "Mesures du corps en centimètres. Entre deux tailles ? Prenez la plus grande pour un tombé ample.", ar: "قياسات الجسم بالسنتيمتر. بين مقاسين؟ اختر الأكبر لقَصّة مريحة.", da: "قياسات الجسم بالسنتيم. بين جوج قياسات؟ خود الكبير باش تكون مرتاحة." })}</p>
            <div className="ml-table-wrap">
              <table><thead><tr><th>{t({ en: "Size", fr: "Taille", ar: "المقاس", da: "القياس" })}</th><th>{t({ en: "Bust", fr: "Poitrine", ar: "الصدر", da: "الصدر" })}</th><th>{t({ en: "Waist", fr: "Taille", ar: "الخصر", da: "الكرش" })}</th><th>{t({ en: "Hip", fr: "Hanches", ar: "الورك", da: "الورك" })}</th></tr></thead>
                <tbody>{GUIDE.map((r) => <tr key={r[0]} data-on={r[0] === size || undefined}>{r.map((c, i) => <td key={i} dir="ltr">{c}</td>)}</tr>)}</tbody></table>
            </div>
          </div>
        </div>
      )}
      {node}
    </>
  );
}
