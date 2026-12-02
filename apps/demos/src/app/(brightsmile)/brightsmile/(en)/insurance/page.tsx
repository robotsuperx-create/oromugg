import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { BASE, C, CARE_PLAN, COVER, INSURERS, usd } from "../../data";
import { I18N } from "../../i18n";
import { PriceSchedule } from "../../PriceSchedule";
import { CareCard } from "../../parts";
import { CarePlanForm, Estimator } from "../../Estimator";

const TITLE = { en: "Insurance & prices", fr: "Assurance & tarifs", ar: "التأمين والأسعار", da: "التأمين والأثمنة" };

export const generateMetadata = () => pageMeta(I18N, "/insurance", {
  title: TITLE,
  description: {
    en: `In-network PPO plans, a cost estimator, our full price list and the $${CARE_PLAN.monthly} a month Care plan for patients without insurance.`,
    fr: `Assurances PPO conventionnées, un simulateur de coût, tous nos tarifs et le forfait Care à ${CARE_PLAN.monthly} $ par mois pour les patients sans assurance.`,
    ar: `خطط PPO ضمن الشبكة، وأداة لتقدير التكلفة، وقائمة أسعارنا كاملة، واشتراك Care بـ${CARE_PLAN.monthly} دولارًا شهريًا للمرضى غير المؤمَّن عليهم.`,
    da: `تأمينات PPO متعاقدين معاها، أداة باش تحسب الثمن، لائحة الأثمنة كاملة والاشتراك ديال Care بـ${CARE_PLAN.monthly} دولار ف الشهر للي ما عندهمش تأمين.`,
  },
});

