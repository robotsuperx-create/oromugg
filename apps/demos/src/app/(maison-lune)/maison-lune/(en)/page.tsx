import Link from "@/kit/i18n/client";
import type { CSSProperties } from "react";
import type { I18n } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, CATEGORIES, CAT_LABEL, CLOTH, LOOKS, NOTES, PHOTOS, PRODUCTS, RUN, byId, eur, type Photo, type Product } from "../data";
import { I18N } from "../i18n";
import { Garment, ProductCard } from "../ui";
import { Newsletter } from "../Newsletter";

export const generateMetadata = () => pageMeta(I18N, "", {});

const delay = (n: number) => ({ ["--d" as string]: n }) as CSSProperties;

/** A lookbook photograph that is also the way into the product. */
function LookPiece({ p, crop, zoom, photo, className, rise, i }: { p: Product; crop?: string; zoom?: number; photo?: Photo; className: string; rise?: boolean; i: I18n }) {
  return (
    <Link href={`${BASE}/product/${p.slug}`} className={`ml-look-piece ${className}`} data-rise={rise ? "" : undefined} style={rise ? delay(2) : undefined}>
      <span className="ml-frame">
        {photo
          ? <img src={photo.src} alt={i.t(photo.alt)} width={photo.width} height={photo.height} className="ml-garment" loading="lazy" decoding="async" />
          : <Garment p={p} crop={crop} zoom={zoom} />}
      </span>
      <span className="ml-look-tag"><i aria-hidden="true" />{i.t(p.name)}<b>{eur(p.price, i.lang)}</b></span>
    </Link>
  );
}

