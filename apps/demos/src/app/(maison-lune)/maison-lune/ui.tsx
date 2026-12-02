"use client";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { MobileMenu, SiteFooter } from "@/kit/chrome";
import Link, { useI18n } from "@/kit/i18n/client";
import { pick } from "@/kit/i18n/core";
import { BASE, CATEGORIES, CAT_LABEL, COLOR, PRODUCTS, SIZES, colorName, eur, type Product } from "./data";
import { useBag, useWishlist } from "./store";

/** The page's language with the store's own formats: `t`, `price` (euros) and `color` (colour names). */
export function useMl() {
  const i = useI18n();
  return { ...i, price: (n: number) => eur(n, i.lang), color: (code: string) => i.t(colorName(code)) };
}

/**
 * One product photograph. `crop` shows a close-up around that focal point (used for detail views);
 * without it the whole garment is shown and the card can move to the close-up on hover.
 */
export function Garment({ p, eager, crop, zoom = 1.7, alt }: { p: Product; eager?: boolean; crop?: string; zoom?: number; alt?: string }) {
  const { t } = useI18n();
  const style = (crop
    ? { transform: `scale(${zoom})`, transformOrigin: crop }
    : { ["--at" as string]: p.detail.at }) as CSSProperties;
  return (
    <img
      src={`/img/maison-lune/${p.id}.webp`} alt={alt ?? t(p.name)} className="ml-garment" width={1136} height={1408}
      loading={eager ? "eager" : "lazy"} decoding="async" style={style}
    />
  );
}