export default async function Page() {
  const i = await getI18n(I18N);
  const { t } = i;
  return (
    <>
      <PageHero crumbs={[{ href: BASE, label: t(C.home) }, { href: `${BASE}/insurance`, label: t(TITLE) }]} eyebrow={t({ en: "No surprises", fr: "Pas de surprise", ar: "بلا مفاجآت", da: "بلا مفاجآت" })} title={t(TITLE)}
        intro={t({ en: "We file claims for you, check your benefits before your visit and give you a written estimate before any treatment.", fr: "Nous envoyons les demandes de remboursement pour vous, vérifions vos droits avant la visite et vous remettons un devis écrit avant tout soin.", ar: "نقدّم المطالبات نيابةً عنك، ونتحقق من مزاياك قبل زيارتك، ونعطيك تقديرًا مكتوبًا قبل أي علاج.", da: "حنا اللي كنصيفطو الملفات بلاصتك، كنشوفو الحقوق ديالك قبل الزيارة وكنعطيوك تقدير مكتوب قبل أي علاج." })} />
      <section className="bs-section bs-ins">
        <div>
          <h2 className="bs-h2">{t({ en: "In network with", fr: "Conventionnés avec", ar: "ضمن شبكة", da: "متعاقدين مع" })}</h2>
          <ul className="bs-insurers">{INSURERS.map((n) => <li key={n}>{n}<small>PPO</small></li>)}</ul>
          <p className="bs-muted">{t({ en: "Out of network or on an HMO plan? We'll still file the claim, and many PPO plans pay toward out-of-network care.", fr: "Hors réseau ou assuré en HMO ? Nous envoyons quand même la demande, et beaucoup d’assurances PPO participent aux soins hors réseau.", ar: "خارج الشبكة أو مشترك في خطة HMO؟ سنقدّم المطالبة رغم ذلك، وكثير من خطط PPO تساهم في تكلفة الرعاية خارج الشبكة.", da: "برا الشبكة ولا عندك تأمين HMO؟ حتى هاكا غادي نصيفطو الملف، وبزاف ديال التأمينات PPO كيخلصو جزء من العلاج برا الشبكة." })}</p>
        </div>
        <div className="bs-cover">
          <h2 className="bs-h3">{t({ en: "How most plans pay", fr: "Comment remboursent la plupart des assurances", ar: "كيف تدفع معظم الخطط", da: "كيفاش كيخلصو أغلب التأمينات" })}</h2>
          <dl>{(["preventive", "basic", "major", "ortho", "cosmetic"] as const).map((c) => <div key={c}><dt>{t(COVER[c].label)}<small dir="ltr">{i.num(Math.round(COVER[c].ppo * 100))}%</small></dt><dd>{t(COVER[c].note)}</dd></div>)}</dl>
        </div>
      </section>
      <section className="bs-section" id="estimate">
        <h2 className="bs-h2">{t({ en: "Estimate your cost", fr: "Estimez votre coût", ar: "قدّر تكلفتك", da: "حسب شحال غادي تخلص" })}</h2>
        <Estimator />
      </section>
      <section className="bs-care" id="care-plan" aria-labelledby="care-h">
        <div className="bs-care-in">
          <div className="bs-care-head">
            <p className="bs-kicker">{t({ en: "For patients without insurance", fr: "Pour les patients sans assurance", ar: "للمرضى غير المؤمَّن عليهم", da: "للي ما عندهمش تأمين" })}</p>
            <h2 id="care-h">{t({ en: "The Brightsmile Care plan", fr: "Le forfait Brightsmile Care", ar: "اشتراك Brightsmile Care", da: "الاشتراك ديال Brightsmile Care" })}</h2>
            <p>{t({ en: "A membership paid straight to us. One adult or child per plan; cancel any time after the first three months.", fr: "Un abonnement payé directement au cabinet. Un adulte ou un enfant par forfait ; résiliable à tout moment après les trois premiers mois.", ar: "عضوية تدفعها لنا مباشرة. بالغ واحد أو طفل واحد لكل اشتراك، ويمكنك الإلغاء في أي وقت بعد الأشهر الثلاثة الأولى.", da: "عضوية كتخلصها لينا نيشان. واحد كبير ولا درّي واحد ف كل اشتراك؛ تقدر تلغيه وقتما بغيتي من بعد التلت شهور اللولين." })}</p>
          </div>
          <CareCard join="#care-join" />
          <div className="bs-care-join" id="care-join">
            <div>
              <h3>{t({ en: "Join in two minutes", fr: "Adhérez en deux minutes", ar: "اشترك في دقيقتين", da: "دخل ف جوج دقايق" })}</h3>
              <p>{t({ en: "Leave your details and we set the plan up at your next visit, or by phone if you would rather not wait.", fr: "Laissez vos coordonnées et nous mettons le forfait en place à votre prochaine visite, ou par téléphone si vous préférez ne pas attendre.", ar: "اترك بياناتك ونفعّل الاشتراك في زيارتك القادمة، أو عبر الهاتف إن كنت لا تريد الانتظار.", da: "خلي المعلومات ديالك ونوجدو الاشتراك ف الزيارة الجاية، ولا ف التيليفون إلا ما بغيتيش تتسنى." })}</p>
            </div>
            <CarePlanForm />
          </div>
        </div>
      </section>
      <section className="bs-section bs-prices" aria-labelledby="list-h">
        <h2 className="bs-h2" id="list-h">{t({ en: "Price list", fr: "Tarifs", ar: "قائمة الأسعار", da: "لائحة الأثمنة" })}</h2>
        <PriceSchedule />
        <p className="bs-muted bs-small bs-list-note">{t({
          en: "Treatment that follows a consultation (a crown, an implant, aligners) is quoted in writing first. We accept HSA and FSA cards, and offer interest-free payments over 12 months for treatment over $500.",
          fr: `Les soins qui suivent une consultation (couronne, implant, aligneurs) font d’abord l’objet d’un devis écrit. Nous acceptons les cartes HSA et FSA, et proposons un paiement sans intérêts sur 12 mois pour les soins de plus de ${usd(i, 500)}.`,
          ar: `العلاج الذي يلي الاستشارة (تاج، زرعة، مقوّمات) يُسعَّر كتابيًا أولًا. نقبل بطاقات HSA وFSA، ونتيح التقسيط دون فوائد على 12 شهرًا للعلاجات التي تتجاوز ${usd(i, 500)}.`,
          da: `العلاج اللي كيجي من بعد الاستشارة (كورونة، زرعة، تقويم) كنعطيوك الثمن ديالو مكتوب هو اللول. كنقبلو الكارطات HSA وFSA، وكاين الخلاص بلا فوائد على 12 شهر للعلاجات اللي فايتين ${usd(i, 500)}.`,
        })}</p>
      </section>
    </>
  );
}