export default async function Home() {
  const i = await getI18n(I18N);
  const { t, lang, num } = i;
  const price = (n: number) => eur(n, lang);
  const date = (s: string) => new Date(`${s}T12:00:00`).toLocaleDateString({ en: "en-GB", fr: "fr-FR", ar: "ar-u-nu-latn", da: "ar-MA-u-nu-latn" }[lang], { day: "numeric", month: "short" });
  const newIn = PRODUCTS.filter((p) => p.isNew).concat(PRODUCTS.filter((p) => !p.isNew)).slice(0, 4);
  const edit = ["p1", "p2", "p7", "p4"].map(byId);
  const ledger = [...PRODUCTS].sort((a, b) => a.left - b.left);
  const leftTotal = PRODUCTS.reduce((a, p) => a + p.left, 0);
  // Category covers use pieces that the lookbook and the grid above do not lead with.
  const covers: Record<string, string> = { Shirts: "p6", Dresses: "p5", Trousers: "p3", Outerwear: "p4" };
  const of = (n: number) => t({ en: `of ${n}`, fr: `sur ${n}`, ar: `من ${n}`, da: `من ${n}` });
  const clothFigs = (
    <>
      <figure className="ml-cloth-main" data-rise="">
        <img src={PHOTOS.cloth.src} alt={t(PHOTOS.cloth.alt)} width={PHOTOS.cloth.width} height={PHOTOS.cloth.height} loading="lazy" decoding="async" />
        <figcaption>{t({ en: "This season on the shelf by the window: merino, tropical wool and two weights of linen.", fr: "Cette saison, sur l’étagère près de la fenêtre : mérinos, laine tropicale et deux grammages de lin.", ar: "هذا الموسم على الرف قرب النافذة: ميرينو، وصوف استوائي، ووزنان من الكتان.", da: "هاد الموسم فوق الرف حدا السرجم: ميرينو، صوف خفيف، وجوج أوزان ديال الكتان." })}</figcaption>
      </figure>
      <figure className="ml-cloth-detail" data-rise="" style={delay(2)}>
        <img src={PHOTOS.cuff.src} alt={t(PHOTOS.cuff.alt)} width={PHOTOS.cuff.width} height={PHOTOS.cuff.height} loading="lazy" decoding="async" />
        <figcaption>{t({ en: "Buttons go on last, by hand.", fr: "Les boutons viennent en dernier, à la main.", ar: "تُخاط الأزرار في النهاية، يدويًا.", da: "السدادات كيتخيطو فاللخر، باليد." })}</figcaption>
      </figure>
    </>
  );

  return (
    <>
      {/* 1. Editorial opening: the type runs over the photograph. */}
      <section className="ml-hero" aria-labelledby="ml-h1">
        <p className="ml-eyebrow ml-hero-eyebrow"><span>{t({ en: "Collection 04", fr: "Collection 04", ar: "المجموعة 04", da: "المجموعة 04" })}</span><span>{t({ en: "Autumn edit", fr: "Sélection d’automne", ar: "تشكيلة الخريف", da: "تشكيلة الخريف" })}</span><span>{t({ en: "Cut in Lisbon", fr: "Coupé à Lisbonne", ar: "مقصوصة في لشبونة", da: "مقصوصة فلشبونة" })}</span></p>
        <h1 id="ml-h1" className="ml-hero-title">
          {t({
            en: <><span>Clothes that</span><span><em>outlast</em></span><span>the season.</span></>,
            fr: <><span>Des vêtements qui</span><span><em>survivent</em></span><span>à la saison.</span></>,
            ar: <><span>ملابس</span><span><em>تتجاوز</em></span><span>الموسم.</span></>,
            da: <><span>حوايج</span><span><em>كيعيشو كثر</em></span><span>من الموسم.</span></>,
          })}
        </h1>
        <figure className="ml-hero-fig">
          <img src="/img/maison-lune/hero.webp" alt={t({ en: "Folded linen shirts and a wool coat on a rush-seat chair in the Maison Lune atelier", fr: "Des chemises en lin pliées et un manteau en laine sur une chaise paillée dans l’atelier Maison Lune", ar: "قمصان كتان مطوية ومعطف صوف على كرسي من القش في مشغل Maison Lune", da: "قمايج ديال الكتان مطويين وكبوط ديال الصوف فوق كرسي ديال الحلفة فالأتولي ديال Maison Lune" })} width={1680} height={944} fetchPriority="high" />
          <figcaption><b>N° 04</b><span>{t({ en: "Washed linen, fine merino and the double-faced coat, on the cutting-room chair at Rua da Rosa.", fr: "Lin lavé, mérinos fin et manteau double face, sur la chaise de la salle de coupe, rua da Rosa.", ar: "كتان مغسول، وميرينو رقيق، والمعطف ذو الوجهين، على كرسي غرفة القصّ في Rua da Rosa.", da: "كتان مغسول، ميرينو رقيق، والكبوط ديال جوج وجوه، فوق الكرسي ديال بيت التفصال ف Rua da Rosa." })}</span></figcaption>
        </figure>
        <div className="ml-hero-copy">
          <p>{t({ en: "Linen and merino, cut in Lisbon in runs of two hundred. When a piece is gone, it is gone.", fr: "Lin et mérinos, coupés à Lisbonne en séries de deux cents. Quand une pièce n’est plus là, elle n’est plus là.", ar: "كتان وميرينو، يُقصّان في لشبونة بدفعات من مئتي قطعة. وحين تنفد القطعة، فقد نفدت.", da: "كتان وميرينو، كيتقصو فلشبونة بدفعات ديال ميتين. ملي كتسالي شي حويجة، راها سالات." })}</p>
          <div className="ml-hero-cta">
            <Link href={`${BASE}/shop`} className="ml-btn">{t({ en: "Shop the edit", fr: "Voir la sélection", ar: "تسوّق التشكيلة", da: "شوف التشكيلة" })}</Link>
            <Link href={`${BASE}/about`} className="ml-more">{t({ en: "The atelier", fr: "L’atelier", ar: "المشغل", da: "الأتولي" })}</Link>
          </div>
        </div>
        <nav className="ml-hero-index" aria-label={t({ en: "In this edit", fr: "Dans cette sélection", ar: "في هذه التشكيلة", da: "فهاد التشكيلة" })}>
          <p className="ml-eyebrow">{t({ en: "In this edit", fr: "Dans cette sélection", ar: "في هذه التشكيلة", da: "فهاد التشكيلة" })}</p>
          <ol>
            {edit.map((p, n) => (
              <li key={p.id}>
                <Link href={`${BASE}/product/${p.slug}`}>
                  <span className="ml-n">{String(n + 1).padStart(2, "0")}</span>
                  <span className="ml-hero-index-name">{t(p.name)}</span>
                  <span className="ml-hero-index-cloth">{t(p.cloth)}</span>
                  <span className="ml-num">{price(p.price)}</span>
                </Link>
              </li>
            ))}
          </ol>
        </nav>
      </section>

      <ul className="ml-promises" aria-label={t({ en: "How we work", fr: "Notre façon de travailler", ar: "طريقة عملنا", da: "كيفاش كنخدمو" })}>
        <li><b>{t({ en: "Cut in Lisbon", fr: "Coupé à Lisbonne", ar: "مقصوص في لشبونة", da: "مقصوص فلشبونة" })}</b><span>{t({ en: "Eleven people, one workshop on Rua da Rosa", fr: "Onze personnes, un atelier rua da Rosa", ar: "أحد عشر شخصًا، ومشغل واحد في Rua da Rosa", da: "حداش واحد، وأتولي واحد ف Rua da Rosa" })}</span></li>
        <li><b>{t({ en: "Runs of two hundred", fr: "Des séries de deux cents", ar: "دفعات من مئتي قطعة", da: "دفعات ديال ميتين" })}</b><span>{t({ en: "No restock, no sale, nothing left over", fr: "Pas de réassort, pas de soldes, rien en trop", ar: "لا إعادة تخزين، ولا تخفيضات، ولا فائض", da: "ما كاين لا تعاود، لا صولد، لا شي حاجة باقية" })}</span></li>
        <li><b>{t({ en: `Free shipping over ${price(200)}`, fr: `Livraison offerte dès ${price(200)}`, ar: `شحن مجاني فوق ${price(200)}`, da: `التوصيل فابور من فوق ${price(200)}` })}</b><span>{t({ en: "3 to 5 working days, 30 days to return", fr: "3 à 5 jours ouvrés, 30 jours pour retourner", ar: "من 3 إلى 5 أيام عمل، و30 يومًا للإرجاع", da: "من 3 حتى ل 5 أيام ديال الخدمة، و30 يوم باش ترجع" })}</span></li>
        <li><b>{t({ en: "Mended for life", fr: "Réparé à vie", ar: "إصلاح مدى الحياة", da: "الترقاع طول العمر" })}</b><span>{t({ en: "Send it back and we repair it, free", fr: "Renvoyez-le, nous le réparons gratuitement", ar: "أعِده إلينا ونصلحه مجانًا", da: "رجعها لينا ونصلحوها فابور" })}</span></li>
      </ul>

      {/* 2. Lookbook: three pairings, each laid out differently. */}
      <section className="ml-looks" aria-labelledby="ml-looks-h">
        <header className="ml-looks-head" data-rise="">
          <p className="ml-eyebrow">{t({ en: "Lookbook · Collection 04", fr: "Lookbook · Collection 04", ar: "دفتر الإطلالات · المجموعة 04", da: "اللوكبوك · المجموعة 04" })}</p>
          <h2 id="ml-looks-h">{t({ en: <>Three ways<br />into <em>autumn.</em></>, fr: <>Trois façons<br />d’entrer dans <em>l’automne.</em></>, ar: <>ثلاث طرق<br />لاستقبال <em>الخريف.</em></>, da: <>تلاتة د الطرق<br />باش تدخل <em>للخريف.</em></> })}</h2>
          <p>{t({ en: "Eight pieces, cut to be worn together. Each look below is two of them, photographed in the streets around the atelier.", fr: "Huit pièces, coupées pour être portées ensemble. Chaque look ci-dessous en réunit deux, photographiées dans les rues autour de l’atelier.", ar: "ثماني قطع، مقصوصة لتُلبس معًا. كل إطلالة أدناه تجمع اثنتين منها، صُوّرتا في الشوارع المحيطة بالمشغل.", da: "تمنية د الحوايج، مقصوصين باش يتلبسو مع بعضياتهم. كل لوك لتحت فيه جوج منهم، متصورين فالزناقي اللي داير بالأتولي." })}</p>
        </header>
        {LOOKS.map((look, n) => {
          const a = byId(look.main);
          const b = byId(look.second);
          // The smaller frame of each look is a close crop, so no photograph is shown the same way twice.
          const second = [{ crop: "50% 24%", zoom: 1.5 }, { crop: "50% 20%", zoom: 2.1 }, { crop: "50% 55%", zoom: 1.45 }][n];
          return (
            <article key={look.n} className={`ml-look ml-look-${look.n}`} aria-labelledby={`ml-look-${look.n}`}>
              <LookPiece p={a} photo={look.photo} className="ml-look-main" i={i} />
              <LookPiece p={b} crop={second.crop} zoom={second.zoom} className="ml-look-second" rise i={i} />
              <div className="ml-look-copy" data-rise="">
                <p className="ml-look-n" aria-hidden="true">{look.n}</p>
                <p className="ml-eyebrow">{t({ en: `Look ${look.n}`, fr: `Look ${look.n}`, ar: `الإطلالة ${look.n}`, da: `اللوك ${look.n}` })}</p>
                <h3 id={`ml-look-${look.n}`}>{t(look.title)}</h3>
                <p>{t(look.note)}</p>
                {look.place && <p className="ml-look-place">{t(look.place)}</p>}
                <ul>
                  {[a, b].map((p) => (
                    <li key={p.id}><Link href={`${BASE}/product/${p.slug}`}>{t(p.name)}</Link><span className="ml-num">{price(p.price)}</span></li>
                  ))}
                  <li className="ml-look-sum"><span>{t({ en: "Both pieces", fr: "Les deux pièces", ar: "القطعتان معًا", da: "بجوج الحوايج" })}</span><span className="ml-num">{price(a.price + b.price)}</span></li>
                </ul>
              </div>
            </article>
          );
        })}
      </section>

      {/* 3. The shelf. */}
      <section className="ml-section ml-shelf" aria-labelledby="ml-new-h">
        <div className="ml-section-head">
          <div>
            <p className="ml-eyebrow">{t({ en: "The shelf", fr: "En rayon", ar: "الرف", da: "الرف" })}</p>
            <h2 id="ml-new-h">{t({ en: "New this season", fr: "Nouveautés de la saison", ar: "جديد هذا الموسم", da: "الجديد ديال هاد الموسم" })}</h2>
          </div>
          <Link href={`${BASE}/shop`} className="ml-more">{t({ en: `View all ${PRODUCTS.length} pieces`, fr: `Voir les ${PRODUCTS.length} pièces`, ar: `عرض القطع الـ${PRODUCTS.length} كلها`, da: `شوف ${PRODUCTS.length} الحوايج كاملين` })}</Link>
        </div>
        <div className="ml-grid">{newIn.map((p, n) => <ProductCard key={p.id} p={p} rise={n} />)}</div>
      </section>

      {/* 4. The run: what is left of each style, counted. */}
      <section className="ml-run" aria-labelledby="ml-run-h">
        <div className="ml-run-head">
          <p className="ml-eyebrow">{t({ en: "The run", fr: "La série", ar: "الدفعة", da: "الدفعة" })}</p>
          <h2 id="ml-run-h">{t({ en: <>Two hundred pieces.<br /><em>Then we stop.</em></>, fr: <>Deux cents pièces.<br /><em>Puis on s’arrête.</em></>, ar: <>مئتا قطعة.<br /><em>ثم نتوقف.</em></>, da: <>ميتين حويجة.<br /><em>ومن بعد كنحبسو.</em></> })}</h2>
          <p>{t({ en: `Every style is cut once, in a single run of ${RUN}, by the eleven people in our workshop on Rua da Rosa. This is what is left of Collection 04, counted each morning before the door opens.`, fr: `Chaque modèle est coupé une seule fois, en une série de ${RUN}, par les onze personnes de notre atelier rua da Rosa. Voici ce qu’il reste de la Collection 04, compté chaque matin avant l’ouverture.`, ar: `يُقصّ كل تصميم مرة واحدة، في دفعة واحدة من ${RUN} قطعة، على أيدي الأشخاص الأحد عشر في مشغلنا بـRua da Rosa. هذا ما تبقى من المجموعة 04، نعدّه كل صباح قبل فتح الباب.`, da: `كل موديل كيتقص مرة وحدة، فدفعة وحدة ديال ${RUN}، على يد الحداش واحد اللي فالأتولي ديالنا ف Rua da Rosa. هادا هو اللي بقا من المجموعة 04، كنحسبوه كل صباح قبل ما نحلو الباب.` })}</p>
          <Link href={`${BASE}/about`} className="ml-more">{t({ en: "How we make our clothes", fr: "Comment nous fabriquons nos vêtements", ar: "كيف نصنع ملابسنا", da: "كيفاش كنصاوبو الحوايج ديالنا" })}</Link>
        </div>
        <div className="ml-run-ledger" data-rise="">
          <table>
            <caption className="ml-sr">{t({ en: `Pieces left from each style’s run of ${RUN}`, fr: `Pièces restantes de chaque série de ${RUN}`, ar: `القطع المتبقية من كل دفعة من ${RUN}`, da: `الحوايج اللي بقاو من كل دفعة ديال ${RUN}` })}</caption>
            <thead>
              <tr><th scope="col">N°</th><th scope="col">{t({ en: "Style", fr: "Modèle", ar: "التصميم", da: "الموديل" })}</th><th scope="col" className="ml-run-cut">{t({ en: "Cut", fr: "Coupe", ar: "القصّ", da: "التقصاص" })}</th><th scope="col" className="ml-run-bar-h">{t({ en: "Sold", fr: "Vendu", ar: "المبيع", da: "اللي تباع" })}</th><th scope="col" className="ml-run-left">{t({ en: "Left", fr: "Restant", ar: "المتبقي", da: "اللي بقا" })}</th></tr>
            </thead>
            <tbody>
              {ledger.map((p, n) => (
                <tr key={p.id} data-low={p.left <= 40 || undefined} style={delay(n)}>
                  <td className="ml-n">{p.id.slice(1).padStart(2, "0")}</td>
                  <th scope="row"><Link href={`${BASE}/product/${p.slug}`}>{t(p.name)}</Link>{p.soldOut?.length ? <small>{t({ en: `${p.soldOut.join(", ")} gone`, fr: `${p.soldOut.join(", ")} épuisé`, ar: `نفد ${p.soldOut.join("، ")}`, da: `${p.soldOut.join("، ")} سالا` })}</small> : null}</th>
                  <td className="ml-run-cut">{date(p.cut)}</td>
                  <td className="ml-run-bar"><span className="ml-runbar" style={{ ["--sold" as string]: `${((RUN - p.left) / RUN) * 100}%` } as CSSProperties} role="img" aria-label={t({ en: `${RUN - p.left} of ${RUN} sold`, fr: `${RUN - p.left} sur ${RUN} vendues`, ar: `بيعت ${RUN - p.left} من ${RUN}`, da: `تباعو ${RUN - p.left} من ${RUN}` })}><i /></span></td>
                  <td className="ml-run-left"><b>{p.left}</b><span> {of(RUN)}</span></td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr><td colSpan={5}>{t({ en: `${PRODUCTS.length} styles · ${num(PRODUCTS.length * RUN)} pieces cut · ${leftTotal} left`, fr: `${PRODUCTS.length} modèles · ${num(PRODUCTS.length * RUN)} pièces coupées · ${leftTotal} restantes`, ar: `${PRODUCTS.length} تصاميم · ${num(PRODUCTS.length * RUN)} قطعة مقصوصة · ${leftTotal} متبقية`, da: `${PRODUCTS.length} موديلات · ${num(PRODUCTS.length * RUN)} حويجة مقصوصة · ${leftTotal} باقيين` })}</td></tr>
            </tfoot>
          </table>
        </div>
        <ol className="ml-run-after" aria-label={t({ en: "When a run sells out", fr: "Quand une série est épuisée", ar: "حين تنفد دفعة", da: "ملي كتسالي شي دفعة" })}>
          <li data-rise="" style={delay(0)}><h3>{t({ en: "No second run", fr: "Pas de deuxième série", ar: "لا دفعة ثانية", da: "ما كايناش دفعة تانية" })}</h3><p>{t({ en: "The pattern goes into the archive drawer with a swatch and the cutting notes. The next collection starts from a blank table.", fr: "Le patron rejoint le tiroir des archives avec un échantillon et les notes de coupe. La collection suivante repart d’une table vide.", ar: "يدخل النموذج إلى درج الأرشيف مع عيّنة من القماش وملاحظات القصّ. وتبدأ المجموعة التالية من طاولة فارغة.", da: "الباطرون كيدخل للمجر ديال الأرشيف مع طرف ديال الثوب والملاحظات ديال التقصاص. والمجموعة الجاية كتبدا من طابلة خاوية." })}</p></li>
          <li data-rise="" style={delay(1)}><h3>{t({ en: "No sale", fr: "Pas de soldes", ar: "لا تخفيضات", da: "ما كاينش الصولد" })}</h3><p>{t({ en: "Nothing is marked down in January because nothing is left over. The price on the first day is the price on the last.", fr: "Rien n’est démarqué en janvier, puisque rien ne reste. Le prix du premier jour est celui du dernier.", ar: "لا يُخفَّض شيء في يناير لأنه لا يبقى شيء. السعر في اليوم الأول هو السعر في اليوم الأخير.", da: "حتى حاجة ما كتنقص فيناير حيت ما كيبقى والو. الثمن ديال النهار اللول هو الثمن ديال النهار اللخر." })}</p></li>
          <li data-rise="" style={delay(2)}><h3>{t({ en: "One way back", fr: "Un seul retour possible", ar: "طريق واحد للعودة", da: "طريق وحدة باش ترجع" })}</h3><p>{t({ en: <>Returned pieces go back on the shelf. <Link href={`${BASE}/contact`}>Leave us your size</Link> and we write to you before anyone else.</>, fr: <>Les pièces retournées reviennent en rayon. <Link href={`${BASE}/contact`}>Laissez-nous votre taille</Link> et nous vous écrivons avant tout le monde.</>, ar: <>القطع المُرجَعة تعود إلى الرف. <Link href={`${BASE}/contact`}>اترك لنا مقاسك</Link> وسنراسلك قبل الجميع.</>, da: <>الحوايج اللي كيترجعو كيرجعو للرف. <Link href={`${BASE}/contact`}>خلي لينا القياس ديالك</Link> وغادي نكتبو ليك قبل الناس كاملين.</> })}</p></li>
        </ol>
      </section>

      {/* 5. Categories as a typographic index. */}
      <section className="ml-index" aria-labelledby="ml-index-h">
        <h2 id="ml-index-h" className="ml-eyebrow">{t({ en: "Shop by category", fr: "Par catégorie", ar: "تسوّق حسب الفئة", da: "شوف على حساب الصنف" })}</h2>
        <ul className="ml-index-list" data-rise="">
          {CATEGORIES.map((c, n) => {
            const k = PRODUCTS.filter((p) => p.cat === c.cat).length;
            return (
              <li key={c.slug}>
                <Link href={`${BASE}/shop/${c.slug}`}>
                  <span className="ml-n">{String(n + 1).padStart(2, "0")}</span>
                  <span className="ml-index-name">{t(CAT_LABEL[c.cat])}</span>
                  <span className="ml-index-line">{t(c.line)}</span>
                  <span className="ml-index-count">{t({ en: `${k} styles`, fr: `${k} modèles`, ar: k === 2 ? "تصميمان" : `${k} تصاميم`, da: `${k} موديلات` })}</span>
                  <span className="ml-index-img"><Garment p={byId(covers[c.cat])} alt="" /></span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* 6. The cloth, as facts. */}
      <section className="ml-cloth" aria-labelledby="ml-cloth-h">
        <div className="ml-cloth-figs">{clothFigs}</div>
        <div className="ml-cloth-copy">
          <p className="ml-eyebrow">{t({ en: "The cloth", fr: "Le tissu", ar: "القماش", da: "الثوب" })}</p>
          <h2 id="ml-cloth-h">{t({ en: <>Four fibres.<br />Every mill <em>named.</em></>, fr: <>Quatre fibres.<br />Chaque filature <em>nommée.</em></>, ar: <>أربعة ألياف.<br />وكل مصنع <em>باسمه.</em></>, da: <>ربعة د الخيوط.<br />وكل معمل <em>بسميتو.</em></> })}</h2>
          <p className="ml-cloth-lede">{t({ en: "We buy exactly what one run needs, from weavers we visit. The furthest loom is 340 kilometres from the atelier door.", fr: "Nous achetons exactement ce qu’une série demande, à des tisserands que nous visitons. Le métier le plus éloigné est à 340 kilomètres de la porte de l’atelier.", ar: "نشتري بالضبط ما تحتاجه دفعة واحدة، من نسّاجين نزورهم. أبعد نَول على بعد 340 كيلومترًا من باب المشغل.", da: "كنشريو غير داكشي اللي خاص الدفعة، من دراري ديال النسيج اللي كنزوروهم. أبعد مرمة بعيدة ب 340 كيلومتر على الباب ديال الأتولي." })}</p>
          <dl className="ml-spec">
            {CLOTH.map((c, n) => (
              <div key={c.fibre.en} data-rise="" style={delay(n)}>
                <dt>{t(c.fibre)}</dt>
                <dd className="ml-spec-w">{t(c.weight)}</dd>
                <dd className="ml-spec-from">{t(c.from)}</dd>
                <dd className="ml-spec-in">{t(c.in)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 7. Care and repair, with the ticket that travels with a piece. */}
      <section className="ml-repair" aria-labelledby="ml-repair-h">
        <div className="ml-repair-copy">
          <p className="ml-eyebrow">{t({ en: "Care and repair", fr: "Entretien et réparation", ar: "العناية والإصلاح", da: "العناية والترقاع" })}</p>
          <h2 id="ml-repair-h">{t({ en: <>Mended <em>for life.</em><br />No charge.</>, fr: <>Réparé <em>à vie.</em><br />Gratuitement.</>, ar: <>إصلاح <em>مدى الحياة.</em><br />بلا مقابل.</>, da: <>الترقاع <em>طول العمر.</em><br />فابور.</> })}</h2>
          <p>{t({ en: "Send any Maison Lune piece back, at any age. A seam that opened, a button that left, a hem that dropped, a moth that found the merino: we fix it at the bench where it was made.", fr: "Renvoyez n’importe quelle pièce Maison Lune, quel que soit son âge. Une couture ouverte, un bouton parti, un ourlet tombé, une mite dans le mérinos : nous la réparons sur l’établi où elle est née.", ar: "أعِد أي قطعة من Maison Lune، مهما كان عمرها. درز انفتح، أو زر سقط، أو طرف تدلّى، أو عثّة وجدت طريقها إلى الميرينو: نصلحها على الطاولة التي صُنعت عليها.", da: "رجع أي حويجة ديال Maison Lune، كيفما كان العمر ديالها. خياطة تحلات، سدادة طاحت، طرف تهبط، ولا سوسة لقات الميرينو: كنصلحوها فالطابلة اللي تصاوبات فيها." })}</p>
          <ol className="ml-repair-steps">
            <li><b>{t({ en: "Write to us", fr: "Écrivez-nous", ar: "راسلنا", da: "كتب لينا" })}</b><span>{t({ en: "A photograph and a line about what happened.", fr: "Une photo et une ligne sur ce qui s’est passé.", ar: "صورة وسطر عمّا حدث.", da: "تصويرة وسطر على شنو وقع." })}</span></li>
            <li><b>{t({ en: "We send a label", fr: "Nous envoyons une étiquette", ar: "نرسل ملصقًا", da: "كنصيفطو إتيكيت" })}</b><span>{t({ en: "Prepaid, from anywhere we ship.", fr: "Prépayée, depuis partout où nous livrons.", ar: "مدفوع مسبقًا، من أي مكان نشحن إليه.", da: "مخلصة من قبل، من أي بلاصة كنوصلو ليها." })}</span></li>
            <li><b>{t({ en: "It goes to the bench", fr: "Elle passe à l’établi", ar: "تذهب إلى الطاولة", da: "كتمشي للطابلة" })}</b><span>{t({ en: "The same hands that sewed it mend it.", fr: "Les mains qui l’ont cousue la réparent.", ar: "الأيدي نفسها التي خاطتها تصلحها.", da: "نفس اليدين اللي خيطوها كيصلحوها." })}</span></li>
            <li><b>{t({ en: "Back in ten days", fr: "De retour en dix jours", ar: "تعود في عشرة أيام", da: "كترجع ف عشرة د الأيام" })}</b><span>{t({ en: "Pressed, with a note of what was done.", fr: "Repassée, avec une note de ce qui a été fait.", ar: "مكويّة، مع ملاحظة بما أُنجز.", da: "محدّدة، ومعاها ورقة فيها شنو تدار." })}</span></li>
          </ol>
          <div className="ml-hero-cta">
            <Link href={`${BASE}/contact`} className="ml-btn">{t({ en: "Start a repair", fr: "Demander une réparation", ar: "ابدأ إصلاحًا", da: "بدا الترقاع" })}</Link>
            <Link href={`${BASE}/help#care`} className="ml-btn ml-btn-ghost">{t({ en: "Care guide", fr: "Guide d’entretien", ar: "دليل العناية", da: "دليل العناية" })}</Link>
          </div>
        </div>
        <div className="ml-repair-side">
          <figure className="ml-repair-fig" data-rise="">
            <img src={PHOTOS.atelier.src} alt={t(PHOTOS.atelier.alt)} width={PHOTOS.atelier.width} height={PHOTOS.atelier.height} loading="lazy" decoding="async" />
            <figcaption>{t({ en: "The bench by the window. Repairs are sewn on the machine that made the run.", fr: "L’établi près de la fenêtre. Les réparations sont cousues sur la machine qui a fait la série.", ar: "الطاولة قرب النافذة. تُخاط الإصلاحات على الآلة نفسها التي صنعت الدفعة.", da: "الطابلة حدا السرجم. الترقاع كيتخيط فنفس الماشينة اللي صاوبات الدفعة." })}</figcaption>
          </figure>
          <div className="ml-ticket" data-rise="" style={delay(2)} role="img" aria-label={t({ en: "A Maison Lune repair ticket: quilted liner jacket, torn pocket corner, mended and returned in ten days at no charge", fr: "Un ticket de réparation Maison Lune : veste matelassée, coin de poche déchiré, réparée et rendue en dix jours sans frais", ar: "بطاقة إصلاح من Maison Lune: سترة مبطّنة مُضرَّبة، زاوية جيب ممزقة، أُصلحت وأُعيدت في عشرة أيام دون مقابل", da: "ورقة ديال الترقاع من Maison Lune: جاكيطة مضرّبة، الركنة ديال الجيب مقطوعة، تصلحات ورجعات ف عشرة د الأيام فابور" })}>
          <div className="ml-ticket-main" aria-hidden="true">
            <p className="ml-ticket-head"><span>Maison Lune</span><span>{t({ en: "Repair ticket", fr: "Ticket de réparation", ar: "بطاقة إصلاح", da: "ورقة الترقاع" })}</span></p>
            <p className="ml-ticket-no">N° 0412</p>
            <dl>
              <div><dt>{t({ en: "Piece", fr: "Pièce", ar: "القطعة", da: "الحويجة" })}</dt><dd>{t({ en: "Quilted liner jacket, Olive, M", fr: "Veste doublure matelassée, Olive, M", ar: "سترة مبطّنة مُضرَّبة، زيتوني، M", da: "جاكيطة مضرّبة خفيفة، زيتوني، M" })}</dd></div>
              <div><dt>{t({ en: "From the run of", fr: "De la série", ar: "من دفعة", da: "من الدفعة ديال" })}</dt><dd>{t({ en: "Collection 04, piece 117 of 200", fr: "Collection 04, pièce 117 sur 200", ar: "المجموعة 04، القطعة 117 من 200", da: "المجموعة 04، الحويجة 117 من 200" })}</dd></div>
              <div><dt>{t({ en: "What happened", fr: "Ce qui s’est passé", ar: "ما حدث", da: "شنو وقع" })}</dt><dd>{t({ en: "Left pocket caught on a door handle", fr: "Poche gauche accrochée à une poignée de porte", ar: "علق الجيب الأيسر بمقبض باب", da: "الجيب اليسري تشد فالمقبض ديال الباب" })}</dd></div>
              <div><dt>{t({ en: "At the bench", fr: "À l’établi", ar: "على الطاولة", da: "فالطابلة" })}</dt><dd>{t({ en: "Corner re-stitched by hand, bar-tacked, pressed", fr: "Coin recousu à la main, renforcé d’un point d’arrêt, repassé", ar: "أُعيدت خياطة الزاوية يدويًا، وقُوّيت بغرزة تثبيت، وكُويت", da: "الركنة تعاودات تخياطت باليد، تقوات بغرزة، وتحدّدات" })}</dd></div>
            </dl>
            <span className="ml-frame ml-ticket-photo"><Garment p={byId("p8")} crop="34% 68%" zoom={2.6} alt="" /></span>
          </div>
          <div className="ml-ticket-stub" aria-hidden="true">
            <p><span>{t({ en: "In", fr: "Entrée", ar: "دخول", da: "دخلات" })}</span><b>{t({ en: "Mon 2 Nov", fr: "lun. 2 nov.", ar: "الاثنين 2 نونبر", da: "الاثنين 2 نونبر" })}</b></p>
            <p><span>{t({ en: "Out", fr: "Sortie", ar: "خروج", da: "خرجات" })}</span><b>{t({ en: "Thu 12 Nov", fr: "jeu. 12 nov.", ar: "الخميس 12 نونبر", da: "الخميس 12 نونبر" })}</b></p>
            <p><span>{t({ en: "Days", fr: "Jours", ar: "الأيام", da: "الأيام" })}</span><b>10</b></p>
              <p><span>{t({ en: "Charge", fr: "Coût", ar: "التكلفة", da: "الثمن" })}</span><b>{price(0)}</b></p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Notes from the atelier. */}
      <section className="ml-notes" aria-labelledby="ml-notes-h">
        <div className="ml-section-head">
          <div>
            <p className="ml-eyebrow">{t({ en: "Notes from the atelier", fr: "Notes de l’atelier", ar: "ملاحظات من المشغل", da: "ملاحظات من الأتولي" })}</p>
            <h2 id="ml-notes-h">{t({ en: "Things we tell people at the counter", fr: "Ce que nous disons au comptoir", ar: "ما نقوله للناس عند المنضدة", da: "داكشي اللي كنقولو للناس فالكونطوار" })}</h2>
          </div>
        </div>
        <div className="ml-notes-grid">
          {NOTES.map((n, k) => (
            <article key={n.n} data-rise="" style={delay(k)}>
              <p className="ml-note-n">{t({ en: `Note ${n.n}`, fr: `Note ${n.n}`, ar: `ملاحظة ${n.n}`, da: `ملاحظة ${n.n}` })}</p>
              <h3>{t(n.title)}</h3>
              <p>{t(n.body)}</p>
              <Link href={`${BASE}${n.href}`} className="ml-more">{t(n.more)}</Link>
            </article>
          ))}
        </div>
      </section>

      <Newsletter />
    </>
  );
}
