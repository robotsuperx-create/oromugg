import Link from "@/kit/i18n/client";
import { ltr } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { AGENTS, AREAS, BASE, DEAL, DESK, FIRM, TALK, HOMES, PER_FLOOR, PHOTOS, WHY, agentById, costText, daysTx, floorArea, homeBySlug, minTx, money, monthlyCost, pct, perFloor, priorityLabel } from "../data";
import { I18N } from "../i18n";
import { AgentTile, Arrow, HomeTile, SectionHead } from "../ui";
import { QuickSearch } from "../QuickSearch";
import { Comparator } from "../Comparator";
import { Budget } from "../Budget";
import { FeeCase, Ledger } from "../parts";

export const generateMetadata = () => pageMeta(I18N, "", {});

/** The worked example for the fee: a sale at the Elm Park median. */
const EXAMPLE = 760_000;

export default async function Home() {
  const { t, lang, rtl } = await getI18n(I18N);
  const usd = (n: number) => money(n, undefined, lang);
  const fresh = [...HOMES].sort((a, b) => a.days - b.days).slice(0, 4);
  const newThisWeek = HOMES.filter((h) => h.days <= 7).length;
  const cover = homeBySlug("penthouse-with-wraparound-terrace")!;
  const pick = homeBySlug("brick-loft-above-the-canal")!;
  const cost = monthlyCost(pick);
  const pickAgent = agentById(pick.agent);
  const quarter = AREAS.find((a) => a.name === pick.area)!;
  const N = HOMES.length;
  const sep = rtl ? "، " : ", ";
  const tel = <a href="tel:+13125550100" dir="ltr">(312) 555-0100</a>;

  return (
    <>
      {/* Hero: a poster. Type on paper, one photograph in a strict rectangle, the search as an instrument. */}
      <section className="ng-hero" aria-labelledby="ng-h1">
        <div className="ng-hero-meta">
          <p><span className="ng-sq" aria-hidden="true" />{t({ en: "Northgate Realty · Four neighbourhoods, one map", fr: "Northgate Realty · Quatre quartiers, une carte", ar: "Northgate Realty · أربعة أحياء، خريطة واحدة", da: "Northgate Realty · ربعة د الحومات، خريطة وحدة" })}</p>
          <p className="ng-hero-count">{t({ en: `${N} homes listed · ${newThisWeek} new this week`, fr: `${N} biens en ligne · ${newThisWeek} nouveaux cette semaine`, ar: `${N} منازل معروضة · ${newThisWeek} جديدة هذا الأسبوع`, da: `${N} ديال الديور معروضين · ${newThisWeek} جداد هاد السيمانة` })}</p>
        </div>
        <h1 id="ng-h1">{t({
          en: <>Find the street <span>before the house<i aria-hidden="true">.</i></span></>,
          fr: <>Trouvez la rue <span>avant la maison<i aria-hidden="true">.</i></span></>,
          ar: <>اختر الشارع <span>قبل المنزل<i aria-hidden="true">.</i></span></>,
          da: <>لقا الزنقة <span>قبل الدار<i aria-hidden="true">.</i></span></>,
        })}</h1>
        <div className="ng-hero-grid">
          <div className="ng-hero-side">
            <p className="ng-lead">{t({ en: "Tell us what matters: a garden, a short commute, a street with some history. We rank every Northgate listing against it and publish the numbers behind each one.", fr: "Dites-nous ce qui compte : un jardin, un trajet court, une rue chargée d’histoire. Nous classons chaque annonce de Northgate selon vos critères et publions les chiffres derrière chacune.", ar: "أخبرنا بما يهمّك: حديقة، أو تنقّل قصير، أو شارع له تاريخ. نرتّب كل عروض Northgate وفقًا لذلك، وننشر الأرقام التي تقف وراء كل عرض.", da: "قول لينا شنو اللي مهم عندك: جردة، طريق قصيرة للخدمة، ولا زنقة فيها التاريخ. كنرتبو كاع الإعلانات ديال Northgate على حساب داكشي، وكنَنشرو الأرقام اللي ورا كل وحدة." })}</p>
            <QuickSearch />
          </div>
          <figure className="ng-hero-photo">
            <img src="/img/northgate/h7.webp" alt={t({ en: "A penthouse terrace above the river at dusk, with the lights of downtown beyond", fr: "La terrasse d’un penthouse au-dessus du fleuve au crépuscule, avec les lumières du centre-ville au loin", ar: "شرفة شقة علوية فوق النهر عند الغسق، وأضواء وسط المدينة في الأفق", da: "التيراس ديال بنتهاوس فوق الواد مع المغرب، والضواو ديال وسط المدينة من بعيد" })} width={1200} height={800} fetchPriority="high" />
            <figcaption>
              <span>{t({ en: "Pictured", fr: "En photo", ar: "في الصورة", da: "فالتصويرة" })}</span>
              <Link href={`${BASE}/homes/${cover.slug}`}>{t(cover.title)}{sep}{cover.area} · {usd(cover.price)} <Arrow /></Link>
            </figcaption>
          </figure>
        </div>
        <ol className="ng-index" aria-label={t({ en: "Neighbourhoods", fr: "Quartiers", ar: "الأحياء", da: "الحومات" })} data-photos={PHOTOS.streets || undefined}>
          {AREAS.map((a) => (
            <li key={a.slug}>
              <Link href={`${BASE}/areas/${a.slug}`}>
                {PHOTOS.streets && <span className="ng-index-ph"><img src={`/img/northgate/${a.street.file}.webp`} alt={t(a.street.alt)} width={1200} height={800} loading="lazy" decoding="async" /></span>}
                <b>{a.no}</b>
                <span className="ng-index-name">{a.name}</span>
                <span className="ng-index-fig">{t({ en: `Median ${usd(a.median)} · ${a.commute} min to downtown`, fr: `Médiane ${usd(a.median)} · ${a.commute} min du centre`, ar: `الوسيط ${usd(a.median)} · ${t(minTx(a.commute))} إلى وسط المدينة`, da: `الوسطي ${usd(a.median)} · ${t(minTx(a.commute))} لوسط المدينة` })}</span>
                <Arrow />
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* 01 Just listed */}
      <section className="ng-sec" aria-labelledby="s-new">
        <SectionHead n="01" id="s-new" title={t({ en: "Just listed", fr: "Tout juste en ligne", ar: "عُرضت للتو", da: "يالاه تعرضو" })} note={t({ en: "The four newest of eight. The register is updated every morning at seven.", fr: "Les quatre plus récents sur huit. Le registre est mis à jour chaque matin à sept heures.", ar: "أحدث أربعة من أصل ثمانية. يُحدَّث السجل كل صباح على الساعة السابعة.", da: "أجدد ربعة من تمنية. السجل كيتحدّث كل صباح مع السبعة." })}>
          <Link href={`${BASE}/homes`} className="ng-arrow">{t({ en: `All ${N} homes`, fr: `Les ${N} biens`, ar: `كل المنازل (${N})`, da: `كاع الديور (${N})` })} <Arrow /></Link>
        </SectionHead>
        <ul className="ng-tiles">{fresh.map((h, i) => <li key={h.id}><HomeTile h={h} n={String(i + 1).padStart(2, "0")} /></li>)}</ul>
      </section>

      {/* 02 Featured listing */}
      <section className="ng-sec ng-sec-sand" aria-labelledby="s-pick">
        <SectionHead n="02" id="s-pick" title={t({ en: "The one to see first", fr: "Celui à voir en premier", ar: "المنزل الذي يستحق الزيارة أولًا", da: "اللي خاصك تشوفها هي اللولة" })} note={t({ en: "Every week one agent picks the listing they would show a friend, and says who it is wrong for.", fr: "Chaque semaine, un agent choisit l’annonce qu’il montrerait à un ami, et dit à qui elle ne convient pas.", ar: "كل أسبوع يختار أحد الوكلاء العرض الذي كان سيُريه لصديق، ويقول لمن لا يناسب.", da: "كل سيمانة واحد من الوكلاء كيختار الإعلان اللي كان غادي يوريه لصاحبو، وكيقول لمن ما كتصلحش." })} />
        <div className="ng-pick">
          <figure className="ng-pick-photo">
            <img src={`/img/northgate/${pick.id}.webp`} alt={t(pick.title)} width={1200} height={800} loading="lazy" decoding="async" />
            <figcaption><b dir="ltr">{pick.address}</b><span>{t({ en: `${pick.area} · built ${pick.built}`, fr: `${pick.area} · construit en ${pick.built}`, ar: `${pick.area} · بُني سنة ${pick.built}`, da: `${pick.area} · تبنا ف ${pick.built}` })}</span></figcaption>
          </figure>
          <div className="ng-pick-body">
            <p className="ng-chip-row"><span className="ng-tag">{t(DEAL.buy)}</span><span className="ng-tag ng-tag-line">{t({ en: `${t(daysTx(pick.days))} listed`, fr: `En ligne depuis ${t(daysTx(pick.days))}`, ar: `معروض منذ ${t(daysTx(pick.days))}`, da: `معروضة هادي ${t(daysTx(pick.days))}` })}</span></p>
            <h3>{t(pick.title)}</h3>
            <p className="ng-pick-price">{usd(pick.price)}<small>{t({ en: `${perFloor(pick.price / pick.sqft, lang)} per sq ft · quarter median ${perFloor(quarter.ppsf, lang)}`, fr: `${perFloor(pick.price / pick.sqft, lang)} le m² · médiane du quartier ${perFloor(quarter.ppsf, lang)}`, ar: `${perFloor(pick.price / pick.sqft, lang)} ${t(PER_FLOOR)} · وسيط الحي ${perFloor(quarter.ppsf, lang)}`, da: `${perFloor(pick.price / pick.sqft, lang)} ${t(PER_FLOOR)} · الوسطي ديال الحومة ${perFloor(quarter.ppsf, lang)}` })}</small></p>
            <p className="ng-pick-sum">{t(pick.summary)}</p>
            <table className="ng-spec">
              <caption className="ng-sr">{t({ en: "Specification", fr: "Caractéristiques", ar: "المواصفات", da: "المواصفات" })}</caption>
              <tbody>
                <tr><th scope="row">{t({ en: "Bedrooms", fr: "Chambres", ar: "غرف النوم", da: "بيوت النعاس" })}</th><td>{pick.beds}</td><th scope="row">{t({ en: "Bathrooms", fr: "Salles de bains", ar: "الحمّامات", da: "الحمامات" })}</th><td>{pick.baths}</td></tr>
                <tr><th scope="row">{t({ en: "Floor area", fr: "Surface", ar: "المساحة", da: "المساحة" })}</th><td>{floorArea(pick.sqft, lang)}</td><th scope="row">{t({ en: "Year built", fr: "Construction", ar: "سنة البناء", da: "عام البني" })}</th><td>{pick.built}</td></tr>
                <tr><th scope="row">{t({ en: "Property tax", fr: "Taxe foncière", ar: "الضريبة العقارية", da: "الضريبة العقارية" })}</th><td>{costText(pick, "tax", lang)}</td><th scope="row">{t({ en: "HOA", fr: "Charges", ar: "رسوم الملكية المشتركة", da: "السانديك" })}</th><td>{costText(pick, "hoa", lang)}</td></tr>
                <tr><th scope="row">{t({ en: "Parking", fr: "Stationnement", ar: "موقف السيارات", da: "الباركينغ" })}</th><td>{t(pick.parking)}</td><th scope="row">{t({ en: "Outdoor", fr: "Extérieur", ar: "الخارج", da: "برا" })}</th><td>{t(pick.outdoor)}</td></tr>
              </tbody>
            </table>
          </div>
          <aside className="ng-pick-cost" aria-label={t({ en: "Monthly cost estimate", fr: "Estimation du coût mensuel", ar: "تقدير التكلفة الشهرية", da: "تقدير التكلفة فالشهر" })}>
            <p className="ng-label">{t({ en: "Estimated monthly cost", fr: "Coût mensuel estimé", ar: "التكلفة الشهرية التقديرية", da: "التكلفة المقدّرة فالشهر" })}</p>
            <p className="ng-pick-total">{usd(cost.total)}</p>
            <ul>
              <li><span>{t({ en: `Loan, 20% down at ${FIRM.rate}%`, fr: `Prêt, 20 % d’apport à ${pct(FIRM.rate, lang)}`, ar: `القرض، دفعة أولى ${ltr("20%")} بفائدة ${pct(FIRM.rate, lang)}`, da: `الكريدي، تسبيق ${ltr("20%")} بفائدة ${pct(FIRM.rate, lang)}` })}</span><b>{usd(cost.pi)}</b></li>
              <li><span>{t({ en: "Property tax", fr: "Taxe foncière", ar: "الضريبة العقارية", da: "الضريبة العقارية" })}</span><b>{usd(cost.tax)}</b></li>
              <li><span>{t({ en: "HOA", fr: "Charges de copropriété", ar: "رسوم الملكية المشتركة", da: "مصاريف السانديك" })}</span><b>{usd(cost.hoa)}</b></li>
            </ul>
            <p className="ng-pick-fine">{t({ en: `Deposit ${usd(cost.down)}. 30-year fixed; move the sliders on the listing page.`, fr: `Apport ${usd(cost.down)}. Taux fixe sur 30 ans ; ajustez les curseurs sur la page de l’annonce.`, ar: `الدفعة الأولى ${usd(cost.down)}. قرض ثابت لمدة 30 سنة؛ حرّك المؤشرات في صفحة العرض.`, da: `التسبيق ${usd(cost.down)}. كريدي ثابت على 30 عام؛ حرّك المؤشرات ف الصفحة ديال الإعلان.` })}</p>
          </aside>
          <div className="ng-pick-why">
            <p className="ng-label">{t({ en: "Why it ranks", fr: "Pourquoi il ressort", ar: "لماذا يتصدّر", da: "علاش طالعة فالترتيب" })}</p>
            <ul>
              {pick.tags.map((x) => <li key={x}><b>{t(priorityLabel(x))}</b><span>{t(WHY[x])}</span></li>)}
              <li className="ng-pick-not"><b>{t({ en: "Not for you if", fr: "Pas pour vous si", ar: "لا يناسبك إذا", da: "ما كتصلحش ليك إلا" })}</b><span>{t({ en: "You need a garden or a parking space: there is a Juliet balcony and a bike room, and that is all.", fr: "Il vous faut un jardin ou une place de parking : il y a un balcon à la française et un local vélos, et c’est tout.", ar: "كنت تحتاج إلى حديقة أو مكان لركن السيارة: هناك شرفة فرنسية وغرفة للدراجات، ولا شيء غير ذلك.", da: "كنتي محتاج جردة ولا بلاصة ديال الطوموبيل: كاين غير بالكون صغير وبيت ديال البشكليطات، وصافي." })}</span></li>
            </ul>
          </div>
          <div className="ng-pick-go">
            <Link className="ng-btn" href={`${BASE}/homes/${pick.slug}`}>{t({ en: "See the full listing", fr: "Voir l’annonce complète", ar: "شاهد العرض كاملًا", da: "شوف الإعلان كامل" })} <Arrow /></Link>
            <Link className="ng-btn ng-btn-ghost" href={`${BASE}/homes/${pick.slug}#viewing`}>{t({ en: "Book a viewing", fr: "Réserver une visite", ar: "احجز زيارة", da: "حجز زيارة" })}</Link>
            <p>{t({ en: `Picked by ${pickAgent.name}, ${pickAgent.desk.toLowerCase()} desk`, fr: `Choisi par ${pickAgent.name}, pôle ${t(DESK[pickAgent.desk]).toLowerCase()}`, ar: `اختاره ${pickAgent.name}، قسم ${t(DESK[pickAgent.desk])}`, da: `ختارو ${pickAgent.name}، قسم ${t(DESK[pickAgent.desk])}` })}<br /><a href={`tel:+1${pickAgent.phone.replace(/\D/g, "")}`} dir="ltr">{pickAgent.phone}</a></p>
          </div>
        </div>
      </section>

      {/* 03 Neighbourhood comparator */}
      <section className="ng-sec" aria-labelledby="s-cmp">
        <SectionHead n="03" id="s-cmp" title={t({ en: "Four quarters, one table", fr: "Quatre quartiers, un tableau", ar: "أربعة أحياء، جدول واحد", da: "ربعة د الحومات، جدول واحد" })} note={t({ en: "Choose the street before the house. Sort any column, or pick a quarter on the map.", fr: "Choisissez la rue avant la maison. Triez n’importe quelle colonne, ou choisissez un quartier sur la carte.", ar: "اختر الشارع قبل المنزل. رتّب أي عمود، أو اختر حيًّا على الخريطة.", da: "ختار الزنقة قبل الدار. رتّب أي عمود، ولا ختار حومة فالخريطة." })}>
          <Link href={`${BASE}/areas`} className="ng-arrow">{t({ en: "Neighbourhood guides", fr: "Guides des quartiers", ar: "أدلة الأحياء", da: "الدلائل ديال الحومات" })} <Arrow /></Link>
        </SectionHead>
        <Comparator />
      </section>

      {/* 04 Affordability */}
      <section className="ng-sec ng-sec-ink" aria-labelledby="s-budget">
        <SectionHead n="04" id="s-budget" title={t({ en: "What your budget buys", fr: "Ce que votre budget permet", ar: "ما الذي تشتريه ميزانيتك", da: "شنو تقدر تشري بالميزانية ديالك" })} note={t({ en: "Two numbers in, a price range out. Tax and insurance are inside the payment, so it matches what leaves your account.", fr: "Deux chiffres en entrée, une fourchette de prix en sortie. Taxe et assurance sont comprises dans la mensualité : elle correspond à ce qui quitte votre compte.", ar: "رقمان تُدخلهما، ونطاق سعري يخرج. الضريبة والتأمين ضمن القسط، فيطابق ما يخرج من حسابك.", da: "جوج أرقام كيدخلو، وكيخرج ليك الثمن من شحال حتى لشحال. الضريبة والتأمين داخلين فالقسط، داكشي علاش هو اللي كيخرج من الحساب ديالك." })} />
        <Budget />
      </section>

      {/* 05 Selling */}
      <section className="ng-sec" aria-labelledby="s-sell">
        <SectionHead n="05" id="s-sell" title={t({ en: "We publish everything", fr: "Nous publions tout", ar: "ننشر كل شيء", da: "كنَنشرو كلشي" })} note={t({ en: "Our fee, how long our homes take to sell and what they sell for. In writing, before you sign.", fr: "Nos honoraires, le temps qu’il faut pour vendre nos biens et leur prix de vente. Par écrit, avant que vous signiez.", ar: "عمولتنا، والمدة التي تستغرقها منازلنا لتُباع، وبكم تُباع. كتابةً، قبل أن توقّع.", da: "العمولة ديالنا، شحال كتاخد الديور ديالنا باش يتباعو، وبشحال كيتباعو. مكتوب، قبل ما توقّع." })}>
          <Link href={`${BASE}/sell`} className="ng-arrow">{t({ en: "Selling with us", fr: "Vendre avec nous", ar: "البيع معنا", da: "البيع معانا" })} <Arrow /></Link>
        </SectionHead>
        <div className="ng-sell">
          <div className="ng-sell-fee">
            <p className="ng-sell-big" dir="ltr"><span data-count>{FIRM.fee}</span>%</p>
            <p className="ng-sell-lede">{t({ en: "One fixed fee, written into the contract before we list. Photographs, floor plan and a 3D tour are inside it.", fr: "Des honoraires fixes, inscrits au contrat avant la mise en vente. Photos, plan et visite 3D sont compris.", ar: "عمولة واحدة ثابتة، مكتوبة في العقد قبل أن نعرض المنزل. الصور والمخطط والجولة ثلاثية الأبعاد مشمولة فيها.", da: "عمولة وحدة ثابتة، مكتوبة فالعقد قبل ما نعرضو الدار. التصاور، البلان والزيارة 3D داخلين فيها." })}</p>
            <dl className="ng-sell-nums">
              <div><dt>{t({ en: "Median days to sell", fr: "Délai de vente médian", ar: "الوسيط لأيام البيع", da: "الأيام الوسطية باش تتباع" })}</dt><dd>{FIRM.dom}</dd></div>
              <div><dt>{t({ en: "Sale price against asking", fr: "Prix de vente / prix demandé", ar: "سعر البيع مقابل المطلوب", da: "ثمن البيع مقابل المطلوب" })}</dt><dd>{pct(FIRM.ratio, lang, 0)}</dd></div>
            </dl>
          </div>
          <div className="ng-sell-case">
            <FeeCase price={EXAMPLE} lang={lang} />
            <ol className="ng-sell-steps">
              <li><b>{t({ en: "Valuation", fr: "Estimation", ar: "التقييم", da: "التقييم" })}</b><span>{t({ en: "A price range in writing within 48 hours, from the last twenty sales on your street.", fr: "Une fourchette de prix écrite sous 48 heures, établie à partir des vingt dernières ventes de votre rue.", ar: "نطاق سعري مكتوب خلال 48 ساعة، انطلاقًا من آخر عشرين عملية بيع في شارعك.", da: "الثمن من شحال حتى لشحال مكتوب ف 48 ساعة، على حساب آخر عشرين بيعة فالزنقة ديالك." })}</span></li>
              <li><b>{t({ en: "Listed in a week", fr: "En ligne en une semaine", ar: "معروض خلال أسبوع", da: "معروضة فسيمانة" })}</b><span>{t({ en: "We host every viewing and send written feedback the same evening.", fr: "Nous assurons chaque visite et vous envoyons un compte rendu écrit le soir même.", ar: "نستقبل الزوار في كل زيارة ونرسل لك ملاحظات مكتوبة في المساء نفسه.", da: "كنستقبلو الناس فكل زيارة وكنصيفطو ليك الملاحظات مكتوبة فنفس العشية." })}</span></li>
              <li><b>{t({ en: "Offer to keys", fr: "De l’offre aux clés", ar: "من العرض إلى المفاتيح", da: "من العرض حتى للساروت" })}</b><span>{t({ en: "We negotiate, chase the buyer's lender and write to you every Friday.", fr: "Nous négocions, relançons la banque de l’acheteur et vous écrivons chaque vendredi.", ar: "نتفاوض، ونتابع جهة تمويل المشتري، ونكتب لك كل يوم جمعة.", da: "كنتفاوضو، كنتابعو البنك ديال المشتري، وكنكتبو ليك كل جمعة." })}</span></li>
            </ol>
            <div className="ng-sell-cta">
              <Link href={`${BASE}/sell`} className="ng-btn">{t({ en: "Get a free valuation", fr: "Obtenir une estimation gratuite", ar: "احصل على تقييم مجاني", da: "خود تقييم فابور" })} <Arrow /></Link>
            </div>
          </div>
        </div>

        <Ledger lang={lang} />
      </section>

      {/* 06 Agents */}
      <section className="ng-sec ng-sec-sand" aria-labelledby="s-agents">
        <SectionHead n="06" id="s-agents" title={t({ en: "Three people, direct lines", fr: "Trois personnes, des lignes directes", ar: "ثلاثة أشخاص، وخطوط مباشرة", da: "تلاتة د الناس، وخطوط ديريكت" })} note={t({ en: "No call centre. You talk to the agent who knows the street, and you keep the same one to the end.", fr: "Pas de centre d’appels. Vous parlez à l’agent qui connaît la rue, et vous gardez le même jusqu’au bout.", ar: "لا مركز اتصال. تتحدث إلى الوكيل الذي يعرف الشارع، ويبقى معك الوكيل نفسه حتى النهاية.", da: "ما كاينش سونطر ديال المكالمات. كتهضر مع الوكيل اللي عارف الزنقة، وكيبقى معاك نفس الواحد حتى للخر." })}>
          <Link href={`${BASE}/agents`} className="ng-arrow">{t({ en: "Meet the agents", fr: "Rencontrer les agents", ar: "تعرّف على الوكلاء", da: "تعرّف على الوكلاء" })} <Arrow /></Link>
        </SectionHead>
        <ul className="ng-agent-row">{AGENTS.map((a) => <li key={a.id}><AgentTile a={a} /></li>)}</ul>
      </section>

      {/* Close */}
      <section className="ng-close" aria-labelledby="s-close">
        <h2 id="s-close">{t({ en: "Start with the street.", fr: "Commencez par la rue.", ar: "ابدأ بالشارع.", da: "بدا بالزنقة." })}</h2>
        <p>{t({ en: "Tell us three things that matter and we will send a ranked shortlist the same day. Free, and no one phones you unless you ask.", fr: "Dites-nous trois choses qui comptent et nous vous envoyons une sélection classée le jour même. Gratuit, et personne ne vous appelle sans que vous le demandiez.", ar: "أخبرنا بثلاثة أشياء تهمّك وسنرسل لك قائمة مختصرة مرتّبة في اليوم نفسه. مجانًا، ولن يتصل بك أحد إلا إذا طلبت.", da: "قول لينا تلاتة د الحوايج اللي مهمين عندك ونصيفطو ليك لائحة مرتبة فنفس النهار. فابور، وحتى واحد ما غادي يعيط ليك إلا ما طلبتيش." })}</p>
        <div className="ng-close-cta">
          <Link href={`${BASE}/homes`} className="ng-btn ng-btn-ink">{t({ en: "Rank the homes for me", fr: "Classez les biens pour moi", ar: "رتّب المنازل لي", da: "رتّب ليا الديور" })} <Arrow /></Link>
          <Link href={`${BASE}/contact`} className="ng-btn ng-btn-white">{t(TALK)}</Link>
        </div>
        <p className="ng-close-fine">{t({
          en: <>480 Canal Street · {tel} · Mon to Fri 9:00–19:00, Sat 10:00–16:00</>,
          fr: <>480 Canal Street · {tel} · du lundi au vendredi 9 h – 19 h, samedi 10 h – 16 h</>,
          ar: <><bdi dir="ltr">480 Canal Street</bdi> · {tel} · من الاثنين إلى الجمعة <bdi dir="ltr">9:00–19:00</bdi>، السبت <bdi dir="ltr">10:00–16:00</bdi></>,
          da: <><bdi dir="ltr">480 Canal Street</bdi> · {tel} · من الاثنين للجمعة <bdi dir="ltr">9:00–19:00</bdi>، السبت <bdi dir="ltr">10:00–16:00</bdi></>,
        })}</p>
      </section>
    </>
  );
}
