"use client";
import { MobileMenu, NavLinks, SiteFooter } from "@/kit/chrome";
import Link, { useI18n } from "@/kit/i18n/client";
import { useDemoStore } from "@/kit/useDemoStore";
import { ADDRESS, BASE, DIETS, DIET_MARK, EMAIL, PHONE, dish, type Cart, type Dish, type Order, type Res } from "./data";

export function useCart() {
  const [cart, setCart] = useDemoStore<Cart>("oe-cart", {});
  const lines = Object.entries(cart).filter(([, q]) => q > 0) as [string, number][];
  const count = lines.reduce((a, [, q]) => a + q, 0);
  const subtotal = lines.reduce((a, [id, q]) => a + q * dish(id).price, 0);
  const add = (id: string, d = 1) => setCart((c) => ({ ...c, [id]: Math.max(0, Math.min(20, (c[id] ?? 0) + d)) }));
  const clear = () => setCart({});
  return { cart, lines, count, subtotal, add, clear };
}
export function useOrders() { return useDemoStore<Order[]>("oe-orders2", []); }
export function useReservations() { return useDemoStore<Res[]>("oe-res2", []); }

export function DietTags({ d }: { d: Dish }) {
  const { t } = useI18n();
  if (!d.diet.length) return null;
  return <span className="oe-diets">{d.diet.map((x) => <abbr key={x} title={t(DIETS[x])}>{t(DIET_MARK[x])}</abbr>)}</span>;
}

/** "1 item", "3 articles", "٣ أطباق"… with Western digits. */
export function useItems() {
  const { t } = useI18n();
  return (n: number) => t({
    en: `${n} ${n === 1 ? "item" : "items"}`,
    fr: `${n} ${n === 1 ? "article" : "articles"}`,
    ar: n === 1 ? "طبق واحد" : n === 2 ? "طبقان" : `${n} ${n <= 10 ? "أطباق" : "طبقًا"}`,
    da: n === 1 ? "طبسيل واحد" : `${n} طباسل`,
  });
}

export function QtyControl({ id, name }: { id: string; name: string }) {
  const c = useCart();
  const { t } = useI18n();
  const q = c.cart[id] ?? 0;
  return (
    <span className="oe-qty">
      {q ? (
        <>
          <button onClick={() => c.add(id, -1)} aria-label={t({ en: `Remove one ${name}`, fr: `Retirer un ${name}`, ar: `أزل واحدًا: ${name}`, da: `نقّص واحد: ${name}` })}>−</button>
          <b aria-live="polite">{q}</b>
          <button onClick={() => c.add(id, 1)} aria-label={t({ en: `Add one ${name}`, fr: `Ajouter un ${name}`, ar: `أضف واحدًا: ${name}`, da: `زيد واحد: ${name}` })}>+</button>
        </>
      ) : <button className="oe-add" onClick={() => c.add(id, 1)} aria-label={t({ en: `Add ${name} to your order`, fr: `Ajouter ${name} à votre commande`, ar: `أضف ${name} إلى طلبك`, da: `زيد ${name} للطلبية ديالك` })}>{t({ en: "Add", fr: "Ajouter", ar: "أضف", da: "زيد" })}</button>}
    </span>
  );
}

const NAV_COPY = [
  ["/menu", { en: "Menu", fr: "Carte", ar: "القائمة", da: "المنيو" }],
  ["/order", { en: "Order online", fr: "Commander", ar: "اطلب أونلاين", da: "طلب أونلاين" }],
  ["/reservations", { en: "Reservations", fr: "Réservations", ar: "الحجوزات", da: "الحجز" }],
  ["/private-dining", { en: "Private dining", fr: "Salle privée", ar: "عشاء خاص", da: "عشا خاص" }],
  ["/about", { en: "Our story", fr: "Notre histoire", ar: "قصتنا", da: "الحكاية ديالنا" }],
  ["/visit", { en: "Visit", fr: "Venir", ar: "زورونا", da: "زورونا" }],
] as const;

