import Link from "@/kit/i18n/client";
import type { Tx } from "@/kit/i18n/core";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, PHONE, TEAM, hoursText, insurersText, personById, ppoText, shortName, treatmentById, usd } from "../data";
import { EmergencyToday } from "../EmergencyToday";
import { HeroBooker } from "../HeroBooker";
import { I18N } from "../i18n";
import { OpenNow } from "../OpenNow";
import { PriceSchedule } from "../PriceSchedule";
import { SmileMap } from "../SmileMap";
import { AdviceList, CareCard, ComfortMenu, FirstHour, KidsPicture, PayExplainer, StreetMap, TeamCard, TrayPicture } from "../parts";

export const generateMetadata = () => pageMeta(I18N, "", {});

const FACTS: [Tx, Tx][] = [
  [{ en: "Saturdays", fr: "Le samedi", ar: "أيام السبت", da: "نهار السبت" }, { en: "Open 9 to 1, every week", fr: "Ouvert de 9 h à 13 h, chaque semaine", ar: "مفتوح من 9 إلى 1 ظهرًا، كل أسبوع", da: "حالّين من 9 حتى للوحدة، كل سيمانة" }],
  [{ en: "Same day", fr: "Le jour même", ar: "في اليوم نفسه", da: "ف نفس النهار" }, { en: "Emergency times held each morning", fr: "Des créneaux d’urgence gardés chaque matin", ar: "مواعيد طوارئ محجوزة كل صباح", da: "مواعيد المستعجل محضيين كل صباح" }],
  [{ en: "Written first", fr: "Par écrit d’abord", ar: "مكتوب أولًا", da: "مكتوب هو اللول" }, { en: "A price before any treatment starts", fr: "Un prix avant le début de tout soin", ar: "سعر واضح قبل بدء أي علاج", da: "الثمن قبل ما يبدا أي علاج" }],
  [{ en: "Six PPO plans", fr: "Six assurances PPO", ar: "ست خطط PPO", da: "ستة ديال التأمينات PPO" }, { en: "In network, and we file the claim", fr: "Conventionnés, et nous envoyons la demande", ar: "ضمن الشبكة، ونحن نقدّم المطالبة", da: "متعاقدين معاهم، وحنا اللي كنصيفطو الملف" }],
];

