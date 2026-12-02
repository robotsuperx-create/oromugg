"use client";
import Link from "@/kit/i18n/client";
import { useState } from "react";
import type { Tx } from "@/kit/i18n/core";
import { BASE, MICRO_LIMITS, statutById, type Fx, type StatutId } from "./data";
import { useFx } from "./ui";

type Answers = Record<string, string>;
const QS: { id: string; q: Tx; a: [string, Tx][]; when?: (a: Answers) => boolean }[] = [
  { id: "who", q: { fr: "Vous lancez-vous seul ou à plusieurs ?", en: "Are you starting alone or with others?", ar: "هل تنطلق بمفردك أم مع آخرين؟", da: "واش غادي تبدا بوحدك ولا مع شي ناس؟" }, a: [["seul", { fr: "Seul", en: "Alone", ar: "بمفردي", da: "بوحدي" }], ["plusieurs", { fr: "À plusieurs", en: "With partners", ar: "مع شركاء", da: "مع شركاء" }]] },
  { id: "act", q: { fr: "Quelle est votre activité principale ?", en: "What is your main activity?", ar: "ما نشاطك الرئيسي؟", da: "شنو هي الخدمة الأساسية ديالك؟" }, a: [["services", { fr: "Prestations de services ou conseil", en: "Services or consulting", ar: "تقديم خدمات أو استشارات", da: "خدمات ولا استشارة" }], ["vente", { fr: "Vente de marchandises", en: "Selling goods", ar: "بيع السلع", da: "بيع السلعة" }], ["liberal", { fr: "Profession libérale", en: "Self-employed profession", ar: "مهنة حرة", da: "مهنة حرة" }]] },
  { id: "ca", q: { fr: "Quel chiffre d’affaires visez-vous la première année ?", en: "What revenue are you aiming for in the first year?", ar: "ما رقم المعاملات الذي تستهدفه في السنة الأولى؟", da: "شحال ديال رقم المعاملات باغي توصل فالعام اللول؟" }, a: [["s", { fr: "Moins de 50 000 €", en: "Under €50,000", ar: "أقل من 50,000 €", da: "أقل من 50,000 €" }], ["m", { fr: "De 50 000 à 150 000 €", en: "€50,000 to €150,000", ar: "من 50,000 إلى 150,000 €", da: "من 50,000 حتى ل 150,000 €" }], ["l", { fr: "Plus de 150 000 €", en: "Over €150,000", ar: "أكثر من 150,000 €", da: "كثر من 150,000 €" }]] },
  { id: "frais", q: { fr: "Vos frais (matériel, local, sous-traitance) seront…", en: "Your costs (equipment, premises, subcontracting) will be…", ar: "مصاريفك (المعدات، المحل، المناولة) ستكون…", da: "المصاريف ديالك (الماتيريال، المحل، السوترايتونس) غادي يكونو…" }, a: [["peu", { fr: "Limités", en: "Low", ar: "محدودة", da: "قلال" }], ["lourds", { fr: "Importants", en: "High", ar: "كبيرة", da: "كثار" }]] },
  { id: "prot", q: { fr: "Pour votre protection sociale, vous préférez…", en: "For your social cover, you would rather…", ar: "بالنسبة لحمايتك الاجتماعية، تفضّل…", da: "فالتغطية الاجتماعية، كتفضل…" }, a: [["cout", { fr: "Payer le moins de cotisations possible", en: "Pay as little in contributions as possible", ar: "دفع أقل ما يمكن من الاشتراكات", da: "تخلص أقل ما يمكن ديال الاشتراكات" }], ["salarie", { fr: "Être couvert comme un salarié, hors chômage", en: "Be covered like an employee, except for unemployment", ar: "أن تكون مغطًّى مثل الأجير، باستثناء البطالة", da: "تكون مغطي بحال شي خدام، من غير البطالة" }]] },
  { id: "inv", q: { fr: "Prévoyez-vous de faire entrer des investisseurs ?", en: "Do you plan to bring in investors?", ar: "هل تخطط لإدخال مستثمرين؟", da: "واش ناوي تدخل شي مستثمرين؟" }, a: [["non", { fr: "Non", en: "No", ar: "لا", da: "لا" }], ["oui", { fr: "Oui, à terme", en: "Yes, eventually", ar: "نعم، مستقبلًا", da: "آه، من بعد" }]], when: (a) => a.who === "plusieurs" },
];