export function Header() {
  const c = useCart();
  const { t } = useI18n();
  const items = useItems();
  const nav = NAV_COPY.map(([p, label]) => ({ href: `${BASE}${p}`, label: t(label) }));
  return (
    <header className="oe-top">
      <Link href={BASE} className="oe-logo" dir="ltr">Olive <i>&amp;</i> Ember</Link>
      <NavLinks links={nav} className="oe-nav" />
      <Link className="oe-bag" href={`${BASE}/order`} aria-label={t({ en: `Your order, ${items(c.count)}`, fr: `Votre commande, ${items(c.count)}`, ar: `طلبك، ${items(c.count)}`, da: `الطلبية ديالك، ${items(c.count)}` })}>{t({ en: "Order", fr: "Commande", ar: "الطلب", da: "الطلبية" })} <span key={c.count}>{c.count}</span></Link>
      <MobileMenu links={[{ href: BASE, label: t({ en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" }) }, ...nav]} cta={<Link className="oe-btn" href={`${BASE}/reservations`}>{t({ en: "Book a table", fr: "Réserver une table", ar: "احجز طاولة", da: "حجز طابلة" })}</Link>} />
    </header>
  );
}

export function Footer() {
  const { t } = useI18n();
  return (
    <SiteFooter
      brand={<span dir="ltr">Olive <span style={{ color: "var(--ember)" }}>&amp;</span> Ember</span>}
      tagline={t({
        en: "Mediterranean food cooked over oak. Small plates, whole fish and long evenings by the oven.",
        fr: "Une cuisine méditerranéenne cuite au feu de chêne. Petites assiettes, poissons entiers et longues soirées près du four.",
        ar: "مطبخ متوسطي يُطهى على خشب البلوط. أطباق صغيرة، أسماك كاملة، وسهرات طويلة قرب الفرن.",
        da: "ماكلة متوسطية طايبة على حطب البلوط. طباسل صغار، حوت كامل، وسهرات طويلة حدا الفران.",
      })}
      contact={<>
        {t({ en: "Dinner Tuesday to Sunday from 17:30 · Sunday lunch from 12:00", fr: "Dîner du mardi au dimanche dès 17:30 · Déjeuner le dimanche dès 12:00", ar: "العشاء من الثلاثاء إلى الأحد ابتداءً من 17:30 · غداء الأحد ابتداءً من 12:00", da: "العشا من التلات حتى للحد من 17:30 · الغدا نهار الحد من 12:00" })}<br />
        <bdi>{ADDRESS}</bdi><br /><a href={PHONE.href} dir="ltr">{PHONE.label}</a> · <a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a>
      </>}
      columns={[
        { title: t({ en: "Eat", fr: "Manger", ar: "الطعام", da: "الماكلة" }), links: [
          { href: `${BASE}/menu`, label: t({ en: "Menu & wine", fr: "Carte & vins", ar: "القائمة والنبيذ", da: "المنيو والشراب" }) },
          { href: `${BASE}/order`, label: t({ en: "Order for pickup", fr: "Commander à emporter", ar: "اطلب للاستلام", da: "طلب وجي خوذها" }) },
          { href: `${BASE}/order`, label: t({ en: "Delivery", fr: "Livraison", ar: "التوصيل", da: "التوصيل" }) },
        ] },
        { title: t({ en: "Visit", fr: "Venir", ar: "الزيارة", da: "الزيارة" }), links: [
          { href: `${BASE}/reservations`, label: t({ en: "Reservations", fr: "Réservations", ar: "الحجوزات", da: "الحجز" }) },
          { href: `${BASE}/private-dining`, label: t({ en: "Private dining", fr: "Salle privée", ar: "عشاء خاص", da: "عشا خاص" }) },
          { href: `${BASE}/visit`, label: t({ en: "Hours & directions", fr: "Horaires & accès", ar: "المواعيد والوصول", da: "الأوقات وكيفاش توصل" }) },
        ] },
        { title: t({ en: "About", fr: "À propos", ar: "عن المطعم", da: "علينا" }), links: [
          { href: `${BASE}/about`, label: t({ en: "Our story", fr: "Notre histoire", ar: "قصتنا", da: "الحكاية ديالنا" }) },
          { href: `${BASE}/visit#faq`, label: t({ en: "FAQ", fr: "Questions fréquentes", ar: "الأسئلة الشائعة", da: "الأسئلة" }) },
          { href: `${BASE}/visit#contact`, label: t({ en: "Contact", fr: "Contact", ar: "اتصل بنا", da: "تواصل معانا" }) },
        ] },
      ]}
      legal={[{ href: `${BASE}/privacy`, label: t({ en: "Privacy", fr: "Confidentialité", ar: "الخصوصية", da: "الخصوصية" }) }, { href: `${BASE}/terms`, label: t({ en: "Terms", fr: "Conditions", ar: "الشروط", da: "الشروط" }) }]}
      note="Olive & Ember"
    />
  );
}