export default async function Home() {
  const i = await getI18n(I18N);
  const { t, lang } = i;
  const clinic = {
    "@context": "https://schema.org", "@type": "Dentist", name: "Brightsmile Dental", telephone: "+1-503-555-0142", priceRange: "$$",
    address: { "@type": "PostalAddress", streetAddress: "214 Larch Street", addressLocality: "Portland", addressRegion: "OR", postalCode: "97205", addressCountry: "US" },
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "18:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "09:00", closes: "13:00" },
    ],
  };
  const er = treatmentById("emergency")!;
  const kids = treatmentById("kids")!;
  const reyes = shortName(i, personById("reyes")!);
  const erPpo = lang === "en" || lang === "fr" ? ppoText(i, er).toLowerCase() : ppoText(i, er);
  const L = ({ href, children }: { href: string; children: React.ReactNode }) => <Link className="bs-link" href={href}>{children}</Link>;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(clinic) }} />

      <section className="bs-hero">
        <div className="bs-hero-copy">
          <p className="bs-kicker">{t({ en: "Family dentistry · Northwest Portland", fr: "Dentisterie familiale · Northwest Portland", ar: "طب أسنان العائلة · شمال غرب بورتلاند", da: "طب السنان ديال العائلة · شمال غرب بورتلاند" })}</p>
          <h1>{t({ en: "Gentle care, booked in under a minute.", fr: "Des soins tout en douceur, réservés en moins d’une minute.", ar: "رعاية لطيفة، تحجزها في أقل من دقيقة.", da: "علاج بالشوية، تحجزو ف أقل من دقيقة." })}</h1>
          <p className="bs-lead">{t({
            en: "Checkups, repairs, whitening and same-day emergencies. Three dentists and a hygienist who explain what they see, and a price in writing before anything starts.",
            fr: "Bilans, réparations, blanchiment et urgences le jour même. Trois dentistes et un hygiéniste qui expliquent ce qu’ils voient, et un prix par écrit avant de commencer quoi que ce soit.",
            ar: "فحوص وإصلاحات وتبييض وطوارئ في اليوم نفسه. ثلاثة أطباء أسنان وأخصائي صحة فم يشرحون ما يرونه، وسعر مكتوب قبل أن يبدأ أي شيء.",
            da: "فحص، تصليح، تبييض ومستعجلات ف نفس النهار. تلاتة ديال الطبة وأخصائي كيشرحو ليك شنو كيشوفو، والثمن مكتوب قبل ما يبدا أي حاجة.",
          })}</p>
          <HeroBooker />
        </div>
        <figure className="bs-hero-pic">
          <img src="/img/brightsmile/hero.webp" width={1680} height={944} alt={t({ en: "The reception at Brightsmile Dental: mint walls, a pale wood desk and a row of waiting chairs", fr: "L’accueil de Brightsmile Dental : murs vert menthe, comptoir en bois clair et une rangée de chaises", ar: "الاستقبال في Brightsmile Dental: جدران بلون النعناع ومكتب من الخشب الفاتح وصف من كراسي الانتظار", da: "الاستقبال ف Brightsmile Dental: حيوط بلون النعناع، بيرو ديال الخشب الفاتح وصف ديال الكراسا" })} fetchPriority="high" decoding="async" />
          <figcaption><b>{t({ en: "214 Larch Street", fr: "214 Larch Street", ar: "214 شارع لارش", da: "214 زنقة لارش" })}</b><OpenNow /></figcaption>
        </figure>
      </section>

      <section className="bs-good" aria-label={t({ en: "Good to know", fr: "Bon à savoir", ar: "معلومات مفيدة", da: "مزيان تعرف" })}>
        <ul>{FACTS.map(([h, p]) => <li key={h.en}><b>{t(h)}</b><span>{t(p)}</span></li>)}</ul>
      </section>

      <section className="bs-smile" id="smile" aria-labelledby="smile-h">
        <div className="bs-smile-head" data-rise="">
          <p className="bs-kicker">{t({ en: "Not sure what you need?", fr: "Vous ne savez pas ce qu’il vous faut ?", ar: "لست متأكدًا مما تحتاج إليه؟", da: "ما عارفش شنو خاصك؟" })}</p>
          <h2 id="smile-h">{t({ en: "Tap the tooth that bothers you.", fr: "Touchez la dent qui vous gêne.", ar: "اضغط على السنّ التي تزعجك.", da: "كليكي على السنة اللي مقلقاك." })}</h2>
          <p>{t({ en: "Say what you notice and see the likely visit, how long it takes and what it costs, before you speak to anyone.", fr: "Dites ce que vous remarquez et découvrez la visite probable, sa durée et son prix, avant de parler à qui que ce soit.", ar: "صِف ما تلاحظه لترى الزيارة المرجّحة ومدتها وتكلفتها، قبل أن تتحدث إلى أحد.", da: "قول شنو كتحس وشوف الزيارة اللي غالبا خاصك، شحال كتاخد وبشحال، قبل ما تهضر مع حتى واحد." })}</p>
        </div>
        <SmileMap />
      </section>

      <section className="bs-section bs-prices" id="services" aria-labelledby="prices-h">
        <div className="bs-head" data-rise="">
          <div>
            <p className="bs-kicker">{t({ en: "Treatments and prices", fr: "Soins et tarifs", ar: "العلاجات والأسعار", da: "العلاجات والأثمنة" })}</p>
            <h2 id="prices-h">{t({ en: "Every price, written down.", fr: "Chaque prix, noir sur blanc.", ar: "كل سعر، مكتوب بوضوح.", da: "كل ثمن، مكتوب." })}</h2>
          </div>
          <p>{t({
            en: <>What each visit involves, how long you are in the chair, and what it costs with and without a plan. <L href={`${BASE}/treatments`}>Read about each treatment</L></>,
            fr: <>Le déroulé de chaque visite, le temps passé dans le fauteuil, et le prix avec et sans assurance. <L href={`${BASE}/treatments`}>Tout savoir sur chaque soin</L></>,
            ar: <>ما تتضمنه كل زيارة، وكم تبقى على الكرسي، وكم تكلّف بتأمين ومن دونه. <L href={`${BASE}/treatments`}>اقرأ عن كل علاج</L></>,
            da: <>شنو فيها كل زيارة، شحال غادي تبقى ف الكرسي، وبشحال بالتأمين وبلا بيه. <L href={`${BASE}/treatments`}>قرا على كل علاج</L></>,
          })}</p>
        </div>
        <PriceSchedule />
      </section>

      <section className="bs-care" id="care" aria-labelledby="care-h">
        <div className="bs-care-in">
          <div className="bs-care-head" data-rise="">
            <p className="bs-kicker">{t({ en: "No insurance?", fr: "Pas d’assurance ?", ar: "بلا تأمين؟", da: "ما عندكش تأمين؟" })}</p>
            <h2 id="care-h">{t({ en: "The Care plan is a membership, not a policy.", fr: "Le forfait Care est un abonnement, pas un contrat d’assurance.", ar: "اشتراك Care عضوية، لا بوليصة تأمين.", da: "الاشتراك ديال Care عضوية، ماشي تأمين." })}</h2>
            <p>{t({ en: "No claims and no small print. You pay us directly and your routine care for the year is done.", fr: "Pas de demandes de remboursement, pas de petites lignes. Vous nous payez directement et vos soins courants de l’année sont réglés.", ar: "لا مطالبات ولا شروط خفية. تدفع لنا مباشرة وتكون رعايتك الروتينية للسنة كلها مغطّاة.", da: "لا ملفات لا شروط مخبية. كتخلصنا نيشان والعلاج العادي ديال العام كامل مقضي." })}</p>
          </div>
          <CareCard />
        </div>
      </section>

      <section className="bs-section bs-first" id="first-visit" aria-labelledby="first-h">
        <div className="bs-head" data-rise="">
          <div>
            <p className="bs-kicker">{t({ en: "New here?", fr: "Première fois ?", ar: "جديد هنا؟", da: "جديد عندنا؟" })}</p>
            <h2 id="first-h">{t({ en: "Your first visit, minute by minute.", fr: "Votre première visite, minute par minute.", ar: "زيارتك الأولى، دقيقة بدقيقة.", da: "أول زيارة ديالك، دقيقة بدقيقة." })}</h2>
          </div>
          <p>{t({
            en: <>Sixty minutes, the same for everyone, whether it has been six months or ten years. Nothing is done until you have seen the plan and the price. <L href={`${BASE}/new-patients`}>What to bring</L></>,
            fr: <>Soixante minutes, les mêmes pour tous, que votre dernière visite date de six mois ou de dix ans. Rien n’est fait avant que vous ayez vu le plan et le prix. <L href={`${BASE}/new-patients`}>Quoi apporter</L></>,
            ar: <>ستون دقيقة، هي نفسها للجميع، سواء مرّت ستة أشهر أو عشر سنوات. لا نفعل شيئًا قبل أن ترى الخطة والسعر. <L href={`${BASE}/new-patients`}>ماذا تُحضر معك</L></>,
            da: <>ستين دقيقة، بحال بحال للناس كاملين، واش داز ستة شهور ولا عشر سنين. ما كندير والو حتى تشوف الخطة والثمن. <L href={`${BASE}/new-patients`}>شنو تجيب معاك</L></>,
          })}</p>
        </div>
        <FirstHour />
        <div className="bs-first-low">
          <figure className="bs-first-pic" data-rise="">
            <img src="/img/brightsmile/room.webp" width={1200} height={897} alt={t({ en: "A treatment room: the chair faces a tall window, with a screen for X-rays above it", fr: "Une salle de soins : le fauteuil fait face à une grande fenêtre, avec un écran pour les radios au-dessus", ar: "غرفة علاج: الكرسي مقابل نافذة طويلة، وفوقه شاشة لصور الأشعة", da: "بيت ديال العلاج: الكرسي قبالة سرجم طويل، وفوقو شاشة ديال الراديو" })} loading="lazy" decoding="async" />
            <figcaption>{t({ en: "Room 2. Every chair faces a window.", fr: "Salle 2. Chaque fauteuil fait face à une fenêtre.", ar: "الغرفة 2. كل كرسي يطلّ على نافذة.", da: "البيت 2. كل كرسي قبالة سرجم." })}</figcaption>
          </figure>
          <ComfortMenu />
        </div>
      </section>

      <section className="bs-crew" aria-labelledby="team-h">
        <div className="bs-crew-in">
          <div className="bs-head" data-rise="">
            <div>
              <p className="bs-kicker">{t({ en: "Who you will see", fr: "Qui vous recevra", ar: "من ستقابل", da: "شكون غادي تشوف" })}</p>
              <h2 id="team-h">{t({ en: "Three dentists and a hygienist.", fr: "Trois dentistes et un hygiéniste.", ar: "ثلاثة أطباء أسنان وأخصائي صحة فم.", da: "تلاتة ديال الطبة وأخصائي." })}</h2>
            </div>
            <p>{t({
              en: <>Small enough that you see the same faces at every visit, and each of them explains what they see before doing anything. <L href={`${BASE}/dentists`}>Meet the team</L></>,
              fr: <>Une équipe assez petite pour que vous retrouviez les mêmes visages à chaque visite, et chacun explique ce qu’il voit avant de faire quoi que ce soit. <L href={`${BASE}/dentists`}>Rencontrer l’équipe</L></>,
              ar: <>فريق صغير بما يكفي لترى الوجوه نفسها في كل زيارة، وكلٌّ منهم يشرح ما يراه قبل أن يفعل أي شيء. <L href={`${BASE}/dentists`}>تعرّف إلى الفريق</L></>,
              da: <>فريق صغير، كتشوف نفس الوجوه ف كل زيارة، وكل واحد كيشرح شنو كيشوف قبل ما يدير أي حاجة. <L href={`${BASE}/dentists`}>تعرّف على الفريق</L></>,
            })}</p>
          </div>
          <div className="bs-prof-grid">{TEAM.map((p) => <TeamCard key={p.id} p={p} />)}</div>
        </div>
      </section>

      <section className="bs-section bs-two" aria-label={t({ en: "For children and for nervous patients", fr: "Pour les enfants et les patients anxieux", ar: "للأطفال وللمرضى القلقين", da: "للدراري وللي كيخافو" })}>
        <article className="bs-two-card bs-two-kids" data-rise="">
          <KidsPicture />
          <div>
            <p className="bs-kicker">{t({ en: "For children", fr: "Pour les enfants", ar: "للأطفال", da: "للدراري" })}</p>
            <h2>{t({ en: "The first visit is a ride in the chair.", fr: "La première visite, c’est un tour de fauteuil.", ar: "الزيارة الأولى جولة على الكرسي.", da: "أول زيارة هي دورة ف الكرسي." })}</h2>
            <ul className="bs-ticks">
              <li>{t({ en: "Come around the first birthday, or when the first tooth shows.", fr: "Venez vers le premier anniversaire, ou à l’apparition de la première dent.", ar: "تعالَ قرب عيد الميلاد الأول، أو عند ظهور أول سنّ.", da: "جي قريب من أول عيد ميلاد، ولا ملي تبان أول سنة." })}</li>
              <li>{t({ en: `${kids.visit.mins} minutes: the chair goes up and down, we count all twenty teeth out loud, then a sticker.`, fr: `${kids.visit.mins} minutes : le fauteuil monte et descend, on compte les vingt dents à voix haute, puis un autocollant.`, ar: `${kids.visit.mins} دقيقة: يصعد الكرسي وينزل، ونعدّ الأسنان العشرين بصوت عالٍ، ثم ملصق.`, da: `${kids.visit.mins} دقيقة: الكرسي كيطلع وكيهبط، كنحسبو العشرين سنة بالصوت، ومن بعد لصيقة.` })}</li>
              <li>{t({ en: "You stay in the room the whole time.", fr: "Vous restez dans la salle tout du long.", ar: "تبقى في الغرفة طوال الوقت.", da: "كتبقى معاه ف البيت طول الوقت." })}</li>
              <li>{t({ en: `$${kids.visit.price} without insurance. Most plans cover it in full.`, fr: `${usd(i, kids.visit.price)} sans assurance. La plupart des assurances le prennent en charge en totalité.`, ar: `${usd(i, kids.visit.price)} دون تأمين. وتغطيها معظم الخطط بالكامل.`, da: `${usd(i, kids.visit.price)} بلا تأمين. أغلب التأمينات كيخلصوها كاملة.` })}</li>
            </ul>
            <div className="bs-cta"><Link className="bs-btn" href={`${BASE}/book?treatment=kids`}>{t({ en: "Book a child's visit", fr: "Réserver pour un enfant", ar: "احجز زيارة لطفل", da: "حجز زيارة لدرّي" })}</Link><Link className="bs-link" href={`${BASE}/advice/your-childs-first-dental-visit`}>{t({ en: "How to prepare them", fr: "Comment le préparer", ar: "كيف تهيّئه", da: "كيفاش توجدو" })}</Link></div>
          </div>
        </article>
        <article className="bs-two-card bs-two-calm" data-rise="">
          <TrayPicture />
          <div>
            <p className="bs-kicker">{t({ en: "For nervous patients", fr: "Pour les patients anxieux", ar: "للمرضى القلقين", da: "للي كيخافو" })}</p>
            <h2>{t({ en: "You set the pace. We mean that.", fr: "C’est vous qui donnez le rythme. Vraiment.", ar: "أنت من يحدّد الإيقاع. ونعني ذلك.", da: "نتا اللي كتحكم ف السرعة. بالمعقول." })}</h2>
            <ul className="bs-ticks">
              <li>{t({ en: "Tell us when you book and the visit is planned around it.", fr: "Dites-le-nous à la réservation et la visite est organisée en conséquence.", ar: "أخبرنا عند الحجز ونخطط الزيارة على هذا الأساس.", da: "قولها لينا ملي تحجز والزيارة كتوجد على حساب هادشي." })}</li>
              <li>{t({ en: "Every instrument on the tray is named and shown before it is used.", fr: "Chaque instrument du plateau est nommé et montré avant d’être utilisé.", ar: "نسمّي كل أداة على الصينية ونُريك إياها قبل استخدامها.", da: "كل آلة ف الصينية كنقولو سميتها ونوريوها ليك قبل ما نخدمو بيها." })}</li>
              <li>{t({ en: "Numbing gel goes on first, and we wait for it to work.", fr: "Le gel anesthésiant est appliqué d’abord, et nous attendons qu’il agisse.", ar: "نضع هلام التخدير أولًا، وننتظر حتى يعمل.", da: "كنحطو الجيل اللي كيبنّج هو اللول، وكنتسناو حتى يخدم." })}</li>
              <li>{t({ en: "Raise your left hand and we stop. Nitrous oxide is $75 if you would like it.", fr: `Levez la main gauche et nous arrêtons. Le protoxyde d’azote est à ${usd(i, 75)} si vous le souhaitez.`, ar: `ارفع يدك اليسرى ونتوقف. وأكسيد النيتروز بـ${usd(i, 75)} إن رغبت فيه.`, da: `هز يدك اليسرى ونحبسو. والغاز المهدّئ بـ${usd(i, 75)} إلا بغيتيه.` })}</li>
            </ul>
            <div className="bs-cta"><Link className="bs-btn" href={`${BASE}/book?treatment=checkup&person=reyes`}>{t({ en: `Book with ${reyes}`, fr: `Réserver avec ${reyes}`, ar: `احجز مع ${reyes}`, da: `خود موعد مع ${reyes}` })}</Link><Link className="bs-link" href={`${BASE}/new-patients`}>{t({ en: "Your first visit", fr: "Votre première visite", ar: "زيارتك الأولى", da: "أول زيارة ديالك" })}</Link></div>
          </div>
        </article>
      </section>

      <section className="bs-sos" aria-labelledby="sos-h">
        <div className="bs-sos-in">
          <div className="bs-sos-copy">
            <p className="bs-kicker">{t({ en: "Toothache, a break, swelling", fr: "Rage de dents, casse, gonflement", ar: "ألم أسنان، كسر، تورّم", da: "حريق السنان، تهريس، نفخة" })}</p>
            <h2 id="sos-h">{t({ en: "Something hurts? We keep time free every morning.", fr: "Vous avez mal ? Nous gardons du temps libre chaque matin.", ar: "هل يؤلمك شيء؟ نترك وقتًا متاحًا كل صباح.", da: "كاين شي وجع؟ كنخليو وقت خاوي كل صباح." })}</h2>
            <a className="bs-sos-tel" href="tel:+15035550142"><small>{t({ en: "Call the front desk", fr: "Appeler l’accueil", ar: "اتصل بالاستقبال", da: "عيّط للاستقبال" })}</small><span dir="ltr">{PHONE}</span></a>
            <p>{t({
              en: `An emergency exam is ${er.visit.mins} minutes and $${er.visit.price}, or ${erPpo} with a typical PPO plan.`,
              fr: `Une consultation d’urgence dure ${er.visit.mins} minutes et coûte ${usd(i, er.visit.price)}, soit ${erPpo} avec une assurance PPO classique.`,
              ar: `فحص الطوارئ مدته ${er.visit.mins} دقيقة وسعره ${usd(i, er.visit.price)}، أو ${erPpo} مع خطة PPO معتادة.`,
              da: `فحص المستعجل كياخد ${er.visit.mins} دقيقة وثمنو ${usd(i, er.visit.price)}، ولا ${erPpo} مع تأمين PPO عادي.`,
            })}</p>
          </div>
          <EmergencyToday />
          <div className="bs-sos-until">
            <h3>{t({ en: "Until we see you", fr: "En attendant de vous voir", ar: "إلى أن نراك", da: "حتى نشوفوك" })}</h3>
            <ul>
              <li>{t({ en: <><b>A knocked-out adult tooth.</b> Hold it by the white part, keep it in milk and come straight in.</>, fr: <><b>Une dent définitive tombée.</b> Tenez-la par la partie blanche, gardez-la dans du lait et venez tout de suite.</>, ar: <><b>سقوط سنّ دائمة.</b> أمسكها من الجزء الأبيض، واحفظها في الحليب وتعالَ فورًا.</>, da: <><b>طاحت ليك سنة ديال الكبار.</b> شدها من الجهة البيضة، حطها ف الحليب وجي نيشان.</> })}</li>
              <li>{t({ en: <><b>A broken tooth.</b> Rinse with warm water and keep any pieces.</>, fr: <><b>Une dent cassée.</b> Rincez à l’eau tiède et gardez les morceaux.</>, ar: <><b>سنّ مكسورة.</b> اشطف فمك بماء دافئ واحتفظ بأي قطع.</>, da: <><b>سنة مهرسة.</b> شلل بالما الفاتر وخلي الطراف اللي طاحو.</> })}</li>
              <li>{t({ en: <><b>Swelling.</b> A cold compress on the cheek, 15 minutes on and 15 off.</>, fr: <><b>Un gonflement.</b> Une compresse froide sur la joue, 15 minutes oui, 15 minutes non.</>, ar: <><b>تورّم.</b> كمادة باردة على الخد، 15 دقيقة ثم استراحة 15 دقيقة.</>, da: <><b>نفخة.</b> شي حاجة باردة على الخد، 15 دقيقة وتحيدها 15.</> })}</li>
              <li>{t({ en: <><b>Trouble breathing or swallowing.</b> Go to the emergency room or call 911.</>, fr: <><b>Difficulté à respirer ou à avaler.</b> Allez aux urgences ou appelez le 911.</>, ar: <><b>صعوبة في التنفس أو البلع.</b> توجّه إلى الطوارئ أو اتصل على 911.</>, da: <><b>صعيب عليك تتنفس ولا تبلع.</b> سير للمستعجلات ولا عيّط لـ911.</> })}</li>
            </ul>
            <Link className="bs-link" href={`${BASE}/emergency`}>{t({ en: "What to do, step by step", fr: "Que faire, étape par étape", ar: "ماذا تفعل، خطوة بخطوة", da: "شنو تدير، خطوة بخطوة" })}</Link>
          </div>
        </div>
      </section>

      <section className="bs-section bs-cost" aria-labelledby="cost-h">
        <div className="bs-cost-head" data-rise="">
          <p className="bs-kicker">{t({ en: "Insurance", fr: "Assurance", ar: "التأمين", da: "التأمين" })}</p>
          <h2 id="cost-h">{t({ en: "What you will pay.", fr: "Ce que vous paierez.", ar: "ما ستدفعه.", da: "شحال غادي تخلص." })}</h2>
          <p>{t({ en: "We check your benefits before the visit and file the claim afterwards. This is how most PPO plans split three common bills.", fr: "Nous vérifions vos droits avant la visite et envoyons la demande ensuite. Voici comment la plupart des assurances PPO répartissent trois factures courantes.", ar: "نتحقق من مزاياك قبل الزيارة ونقدّم المطالبة بعدها. هكذا تقسّم معظم خطط PPO ثلاث فواتير شائعة.", da: "كنشوفو الحقوق ديالك قبل الزيارة وكنصيفطو الملف من بعد. هكا كيقسمو أغلب التأمينات PPO تلاتة ديال الفاتورات العادية." })}</p>
          <p className="bs-cost-net">{t({
            en: <><b>In network with</b> {insurersText(i)} PPO plans. Out of network? We still file the claim for you.</>,
            fr: <><b>Conventionnés avec</b> les assurances PPO {insurersText(i)}. Hors réseau ? Nous envoyons quand même la demande pour vous.</>,
            ar: <><b>ضمن شبكة</b> خطط PPO من {insurersText(i)}. خارج الشبكة؟ نقدّم المطالبة نيابةً عنك رغم ذلك.</>,
            da: <><b>متعاقدين مع</b> التأمينات PPO ديال {insurersText(i)}. برا الشبكة؟ حتى هاكا كنصيفطو الملف بلاصتك.</>,
          })}</p>
          <div className="bs-cta"><Link className="bs-btn" href={`${BASE}/insurance#estimate`}>{t({ en: "Estimate your own cost", fr: "Estimer votre reste à charge", ar: "قدّر تكلفتك", da: "حسب شحال غادي تخلص" })}</Link><Link className="bs-link" href={`${BASE}/insurance`}>{t({ en: "Insurance and prices", fr: "Assurance et tarifs", ar: "التأمين والأسعار", da: "التأمين والأثمنة" })}</Link></div>
        </div>
        <PayExplainer />
      </section>

      <section className="bs-section bs-read" aria-labelledby="read-h">
        <div className="bs-head" data-rise="">
          <div>
            <p className="bs-kicker">{t({ en: "Advice", fr: "Conseils", ar: "نصائح", da: "نصايح" })}</p>
            <h2 id="read-h">{t({ en: "Straight answers from the chair.", fr: "Des réponses franches, depuis le fauteuil.", ar: "إجابات صريحة من كرسي العيادة.", da: "أجوبة نيشان من الكرسي." })}</h2>
          </div>
          <p>{t({
            en: <>The questions we hear most, answered by the dentist who hears them. <L href={`${BASE}/advice`}>All advice</L></>,
            fr: <>Les questions que nous entendons le plus, avec la réponse du dentiste qui les entend. <L href={`${BASE}/advice`}>Tous les conseils</L></>,
            ar: <>أكثر الأسئلة التي نسمعها، يجيب عنها الطبيب الذي يسمعها. <L href={`${BASE}/advice`}>كل النصائح</L></>,
            da: <>الأسئلة اللي كنسمعو بزاف، كيجاوب عليها الطبيب اللي كيسمعها. <L href={`${BASE}/advice`}>كاع النصايح</L></>,
          })}</p>
        </div>
        <AdviceList />
      </section>

      <section className="bs-find" id="visit" aria-labelledby="find-h">
        <div className="bs-find-in">
          <div className="bs-find-copy">
            <p className="bs-kicker">{t({ en: "Visit us", fr: "Nous rendre visite", ar: "زورونا", da: "زورونا" })}</p>
            <h2 id="find-h">{t({ en: "214 Larch Street, between 14th and 15th.", fr: "214 Larch Street, entre la 14e et la 15e.", ar: "214 شارع لارش، بين الجادتين 14 و15.", da: "214 زنقة لارش، بين الشارع 14 و15." })}</h2>
            <OpenNow className="bs-open-lg" />
            <dl className="bs-hours2">{hoursText(i).map(([d, h]) => <div key={d}><dt>{d}</dt><dd>{h}</dd></div>)}</dl>
            <ul className="bs-find-how">
              <li>{t({ en: <><b>Parking</b>Free car park behind the building, entered from 15th Avenue. Two accessible bays by the door.</>, fr: <><b>Stationnement</b>Parking gratuit derrière le bâtiment, accès par la 15th Avenue. Deux places PMR près de la porte.</>, ar: <><b>المواقف</b>موقف مجاني خلف المبنى، مدخله من الجادة 15. وموقفان لذوي الإعاقة قرب الباب.</>, da: <><b>الباركينگ</b>باركينگ بلاش مور البني، الدخلة من الشارع 15. جوج بلايص لذوي الإعاقة حدا الباب.</> })}</li>
              <li>{t({ en: <><b>Streetcar</b>The stop on 14th Avenue is two minutes away on foot.</>, fr: <><b>Tramway</b>L’arrêt sur la 14th Avenue est à deux minutes à pied.</>, ar: <><b>الترام</b>المحطة في الجادة 14 على بُعد دقيقتين سيرًا.</>, da: <><b>الترام</b>المحطة ف الشارع 14 بعيدة بجوج دقايق على رجليك.</> })}</li>
              <li>{t({ en: <><b>Bikes and access</b>Racks by the front door, a step-free entrance and a lift to every room.</>, fr: <><b>Vélos et accessibilité</b>Des arceaux près de l’entrée, un accès de plain-pied et un ascenseur vers chaque salle.</>, ar: <><b>الدراجات وسهولة الوصول</b>حوامل دراجات عند الباب الأمامي، ومدخل بلا درج، ومصعد إلى كل غرفة.</>, da: <><b>البشكليطات والولوجية</b>بلايص للبشكليطات حدا الباب، دخلة بلا دروج وأسانسور لكل بيت.</> })}</li>
            </ul>
            <div className="bs-cta"><Link className="bs-btn" href={`${BASE}/book`}>{t({ en: "Book online", fr: "Réserver en ligne", ar: "احجز أونلاين", da: "حجز أونلاين" })}</Link><Link className="bs-btn bs-btn-ghost" href={`${BASE}/visit`}>{t({ en: "Directions and contact", fr: "Accès et contact", ar: "الاتجاهات والتواصل", da: "الطريق والتواصل" })}</Link></div>
          </div>
          <figure className="bs-find-map"><StreetMap /></figure>
        </div>
      </section>
    </>
  );
}