export function Heart({ on }: { on: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 20s-7-4.4-9.2-8.6C1.2 8.2 3.1 4.8 6.6 4.8c2.1 0 3.4 1.2 4.1 2.3h2.6c.7-1.1 2-2.3 4.1-2.3 3.5 0 5.4 3.4 3.8 6.6C19 15.6 12 20 12 20z" fill={on ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * Product tile used on the home page, the catalogue and "pairs with".
 * Hover moves the photograph to a close-up and slides up the size chips; on touch a plus button opens them.
 */
export function ProductCard({ p, eager, rise }: { p: Product; eager?: boolean; rise?: number }) {
  const { t, price, color: cn } = useMl();
  const wish = useWishlist();
  const bag = useBag();
  const on = wish.has(p.id);
  const [color, setColor] = useState(p.colors[0][0]);
  const [open, setOpen] = useState(false);
  const [added, setAdded] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const quick = (size: string) => {
    bag.add({ id: p.id, color, size });
    setAdded(size);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => { setAdded(null); setOpen(false); }, 2200);
  };
  const href = `${BASE}/product/${p.slug}`;
  const low = p.left <= 40;
  const name = t(p.name);
  const c = cn(color);

  return (
    <article className="ml-card" data-open={open || undefined} data-added={added ? "" : undefined} data-rise={rise === undefined ? undefined : ""} style={rise === undefined ? undefined : ({ ["--d" as string]: rise } as CSSProperties)}>
      <div className="ml-card-media">
        <Link href={href} className="ml-frame ml-card-frame" tabIndex={-1} aria-hidden="true">
          <Garment p={p} eager={eager} alt="" />
        </Link>
        {(p.isNew || low) && (
          <p className="ml-badges">
            {p.isNew && <span>{t({ en: "New", fr: "Nouveau", ar: "جديد", da: "جديد" })}</span>}
            {low && <span data-low>{t({ en: `${p.left} left`, fr: `Plus que ${p.left}`, ar: `بقي ${p.left}`, da: `بقاو ${p.left}` })}</span>}
          </p>
        )}
        <button type="button" className="ml-wish" aria-pressed={on} aria-label={on ? t({ en: `Remove ${name} from wishlist`, fr: `Retirer ${name} de vos favoris`, ar: `إزالة ${name} من المفضلة`, da: `حيد ${name} من المفضلة` }) : t({ en: `Save ${name} to wishlist`, fr: `Ajouter ${name} à vos favoris`, ar: `حفظ ${name} في المفضلة`, da: `زيد ${name} للمفضلة` })} onClick={() => wish.toggle(p.id)}><Heart on={on} /></button>
        <div className="ml-quick" role="group" aria-label={t({ en: `Add ${name} to bag`, fr: `Ajouter ${name} au panier`, ar: `أضف ${name} إلى السلة`, da: `زيد ${name} للسلة` })}>
          <p className="ml-quick-note" aria-live="polite">{added ? <b>{t({ en: `In your bag: ${c}, ${added}`, fr: `Dans votre panier : ${c}, ${added}`, ar: `في سلتك: ${c}، ${added}`, da: `فالسلة ديالك: ${c}، ${added}` })}</b> : t(p.detail.note)}</p>
          <div className="ml-quick-sizes">
            {SIZES.map((s) => {
              const out = p.soldOut?.includes(s);
              return <button key={s} type="button" disabled={out} onClick={() => quick(s)} aria-label={out ? t({ en: `${s}, sold out`, fr: `${s}, épuisé`, ar: `${s}، نفد`, da: `${s}، سالا` }) : t({ en: `Add size ${s} in ${c}`, fr: `Ajouter la taille ${s} en ${c}`, ar: `أضف المقاس ${s} باللون ${c}`, da: `زيد القياس ${s} باللون ${c}` })}>{s}</button>;
            })}
          </div>
        </div>
        <button type="button" className="ml-quick-toggle" aria-expanded={open} aria-label={open ? t({ en: "Close size picker", fr: "Fermer le choix de taille", ar: "إغلاق اختيار المقاس", da: "سد الاختيار ديال القياس" }) : t({ en: `Quick add ${name}`, fr: `Ajout rapide : ${name}`, ar: `إضافة سريعة: ${name}`, da: `زيد بالزربة: ${name}` })} onClick={() => setOpen((o) => !o)}><span aria-hidden="true" /></button>
      </div>
      <div className="ml-card-info">
        <Link href={href} className="ml-card-name">{name}</Link>
        <span className="ml-card-price">{price(p.price)}</span>
        <span className="ml-card-sub">{c}{color !== p.colors[0][0] ? t({ en: `, shown in ${cn(p.colors[0][0])}`, fr: `, photo en ${cn(p.colors[0][0])}`, ar: `، الصورة باللون ${cn(p.colors[0][0])}`, da: `، التصويرة باللون ${cn(p.colors[0][0])}` }) : ""} · {t(p.cloth)}</span>
        <span className="ml-swatches" role="group" aria-label={t({ en: "Colour", fr: "Couleur", ar: "اللون", da: "اللون" })}>
          {p.colors.map(([n, hex]) => <button key={n} type="button" aria-pressed={color === n} aria-label={cn(n)} title={cn(n)} onClick={() => setColor(n)}><i style={{ background: hex }} /></button>)}
        </span>
      </div>
    </article>
  );
}

const ATELIER = { en: "Atelier", fr: "Atelier", ar: "المشغل", da: "الأتولي" };
const SHOP_ALL = { en: "Shop all", fr: "Tout voir", ar: "تسوّق الكل", da: "شوف كلشي" };

export function Header() {
  const { t, href } = useI18n();
  const bag = useBag();
  const wish = useWishlist();
  const path = usePathname();
  const [search, setSearch] = useState(false);
  const nav = [
    ...CATEGORIES.map((c) => ({ href: `${BASE}/shop/${c.slug}`, label: t(CAT_LABEL[c.cat]) })),
    { href: `${BASE}/about`, label: t(ATELIER) },
  ];
  const bagL = t({ en: "Bag", fr: "Panier", ar: "السلة", da: "السلة" });
  return (
    <>
      <header className="ml-top">
        <div className="ml-top-left">
          <MobileMenu
            links={[{ href: `${BASE}/shop`, label: t(SHOP_ALL) }, ...nav, { href: `${BASE}/help`, label: t({ en: "Help & returns", fr: "Aide et retours", ar: "المساعدة والإرجاع", da: "المساعدة والرجوع" }) }, { href: `${BASE}/contact`, label: t({ en: "Contact", fr: "Contact", ar: "اتصل بنا", da: "تواصل معانا" }) }]}
            cta={<Link className="ml-btn" href={`${BASE}/bag`}>{bagL} ({bag.count})</Link>}
          />
          <nav className="ml-cats" aria-label={t({ en: "Main", fr: "Navigation principale", ar: "التنقل الرئيسي", da: "التنقل الرئيسي" })}>
            <Link href={`${BASE}/shop`} aria-current={path === href(`${BASE}/shop`) ? "page" : undefined}>{t(SHOP_ALL)}</Link>
            {nav.map((n) => <Link key={n.href} href={n.href} aria-current={path === href(n.href) ? "page" : undefined}>{n.label}</Link>)}
          </nav>
        </div>
        <Link href={BASE} className="ml-logo" dir="ltr" aria-label={t({ en: "Maison Lune, home", fr: "Maison Lune, accueil", ar: "Maison Lune، الصفحة الرئيسية", da: "Maison Lune، الصفحة الرئيسية" })}>MAISON LUNE</Link>
        <div className="ml-tools">
          <button type="button" onClick={() => setSearch(true)} aria-label={t({ en: "Search", fr: "Rechercher", ar: "بحث", da: "قلّب" })}><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="1.6" /></svg></button>
          <Link href={`${BASE}/wishlist`} aria-label={t({ en: `Wishlist, ${wish.ids.length} items`, fr: `Favoris, ${wish.ids.length} pièces`, ar: `المفضلة، ${wish.ids.length} قطع`, da: `المفضلة، ${wish.ids.length} حوايج` })} className="ml-tool-count"><Heart on={wish.ids.length > 0} /><span>{wish.ids.length || ""}</span></Link>
          <Link href={`${BASE}/bag`} className="ml-bag-link" aria-label={t({ en: `Bag, ${bag.count} items`, fr: `Panier, ${bag.count} articles`, ar: `السلة، ${bag.count} قطع`, da: `السلة، ${bag.count} حوايج` })}>{bagL} <span className="ml-bag-n" key={bag.count}>{bag.count}</span></Link>
        </div>
      </header>
      {search && <Search onClose={() => setSearch(false)} />}
    </>
  );
}

function Search({ onClose }: { onClose: () => void }) {
  const { t, price } = useMl();
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    input.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [onClose]);
  const hits = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return [];
    // Search every language at once, so "lin", "linen" and "كتان" all find the linen pieces.
    const all = (v: { en: string; fr: string; ar: string; da?: string }) => `${v.en} ${v.fr} ${v.ar} ${v.da ?? ""}`;
    return PRODUCTS.filter((p) => `${all(p.name)} ${all(CAT_LABEL[p.cat])} ${p.colors.map((c) => all(COLOR[c[0]] ?? { en: c[0], fr: c[0], ar: c[0] })).join(" ")} ${all(p.fabric)}`.toLowerCase().includes(s));
  }, [q]);
  const popular = [
    t({ en: "linen", fr: "lin", ar: "كتان", da: "كتان" }),
    t({ en: "dress", fr: "robe", ar: "فستان", da: "كسوة" }),
    t({ en: "wool", fr: "laine", ar: "صوف", da: "صوف" }),
  ];
  return (
    <div className="ml-search" role="dialog" aria-modal="true" aria-label={t({ en: "Search", fr: "Rechercher", ar: "بحث", da: "قلّب" })} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="ml-search-in">
        <label htmlFor="ml-q" className="ml-sr">{t({ en: "Search the shop", fr: "Rechercher dans la boutique", ar: "ابحث في المتجر", da: "قلّب فالمحل" })}</label>
        <input id="ml-q" ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder={t({ en: "Search linen, coat, merino", fr: "Chercher lin, manteau, mérinos", ar: "ابحث عن كتان، معطف، ميرينو", da: "قلّب على كتان، كبوط، ميرينو" })} autoComplete="off" />
        <button type="button" className="ml-search-x" onClick={onClose} aria-label={t({ en: "Close search", fr: "Fermer la recherche", ar: "إغلاق البحث", da: "سد البحث" })}>{t({ en: "Close", fr: "Fermer", ar: "إغلاق", da: "سد" })}</button>
        {q && (
          <ul className="ml-hits">
            {hits.length === 0 && <li className="ml-fine">{t({ en: `Nothing matches ${q}. Try linen or dress.`, fr: `Aucun résultat pour ${q}. Essayez lin ou robe.`, ar: `لا نتائج لـ«${q}». جرّب كتان أو فستان.`, da: `ما كاين والو على «${q}». جرب كتان ولا كسوة.` })}</li>}
            {hits.map((p) => (
              <li key={p.id}>
                <Link href={`${BASE}/product/${p.slug}`} onClick={onClose}>
                  <span className="ml-mini"><Garment p={p} /></span>
                  <span><b>{t(p.name)}</b><small>{t(CAT_LABEL[p.cat])} · {price(p.price)}</small></span>
                </Link>
              </li>
            ))}
          </ul>
        )}
        {!q && <p className="ml-fine ml-search-pop">{t({ en: "Popular", fr: "Populaires", ar: "الأكثر بحثًا", da: "اللي كيقلبو عليه بزاف" })} {popular.map((w) => <button key={w} type="button" className="ml-chip" onClick={() => setQ(w)}>{w}</button>)}</p>}
      </div>
    </div>
  );
}

