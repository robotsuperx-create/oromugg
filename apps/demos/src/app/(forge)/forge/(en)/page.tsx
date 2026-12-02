import Link from "@/kit/i18n/client";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { ADDRESS, BASE, CAP, CLASSES_PER_WEEK, COACHES, FIRST_FOUR, FLOOR, IMG, LATE_CANCEL_HOURS, PHOTOS, TERMS, arrow } from "../data";
import { I18N } from "../i18n";
import { MaxCalc } from "../MaxCalc";
import { NextClass, OpenNow } from "../NextClass";
import { PlanMaths } from "../PlanMaths";
import { CoachPoster, ProgrammeSheet, SectionHead } from "../parts";
import { Timetable } from "../Timetable";

export const generateMetadata = () => pageMeta(I18N, "", {});


export default async function Page() {
  const i = await getI18n(I18N);
  const { t } = i;
  const a = arrow(i);
  const ld = {
    "@context": "https://schema.org", "@type": "ExerciseGym", name: "Forge Fitness", telephone: "+1-512-555-0177", inLanguage: i.locale,
    address: { "@type": "PostalAddress", streetAddress: "410 Mill Street", addressLocality: "Austin", addressRegion: "TX", postalCode: "78702", addressCountry: "US" },
    openingHours: ["Mo-Fr 05:00-23:00", "Sa-Su 07:00-20:00"],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <section className="fg-hero">
        <img className="fg-hero-bg" src={`${IMG}/hero.webp`} alt="" width={1680} height={944} fetchPriority="high" />
        <div className="fg-hero-in">
          <div className="fg-hero-bar">
            <p className="fg-k">{t({ en: "Coached strength and conditioning · East Austin · Since 2016", fr: "Force et conditionnement coachés · East Austin · Depuis 2016", ar: "قوة ولياقة بإشراف مدرّبين · شرق أوستن · منذ 2016", da: "القوة واللياقة مع الكوتش · شرق أوستن · من 2016" })}</p>
            <OpenNow />
          </div>
          <h1>{t({ en: <><span>LIFT <br className="fg-br" />HEAVY.</span> <span>MOVE <br className="fg-br" />WELL.</span></>, fr: <><span>SOULEVEZ <br className="fg-br" />LOURD.</span> <span>BOUGEZ <br className="fg-br" />BIEN.</span></>, ar: <><span>ارفع <br className="fg-br" />الثقيل.</span> <span>تحرّك <br className="fg-br" />جيدًا.</span></>, da: <><span>هز <br className="fg-br" />التقيل.</span> <span>تحرك <br className="fg-br" />مزيان.</span></> })}</h1>
          <div className="fg-hero-low">
            <div className="fg-hero-pitch">
              <p className="fg-hero-lead">{t({ en: "Small-group barbell, conditioning and mobility classes. Twelve people at most, so the coach actually watches your squat.", fr: "Des cours de barre, de conditionnement et de mobilité en petits groupes. Douze personnes au plus, pour que le coach regarde vraiment votre squat.", ar: "حصص بار ولياقة ومرونة في مجموعات صغيرة. اثنا عشر شخصًا على الأكثر، كي يراقب المدرّب قرفصاءك فعلًا.", da: "حصص ديال البار، اللياقة والمرونة ف مجموعات صغار. تناش واحد ماشي كثر، باش الكوتش يشوف السكوات ديالك بصح." })}</p>
              <div className="fg-cta">
                <Link className="fg-btn fg-btn-lg" href={`${BASE}/trial`}>{t({ en: "Book your first class free", fr: "Réserver votre premier cours offert", ar: "احجز حصتك الأولى مجانًا", da: "حجز أول حصة ديالك بلاش" })}<span className="fg-arr" aria-hidden="true">{a}</span></Link>
                <Link className="fg-btn fg-btn-lg fg-btn-ghost" href="#schedule">{t({ en: "See the week", fr: "Voir la semaine", ar: "اعرض الأسبوع", da: "شوف السيمانة" })}</Link>
              </div>
              <ol className="fg-path" aria-label={t({ en: "How the free class works", fr: "Comment marche le cours offert", ar: "كيف تعمل الحصة المجانية", da: "كيفاش خدامة الحصة اللي بلاش" })}>
                <li><b>1</b>{t({ en: "Pick a class", fr: "Choisissez un cours", ar: "اختر حصة", da: "ختار حصة" })}</li>
                <li><b>2</b>{t({ en: "Arrive ten minutes early", fr: "Arrivez dix minutes en avance", ar: "احضر قبل عشر دقائق", da: "جي عشر دقايق قبل" })}</li>
                <li><b>3</b>{t({ en: "Lift. No card, no pitch.", fr: "Soulevez. Sans carte, sans discours.", ar: "ارفع. دون بطاقة، ودون عروض بيع.", da: "هز. بلا كارطة، بلا بيع." })}</li>
              </ol>
            </div>
            <NextClass />
          </div>
        </div>
        <ul className="fg-facts">
          <li><b>{CAP}</b><p>{t({ en: <><strong>People per class, never more.</strong> Six racks, two lifters to a rack.</>, fr: <><strong>Personnes par cours, jamais plus.</strong> Six racks, deux pratiquants par rack.</>, ar: <><strong>شخصًا في الحصة، لا أكثر أبدًا.</strong> ستة أقفاص، ورافعان في كل قفص.</>, da: <><strong>واحد ف الحصة، عمرهم ما يكونو كثر.</strong> ستة راكات، جوج ف كل راك.</> })}</p></li>
          <li><b dir="ltr">5<i>{t({ en: "am", fr: "h", ar: ":00", da: ":00" })}</i></b><p>{t({ en: <><strong>Open gym unlocks on weekdays.</strong> Classes run from six until nine at night.</>, fr: <><strong>L’accès libre ouvre en semaine.</strong> Les cours ont lieu de six heures à vingt et une heures.</>, ar: <><strong>تُفتح الصالة في أيام الأسبوع.</strong> وتمتد الحصص من السادسة حتى التاسعة ليلًا.</>, da: <><strong>الصالة الحرة كتحل ف أيام السيمانة.</strong> والحصص من الستة حتى التسعود الليل.</> })}</p></li>
          <li><b>{COACHES.length}</b><p>{t({ en: <><strong>Coaches. One of them runs every class.</strong> Nobody lifts unwatched.</>, fr: <><strong>Coachs. L’un d’eux mène chaque cours.</strong> Personne ne soulève sans être regardé.</>, ar: <><strong>مدرّبين. أحدهم يقود كل حصة.</strong> لا أحد يرفع دون مراقبة.</>, da: <><strong>كوتشات. واحد منهم كيدير كل حصة.</strong> حتى واحد ما كيهز بلا ما يتشاف.</> })}</p></li>
        </ul>
      </section>

      <section className="fg-week" id="schedule" aria-labelledby="h-week">
        <SectionHead no="01" label={t({ en: "The week", fr: "La semaine", ar: "الأسبوع", da: "السيمانة" })} id="h-week" aside={<><p>{t({ en: `Pick a block to book it. Cancel up to ${LATE_CANCEL_HOURS} hours before and it does not count.`, fr: `Choisissez un bloc pour le réserver. Annulez jusqu’à ${LATE_CANCEL_HOURS} heures avant et il n’est pas décompté.`, ar: "اختر كتلة لتحجزها. ألغِ حتى ساعتين قبل موعدها ولن تُحتسب.", da: "ختار بلوك باش تحجزو. لغي حتى لجوج سوايع قبل وما كيتحسبش." })}</p><Link className="fg-link" href={`${BASE}/schedule`}>{t({ en: "Open the full schedule", fr: "Ouvrir le planning complet", ar: "افتح الجدول الكامل", da: "حل البرنامج كامل" })} <span aria-hidden="true">{a}</span></Link></>}>
          {t({ en: <>{CLASSES_PER_WEEK} CLASSES. <span>{CAP} SPOTS IN EACH.</span></>, fr: <>{CLASSES_PER_WEEK} COURS. <span>{CAP} PLACES DANS CHACUN.</span></>, ar: <>{CLASSES_PER_WEEK} حصة. <span>{CAP} مكانًا في كلٍّ منها.</span></>, da: <>{CLASSES_PER_WEEK} حصة. <span>{CAP} بلاصة ف كل وحدة.</span></> })}
        </SectionHead>
        <Timetable />
      </section>

      <MaxCalc />

      <section className="fg-shot" aria-label={t({ en: "On the platform", fr: "Sur la plateforme", ar: "على المنصة", da: "ف البلاتفورم" })}>
        <img src={`${IMG}/deadlift.webp`} alt={t({ en: "Chalked hands gripping a loaded barbell before a deadlift", fr: "Des mains couvertes de magnésie agrippent une barre chargée avant un soulevé de terre", ar: "يدان عليهما المغنيسيا تقبضان على بار محمّل قبل رفعة ميتة", da: "يدين فيهم المانيزي شادين بار معمّر قبل ديدليفت" })} width={1200} height={897} loading="lazy" decoding="async" />
        <p className="fg-shot-line">{t({ en: <>EVERY LIFT COACHED.<br /><span>EVERY REP COUNTED.</span></>, fr: <>CHAQUE MOUVEMENT COACHÉ.<br /><span>CHAQUE RÉPÉTITION COMPTÉE.</span></>, ar: <>كل رفعة بإشراف.<br /><span>كل تكرار محسوب.</span></>, da: <>كل رفعة مع الكوتش.<br /><span>كل مرة محسوبة.</span></> })}</p>
        <p className="fg-shot-cap"><span>{t({ en: "Platform 3", fr: "Plateforme 3", ar: "المنصة 3", da: "البلاتفورم 3" })}</span><span>{t({ en: "Chalk is allowed", fr: "Magnésie autorisée", ar: "المغنيسيا مسموحة", da: "المانيزي مسموحة" })}</span><span>{t({ en: "Swept up nightly", fr: "Balayée chaque soir", ar: "تُكنس كل ليلة", da: "كتتشطب كل ليلة" })}</span></p>
      </section>

      <section className="fg-prog" id="classes" aria-labelledby="h-prog">
        <SectionHead no="03" label={t({ en: "The programme", fr: "Le programme", ar: "البرنامج", da: "البرنامج" })} id="h-prog" aside={<><p>{t({ en: "Five classes on an eight-week cycle. Read it like the sheet on the wall: what you lift, how the hour is spent and who it is for.", fr: "Cinq cours sur un cycle de huit semaines. À lire comme la feuille affichée au mur : ce que vous soulevez, comment l’heure se passe et à qui elle s’adresse.", ar: "خمس حصص في دورة من ثمانية أسابيع. اقرأها كالورقة المعلّقة على الجدار: ماذا ترفع، وكيف تمضي الساعة، ولمن هي.", da: "خمسة ديال الحصص ف دورة ديال تمنية سيمانات. قراها بحال الورقة اللي ف الحيط: شنو كتهز، كيفاش كتدوز الساعة ولمن هي." })}</p><Link className="fg-link" href={`${BASE}/classes`}>{t({ en: "All classes in detail", fr: "Tous les cours en détail", ar: "كل الحصص بالتفصيل", da: "كاع الحصص بالتفصيل" })} <span aria-hidden="true">{a}</span></Link></>}>
          {t({ en: <>WHAT WE TRAIN, <span>MINUTE BY MINUTE.</span></>, fr: <>CE QU’ON TRAVAILLE, <span>MINUTE PAR MINUTE.</span></>, ar: <>ما نتدرّب عليه، <span>دقيقة بدقيقة.</span></>, da: <>شنو كندربو، <span>دقيقة بدقيقة.</span></> })}
        </SectionHead>
        <ProgrammeSheet />
        <p className="fg-prog-foot"><span>{t({ en: "Sheet 1 of 1", fr: "Feuille 1 sur 1", ar: "الورقة 1 من 1", da: "الورقة 1 من 1" })}</span><span>{t({ en: "Bars drawn to one scale: a full bar is sixty minutes", fr: "Barres à la même échelle : une barre pleine fait soixante minutes", ar: "الأشرطة مرسومة بمقياس واحد: الشريط الكامل ستون دقيقة", da: "الشرائط مرسومين بنفس القياس: الشريط الكامل هو ستين دقيقة" })}</span><span>{t({ en: `Every class capped at ${CAP}`, fr: `Chaque cours limité à ${CAP}`, ar: `كل حصة بحد أقصى ${CAP}`, da: `كل حصة ماشي كثر من ${CAP}` })}</span></p>
      </section>

      <section className="fg-coaches" aria-labelledby="h-coaches">
        <SectionHead no="04" label={t({ en: "The coaches", fr: "Les coachs", ar: "المدرّبون", da: "الكوتشات" })} id="h-coaches" aside={<><p>{t({ en: "Every class is led by one of us. We know your name by your second visit and your squat by your third.", fr: "Chaque cours est mené par l’un de nous. Nous connaissons votre prénom dès la deuxième visite et votre squat dès la troisième.", ar: "يقود كل حصة واحد منا. نعرف اسمك في زيارتك الثانية وقرفصاءك في الثالثة.", da: "كل حصة كيديرها واحد فينا. كنعرفو سميتك ف الزيارة التانية والسكوات ديالك ف التالتة." })}</p><Link className="fg-link" href={`${BASE}/coaches`}>{t({ en: "Meet the coaches", fr: "Rencontrer les coachs", ar: "تعرّف إلى المدرّبين", da: "تعرف على الكوتشات" })} <span aria-hidden="true">{a}</span></Link></>}>
          {t({ en: <>FOUR COACHES. <span>ONE STANDARD.</span></>, fr: <>QUATRE COACHS. <span>UNE SEULE EXIGENCE.</span></>, ar: <>أربعة مدرّبين. <span>معيار واحد.</span></>, da: <>ربعة ديال الكوتشات. <span>معيار واحد.</span></> })}
        </SectionHead>
        <div className="fg-posters">{COACHES.map((c, n) => <CoachPoster key={c.id} c={c} i={n} />)}</div>
      </section>

      <section className="fg-four" aria-labelledby="h-four">
        <SectionHead no="05" label={t({ en: "Starting out", fr: "Débuter", ar: "البداية", da: "البداية" })} id="h-four" aside={<p>{t({ en: "Never touched a barbell? Good. This is the first month as we actually run it: eight classes, which is exactly what Core covers.", fr: "Jamais touché une barre ? Tant mieux. Voici le premier mois tel que nous le menons vraiment : huit cours, exactement ce que couvre Core.", ar: "لم تلمس بارًا من قبل؟ جيد. هذا هو الشهر الأول كما ننفّذه فعلًا: ثماني حصص، وهو بالضبط ما تغطيه Core.", da: "عمرك ما قستي البار؟ مزيان. هادا هو الشهر اللول كيفما كنديروه بصح: تمنية ديال الحصص، وهادشي بالضبط اللي فيه Core." })}</p>}>
          {t({ en: <>YOUR FIRST <span>FOUR WEEKS.</span></>, fr: <>VOS QUATRE <span>PREMIÈRES SEMAINES.</span></>, ar: <>أسابيعك <span>الأربعة الأولى.</span></>, da: <>الربع سيمانات <span>اللولين ديالك.</span></> })}
        </SectionHead>
        {PHOTOS.chalk && <img className="fg-four-tex" src={`${IMG}/chalk.webp`} alt="" width={1264} height={848} loading="lazy" decoding="async" />}
        <ol className="fg-stairs">
          {FIRST_FOUR.map((w, n) => (
            <li key={w.title.en} style={{ ["--i" as string]: n }}>
              <p className="fg-stairs-wk">{t({ en: "Week", fr: "Semaine", ar: "الأسبوع", da: "السيمانة" })} <b>{n + 1}</b></p>
              <h3>{t(w.title)}</h3>
              <p className="fg-stairs-body">{t(w.body)}</p>
              <dl><div><dt>{t({ en: "Sessions", fr: "Séances", ar: "الحصص", da: "الحصص" })}</dt><dd>{t(w.sessions)}</dd></div><div><dt>{t({ en: "On the bar", fr: "Sur la barre", ar: "على البار", da: "ف البار" })}</dt><dd>{t(w.load)}</dd></div></dl>
            </li>
          ))}
        </ol>
        <div className="fg-four-cta"><Link className="fg-btn" href={`${BASE}/trial`}>{t({ en: "Start with week one, free", fr: "Commencer par la semaine 1, offerte", ar: "ابدأ بالأسبوع الأول مجانًا", da: "بدا بالسيمانة اللولة، بلاش" })}<span className="fg-arr" aria-hidden="true">{a}</span></Link><p>{t({ en: "After week four, Heavy Day opens up: eight-week cycles on squat, bench and deadlift, with percentages from your tested numbers.", fr: "Après la quatrième semaine, Heavy Day s’ouvre : des cycles de huit semaines sur squat, développé couché et soulevé de terre, avec des pourcentages de vos charges testées.", ar: "بعد الأسبوع الرابع تُفتح Heavy Day: دورات من ثمانية أسابيع على القرفصاء والبنش والرفعة الميتة، بنسب من أرقامك المختبرة.", da: "من بعد السيمانة الرابعة كتحل Heavy Day: دورات ديال تمنية سيمانات على السكوات، البنش والديدليفت، بنسب من الأرقام اللي جربتي." })}</p></div>
      </section>

      <section className="fg-floor" aria-labelledby="h-floor">
        <div className="fg-floor-pics">
          <figure><img src={`${IMG}/class.webp`} alt={t({ en: "The conditioning floor: rowers, air bikes and kettlebells under warm lights", fr: "L’espace conditionnement : rameurs, air bikes et kettlebells sous une lumière chaude", ar: "صالة اللياقة: أجهزة تجديف ودراجات هوائية وكيتلبل تحت أضواء دافئة", da: "البلاصة ديال اللياقة: رامورات، بيكالات ديال الهوا وكيتلبلات تحت ضو سخون" })} width={1200} height={897} loading="lazy" decoding="async" /><figcaption>{t({ en: "Conditioning floor", fr: "Espace conditionnement", ar: "صالة اللياقة", da: "البلاصة ديال اللياقة" })}</figcaption></figure>
          {PHOTOS.kettlebells && <figure className="fg-floor-pic2"><img src={`${IMG}/kettlebells.webp`} alt={t({ en: "A row of chalky cast-iron kettlebells on the gym floor along the yellow line, heaviest nearest the camera", fr: "Une rangée de kettlebells en fonte couverts de magnésie le long de la ligne jaune, les plus lourds au premier plan", ar: "صف من الكيتلبل الحديدية المغطاة بالمغنيسيا على أرضية الصالة بمحاذاة الخط الأصفر، والأثقل أقربها إلى الكاميرا", da: "صف ديال الكيتلبلات ديال الحديد فيهم المانيزي ف الأرض حدا الخط الصفر، التقال قراب للكاميرا" })} width={1264} height={848} loading="lazy" decoding="async" /><figcaption>{t({ en: "4 to 32 kg, in pairs", fr: "De 4 à 32 kg, par paires", ar: "من 4 إلى 32 kg، أزواجًا", da: "من 4 حتى 32 kg، جوج بجوج" })}</figcaption></figure>}
        </div>
        <div className="fg-floor-spec">
          <SectionHead no="06" label={t({ en: "The floor", fr: "La salle", ar: "الصالة", da: "الصالة" })} id="h-floor">{t({ en: <>WHAT IS <span>ON IT.</span></>, fr: <>CE QU’ON <span>Y TROUVE.</span></>, ar: <>ما الذي <span>فيها.</span></>, da: <>شنو <span>كاين فيها.</span></> })}</SectionHead>
          <dl className="fg-spec">
            {FLOOR.map(([n, unit, label, note]) => <div key={label.en}><dt>{t(label)}</dt><dd><b dir="ltr">{t(n)}{unit && <i>{unit}</i>}</b><span>{t(note)}</span></dd></div>)}
          </dl>
          <p className="fg-floor-open"><b>{t({ en: "Open gym", fr: "Accès libre", ar: "الصالة المفتوحة", da: "الصالة الحرة" })}</b><span>{t({ en: "Mon to Fri, 5am to 11pm", fr: "Du lundi au vendredi, 5 h – 23 h", ar: "من الاثنين إلى الجمعة، 5:00 – 23:00", da: "من التنين حتى للجمعة، 5:00 – 23:00" })}</span><span>{t({ en: "Sat and Sun, 7am to 8pm", fr: "Samedi et dimanche, 7 h – 20 h", ar: "السبت والأحد، 7:00 – 20:00", da: "السبت والحد، 7:00 – 20:00" })}</span><span>{t({ en: "Members on Core and Unlimited", fr: "Membres Core et Illimité", ar: "لأعضاء Core وغير المحدود", da: "للأعضاء ف Core وبلا حدود" })}</span></p>
        </div>
      </section>

      <section className="fg-plans" id="plans" aria-labelledby="h-plans">
        <SectionHead no="07" label={t({ en: "Membership", fr: "Abonnements", ar: "الاشتراك", da: "الاشتراك" })} id="h-plans" aside={<><p>{t({ en: "No joining fee and no annual contract. Tell us how often you will train and we will show you what each plan costs for that month.", fr: "Ni frais d’inscription ni contrat annuel. Dites-nous à quelle fréquence vous vous entraînerez et nous vous montrerons ce que coûte chaque formule ce mois-là.", ar: "لا رسوم انضمام ولا عقد سنوي. أخبرنا كم مرة ستتدرّب وسنريك تكلفة كل خطة في ذلك الشهر.", da: "لا خلاص التسجيل لا عقد ديال العام. قول لينا شحال غادي تدرب ونوريوك شحال كيسوا كل اشتراك ف داك الشهر." })}</p><Link className="fg-link" href={`${BASE}/membership`}>{t({ en: "Everything each plan includes", fr: "Tout ce que comprend chaque formule", ar: "كل ما تتضمنه كل خطة", da: "كلشي اللي فيه كل اشتراك" })} <span aria-hidden="true">{a}</span></Link></>}>
          {t({ en: <>PAY FOR WHAT <span>YOU TRAIN.</span></>, fr: <>PAYEZ CE QUE <span>VOUS PRATIQUEZ.</span></>, ar: <>ادفع مقابل <span>ما تتدرّبه.</span></>, da: <>خلص على <span>داكشي اللي كتدرب.</span></> })}
        </SectionHead>
        <PlanMaths />
        <ul className="fg-terms">{TERMS.map(([n, d]) => <li key={n.en}><b>{t(n)}</b><span>{t(d)}</span></li>)}</ul>
      </section>

      <section className="fg-close" aria-labelledby="h-close">
        <h2 id="h-close">{t({ en: <>FIRST CLASS<br />IS ON US.</>, fr: <>LE PREMIER COURS<br />EST OFFERT.</>, ar: <>الحصة الأولى<br />علينا.</>, da: <>أول حصة<br />علينا.</> })}</h2>
        <div className="fg-close-side">
          <p>{t({ en: "Pick any Barbell Basics, Engine 30, Kettlebell Flow or Unlock class this week. Arrive ten minutes early and a coach will set you up.", fr: "Choisissez n’importe quel cours Barbell Basics, Engine 30, Kettlebell Flow ou Unlock cette semaine. Arrivez dix minutes en avance et un coach vous installera.", ar: "اختر أي حصة Barbell Basics أو Engine 30 أو Kettlebell Flow أو Unlock هذا الأسبوع. احضر قبل عشر دقائق وسيجهّزك مدرّب.", da: "ختار أي حصة Barbell Basics، Engine 30، Kettlebell Flow ولا Unlock هاد السيمانة. جي عشر دقايق قبل والكوتش يوجدك." })}</p>
          <div className="fg-cta">
            <Link className="fg-btn fg-btn-lg fg-btn-dark" href={`${BASE}/trial`}>{t({ en: "Pick your free class", fr: "Choisir votre cours offert", ar: "اختر حصتك المجانية", da: "ختار الحصة ديالك اللي بلاش" })}<span className="fg-arr" aria-hidden="true">{a}</span></Link>
            <Link className="fg-btn fg-btn-lg fg-btn-line" href={`${BASE}/visit`}>{t({ en: "Hours and directions", fr: "Horaires et accès", ar: "المواعيد والطريق", da: "الأوقات والطريق" })}</Link>
          </div>
          <p className="fg-close-addr"><bdi dir="ltr">{ADDRESS}</bdi> · {t({ en: "Free parking behind the building", fr: "Parking gratuit derrière le bâtiment", ar: "موقف مجاني خلف المبنى", da: "باركينگ بلاش مور البني" })}</p>
        </div>
      </section>
    </>
  );
}
