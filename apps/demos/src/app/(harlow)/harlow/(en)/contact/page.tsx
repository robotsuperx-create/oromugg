import { PageHero } from "@/kit/chrome";
import Link from "@/kit/i18n/client";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { L } from "../../copy";
import { BASE, OFFICE, PHOTOS, PHOTO_ALT } from "../../data";
import { ContactForm } from "../../ContactForm";
import { I18N } from "../../i18n";
import { OfficeFacts, StreetMap } from "../../parts";

export const generateMetadata = () => pageMeta(I18N, "/contact", {
  title: L.contact,
  description: { en: "Harlow & Price LLP, 17 Harbor Lane, Boston. Four minutes from South Station. Call, email or send a message.", fr: "Harlow & Price LLP, 17 Harbor Lane, Boston. À quatre minutes de South Station. Appelez, écrivez ou envoyez un message.", ar: "Harlow & Price LLP، ‏17 Harbor Lane، بوسطن. على بُعد أربع دقائق من محطة South Station. اتصل أو راسلنا أو أرسل رسالة.", da: "Harlow & Price LLP، ‏17 Harbor Lane، بوسطن. ربعة د الدقايق من محطة South Station. عيط، كتب ولا صيفط ميساج." },
});

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(L.home) }, { href: `${BASE}/contact`, label: t(L.contact) }]}
        eyebrow={t({ en: "Financial District, Boston", fr: "Quartier des affaires, Boston", ar: "الحي المالي، بوسطن", da: "الحي المالي، بوسطن" })}
        title={t({ en: "Office and contact", fr: "Bureau et contact", ar: "المكتب والتواصل", da: "المكتب والتواصل" })}
        intro={t({
          en: <>{OFFICE.street}, {OFFICE.city}. Four minutes on foot from South Station.</>,
          fr: <>{OFFICE.street}, {OFFICE.city}. À quatre minutes à pied de South Station.</>,
          ar: <><bdi>{OFFICE.street}, {OFFICE.city}</bdi>. على بُعد أربع دقائق سيرًا من محطة South Station.</>,
          da: <><bdi>{OFFICE.street}, {OFFICE.city}</bdi>. ربعة د الدقايق على رجليك من محطة South Station.</>,
        })} />
      <section className="hp-section hp-contact">
        <div>
          <OfficeFacts />
          <p className="hp-note">{t({
            en: <><b>Have a new legal problem?</b> Use <Link href={`${BASE}/start`}>Start a matter</Link> instead. It runs our conflict check first and gets your story to the right lawyer faster.</>,
            fr: <><b>Un nouveau problème juridique ?</b> Passez plutôt par <Link href={`${BASE}/start`}>Ouvrir un dossier</Link>. Notre vérification des conflits s’y fait d’abord, et votre récit parvient plus vite au bon avocat.</>,
            ar: <><b>لديك مشكلة قانونية جديدة؟</b> استخدم <Link href={`${BASE}/start`}>افتح قضية</Link> بدلًا من ذلك. فهو يجري فحص تعارض المصالح أولًا ويوصل قصتك إلى المحامي المناسب أسرع.</>,
            da: <><b>عندك مشكل قانوني جديد؟</b> دوز من <Link href={`${BASE}/start`}>حلّ ملف</Link> عوض هادي. كيدير التحقق من التعارض هو اللول وكيوصّل الحكاية ديالك للمحامي المناسب بالزربة.</>,
          })}</p>
        </div>
        <ContactForm />
      </section>
      <section className="hp-office hp-office-page" aria-label={t({ en: "Finding the office", fr: "Trouver le bureau", ar: "الوصول إلى المكتب", da: "كيفاش توصل للمكتب" })} data-photo={PHOTOS.exterior ? "" : undefined}>
        <div className="hp-office-info">
          {PHOTOS.exterior && <img className="hp-office-photo" src="/img/harlow/exterior.webp" alt={t(PHOTO_ALT.exterior)} width={1264} height={848} loading="lazy" decoding="async" />}
          <p className="hp-kicker">{t({ en: "Finding us", fr: "Nous trouver", ar: "كيف تجدنا", da: "كيفاش تلقانا" })}</p>
          <h2>{t({ en: "From the station to the fourth floor.", fr: "De la gare au quatrième étage.", ar: "من المحطة إلى الطابق الرابع.", da: "من المحطة حتى للطابق الرابع." })}</h2>
          <ol className="hp-way">
            <li>{t({ en: "Leave South Station by the Summer Street doors.", fr: "Sortez de South Station par les portes de Summer Street.", ar: "اخرج من محطة South Station عبر أبواب Summer Street.", da: "خرج من محطة South Station من البيبان ديال Summer Street." })}</li>
            <li>{t({ en: "Walk up Summer Street and cross the Greenway.", fr: "Remontez Summer Street et traversez la Greenway.", ar: "امشِ في شارع Summer Street واعبر Greenway.", da: "طلع مع شارع Summer Street وقطع Greenway." })}</li>
            <li>{t({ en: "Harbor Lane is the second right. Number 17 is the red-brick townhouse with the navy door and the brass plate.", fr: "Harbor Lane est la deuxième à droite. Le numéro 17 est la maison de ville en brique rouge à la porte bleu marine et à la plaque en laiton.", ar: "Harbor Lane هو الشارع الثاني على اليمين. الرقم 17 هو المبنى المبني بالطوب الأحمر ذو الباب الكحلي واللوحة النحاسية.", da: "Harbor Lane هي الزنقة التانية على اليمين. النمرة 17 هي الدار ديال الياجور الحمر اللي عندها باب زرق غامق وبلاكة ديال النحاس." })}</li>
            <li>{t({ en: "Ring Suite 400. The lift is straight ahead.", fr: "Sonnez au bureau 400. L’ascenseur est droit devant.", ar: "اضغط جرس الجناح 400. المصعد أمامك مباشرة.", da: "ضرب الجرس ديال المكتب 400. الأسانسور قدامك نيشان." })}</li>
          </ol>
        </div>
        <figure className="hp-office-map">
          <StreetMap />
          <figcaption>{t({ en: "Streets simplified.", fr: "Rues simplifiées.", ar: "الشوارع مبسّطة.", da: "الزناقي مبسّطين." })} {t(OFFICE.parking)}</figcaption>
        </figure>
      </section>
    </>
  );
}
