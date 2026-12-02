"use client";
import { useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import type { Tx } from "@/kit/i18n/core";
import { ALLERGENS, BASE, DIETS, DRINKS, MENU, type Diet, type Dish as DishData } from "./data";
import { DietTags, QtyControl, useCart, useItems } from "./ui";

const SHOT: Record<string, Tx> = {
  octopus: { en: "Charred octopus with chickpea purée and preserved lemon", fr: "Poulpe grillé, purée de pois chiches et citron confit", ar: "أخطبوط مشوي مع هريس الحمّص والليمون المخلّل", da: "قرنيط مشوي مع بيري الحمص والحامض المرقد" },
  ribeye: { en: "Sliced dry-aged ribeye with salsa verde and charred leeks", fr: "Entrecôte maturée tranchée, salsa verde et poireaux grillés", ar: "شرائح ريب آي معتّق مع صلصة خضراء وكرّاث مشوي", da: "ريب آي معتّق مقطّع مع صلصة خضرا وبوارو مشوي" },
  flatbread: { en: "Ember flatbread with burrata and blistered tomatoes", fr: "Galette à la braise, burrata et tomates éclatées", ar: "خبز الجمر مع البوراتا والطماطم المحمّصة", da: "خبز الجمر مع البوراتا والمطيشة المحمّرة" },
  dessert: { en: "Olive oil cake with roasted figs and crème fraîche", fr: "Gâteau à l’huile d’olive, figues rôties et crème fraîche", ar: "كعكة زيت الزيتون مع التين المحمّص والقشدة الطازجة", da: "كيكة زيت الزيتون مع الكرموس المشوي والكريمة" },
  fish: { en: "Whole roasted sea bass on an oval platter with charred lemon", fr: "Bar entier rôti sur un plat ovale, citron grillé", ar: "قاروص كامل مشوي على طبق بيضاوي مع ليمون مشوي", da: "قاروص كامل مشوي ف طبسيل بيضاوي مع حامض مشوي" },
};
const SIZE: Record<string, [number, number]> = { fish: [1264, 848] };

/** The dish name with its dietary tags held to the last word, so the tags never wrap onto a line of their own. */
function Dish({ d }: { d: DishData }) {
  const { t } = useI18n();
  const name = t(d.name);
  if (!d.diet.length) return <>{name}</>;
  const cut = name.lastIndexOf(" ") + 1;
  return <>{name.slice(0, cut)}<span className="oe-nowrap">{name.slice(cut)}<DietTags d={d} /></span></>;
}

/** "Contains dairy, gluten." */
function useContains() {
  const { t } = useI18n();
  return (list: string[]) => t({ en: `Contains ${list.join(", ")}.`, fr: `Contient : ${list.join(", ")}.`, ar: `يحتوي على: ${list.join("، ")}.`, da: `فيه: ${list.join("، ")}.` });
}

export function MenuView({ ordering = false }: { ordering?: boolean }) {
  const contains = useContains();
  const { t, money } = useI18n();
  const items = useItems();
  const [diet, setDiet] = useState<Diet[]>([]);
  const c = useCart();
  const ok = (d: { diet: Diet[] }) => diet.every((x) => d.diet.includes(x) || (x === "V" && d.diet.includes("VG")));
  return (
    <div className={ordering ? "oe-menu-wrap" : "oe-menu-wrap oe-menu-full"}>
      <div className="oe-menu-bar">
        <nav aria-label={t({ en: "Menu sections", fr: "Sections de la carte", ar: "أقسام القائمة", da: "الأقسام ديال المنيو" })}>{MENU.map((s) => <a key={s.id} href={`#${s.id}`}>{t(s.cat)}</a>)}{!ordering && <a href="#drinks">{t({ en: "Drinks", fr: "Boissons", ar: "المشروبات", da: "المشروبات" })}</a>}</nav>
        <div className="oe-diet-filter" role="group" aria-label={t({ en: "Dietary filters", fr: "Filtres alimentaires", ar: "تصفية حسب النظام الغذائي", da: "فيلتر حسب الماكلة" })}>
          {(Object.keys(DIETS) as Diet[]).map((k) => <button key={k} type="button" aria-pressed={diet.includes(k)} onClick={() => setDiet((d) => (d.includes(k) ? d.filter((x) => x !== k) : [...d, k]))}>{t(DIETS[k])}</button>)}
        </div>
      </div>
      {MENU.map((s) => {
        const list = s.items.filter(ok);
        const shots = ordering ? [] : s.items.filter((d) => d.img);
        return (
          <section key={s.id} id={s.id} className="oe-cat" aria-labelledby={`oe-cat-${s.id}`}>
            <div className="oe-cat-head">
              <h2 id={`oe-cat-${s.id}`}>{t(s.cat)}</h2>
              {s.note && <p className="oe-script oe-note">{t(s.note)}</p>}
            </div>
            <div className="oe-cat-body">
              {list.length === 0 ? <p className="oe-muted oe-cat-empty">{t({ en: "Nothing in this section matches those filters.", fr: "Rien dans cette section ne correspond à ces filtres.", ar: "لا شيء في هذا القسم يطابق هذه التصفية.", da: "حتى حاجة ف هاد القسم ما كتوافق هاد الفيلتر." })} <button type="button" className="oe-link" onClick={() => setDiet([])}>{t({ en: "Clear them", fr: "Les retirer", ar: "إزالتها", da: "حيّدهم" })}</button></p> : (
                <ul>
                  {list.map((d) => (
                    <li key={d.id}>
                      <div className="oe-dish-row">
                        <span className="oe-dish"><Dish d={d} />{d.popular && <span className="oe-pop">{t({ en: "Most ordered", fr: "Le plus commandé", ar: "الأكثر طلبًا", da: "كيتطلب بزاف" })}</span>}</span>
                        <span className="oe-dots" aria-hidden="true" />
                        <span className="oe-price">${d.price}</span>
                        <QtyControl id={d.id} name={t(d.name)} />
                      </div>
                      <p className="oe-desc">{t(d.desc)}{d.allergens.length > 0 && <small> {contains(d.allergens.map((a) => t(ALLERGENS[a])))}</small>}</p>
                    </li>
                  ))}
                </ul>
              )}
              {shots.length > 0 && (
                <div className="oe-cat-shots" data-n={shots.length}>
                  {shots.map((d) => (
                    <figure key={d.id}>
                      <img src={`/img/olive-ember/${d.img}.webp`} alt={t(SHOT[d.img!] ?? d.name)} width={SIZE[d.img!]?.[0] ?? 1200} height={SIZE[d.img!]?.[1] ?? 1200} loading="lazy" decoding="async" />
                      <figcaption>{t(d.name)}</figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </div>
          </section>
        );
      })}
      {!ordering && (
        <section id="drinks" className="oe-cat" aria-labelledby="oe-cat-drinks">
          <div className="oe-cat-head">
            <h2 id="oe-cat-drinks">{t({ en: "Drinks", fr: "Boissons", ar: "المشروبات", da: "المشروبات" })}</h2>
            <p className="oe-script oe-note">{t({ en: "A short list, mostly Greek and Sicilian.", fr: "Une courte liste, surtout grecque et sicilienne.", ar: "قائمة قصيرة، معظمها يوناني وصقلي.", da: "ليستة قصيرة، أغلبها يونانية وصقلية." })}</p>
          </div>
          <div className="oe-drinks-cols">
            {DRINKS.map((g) => (
              <div key={g.cat.en} className="oe-drinks">
                <h3>{t(g.cat)}</h3>
                <ul>{g.items.map(([n, d, p]) => <li key={t(n)}><div className="oe-dish-row"><span className="oe-dish">{t(n)}</span><span className="oe-dots" aria-hidden="true" /><span className="oe-price">${p}</span></div><p className="oe-desc">{t(d)}</p></li>)}</ul>
              </div>
            ))}
          </div>
          <p className="oe-muted oe-allergy">{t({ en: "Please tell your server about any allergy. Our kitchen handles nuts, sesame and gluten.", fr: "Signalez toute allergie à votre serveur. Notre cuisine travaille les fruits à coque, le sésame et le gluten.", ar: "يُرجى إبلاغ النادل بأي حساسية. يتعامل مطبخنا مع المكسرات والسمسم والغلوتين.", da: "عافاك قول للسرباي إلا عندك شي حساسية. الكوزينة ديالنا كتخدم بالفواكه الجافة والجلجلان والغلوتين." })}</p>
        </section>
      )}
      {!ordering && c.count > 0 && (
        <Link href={`${BASE}/order`} className="oe-float">{t({ en: "Review order", fr: "Voir la commande", ar: "راجع طلبك", da: "شوف الطلبية" })} · {items(c.count)} · {money(c.subtotal)}</Link>
      )}
    </div>
  );
}