export function Footer() {
  const { t, lang } = useI18n();
  return (
    <>
      <section className="ml-visit" aria-labelledby="ml-visit-h">
        <div className="ml-visit-row">
          <h2 id="ml-visit-h" className="ml-eyebrow">{t({ en: "Atelier and shop", fr: "Atelier et boutique", ar: "المشغل والمتجر", da: "الأتولي والمحل" })}</h2>
          <p>Rua da Rosa 112<br />{t({ en: "Bairro Alto, Lisbon", fr: "Bairro Alto, Lisbonne", ar: "بايرو ألتو، لشبونة", da: "بايرو ألتو، لشبونة" })}</p>
          <p>{t({ en: <>Tuesday to Saturday<br />11:00 to 19:00</>, fr: <>Du mardi au samedi<br />11 h à 19 h</>, ar: <>من الثلاثاء إلى السبت<br /><bdi dir="ltr">11:00 – 19:00</bdi></>, da: <>من الثلاثاء حتى للسبت<br /><bdi dir="ltr">11:00 – 19:00</bdi></> })}</p>
          <p>{t({ en: <>Try anything on, or watch<br />the next run being cut.</>, fr: <>Essayez ce que vous voulez, ou regardez<br />la prochaine série se couper.</>, ar: <>جرّب ما تشاء، أو شاهد<br />قصّ الدفعة القادمة.</>, da: <>جرب اللي بغيتي، ولا تفرج<br />فالدفعة الجاية وهي كتتقص.</> })}</p>
          <Link href={`${BASE}/contact`} className="ml-more">{t({ en: "Book a fitting", fr: "Réserver un essayage", ar: "احجز موعدًا للقياس", da: "حجز موعد للقياس" })}</Link>
        </div>
        <p className="ml-wordmark" aria-hidden="true" dir="ltr">Maison Lune</p>
      </section>
      <SiteFooter
        brand={<span dir="ltr">MAISON LUNE</span>}
        tagline={t({ en: "Seasonless clothing in linen and merino, made in small runs in Portugal.", fr: "Des vêtements sans saison en lin et en mérinos, fabriqués en petites séries au Portugal.", ar: "ملابس لكل المواسم من الكتان والميرينو، تُصنع بدفعات صغيرة في البرتغال.", da: "حوايج لكل الفصول ديال الكتان والميرينو، كيتصاوبو بدفعات صغار فالبرتغال." })}
        contact={<><bdi>Rua da Rosa 112, 1200-388 {pick(lang, { en: "Lisbon", fr: "Lisbonne", ar: "لشبونة", da: "لشبونة" })}</bdi><br /><a href="mailto:hello@maisonlune.example" dir="ltr">hello@maisonlune.example</a></>}
        columns={[
          { title: t({ en: "Shop", fr: "Boutique", ar: "المتجر", da: "المحل" }), links: [{ href: `${BASE}/shop`, label: t({ en: "All clothing", fr: "Tous les vêtements", ar: "كل الملابس", da: "كاع الحوايج" }) }, ...CATEGORIES.map((c) => ({ href: `${BASE}/shop/${c.slug}`, label: t(CAT_LABEL[c.cat]) }))] },
          { title: t({ en: "Help", fr: "Aide", ar: "المساعدة", da: "المساعدة" }), links: [
            { href: `${BASE}/help`, label: t({ en: "Shipping & returns", fr: "Livraison et retours", ar: "الشحن والإرجاع", da: "التوصيل والرجوع" }) },
            { href: `${BASE}/help#sizing`, label: t({ en: "Size guide", fr: "Guide des tailles", ar: "دليل المقاسات", da: "دليل القياسات" }) },
            { href: `${BASE}/contact`, label: t({ en: "Contact us", fr: "Nous contacter", ar: "اتصل بنا", da: "تواصل معانا" }) },
            { href: `${BASE}/account`, label: t({ en: "Your orders", fr: "Vos commandes", ar: "طلباتك", da: "الطلبات ديالك" }) },
          ] },
          { title: "Maison", links: [
            { href: `${BASE}/about`, label: t({ en: "The atelier", fr: "L’atelier", ar: "المشغل", da: "الأتولي" }) },
            { href: `${BASE}/wishlist`, label: t({ en: "Wishlist", fr: "Favoris", ar: "المفضلة", da: "المفضلة" }) },
            { href: `${BASE}/admin`, label: t({ en: "Shop owner view", fr: "Espace gérant", ar: "واجهة صاحب المتجر", da: "الواجهة ديال مول المحل" }) },
          ] },
        ]}
        legal={[{ href: `${BASE}/privacy`, label: t({ en: "Privacy", fr: "Confidentialité", ar: "الخصوصية", da: "الخصوصية" }) }, { href: `${BASE}/terms`, label: t({ en: "Terms", fr: "Conditions", ar: "الشروط", da: "الشروط" }) }]}
        note="Maison Lune"
      />
    </>
  );
}