type Result = { statut: StatutId; title: Tx; why: Tx[]; watch: Tx[] };
const results = (f: Fx): Record<string, Result> => ({
  micro: { statut: "micro", title: { fr: "La micro-entreprise", en: "The micro-enterprise", ar: "المقاولة الذاتية", da: "المقاول الذاتي" },
    why: [
      { fr: "Création gratuite et comptabilité allégée : un livre des recettes et un registre des achats suffisent.", en: "Free to set up and light bookkeeping: a sales ledger and a purchase register are enough.", ar: "تأسيس مجاني ومحاسبة مخففة: يكفي سجل للمداخيل وآخر للمشتريات.", da: "التأسيس فابور والحسابات خفاف: كناش المداخيل وكناش الشريات كافيين." },
      { fr: "Cotisations calculées sur le chiffre d’affaires encaissé : pas de chiffre d’affaires, pas de cotisations.", en: "Contributions are based on revenue actually received: no revenue, no contributions.", ar: "تُحسب الاشتراكات على رقم المعاملات المحصَّل: لا رقم معاملات، لا اشتراكات.", da: "الاشتراكات كتتحسب على الفلوس اللي دخلو: ما دخل والو، ما كتخلص والو." },
      { fr: `Adaptée tant que vous restez sous ${f.eur(MICRO_LIMITS.services)} (services) ou ${f.eur(MICRO_LIMITS.vente)} (vente), seuils fixés pour 2026 à 2028.`, en: `Suitable as long as you stay below ${f.eur(MICRO_LIMITS.services)} (services) or ${f.eur(MICRO_LIMITS.vente)} (sales), the thresholds set for 2026 to 2028.`, ar: `مناسبة ما دمت تحت ${f.eur(MICRO_LIMITS.services)} (خدمات) أو ${f.eur(MICRO_LIMITS.vente)} (بيع)، وهي السقوف المحددة من 2026 إلى 2028.`, da: `مناسب ما دام تحت ${f.eur(MICRO_LIMITS.services)} (خدمات) ولا ${f.eur(MICRO_LIMITS.vente)} (بيع)، السقف ديال 2026 حتى ل 2028.` },
    ],
    watch: [
      { fr: "Vos frais réels ne sont pas déductibles : si vos charges grossissent, le régime réel devient plus intéressant.", en: "Your real costs aren’t deductible: if they grow, the actual-profit basis becomes more worthwhile.", ar: "مصاريفك الحقيقية غير قابلة للخصم: إذا كبرت تكاليفك، يصبح النظام الحقيقي أنسب.", da: "المصاريف الحقيقية ديالك ما كتنقصش: إلا كبرو المصاريف، النظام الحقيقي كيولي فيه الربح." },
      { fr: "En franchise de TVA, vous ne récupérez pas la TVA sur vos achats.", en: "Under the VAT exemption, you can’t reclaim VAT on your purchases.", ar: "في إطار الإعفاء من الضريبة، لا تسترجع الضريبة على مشترياتك.", da: "إلا كنتي معفي من الـTVA، ما كترجعش الـTVA ديال الشريات ديالك." },
    ] },
  ei: { statut: "ei", title: { fr: "L’entreprise individuelle au réel", en: "Sole trader on the actual-profit basis", ar: "المقاولة الفردية بالنظام الحقيقي", da: "الشركة الفردية فالنظام الحقيقي" },
    why: [
      { fr: "Vous déduisez vos frais réels : matériel, local, déplacements.", en: "You deduct your real costs: equipment, premises, travel.", ar: "تخصم مصاريفك الحقيقية: المعدات، والمحل، والتنقلات.", da: "كتنقص المصاريف الحقيقية: الماتيريال، المحل، والتنقلات." },
      { fr: "Pas de société à créer ni de capital à déposer.", en: "No company to set up and no capital to deposit.", ar: "لا شركة تؤسسها ولا رأسمال تودعه.", da: "ما كاينش شركة تديرها ولا رأسمال تحطو." },
      { fr: "Votre patrimoine personnel est séparé de votre patrimoine professionnel par défaut depuis 2022.", en: "Since 2022, your personal assets are kept separate from your business assets by default.", ar: "منذ 2022، تُفصل ممتلكاتك الشخصية عن ممتلكاتك المهنية تلقائيًا.", da: "من 2022، الحوايج الشخصية ديالك مفروقين على ديال الخدمة بشكل تلقائي." },
    ],
    watch: [
      { fr: "Le bénéfice est imposé à votre nom, au barème de l’impôt sur le revenu, sauf option pour l’impôt sur les sociétés.", en: "Profit is taxed in your name, at income tax rates, unless you opt for corporation tax.", ar: "يُفرض الربح باسمك وفق جدول الضريبة على الدخل، إلا إذا اخترت الضريبة على الشركات.", da: "الربح كيتحسب عليك نتا، بالضريبة على الدخل، إلا إذا اخترتي الضريبة على الشركات." },
      { fr: "Cotisations sociales calculées sur le bénéfice, comme pour tout indépendant.", en: "Social contributions are calculated on profit, as for any self-employed person.", ar: "تُحسب الاشتراكات الاجتماعية على الربح، كما هو الحال لكل مستقل.", da: "الاشتراكات الاجتماعية كتتحسب على الربح، بحال أي مستقل." },
    ] },
  eurl: { statut: "eurl", title: { fr: "L’EURL", en: "The EURL", ar: "شركة EURL", da: "الـEURL" },
    why: [
      { fr: "Cotisations de gérant majoritaire, plus faibles que celles d’un président de SAS.", en: "Majority-manager contributions, lower than those of an SAS president.", ar: "اشتراكات المسيّر الأغلبي، وهي أقل من اشتراكات رئيس SAS.", da: "الاشتراكات ديال المسيّر اللي عندو الأغلبية، قلال على ديال الرئيس ف SAS." },
      { fr: "Choix entre l’impôt sur le revenu et l’impôt sur les sociétés.", en: "A choice between income tax and corporation tax.", ar: "الاختيار بين الضريبة على الدخل والضريبة على الشركات.", da: "تقدر تختار بين الضريبة على الدخل والضريبة على الشركات." },
      { fr: "Une structure qui pourra accueillir des associés : elle deviendra une SARL.", en: "A structure that can take on partners later: it becomes a SARL.", ar: "بنية يمكنها استقبال شركاء لاحقًا: تتحول إلى SARL.", da: "شكل يقدر يدخل فيه شركاء من بعد: كيولي SARL." },
    ],
    watch: [
      { fr: "Une partie des dividendes est soumise aux cotisations sociales, au-delà de 10 % du capital, des primes d’émission et des comptes courants d’associés.", en: "Part of the dividends is subject to social contributions, above 10% of the capital, share premiums and partners’ current accounts.", ar: "جزء من الأرباح الموزعة يخضع للاشتراكات الاجتماعية، فيما يتجاوز 10% من الرأسمال وعلاوات الإصدار والحسابات الجارية للشركاء.", da: "جزء من الأرباح اللي كتوزع كتخلص عليه الاشتراكات، فداكشي اللي فوق 10% من الرأسمال، علاوات الإصدار والحسابات الجارية ديال الشركاء." },
      { fr: "Formalisme annuel : approbation des comptes et dépôt au greffe.", en: "Yearly formalities: approving the accounts and filing them at the registry.", ar: "إجراءات سنوية: المصادقة على الحسابات وإيداعها لدى كتابة الضبط.", da: "إجراءات كل عام: المصادقة على الحسابات وإيداعها فالمحكمة." },
    ] },
  sasu: { statut: "sas", title: { fr: "La SASU", en: "The SASU", ar: "شركة SASU", da: "الـSASU" },
    why: [
      { fr: "Président assimilé salarié : régime général de la Sécurité sociale.", en: "The president is treated as an employee: the general social security scheme.", ar: "الرئيس في حكم الأجير: النظام العام للضمان الاجتماعي.", da: "الرئيس كيتحسب بحال خدام: النظام العام ديال الضمان الاجتماعي." },
      { fr: "Grande liberté dans la rédaction des statuts.", en: "Plenty of freedom in drafting the articles.", ar: "حرية كبيرة في تحرير النظام الأساسي.", da: "حرية كبيرة فكتابة القانون الأساسي." },
      { fr: "Dividendes non soumis aux cotisations sociales.", en: "Dividends aren’t subject to social contributions.", ar: "الأرباح الموزعة لا تخضع للاشتراكات الاجتماعية.", da: "الأرباح ما كتخلصش عليها الاشتراكات." },
    ],
    watch: [
      { fr: "Charges sociales plus élevées sur la rémunération du président, et pas d’assurance chômage.", en: "Higher social charges on the president’s pay, and no unemployment insurance.", ar: "تكاليف اجتماعية أعلى على أجر الرئيس، ولا تأمين عن البطالة.", da: "التكاليف الاجتماعية على الخلصة ديال الرئيس كثار، وما كاينش التأمين على البطالة." },
      { fr: "Sans rémunération, pas de cotisations, mais pas de droits sociaux non plus.", en: "No pay means no contributions, but no social rights either.", ar: "دون أجر لا اشتراكات، ولكن لا حقوق اجتماعية أيضًا.", da: "بلا خلصة ما كاينش اشتراكات، ولكن حتى الحقوق الاجتماعية ما كايناش." },
    ] },
  sarl: { statut: "eurl", title: { fr: "La SARL", en: "The SARL", ar: "شركة SARL", da: "الـSARL" },
    why: [
      { fr: "Un cadre légal sécurisant pour des associés qui se connaissent bien.", en: "A reassuring legal framework for partners who know each other well.", ar: "إطار قانوني مطمئن لشركاء يعرفون بعضهم جيدًا.", da: "إطار قانوني كيعطي الأمان لشركاء عارفين بعضياتهم مزيان." },
      { fr: "Cotisations allégées pour un gérant majoritaire.", en: "Lower contributions for a majority manager.", ar: "اشتراكات مخففة للمسيّر الأغلبي.", da: "اشتراكات خفيفة للمسيّر اللي عندو الأغلبية." },
      { fr: "Les associés gardent la main sur l’entrée de nouveaux venus : la cession de parts à un tiers est soumise à leur agrément.", en: "Partners keep control over newcomers: selling shares to an outsider needs their approval.", ar: "يحتفظ الشركاء بالتحكم في دخول الوافدين الجدد: تفويت الحصص لطرف ثالث يخضع لموافقتهم.", da: "الشركاء كيبقاو متحكمين فشكون يدخل: بيع الحصص لشي واحد من برا خاصو الموافقة ديالهم." },
    ],
    watch: [
      { fr: "Des statuts moins souples que ceux d’une SAS.", en: "Less flexible articles than an SAS.", ar: "نظام أساسي أقل مرونة من نظام SAS.", da: "القانون الأساسي ماشي مرن بحال ديال SAS." },
      { fr: "Le statut social du gérant dépend de sa part du capital : minoritaire ou égalitaire, il est assimilé salarié.", en: "The manager’s social status depends on their share of the capital: with a minority or equal share, they are treated as an employee.", ar: "يتوقف الوضع الاجتماعي للمسيّر على حصته من الرأسمال: إن كان أقليًا أو متساويًا، يُعامَل كأجير.", da: "الوضعية الاجتماعية ديال المسيّر كتبدل على حساب الحصة ديالو: إلا كان أقلية ولا بالتساوي، كيتحسب بحال خدام." },
    ] },
  sas: { statut: "sas", title: { fr: "La SAS", en: "The SAS", ar: "شركة SAS", da: "الـSAS" },
    why: [
      { fr: "Des statuts sur mesure : gouvernance, entrée d’investisseurs, actions de préférence.", en: "Tailored articles: governance, bringing in investors, preference shares.", ar: "نظام أساسي حسب المقاس: الحكامة، ودخول المستثمرين، والأسهم التفضيلية.", da: "قانون أساسي على القياس: التسيير، دخول المستثمرين، والأسهم التفضيلية." },
      { fr: "Dirigeants assimilés salariés.", en: "Directors treated as employees.", ar: "المسيّرون في حكم الأجراء.", da: "المسيرين كيتحسبو بحال خدامة." },
      { fr: "La forme attendue par les investisseurs.", en: "The form investors expect.", ar: "الشكل الذي يتوقعه المستثمرون.", da: "الشكل اللي كيتسناوه المستثمرين." },
    ],
    watch: [
      { fr: "Une rédaction des statuts plus exigeante : c’est là que se jouent les relations entre associés.", en: "More demanding articles to draft: that is where relations between partners are settled.", ar: "تحرير أكثر تطلبًا للنظام الأساسي: هناك تتحدد العلاقات بين الشركاء.", da: "كتابة القانون الأساسي صعيبة شوية: تما كتتحدد العلاقة بين الشركاء." },
      { fr: "Des charges sociales plus élevées sur les rémunérations des dirigeants.", en: "Higher social charges on directors’ pay.", ar: "تكاليف اجتماعية أعلى على أجور المسيّرين.", da: "تكاليف اجتماعية كثار على الخلصة ديال المسيرين." },
    ] },
});

