import { Suspense } from "react";
import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, FINISH, KINDS, KIND_LIST, W, usd, weeks } from "../../data";
import { EstimateFromLink } from "../../EstimateFromLink";
import { I18N } from "../../i18n";
import { RoomGlyph } from "../../Plans";

export const generateMetadata = () => pageMeta(I18N, "/estimate", {
  title: W.estimate,
  description: { en: "Get an honest price range for your kitchen, bathroom, basement or deck in Denver, then book a free site visit.", fr: "Obtenez une fourchette de prix honnête pour votre cuisine, salle de bains, sous-sol ou terrasse à Denver, puis réservez une visite gratuite.", ar: "احصل على نطاق سعر صادق لمطبخك أو حمّامك أو قبوك أو شرفتك في دنفر، ثم احجز زيارة ميدانية مجانية.", da: "خود ثمن تقريبي بالمعقول لكوزينتك، الحمّام، الكاڤ ولا التيراس ف دنڤر، ومن بعد حجز زيارة بلاش." },
});

export default async function Page() {
  const i = await getI18n(I18N);
  const { t } = i;
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(W.home) }, { href: `${BASE}/estimate`, label: t(W.estimate) }]} eyebrow={t({ en: "Four questions, one honest range", fr: "Quatre questions, une fourchette honnête", ar: "أربعة أسئلة، ونطاق سعر صادق", da: "ربعة ديال الأسئلة، وثمن بالمعقول" })} title={t(W.estimate)}
        intro={t({ en: "The same rates our estimators use on site. Save your estimate to compare options, or book a free site visit to turn it into a fixed quote.", fr: "Les mêmes tarifs que nos estimateurs sur place. Enregistrez votre estimation pour comparer des options, ou réservez une visite gratuite pour la transformer en devis ferme.", ar: "الأسعار نفسها التي يستخدمها مقدّرونا في الموقع. احفظ تقديرك لتقارن بين الخيارات، أو احجز زيارة ميدانية مجانية لتحويله إلى عرض سعر ثابت.", da: "نفس الأثمنة اللي كيخدمو بيها المقدرين ديالنا ف البلاصة. حفظ التقدير باش تقارن، ولا حجز زيارة بلاش باش يولي دوفي ثابت." })} />
      <section className="ks-section ks-est-sec" id="visit"><Suspense fallback={<div className="ks-skeleton" />}><EstimateFromLink /></Suspense></section>
      <section className="ks-section ks-rates" aria-labelledby="ks-rates-h">
        <h2 className="ks-mono" id="ks-rates-h">{t({ en: "The rates behind the range", fr: "Les tarifs derrière la fourchette", ar: "الأسعار التي يقوم عليها النطاق", da: "الأثمنة اللي مبني عليها التقدير" })}</h2>
        <div className="ks-rates-grid">
          <table className="ks-rate-table">
            <caption className="ks-sr">{t({ en: "Rate per square foot, by room and finish", fr: "Tarif au pied carré, par pièce et finition", ar: "السعر للقدم المربع، حسب الغرفة والتشطيب", da: "الثمن للقدم المربع، على حساب البيت والفينيسيون" })}</caption>
            <thead><tr><th scope="col" className="ks-mono">{t(W.room)}</th>{FINISH.map((f) => <th scope="col" key={f.id} className="ks-mono">{t(f.name)}<small dir="ltr">× {f.mult.toFixed(2)}</small></th>)}<th scope="col" className="ks-mono ks-rate-wk">{t(W.onSite)}</th></tr></thead>
            <tbody>
              {KIND_LIST.map((k) => (
                <tr key={k}>
                  <th scope="row"><RoomGlyph kind={k} />{t(KINDS[k].name)}</th>
                  {FINISH.map((f) => <td key={f.id}><b>{usd(i, Math.round(KINDS[k].base * f.mult))}</b><small className="ks-mono">{t({ en: " /sq ft", fr: " /pi²", ar: " للقدم²", da: " للقدم²" })}</small></td>)}
                  <td className="ks-mono ks-rate-wk">{weeks(i, KINDS[k].weeks)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <ul className="ks-rate-notes">
            <li>{t({ en: <><b>The range</b> runs from 12% under the midpoint to 15% over it, because a site visit always finds something.</>, fr: <><b>La fourchette</b> va de 12 % sous la valeur médiane à 15 % au-dessus, car une visite trouve toujours quelque chose.</>, ar: <><b>النطاق</b> يمتد من 12% تحت القيمة الوسطى إلى 15% فوقها، لأن الزيارة الميدانية تكشف دائمًا شيئًا ما.</>, da: <><b>التقدير</b> كيمشي من 12% تحت الوسط حتى 15% فوقو، حيت الزيارة ديما كتلقى شي حاجة.</> })}</li>
            <li>{t({ en: <><b>Upgrades</b> are fixed figures, added as lines of their own. The quote uses the same ones.</>, fr: <><b>Les options</b> sont des montants fixes, ajoutés sur des lignes à part. Le devis reprend les mêmes.</>, ar: <><b>الإضافات</b> أرقام ثابتة تُضاف كبنود مستقلة. ويستخدم عرض السعر الأرقام نفسها.</>, da: <><b>الزيادات</b> أرقام ثابتين، كيتزادو ف سطور بوحدهم. والدوفي كيخدم بنفس الأرقام.</> })}</li>
            <li>{t({ en: <><b>Not in the rate:</b> appliances, window coverings, and anything hidden behind finishes, which is priced and signed before we touch it.</>, fr: <><b>Non compris :</b> l’électroménager, les habillages de fenêtres, et tout ce qui est caché derrière les finitions, chiffré et signé avant d’y toucher.</>, ar: <><b>غير مشمول في السعر:</b> الأجهزة وستائر النوافذ، وأي شيء مخفي خلف التشطيبات، ويُسعَّر ويُوقَّع قبل أن نلمسه.</>, da: <><b>ما داخلش ف الثمن:</b> الآلات، الريدوات، وأي حاجة مخبية مور الفينيسيون، كتتحسب وتتسينا قبل ما نقيسوها.</> })}</li>
            <li>{t({ en: <><b>Updated every quarter</b> from our own invoices across the Denver metro.</>, fr: <><b>Mis à jour chaque trimestre</b> d’après nos propres factures dans l’agglomération de Denver.</>, ar: <><b>تُحدَّث كل ثلاثة أشهر</b> من فواتيرنا الفعلية في أنحاء منطقة دنفر.</>, da: <><b>كيتجددو كل تلت شهور</b> من الفاتورات ديالنا ف دنڤر والنواحي.</> })}</li>
          </ul>
        </div>
      </section>
      <section className="ks-section ks-next" aria-labelledby="ks-next-h">
        <h2 className="ks-mono" id="ks-next-h">{t({ en: "What happens after you book", fr: "Ce qui se passe après la réservation", ar: "ما الذي يحدث بعد الحجز", da: "شنو كيوقع من بعد الحجز" })}</h2>
        <ol>
          <li><b>{t({ en: "45 min", fr: "45 min", ar: "45 دقيقة", da: "45 دقيقة" })}</b><strong>{t({ en: "Free site visit", fr: "Visite gratuite", ar: "زيارة ميدانية مجانية", da: "زيارة بلاش" })}</strong><span>{t({ en: "An estimator measures the room, looks behind what can be opened and asks what you want from it.", fr: "Un estimateur mesure la pièce, regarde derrière ce qui peut s’ouvrir et vous demande ce que vous en attendez.", ar: "يقيس المقدّر الغرفة، وينظر خلف ما يمكن فتحه، ويسألك عمّا تريده منها.", da: "المقدر كيقيس البيت، كيشوف مور اللي يتحل وكيسولك شنو بغيتي منو." })}</span></li>
          <li><b>{t({ en: "5 days", fr: "5 jours", ar: "5 أيام", da: "5 أيام" })}</b><strong>{t({ en: "Fixed quote", fr: "Devis ferme", ar: "عرض سعر ثابت", da: "دوفي ثابت" })}</strong><span>{t({ en: "Every line priced, allowances and exclusions written down. It cannot move more than 5% without your signature.", fr: "Chaque ligne chiffrée, provisions et exclusions écrites. Il ne peut pas bouger de plus de 5 % sans votre signature.", ar: "كل بند مسعّر، والمبالغ المخصّصة والاستثناءات مكتوبة. ولا يمكن أن يتغيّر بأكثر من 5% دون توقيعك.", da: "كل سطر محسوب، والميزانيات المحددة واللي ما داخلش مكتوبين. وما يقدرش يتحرك كثر من 5% بلا السينياتور ديالك." })}</span></li>
          <li><b>{t({ en: "6 to 8 wks", fr: "6 à 8 sem.", ar: "6 إلى 8 أسابيع", da: "6 حتى 8 سيمانات" })}</b><strong>{t({ en: "Start on site", fr: "Démarrage du chantier", ar: "بدء العمل في الموقع", da: "البداية ف الشانطي" })}</strong><span>{t({ en: "Design, selections and permits fill the wait. Cabinets are on order before we open a wall.", fr: "Conception, choix et permis occupent l’attente. Les meubles sont commandés avant que nous ouvrions un mur.", ar: "يملأ التصميم والاختيارات والتصاريح فترة الانتظار. وتكون الخزائن قيد الطلب قبل أن نفتح أي جدار.", da: "التصميم، الاختيارات والرخص كيعمرو وقت التسناية. والنماليات كيكونو متطلبين قبل ما نحلو حتى حيط." })}</span></li>
        </ol>
      </section>
    </>
  );
}
