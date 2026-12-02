import Link from "@/kit/i18n/client";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, CAP, CLASSES, KIND_LABEL, LEVEL, TONE_NAME, TONE_PLATE, W, arrow, mins, ofFive, timesWeek } from "../../data";
import { I18N } from "../../i18n";
import { Dots, Minutes, PageTop, PlateFace, PlateKey, ProgrammeSheet, coachesOf, perWeek } from "../../parts";

export const generateMetadata = () => pageMeta(I18N, "/classes", {
  title: { en: "Classes", fr: "Cours", ar: "الحصص", da: "الحصص" },
  description: {
    en: "Barbell Basics, Heavy Day, Engine 30, Kettlebell Flow and Unlock: what each class is, who it's for and how hard it is.",
    fr: "Barbell Basics, Heavy Day, Engine 30, Kettlebell Flow et Unlock : ce qu’est chaque cours, à qui il s’adresse et son niveau d’intensité.",
    ar: "Barbell Basics وHeavy Day وEngine 30 وKettlebell Flow وUnlock: ما هي كل حصة، ولمن هي، وما مدى صعوبتها.",
    da: "Barbell Basics، Heavy Day، Engine 30، Kettlebell Flow وUnlock: شنو هي كل حصة، لمن هي وشحال صعيبة.",
  },
});

export default async function Page() {
  const i = await getI18n(I18N);
  const { t } = i;
  return (
    <>
      <PageTop crumbs={[{ href: BASE, label: t(W.home) }, { href: `${BASE}/classes`, label: t(W.classes) }]} eyebrow={t({ en: "Five classes, one eight-week cycle", fr: "Cinq cours, un cycle de huit semaines", ar: "خمس حصص، ودورة واحدة من ثمانية أسابيع", da: "خمسة ديال الحصص، دورة وحدة ديال تمنية سيمانات" })} title={t({ en: "CLASSES", fr: "COURS", ar: "الحصص", da: "الحصص" })} kind="classes"
        intro={t({ en: "Every class is coached, capped at twelve and scaled to you. Start with Barbell Basics if you are new to lifting; after four weeks Heavy Day opens up.", fr: "Chaque cours est coaché, limité à douze personnes et adapté à vous. Commencez par Barbell Basics si vous débutez ; après quatre semaines, Heavy Day s’ouvre.", ar: "كل حصة بإشراف مدرّب، وبحد أقصى اثني عشر شخصًا، ومكيّفة على مستواك. ابدأ بـBarbell Basics إن كنت جديدًا على رفع الأثقال؛ وبعد أربعة أسابيع تُفتح Heavy Day.", da: "كل حصة مع الكوتش، ماشي كثر من تناش، ومقادة على قدك. بدا بـBarbell Basics إلا كنتي جديد ف رفع الأثقال؛ ومن بعد ربع سيمانات كتحل Heavy Day." })}
        aside={<PlateKey />} />
      <section className="fg-prog" aria-label={t({ en: "The programme sheet", fr: "La feuille du programme", ar: "ورقة البرنامج", da: "الورقة ديال البرنامج" })}>
        <ProgrammeSheet />
        <p className="fg-prog-foot"><span>{t({ en: "Sheet 1 of 1", fr: "Feuille 1 sur 1", ar: "الورقة 1 من 1", da: "الورقة 1 من 1" })}</span><span>{t({ en: "Bars drawn to one scale: a full bar is sixty minutes", fr: "Barres à la même échelle : une barre pleine fait soixante minutes", ar: "الأشرطة مرسومة بمقياس واحد: الشريط الكامل ستون دقيقة", da: "الشرائط مرسومين بنفس القياس: الشريط الكامل هو ستين دقيقة" })}</span><span>{t({ en: `Every class capped at ${CAP}`, fr: `Chaque cours limité à ${CAP}`, ar: `كل حصة بحد أقصى ${CAP}`, da: `كل حصة ماشي كثر من ${CAP}` })}</span></p>
      </section>
      <section className="fg-section" aria-labelledby="h-each">
        <h2 id="h-each" className="fg-k">{t({ en: "Each class in detail", fr: "Chaque cours en détail", ar: "كل حصة بالتفصيل", da: "كل حصة بالتفصيل" })}</h2>
        <ol className="fg-class-list">
          {CLASSES.map((c, n) => (
            <li key={c.id} className="fg-class-row" data-tone={c.tone}>
              <div className="fg-class-row-head">
                <Link href={`${BASE}/classes/${c.slug}`} className="fg-class-row-plate" tabIndex={-1} aria-hidden="true"><PlateFace tone={c.tone} id={`row-${c.id}`} /></Link>
                <p className="fg-k"><span dir="ltr">{String(n + 1).padStart(2, "0")}</span>{t(KIND_LABEL[c.kind])} · {t(LEVEL[c.level])} · {mins(i, c.mins)}</p>
                <h3><Link href={`${BASE}/classes/${c.slug}`}>{c.name}</Link></h3>
              </div>
              <div className="fg-class-row-body">
                <p>{t(c.long)}</p>
                <Minutes c={c} />
              </div>
              <div className="fg-class-row-side">
                <dl className="fg-facts-dl">
                  <div><dt>{t(W.intensity)}</dt><dd><Dots n={c.intensity} /> <span className="fg-sr">{ofFive(i, c.intensity)}</span></dd></div>
                  <div><dt>{t({ en: "Plate", fr: "Disque", ar: "القرص", da: "الديسك" })}</dt><dd><bdi dir="ltr">{TONE_PLATE[c.tone]}</bdi>, {t(TONE_NAME[c.tone])}</dd></div>
                  <div><dt>{t(W.coaches)}</dt><dd>{coachesOf(c.id).map((x) => t(x.first)).join(i.lang === "en" || i.lang === "fr" ? ", " : "، ")}</dd></div>
                  <div><dt>{t({ en: "Runs", fr: "Fréquence", ar: "التكرار", da: "شحال من مرة" })}</dt><dd>{timesWeek(i, perWeek(c.id))}</dd></div>
                </dl>
                <Link className="fg-btn fg-btn-sm fg-btn-ghost" href={`${BASE}/classes/${c.slug}`}>{t({ en: "Times and booking", fr: "Horaires et réservation", ar: "المواعيد والحجز", da: "الأوقات والحجز" })}<span className="fg-arr" aria-hidden="true">{arrow(i)}</span></Link>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