function recommend(a: Answers, R: Record<string, Result>): Result {
  if (a.who === "plusieurs") return a.inv === "oui" || a.prot === "salarie" ? R.sas : R.sarl;
  const microOk = (a.act === "vente" ? a.ca !== "l" : a.ca === "s") && a.frais === "peu";
  if (microOk && a.prot === "cout") return R.micro;
  if (a.prot === "salarie") return R.sasu;
  if (a.ca === "s" && a.frais === "lourds") return R.ei;
  return R.eurl;
}

/** Quel statut pour mon projet ? Six questions, une orientation argumentée. */
export function StatutQuiz() {
  const f = useFx();
  const { t, back } = f;
  const [a, setA] = useState<Answers>({});
  const [i, setI] = useState(0);
  const qs = QS.filter((x) => !x.when || x.when(a));
  const finished = i >= qs.length;
  const cur = qs[i];
  const res = finished ? recommend(a, results(f)) : null;
  return (
    <div className="cm-quiz">
      {!finished ? (
        <div className="cm-quiz-q" key={cur.id}>
          <p className="cm-quiz-n">{t({ fr: `Question ${i + 1} sur ${qs.length}`, en: `Question ${i + 1} of ${qs.length}`, ar: `السؤال ${i + 1} من ${qs.length}`, da: `السؤال ${i + 1} من ${qs.length}` })}</p>
          <div className="cm-quiz-bar" aria-hidden="true"><span style={{ width: `${(i / qs.length) * 100}%` }} /></div>
          <fieldset>
            <legend>{t(cur.q)}</legend>
            <div className="cm-quiz-a">
              {cur.a.map(([v, l]) => (
                <button type="button" key={v} aria-pressed={a[cur.id] === v} onClick={() => { setA({ ...a, [cur.id]: v }); setI(i + 1); }}>{t(l)}</button>
              ))}
            </div>
          </fieldset>
          {i > 0 && <button type="button" className="cm-link" onClick={() => setI(i - 1)}>{back} {t({ fr: "Question précédente", en: "Previous question", ar: "السؤال السابق", da: "السؤال اللي قبل" })}</button>}
        </div>
      ) : res && (
        <div className="cm-quiz-res" role="status">
          <p className="cm-eyebrow">{t({ fr: "Notre orientation", en: "Our suggestion", ar: "توجيهنا", da: "الاقتراح ديالنا" })}</p>
          <h3>{t(res.title)}</h3>
          <div className="cm-quiz-cols">
            <div><h4>{t({ fr: "Pourquoi", en: "Why", ar: "لماذا", da: "علاش" })}</h4><ul className="cm-ticks">{res.why.map((w) => <li key={w.fr}>{t(w)}</li>)}</ul></div>
            <div><h4>{t({ fr: "À surveiller", en: "Watch out for", ar: "ما يجب الانتباه إليه", da: "رد البال ل" })}</h4><ul className="cm-warns">{res.watch.map((w) => <li key={w.fr}>{t(w)}</li>)}</ul></div>
          </div>
          <p className="cm-fine">{t({ fr: "Une orientation, pas un conseil : votre situation personnelle (allocations chômage, patrimoine, conjoint) peut changer la réponse. Nous la vérifions avec vous lors du premier rendez-vous.", en: "A pointer, not advice: your personal situation (unemployment benefits, assets, spouse) can change the answer. We check it with you at the first meeting.", ar: "توجيه وليس استشارة: قد يغيّر وضعك الشخصي (تعويضات البطالة، الممتلكات، الزوج) الجواب. نتحقق منه معك في الموعد الأول.", da: "غير توجيه ماشي نصيحة: الوضعية الشخصية ديالك (تعويض البطالة، الممتلكات، الزوج ولا الزوجة) تقدر تبدل الجواب. كنتأكدو منها معاك فأول موعد." })}</p>
          <div className="cm-cta">
            <Link className="cm-btn" href={`${BASE}/rendez-vous?type=creation`}>{t({ fr: "En parler 45 minutes, c’est offert", en: "Talk it through for 45 minutes, free", ar: "ناقشه 45 دقيقة، مجانًا", da: "هضر عليه 45 دقيقة، فابور" })}</Link>
            <Link className="cm-btn cm-btn-ghost" href={`${BASE}/honoraires?statut=${res.statut}`}>{t({ fr: `Honoraires en ${t(statutById(res.statut).short)}`, en: `Fees for ${t(statutById(res.statut).short)}`, ar: `الأتعاب لـ${t(statutById(res.statut).short)}`, da: `الأتعاب ديال ${t(statutById(res.statut).short)}` })}</Link>
            <button type="button" className="cm-link" onClick={() => { setA({}); setI(0); }}>{t({ fr: "Recommencer", en: "Start again", ar: "إعادة البدء", da: "عاود من الأول" })}</button>
          </div>
        </div>
      )}
    </div>
  );
}
