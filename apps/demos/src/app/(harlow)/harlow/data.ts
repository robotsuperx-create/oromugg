import type { Lang, Tx } from "@/kit/i18n/core";
import { SITUATIONS } from "./situations";

export const BASE = "/harlow";
export const ADDRESS = "17 Harbor Lane, Suite 400, Boston, MA 02110";
export const PHONE = "(617) 555-0136";
export const EMAIL = "intake@harlowprice.example";

/**
 * A price on the schedule. `n` is in dollars; `from` and `fixed` add the small words around it; `word` replaces
 * the amount for "Free" and "Contingency".
 */
export type Price = { n?: number; from?: boolean; fixed?: boolean; word?: Tx };
export const FREE: Tx = { en: "Free", fr: "Gratuit", ar: "مجانًا", da: "فابور" };
export const CONTINGENCY: Tx = { en: "Contingency", fr: "Au résultat", ar: "أتعاب مشروطة بالنتيجة", da: "على حساب النتيجة" };

export type Fee = { name: Tx; price: Price; includes: Tx; time: Tx };
export type Area = {
  id: string; slug: string; name: Tx; law: Tx; numeral: string; lead: string; short: Tx; intro: Tx;
  helps: Tx[]; fees: Fee[]; common: number[]; steps: [Tx, Tx][]; gather: Tx[]; faqs: [Tx, Tx][]; keys: RegExp;
};

/** Words that route a story to an area, in English, French, Arabic and Darija. */
const K = {
  employment: /fired|dismiss|terminat|laid off|boss|employer|manager|wage|overtime|pay|harass|discriminat|retaliat|severance|non-?compete|fmla|leave|licenci|renvoy|patron|employeur|salaire|heures sup|harcèlement|indemnit|طرد|فصل|مشغل|صاحب العمل|أجر|أجور|راتب|تحرش|تمييز|ساعات إضافية|الباطرون|السالير|الخلصة|جراو علي|طردوني|الشغل/i,
  property: /landlord|tenant|lease|evict|deposit|closing|house|condo|property|rent|hoa|mortgage|title|apartment|propriétaire|locataire|bail|expuls|caution|dépôt de garantie|loyer|appartement|maison|copropriété|hypothèque|مالك|مستأجر|إيجار|إخلاء|مبلغ التأمين|شقة|منزل|عقار|مول الدار|الكرا|لاكوسيون|الإفراغ|الدار/i,
  family: /divorce|custody|child|separat|alimony|support|prenup|marri|adopt|parenting|visitation|garde|enfant|pension|mariage|prénup|طلاق|حضانة|أطفال|نفقة|زواج|الطلاق|الدراري|الولاد|مرتي|راجلي/i,
  business: /llc|company|business|partner|shareholder|invoice|client didn|contract|trademark|incorporat|startup|vendor|operating agreement|société|entreprise|associé|facture|contrat|marque|شركة|شريك|فاتورة|عقد|علامة تجارية|الشركة|الشريك|الفاكتورة|الكونطرا|المقاولة/i,
};

const time = (en: string, fr: string, ar: string, da: string): Tx => ({ en, fr, ar, da });

export const AREAS: Area[] = [
  {
    id: "employment", slug: "employment-law", numeral: "I", lead: "harlow", common: [1, 2, 3], keys: K.employment,
    name: { en: "Employment", fr: "Droit du travail", ar: "العمل", da: "الخدمة" },
    law: { en: "Employment law", fr: "Droit du travail", ar: "قانون العمل", da: "قانون الشغل" },
    short: { en: "Unpaid wages, wrongful termination, discrimination, severance and non-competes.", fr: "Salaires impayés, licenciement abusif, discrimination, indemnités de départ et clauses de non-concurrence.", ar: "الأجور غير المدفوعة، والفصل التعسفي، والتمييز، ومكافآت نهاية الخدمة، وشروط عدم المنافسة.", da: "الخلصة اللي ما تخلصاتش، الطرد التعسفي، التمييز، التعويض على الخروج، وشروط عدم المنافسة." },
    intro: { en: "We represent employees, not employers. Whether you've been let go, underpaid or treated unfairly, we tell you in the first call whether you have a claim worth pursuing, and what it would cost to pursue it.", fr: "Nous défendons les salariés, pas les employeurs. Que vous ayez été licencié, sous-payé ou traité injustement, nous vous disons dès le premier appel si votre demande vaut la peine d’être poursuivie, et ce qu’il en coûterait.", ar: "نمثّل الموظفين لا أصحاب العمل. سواء فُصلت من عملك، أو تقاضيت أقل من حقك، أو عوملت بظلم، نخبرك في المكالمة الأولى إن كانت لديك مطالبة تستحق المتابعة، وكم ستكلّف متابعتها.", da: "حنا كنوقفو مع الخدّامة، ماشي مع المشغّلين. واش جراو عليك، ولا خلصوك قل من حقك، ولا تعاملو معاك بالظلم، كنقولو ليك من أول مكالمة واش عندك قضية تستاهل تمشي فيها، وشحال غادي تكلفك." },
    helps: [
      { en: "Unpaid wages and overtime", fr: "Salaires et heures supplémentaires impayés", ar: "الأجور والساعات الإضافية غير المدفوعة", da: "الخلصة والسوايع الزايدين اللي ما تخلصوش" },
      { en: "Termination after a complaint or leave", fr: "Licenciement après une plainte ou un congé", ar: "الفصل بعد تقديم شكوى أو أخذ إجازة", da: "الطرد من بعد شكاية ولا كونجي" },
      { en: "Discrimination and harassment", fr: "Discrimination et harcèlement", ar: "التمييز والتحرش", da: "التمييز والتحرش" },
      { en: "Severance agreements", fr: "Accords d’indemnité de départ", ar: "اتفاقيات مكافأة نهاية الخدمة", da: "اتفاقات التعويض على الخروج" },
      { en: "Non-compete and non-solicitation agreements", fr: "Clauses de non-concurrence et de non-sollicitation", ar: "اتفاقيات عدم المنافسة وعدم الاستقطاب", da: "اتفاقات عدم المنافسة وعدم جبيد الكليان" },
      { en: "Independent contractor misclassification", fr: "Requalification de faux travailleurs indépendants", ar: "التصنيف الخاطئ كمتعاقد مستقل", da: "اللي حاسبينهم مستقلين وهوما خدامة" },
    ],
    fees: [
      { name: { en: "First review", fr: "Premier examen", ar: "المراجعة الأولى", da: "المراجعة اللولة" }, price: { word: FREE },
        includes: { en: "A 20-minute call with a lawyer and an honest view of your options.", fr: "Un appel de 20 minutes avec un avocat et un avis honnête sur vos options.", ar: "مكالمة لمدة 20 دقيقة مع محامٍ ورأي صريح في خياراتك.", da: "مكالمة ديال 20 دقيقة مع محامي ورأي صريح على شنو تقدر دير." },
        time: time("20 minutes, within 1 working day", "20 minutes, sous 1 jour ouvré", "20 دقيقة، خلال يوم عمل واحد", "20 دقيقة، ف ظرف نهار ديال الخدمة") },
      { name: { en: "Severance agreement review", fr: "Examen d’un accord de départ", ar: "مراجعة اتفاقية مكافأة نهاية الخدمة", da: "مراجعة اتفاق التعويض على الخروج" }, price: { n: 950, fixed: true },
        includes: { en: "Written advice on every clause and a counter-proposal you can send.", fr: "Un avis écrit sur chaque clause et une contre-proposition prête à envoyer.", ar: "رأي مكتوب في كل بند، ومقترح مضاد يمكنك إرساله.", da: "رأي مكتوب على كل بند، واقتراح مضاد تقدر تصيفطو." },
        time: time("Written advice in 3 working days", "Avis écrit en 3 jours ouvrés", "رأي مكتوب خلال 3 أيام عمل", "الرأي مكتوب ف 3 أيام ديال الخدمة") },
      { name: { en: "Wage claim: demand and negotiation", fr: "Réclamation salariale : mise en demeure et négociation", ar: "مطالبة بالأجور: إنذار وتفاوض", da: "المطالبة بالخلصة: إنذار وتفاوض" }, price: { n: 1800, from: true, fixed: true },
        includes: { en: "Calculating what you're owed, a demand letter and negotiation with your employer.", fr: "Le calcul de ce qui vous est dû, une mise en demeure et la négociation avec votre employeur.", ar: "حساب المبلغ المستحق لك، وخطاب إنذار، والتفاوض مع صاحب العمل.", da: "نحسبو شحال كيتسالو ليك، رسالة إنذار، والتفاوض مع المشغّل ديالك." },
        time: time("4 to 8 weeks", "4 à 8 semaines", "من 4 إلى 8 أسابيع", "من 4 حتى ل 8 سيمانات") },
      { name: { en: "Discrimination and retaliation cases", fr: "Dossiers de discrimination et de représailles", ar: "قضايا التمييز والانتقام", da: "قضايا التمييز والانتقام" }, price: { word: CONTINGENCY },
        includes: { en: "Usually one third of what we recover, agreed in writing. Nothing if we don't recover.", fr: "En général un tiers de ce que nous obtenons, convenu par écrit. Rien si nous n’obtenons rien.", ar: "عادةً ثلث ما نستردّه لك، باتفاق مكتوب. ولا شيء إن لم نسترد شيئًا.", da: "غالبا التلت من داكشي اللي رجعنا ليك، متافقين عليه بالكتابة. وإلا ما رجعنا والو، ما كتخلص والو." },
        time: time("6 to 18 months", "6 à 18 mois", "من 6 إلى 18 شهرًا", "من 6 حتى ل 18 شهر") },
    ],
    steps: [
      [{ en: "Tell us what happened", fr: "Racontez-nous ce qui s’est passé", ar: "أخبرنا بما حدث", da: "عاود لينا شنو وقع" }, { en: "Dates, documents and the people involved. Ten minutes on our intake form.", fr: "Les dates, les documents et les personnes concernées. Dix minutes sur notre formulaire.", ar: "التواريخ والمستندات والأشخاص المعنيون. عشر دقائق على نموذج الاستقبال.", da: "التواريخ، الوراق، والناس اللي داخلين ف الموضوع. عشر دقايق ف الفورمولير ديالنا." }],
      [{ en: "Free review call", fr: "Appel d’examen gratuit", ar: "مكالمة مراجعة مجانية", da: "مكالمة مراجعة فابور" }, { en: "A lawyer explains your options, the likely outcome and the cost.", fr: "Un avocat vous explique vos options, l’issue probable et le coût.", ar: "يشرح لك محامٍ خياراتك والنتيجة المرجّحة والتكلفة.", da: "محامي كيشرح ليك شنو تقدر دير، شنو غالبا غادي يطلع، وشحال غادي تخلص." }],
      [{ en: "Proposal", fr: "Proposition", ar: "العرض", da: "الاقتراح" }, { en: "A fixed fee or contingency in writing before any work starts.", fr: "Un forfait ou des honoraires au résultat, par écrit, avant tout travail.", ar: "أتعاب ثابتة أو مشروطة بالنتيجة، مكتوبة قبل بدء أي عمل.", da: "ثمن ثابت ولا على حساب النتيجة، مكتوب قبل ما نبداو أي خدمة." }],
      [{ en: "Action", fr: "Action", ar: "التحرك", da: "الخدمة" }, { en: "Usually a demand letter first; most cases settle without court.", fr: "D’abord, en général, une mise en demeure ; la plupart des dossiers se règlent sans procès.", ar: "عادةً نبدأ بخطاب إنذار، ومعظم القضايا تُسوّى دون محكمة.", da: "غالبا كنبداو برسالة إنذار؛ وأغلب القضايا كتتحل بلا محكمة." }],
    ],
    gather: [
      { en: "Your offer letter and any contract", fr: "Votre lettre d’embauche et tout contrat", ar: "خطاب عرض العمل وأي عقد", da: "رسالة التوظيف وأي كونطرا" },
      { en: "Pay stubs and records of hours worked", fr: "Vos fiches de paie et le relevé de vos heures", ar: "قسائم الرواتب وسجلات ساعات العمل", da: "ورقات الخلصة والتسجيل ديال السوايع اللي خدمتي" },
      { en: "Emails or messages about the problem", fr: "Les e-mails ou messages sur le problème", ar: "الرسائل الإلكترونية أو النصية المتعلقة بالمشكلة", da: "الإيميلات ولا الميساجات على المشكل" },
      { en: "Any termination letter or severance offer", fr: "Toute lettre de licenciement ou offre de départ", ar: "أي خطاب فصل أو عرض مكافأة نهاية الخدمة", da: "أي رسالة ديال الطرد ولا عرض ديال التعويض" },
    ],
    faqs: [
      [{ en: "Is there a deadline?", fr: "Y a-t-il un délai ?", ar: "هل هناك مهلة؟", da: "واش كاين شي أجل؟" }, { en: "Yes, and they can be short. Many discrimination claims must be filed with the state agency within 300 days. Wage claims generally have three years. Contact us as soon as you can.", fr: "Oui, et ils peuvent être courts. De nombreuses plaintes pour discrimination doivent être déposées auprès de l’agence de l’État dans les 300 jours. Les réclamations salariales ont en général trois ans. Contactez-nous dès que possible.", ar: "نعم، وقد تكون قصيرة. يجب تقديم كثير من شكاوى التمييز إلى الهيئة المختصة في الولاية خلال 300 يوم. أما مطالبات الأجور فمدتها عمومًا ثلاث سنوات. تواصل معنا في أقرب وقت ممكن.", da: "إيه، وتقدر تكون قصيرة. بزاف ديال الشكايات ديال التمييز خاصها تتحط عند الهيئة ديال الولاية ف ظرف 300 يوم. والمطالبة بالخلصة غالبا عندها تلت سنين. تواصل معانا ف أقرب وقت." }],
      [{ en: "Can my employer fire me for complaining about pay?", fr: "Mon employeur peut-il me licencier parce que je me suis plaint de mon salaire ?", ar: "هل يمكن لصاحب العمل فصلي لأنني اشتكيت من الأجر؟", da: "واش المشغّل يقدر يطردني حيت شكيت على الخلصة؟" }, { en: "Massachusetts law prohibits retaliation against employees who complain about wage violations. Retaliation can be a claim in itself.", fr: "La loi du Massachusetts interdit les représailles contre les salariés qui signalent des violations en matière de salaire. Les représailles peuvent constituer une demande à part entière.", ar: "يحظر قانون ماساتشوستس الانتقام من الموظفين الذين يشتكون من مخالفات الأجور. ويمكن أن يكون الانتقام بحد ذاته أساسًا لمطالبة مستقلة.", da: "قانون ماساتشوستس كيمنع الانتقام من الخدامة اللي كيشكيو على المخالفات ديال الخلصة. والانتقام بوحدو يقدر يكون قضية." }],
      [{ en: "Do I have to sign a severance agreement quickly?", fr: "Dois-je signer rapidement un accord de départ ?", ar: "هل عليّ توقيع اتفاقية مكافأة نهاية الخدمة بسرعة؟", da: "واش خاصني نسيني اتفاق التعويض بالزربة؟" }, { en: "Usually not. Many agreements give you at least 21 days to consider them if you're 40 or older. Ask for time and have it reviewed.", fr: "En général, non. Beaucoup d’accords vous laissent au moins 21 jours de réflexion si vous avez 40 ans ou plus. Demandez du temps et faites-le relire.", ar: "عادةً لا. كثير من الاتفاقيات تمنحك 21 يومًا على الأقل للتفكير إذا كان عمرك 40 عامًا أو أكثر. اطلب مهلة واعرضه للمراجعة.", da: "غالبا لا. بزاف ديال الاتفاقات كيعطيوك على الأقل 21 يوم باش تفكر إلا كان عندك 40 عام ولا كثر. طلب الوقت وخلّي شي حد يراجعو." }],
    ],
  },
  {
    id: "property", slug: "property-and-leases", numeral: "II", lead: "price", common: [0, 1, 2], keys: K.property,
    name: { en: "Property & leases", fr: "Immobilier et baux", ar: "العقارات والإيجار", da: "العقار والكرا" },
    law: { en: "Property & leases law", fr: "Droit immobilier et des baux", ar: "قانون العقارات والإيجار", da: "قانون العقار والكرا" },
    short: { en: "Security deposits, evictions, leases and residential closings.", fr: "Dépôts de garantie, expulsions, baux et ventes immobilières.", ar: "مبالغ التأمين، والإخلاء، وعقود الإيجار، وإتمام صفقات شراء المساكن.", da: "لاكوسيون، الإفراغ، عقود الكرا، والتوقيع ديال شرا الديور." },
    intro: { en: "Most property problems come down to paperwork and deadlines. We read the lease, check what the law requires of each side, and sort it out quickly, usually with a letter rather than a court case.", fr: "La plupart des problèmes immobiliers se résument à des papiers et des délais. Nous lisons le bail, vérifions ce que la loi exige de chaque partie et réglons l’affaire rapidement, le plus souvent par un courrier plutôt qu’un procès.", ar: "تعود معظم مشكلات العقارات إلى الأوراق والمهل. نقرأ عقد الإيجار، ونتحقق مما يفرضه القانون على كل طرف، ونحلّ المسألة بسرعة، عادةً برسالة لا بدعوى قضائية.", da: "أغلب المشاكل ديال العقار كترجع للوراق والآجال. كنقراو عقد الكرا، كنشوفو شنو كيفرض القانون على كل طرف، وكنحلّو الموضوع بالزربة، غالبا برسالة ماشي بقضية ف المحكمة." },
    helps: [
      { en: "Security deposit disputes", fr: "Litiges sur le dépôt de garantie", ar: "نزاعات مبالغ التأمين", da: "المشاكل ديال لاكوسيون" },
      { en: "Eviction defence for tenants", fr: "Défense des locataires contre l’expulsion", ar: "الدفاع عن المستأجرين في قضايا الإخلاء", da: "الدفاع على الكاريين ف الإفراغ" },
      { en: "Lease review before you sign", fr: "Relecture du bail avant signature", ar: "مراجعة عقد الإيجار قبل توقيعه", da: "مراجعة عقد الكرا قبل ما تسيني" },
      { en: "Residential purchases and closings", fr: "Achats et signatures de logements", ar: "شراء المساكن وإتمام الصفقات", da: "شرا الديور والتوقيع النهائي" },
      { en: "Condo and HOA disputes", fr: "Litiges de copropriété", ar: "نزاعات الشقق وجمعيات الملاك", da: "مشاكل السانديك والملاكين" },
      { en: "Repairs and habitability problems", fr: "Réparations et problèmes d’habitabilité", ar: "الإصلاحات ومشكلات صلاحية السكن", da: "الإصلاحات والدار اللي ما صالحاش للسكنى" },
    ],
    fees: [
      { name: { en: "Security deposit demand letter", fr: "Mise en demeure pour le dépôt de garantie", ar: "خطاب إنذار لاسترداد مبلغ التأمين", da: "رسالة إنذار باش ترجع لاكوسيون" }, price: { n: 350, fixed: true },
        includes: { en: "A letter citing the deposit law and what your landlord owes, sent on our letterhead.", fr: "Un courrier citant la loi sur les dépôts et ce que vous doit votre propriétaire, sur notre papier à en-tête.", ar: "رسالة تستشهد بقانون مبالغ التأمين وبما يدين به المالك لك، تُرسل على ورق مكتبنا الرسمي.", da: "رسالة فيها القانون ديال لاكوسيون وشحال كيتسالك مول الدار، مصيفطة على الورق الرسمي ديالنا." },
        time: time("Sent within 2 working days", "Envoyée sous 2 jours ouvrés", "تُرسل خلال يومَي عمل", "كتمشي ف ظرف جوج أيام ديال الخدمة") },
      { name: { en: "Lease review", fr: "Relecture du bail", ar: "مراجعة عقد الإيجار", da: "مراجعة عقد الكرا" }, price: { n: 450, fixed: true },
        includes: { en: "Plain-English notes on the lease and the changes worth asking for.", fr: "Des notes en langage clair sur le bail et les modifications qui valent la peine d’être demandées.", ar: "ملاحظات بلغة واضحة على العقد والتعديلات التي تستحق أن تطلبها.", da: "ملاحظات بكلام واضح على العقد والتبديلات اللي تستاهل تطلبها." },
        time: time("2 working days", "2 jours ouvrés", "يوما عمل", "جوج أيام ديال الخدمة") },
      { name: { en: "Eviction defence", fr: "Défense contre l’expulsion", ar: "الدفاع في قضايا الإخلاء", da: "الدفاع ف الإفراغ" }, price: { n: 1500, from: true, fixed: true },
        includes: { en: "Reviewing the notice, filing your answer and representing you at Housing Court.", fr: "L’examen de l’avis, le dépôt de votre réponse et votre représentation devant le Housing Court.", ar: "مراجعة الإشعار، وتقديم ردّك، وتمثيلك أمام محكمة الإسكان.", da: "مراجعة الإشعار، نحطّو الجواب ديالك، ونمثلوك قدام محكمة السكن." },
        time: time("3 to 8 weeks", "3 à 8 semaines", "من 3 إلى 8 أسابيع", "من 3 حتى ل 8 سيمانات") },
      { name: { en: "Residential closing (buyer)", fr: "Signature d’achat immobilier (acheteur)", ar: "إتمام صفقة شراء مسكن (للمشتري)", da: "التوقيع النهائي ديال شرا الدار (للمشتري)" }, price: { n: 1200, from: true, fixed: true },
        includes: { en: "Title review, the purchase and sale agreement and attending the closing.", fr: "La vérification du titre, le contrat de vente et la présence à la signature.", ar: "مراجعة سند الملكية، وعقد البيع والشراء، وحضور إتمام الصفقة.", da: "مراجعة الرسم العقاري، عقد البيع والشرا، والحضور ف التوقيع." },
        time: time("30 to 45 days", "30 à 45 jours", "من 30 إلى 45 يومًا", "من 30 حتى ل 45 يوم") },
    ],
    steps: [
      [{ en: "Send us the paperwork", fr: "Envoyez-nous les papiers", ar: "أرسل لنا الأوراق", da: "صيفط لينا الوراق" }, { en: "The lease, the notice or the purchase agreement, and a short summary.", fr: "Le bail, l’avis ou le compromis de vente, et un court résumé.", ar: "عقد الإيجار أو الإشعار أو اتفاقية الشراء، مع ملخص قصير.", da: "عقد الكرا، الإشعار ولا اتفاق الشرا، مع ملخص قصير." }],
      [{ en: "Quick read", fr: "Lecture rapide", ar: "قراءة سريعة", da: "قراية سريعة" }, { en: "We tell you within a working day what the law says and what to do next.", fr: "Nous vous disons sous un jour ouvré ce que dit la loi et quoi faire ensuite.", ar: "نخبرك خلال يوم عمل بما يقوله القانون وبما عليك فعله بعد ذلك.", da: "كنقولو ليك ف نهار ديال الخدمة شنو كيقول القانون وشنو تدير من بعد." }],
      [{ en: "Fixed-fee proposal", fr: "Proposition au forfait", ar: "عرض بأتعاب ثابتة", da: "اقتراح بثمن ثابت" }, { en: "One price, in writing.", fr: "Un prix unique, par écrit.", ar: "سعر واحد، مكتوب.", da: "ثمن واحد، مكتوب." }],
      [{ en: "Resolve", fr: "Résoudre", ar: "الحل", da: "الحل" }, { en: "A letter, a negotiation or a hearing, depending on the problem.", fr: "Un courrier, une négociation ou une audience, selon le problème.", ar: "رسالة أو تفاوض أو جلسة، حسب المشكلة.", da: "رسالة، تفاوض ولا جلسة، على حساب المشكل." }],
    ],
    gather: [
      { en: "Your lease and any renewal", fr: "Votre bail et tout renouvellement", ar: "عقد الإيجار وأي تجديد له", da: "عقد الكرا وأي تجديد ديالو" },
      { en: "Receipts for the deposit and last month's rent", fr: "Les reçus du dépôt et du dernier mois de loyer", ar: "إيصالات مبلغ التأمين وإيجار الشهر الأخير", da: "التواصل ديال لاكوسيون والكرا ديال الشهر اللخر" },
      { en: "Photos from move-in and move-out", fr: "Les photos de l’entrée et de la sortie des lieux", ar: "صور عند الانتقال إلى المسكن وعند مغادرته", da: "التصاور ملي دخلتي وملي خرجتي" },
      { en: "Any notice you've received, with the envelope", fr: "Tout avis reçu, avec l’enveloppe", ar: "أي إشعار تلقيته، مع الظرف", da: "أي إشعار وصلك، مع الجوا ديالو" },
    ],
    faqs: [
      [{ en: "My landlord kept my deposit. What can I do?", fr: "Mon propriétaire a gardé mon dépôt. Que puis-je faire ?", ar: "احتفظ المالك بمبلغ التأمين. ماذا أفعل؟", da: "مول الدار شدّ لاكوسيون ديالي. شنو ندير؟" }, { en: "Massachusetts has strict rules for deposits. If a landlord doesn't follow them, a tenant may be able to recover up to three times the deposit plus interest and legal costs. Read our guide, then send us your paperwork.", fr: "Le Massachusetts impose des règles strictes sur les dépôts. Si un propriétaire ne les respecte pas, le locataire peut parfois obtenir jusqu’à trois fois le montant du dépôt, plus les intérêts et les frais de justice. Lisez notre guide, puis envoyez-nous vos papiers.", ar: "لدى ماساتشوستس قواعد صارمة بشأن مبالغ التأمين. وإذا لم يلتزم بها المالك، فقد يتمكن المستأجر من استرداد ما يصل إلى ثلاثة أضعاف المبلغ، إضافة إلى الفوائد والتكاليف القانونية. اقرأ دليلنا، ثم أرسل لنا أوراقك.", da: "ف ماساتشوستس كاينين قواعد صارمين على لاكوسيون. إلا مول الدار ما تبعهمش، الكاري يقدر يرجّع حتى لتلت مرات قد لاكوسيون، زايد الفوايد ومصاريف القضية. قرا الدليل ديالنا، ومن بعد صيفط لينا الوراق ديالك." }],
      [{ en: "I got an eviction notice. Do I have to leave?", fr: "J’ai reçu un avis d’expulsion. Dois-je partir ?", ar: "تلقيت إشعارًا بالإخلاء. هل عليّ المغادرة؟", da: "جاني إشعار بالإفراغ. واش خاصني نخوي؟" }, { en: "No. A notice to quit isn't an eviction; only a court can order you to leave. But deadlines in the court process are short, so contact us right away.", fr: "Non. Un avis de fin de bail n’est pas une expulsion : seul un tribunal peut vous ordonner de partir. Mais les délais de la procédure sont courts, alors contactez-nous tout de suite.", ar: "لا. إشعار الإخلاء ليس إخلاءً، فالمحكمة وحدها يمكنها أن تأمرك بالمغادرة. لكن المهل في الإجراءات القضائية قصيرة، فتواصل معنا فورًا.", da: "لا. الإشعار بالخروج ماشي هو الإفراغ؛ غير المحكمة اللي تقدر تأمرك تخوي. ولكن الآجال ف المسطرة قصيرين، داكشي علاش تواصل معانا دغيا." }],
    ],
  },
  {
    id: "family", slug: "family-law", numeral: "III", lead: "okonkwo", common: [1, 2, 3], keys: K.family,
    name: { en: "Family", fr: "Famille", ar: "الأسرة", da: "العائلة" },
    law: { en: "Family law", fr: "Droit de la famille", ar: "قانون الأسرة", da: "قانون الأسرة" },
    short: { en: "Divorce, custody, support and prenuptial agreements, handled calmly.", fr: "Divorce, garde, pensions et contrats de mariage, traités avec calme.", ar: "الطلاق والحضانة والنفقة واتفاقيات ما قبل الزواج، بهدوء.", da: "الطلاق، الحضانة، النفقة، واتفاقات قبل الزواج، بالهدوء." },
    intro: { en: "Family matters are hard enough without a lawyer who escalates everything. We aim for agreements that work for everyone, especially children, and go to court only when we have to.", fr: "Les affaires familiales sont assez difficiles sans un avocat qui envenime tout. Nous cherchons des accords qui conviennent à tous, surtout aux enfants, et n’allons au tribunal que lorsqu’il le faut.", ar: "قضايا الأسرة صعبة بما يكفي من دون محامٍ يصعّد كل شيء. نسعى إلى اتفاقات تناسب الجميع، ولا سيما الأطفال، ولا نذهب إلى المحكمة إلا عند الضرورة.", da: "مشاكل العائلة صعيبة بوحدها بلا ما يزيد عليها محامي كيكبّر كلشي. كنقلبو على اتفاقات تناسب الجميع، خصوصا الدراري، وما كنمشيو للمحكمة غير إلا كان ضروري." },
    helps: [
      { en: "Uncontested divorce", fr: "Divorce par consentement mutuel", ar: "الطلاق بالتراضي", da: "الطلاق الاتفاقي" },
      { en: "Custody and parenting plans", fr: "Garde et plans parentaux", ar: "الحضانة وخطط رعاية الأبناء", da: "الحضانة والتنظيم ديال الدراري" },
      { en: "Child support and alimony", fr: "Pension alimentaire et prestation entre époux", ar: "نفقة الأطفال والنفقة بين الزوجين", da: "نفقة الدراري ونفقة الزوجة ولا الزوج" },
      { en: "Prenuptial and postnuptial agreements", fr: "Contrats prénuptiaux et postnuptiaux", ar: "اتفاقيات ما قبل الزواج وما بعده", da: "اتفاقات قبل الزواج ومن بعدو" },
      { en: "Modifications of existing orders", fr: "Modification de décisions existantes", ar: "تعديل الأحكام القائمة", da: "تبديل الأحكام اللي كاينين" },
      { en: "Mediation support", fr: "Accompagnement en médiation", ar: "الدعم في الوساطة", da: "المساندة ف الوساطة" },
    ],
    fees: [
      { name: { en: "Consultation", fr: "Consultation", ar: "استشارة", da: "استشارة" }, price: { n: 150 },
        includes: { en: "An hour with a family lawyer. Credited to your fee if you go ahead.", fr: "Une heure avec un avocat en droit de la famille. Déduite de vos honoraires si vous poursuivez.", ar: "ساعة مع محامٍ مختص بقضايا الأسرة، تُخصم من أتعابك إن واصلت.", da: "ساعة مع محامي ديال الأسرة. كتتنقص من الأتعاب إلا كمّلتي معانا." },
        time: time("One hour, usually this week", "Une heure, en général cette semaine", "ساعة واحدة، عادةً هذا الأسبوع", "ساعة وحدة، غالبا هاد السيمانة") },
      { name: { en: "Uncontested divorce (1A)", fr: "Divorce par consentement mutuel (1A)", ar: "الطلاق بالتراضي (1A)", da: "الطلاق الاتفاقي (1A)" }, price: { n: 2900, fixed: true },
        includes: { en: "The joint petition, separation agreement, financial statements and the court hearing.", fr: "La requête conjointe, la convention de séparation, les déclarations financières et l’audience.", ar: "العريضة المشتركة، واتفاقية الانفصال، والبيانات المالية، وجلسة المحكمة.", da: "الطلب المشترك، اتفاق الفراق، التصريحات المالية، والجلسة ف المحكمة." },
        time: time("5 to 7 months, start to final", "5 à 7 mois, du début à la fin", "من 5 إلى 7 أشهر، من البداية إلى الحكم النهائي", "من 5 حتى ل 7 شهور، من اللول حتى للحكم النهائي") },
      { name: { en: "Prenuptial agreement", fr: "Contrat prénuptial", ar: "اتفاقية ما قبل الزواج", da: "اتفاق قبل الزواج" }, price: { n: 2400, fixed: true },
        includes: { en: "Drafting, negotiation with your partner's lawyer and signing.", fr: "La rédaction, la négociation avec l’avocat de votre partenaire et la signature.", ar: "الصياغة، والتفاوض مع محامي شريكك، والتوقيع.", da: "الكتابة، التفاوض مع المحامي ديال الشريك ديالك، والتوقيع." },
        time: time("3 to 4 weeks", "3 à 4 semaines", "من 3 إلى 4 أسابيع", "من 3 حتى ل 4 سيمانات") },
      { name: { en: "Custody or support modification", fr: "Modification de garde ou de pension", ar: "تعديل الحضانة أو النفقة", da: "تبديل الحضانة ولا النفقة" }, price: { n: 3500, from: true, fixed: true },
        includes: { en: "Filing the complaint for modification and negotiating an agreement.", fr: "Le dépôt de la demande de modification et la négociation d’un accord.", ar: "تقديم دعوى التعديل والتفاوض على اتفاق.", da: "نحطّو طلب التبديل ونتفاوضو على اتفاق." },
        time: time("3 to 6 months", "3 à 6 mois", "من 3 إلى 6 أشهر", "من 3 حتى ل 6 شهور") },
    ],
    steps: [
      [{ en: "Consultation", fr: "Consultation", ar: "الاستشارة", da: "الاستشارة" }, { en: "We listen, explain the process in Massachusetts and give you a realistic timeline.", fr: "Nous écoutons, expliquons la procédure au Massachusetts et vous donnons un calendrier réaliste.", ar: "نصغي إليك، ونشرح الإجراءات في ماساتشوستس، ونعطيك جدولًا زمنيًا واقعيًا.", da: "كنسمعوك، كنشرحو المسطرة ف ماساتشوستس، وكنعطيوك مدة واقعية." }],
      [{ en: "Plan", fr: "Plan", ar: "الخطة", da: "الخطة" }, { en: "A fixed fee for agreed matters, or an estimate in writing for contested ones.", fr: "Un forfait pour les dossiers à l’amiable, ou une estimation écrite pour les dossiers contentieux.", ar: "أتعاب ثابتة للقضايا المتفق عليها، أو تقدير مكتوب للقضايا المتنازع عليها.", da: "ثمن ثابت للقضايا اللي متافقين عليها، ولا تقدير مكتوب للقضايا اللي فيها النزاع." }],
      [{ en: "Paperwork", fr: "Documents", ar: "الأوراق", da: "الوراق" }, { en: "Financial statements, agreements and filings, prepared with you.", fr: "Déclarations financières, conventions et actes de procédure, préparés avec vous.", ar: "البيانات المالية والاتفاقيات والمستندات القضائية، نعدّها معك.", da: "التصريحات المالية، الاتفاقات، والوراق ديال المحكمة، كنوجدوهم معاك." }],
      [{ en: "Court", fr: "Tribunal", ar: "المحكمة", da: "المحكمة" }, { en: "Usually one short hearing for agreed matters.", fr: "En général une courte audience pour les dossiers à l’amiable.", ar: "عادةً جلسة قصيرة واحدة للقضايا المتفق عليها.", da: "غالبا جلسة وحدة قصيرة للقضايا اللي متافقين عليها." }],
    ],
    gather: [
      { en: "Recent pay stubs and tax returns", fr: "Vos fiches de paie récentes et déclarations d’impôts", ar: "قسائم الرواتب الأخيرة والإقرارات الضريبية", da: "ورقات الخلصة اللخرانيين والتصريحات الضريبية" },
      { en: "Bank, retirement and mortgage statements", fr: "Relevés bancaires, de retraite et de prêt immobilier", ar: "كشوف الحسابات البنكية والتقاعد والرهن العقاري", da: "الكشوفات ديال البنكة، التقاعد، والكريدي ديال الدار" },
      { en: "Any existing court orders", fr: "Toute décision de justice existante", ar: "أي أحكام قضائية قائمة", da: "أي حكم ديال المحكمة كاين" },
      { en: "A list of questions; there are no silly ones", fr: "Une liste de questions ; aucune n’est bête", ar: "قائمة بأسئلتك، فلا يوجد سؤال سخيف", da: "لائحة ديال الأسئلة؛ ما كاينش سؤال باسل" },
    ],
    faqs: [
      [{ en: "How long does an uncontested divorce take?", fr: "Combien de temps prend un divorce par consentement mutuel ?", ar: "كم يستغرق الطلاق بالتراضي؟", da: "شحال كياخد الطلاق الاتفاقي؟" }, { en: "After the hearing where the judge approves your agreement, there's a 30-day period before the judgment nisi, then 90 days before the divorce is final: about four months in all.", fr: "Après l’audience où le juge homologue votre accord, il y a un délai de 30 jours avant le jugement provisoire (nisi), puis 90 jours avant que le divorce ne devienne définitif : environ quatre mois en tout.", ar: "بعد الجلسة التي يوافق فيها القاضي على اتفاقكما، هناك مهلة 30 يومًا قبل صدور الحكم المؤقت (nisi)، ثم 90 يومًا قبل أن يصبح الطلاق نهائيًا: نحو أربعة أشهر في المجموع.", da: "من بعد الجلسة اللي كيوافق فيها القاضي على الاتفاق ديالكم، كاينة مدة 30 يوم قبل الحكم المؤقت (nisi)، ومن بعد 90 يوم قبل ما يولي الطلاق نهائي: تقريبا ربعة د الشهور ف المجموع." }],
      [{ en: "Do we both need lawyers?", fr: "Avons-nous besoin chacun d’un avocat ?", ar: "هل يحتاج كلٌّ منا إلى محامٍ؟", da: "واش خاص كل واحد فينا محامي؟" }, { en: "Each spouse can only be represented by their own lawyer. Many couples use one lawyer to draft and the other spouse has it reviewed.", fr: "Chaque époux ne peut être représenté que par son propre avocat. Beaucoup de couples confient la rédaction à un avocat et l’autre époux fait relire le texte.", ar: "لا يمكن تمثيل كل زوج إلا بمحاميه الخاص. كثير من الأزواج يكلّفون محاميًا بالصياغة، ويعرض الطرف الآخر النص على محامٍ للمراجعة.", da: "كل واحد من الزوجين ما يقدر يمثلو غير المحامي ديالو. بزاف ديال الأزواج كياخدو محامي واحد يكتب، والطرف الآخر كيعطيه لمحامي ديالو يراجعو." }],
    ],
  },
  {
    id: "business", slug: "small-business-law", numeral: "IV", lead: "price", common: [0, 1, 2], keys: K.business,
    name: { en: "Small business", fr: "Petites entreprises", ar: "الشركات الصغيرة", da: "المقاولات الصغيرة" },
    law: { en: "Small business law", fr: "Droit des petites entreprises", ar: "قانون الشركات الصغيرة", da: "قانون المقاولات الصغيرة" },
    short: { en: "LLCs, contracts, partner disputes and trademarks for small companies.", fr: "LLC, contrats, litiges entre associés et marques pour les petites sociétés.", ar: "الشركات ذات المسؤولية المحدودة، والعقود، ونزاعات الشركاء، والعلامات التجارية للشركات الصغيرة.", da: "شركات LLC، الكونطراتات، المشاكل بين الشركا، والعلامات التجارية ديال المقاولات الصغيرة." },
    intro: { en: "We act as the outside lawyer for small businesses: setting things up properly, reading contracts before you sign them and sorting out disputes before they get expensive.", fr: "Nous sommes l’avocat externe des petites entreprises : nous mettons les choses en place correctement, lisons les contrats avant que vous ne les signiez et réglons les litiges avant qu’ils ne coûtent cher.", ar: "نعمل محاميًا خارجيًا للشركات الصغيرة: نؤسّس الأمور كما ينبغي، ونقرأ العقود قبل أن توقّعها، ونسوّي النزاعات قبل أن تصبح مكلفة.", da: "حنا المحامي ديال برا للمقاولات الصغيرة: كنديرو الأمور كيف خاص من اللول، كنقراو الكونطراتات قبل ما تسيني، وكنحلو المشاكل قبل ما يغلاو." },
    helps: [
      { en: "Forming an LLC or corporation", fr: "Création d’une LLC ou d’une société", ar: "تأسيس شركة ذات مسؤولية محدودة أو شركة مساهمة", da: "تأسيس شركة LLC ولا شركة" },
      { en: "Operating and partnership agreements", fr: "Statuts de fonctionnement et pactes d’associés", ar: "اتفاقيات التشغيل والشراكة", da: "اتفاقات التسيير والشراكة" },
      { en: "Contract drafting and review", fr: "Rédaction et relecture de contrats", ar: "صياغة العقود ومراجعتها", da: "كتابة الكونطراتات ومراجعتهم" },
      { en: "Partner and shareholder disputes", fr: "Litiges entre associés et actionnaires", ar: "نزاعات الشركاء والمساهمين", da: "المشاكل بين الشركا والمساهمين" },
      { en: "Unpaid invoices", fr: "Factures impayées", ar: "الفواتير غير المدفوعة", da: "الفاكتورات اللي ما تخلصوش" },
      { en: "Trademark registration", fr: "Dépôt de marque", ar: "تسجيل العلامات التجارية", da: "تسجيل العلامة التجارية" },
    ],
    fees: [
      { name: { en: "LLC formation", fr: "Création d’une LLC", ar: "تأسيس شركة LLC", da: "تأسيس شركة LLC" }, price: { n: 900, fixed: true },
        includes: { en: "Filing with the Secretary of the Commonwealth, EIN and a basic operating agreement. State fee extra.", fr: "Le dépôt auprès du Secretary of the Commonwealth, l’EIN et des statuts de base. Taxe de l’État en sus.", ar: "التسجيل لدى أمين سر الولاية، ورقم EIN، واتفاقية تشغيل أساسية. رسوم الولاية منفصلة.", da: "التسجيل عند أمين سر الولاية، رقم EIN، واتفاق تسيير بسيط. الرسوم ديال الولاية بوحدهم." },
        time: time("About 1 week", "Environ 1 semaine", "نحو أسبوع واحد", "تقريبا سيمانة") },
      { name: { en: "Contract review", fr: "Relecture de contrat", ar: "مراجعة العقد", da: "مراجعة الكونطرا" }, price: { n: 600, fixed: true },
        includes: { en: "Up to 20 pages, with notes and suggested changes.", fr: "Jusqu’à 20 pages, avec des notes et des modifications proposées.", ar: "حتى 20 صفحة، مع ملاحظات وتعديلات مقترحة.", da: "حتى ل 20 صفحة، مع ملاحظات وتبديلات مقترحة." },
        time: time("3 working days", "3 jours ouvrés", "3 أيام عمل", "3 أيام ديال الخدمة") },
      { name: { en: "Operating agreement", fr: "Statuts de fonctionnement", ar: "اتفاقية التشغيل", da: "اتفاق التسيير" }, price: { n: 1200, fixed: true },
        includes: { en: "A full agreement for multi-member LLCs: ownership, votes, exits and disputes.", fr: "Des statuts complets pour les LLC à plusieurs associés : propriété, votes, sorties et litiges.", ar: "اتفاقية كاملة للشركات متعددة الأعضاء: الملكية، والتصويت، والانسحاب، والنزاعات.", da: "اتفاق كامل للشركات اللي فيها كثر من شريك: الملكية، التصويت، الخروج، والمشاكل." },
        time: time("About 2 weeks", "Environ 2 semaines", "نحو أسبوعين", "تقريبا جوج سيمانات") },
      { name: { en: "Trademark application", fr: "Dépôt de marque", ar: "طلب تسجيل علامة تجارية", da: "طلب تسجيل العلامة التجارية" }, price: { n: 950, fixed: true },
        includes: { en: "Clearance search and filing with the USPTO. Government fee extra.", fr: "Recherche d’antériorité et dépôt auprès de l’USPTO. Taxe officielle en sus.", ar: "بحث للتحقق من توفر العلامة والتسجيل لدى مكتب USPTO. الرسوم الحكومية منفصلة.", da: "البحث واش العلامة خاوية والتسجيل عند USPTO. الرسوم ديال الدولة بوحدهم." },
        time: time("Filed within 2 weeks", "Déposée sous 2 semaines", "يُقدَّم الطلب خلال أسبوعين", "كيتحط ف ظرف جوج سيمانات") },
    ],
    steps: [
      [{ en: "Tell us about the business", fr: "Parlez-nous de l’entreprise", ar: "حدّثنا عن نشاطك", da: "هضر لينا على المقاولة" }, { en: "What you do, who's involved and what you need.", fr: "Ce que vous faites, qui est impliqué et ce dont vous avez besoin.", ar: "ما الذي تفعله، ومن المعنيّون، وما الذي تحتاجه.", da: "شنو كدير، شكون داخل معاك، وشنو محتاج." }],
      [{ en: "Scope and price", fr: "Périmètre et prix", ar: "نطاق العمل والسعر", da: "الخدمة والثمن" }, { en: "A flat fee for defined work, or a monthly plan for ongoing help.", fr: "Un forfait pour un travail défini, ou un abonnement mensuel pour un suivi régulier.", ar: "أتعاب ثابتة لعمل محدد، أو خطة شهرية للمساعدة المستمرة.", da: "ثمن ثابت لخدمة محددة، ولا اشتراك شهري للمساعدة اللي مستمرة." }],
      [{ en: "Do the work", fr: "Faire le travail", ar: "إنجاز العمل", da: "نديرو الخدمة" }, { en: "Drafts within a week for most matters.", fr: "Des projets sous une semaine pour la plupart des dossiers.", ar: "مسودات خلال أسبوع لمعظم المسائل.", da: "المسودات ف ظرف سيمانة لأغلب الملفات." }],
      [{ en: "Stay available", fr: "Rester disponibles", ar: "نبقى متاحين", da: "نبقاو حاضرين" }, { en: "Quick questions by email are part of the fee.", fr: "Les questions rapides par e-mail sont comprises dans le prix.", ar: "الأسئلة السريعة بالبريد الإلكتروني مشمولة في الأتعاب.", da: "الأسئلة الصغار بالإيميل داخلين ف الثمن." }],
    ],
    gather: [
      { en: "Any existing agreements or contracts", fr: "Tout accord ou contrat existant", ar: "أي اتفاقيات أو عقود قائمة", da: "أي اتفاق ولا كونطرا كاين" },
      { en: "Names and roles of the owners", fr: "Les noms et rôles des associés", ar: "أسماء المالكين وأدوارهم", da: "السميات ديال المالكين وشنو كيدير كل واحد" },
      { en: "Your business plan, if you have one", fr: "Votre business plan, si vous en avez un", ar: "خطة عملك، إن وُجدت", da: "البيزنس بلان ديالك، إلا كان عندك" },
      { en: "Correspondence about the dispute, if there is one", fr: "Les échanges sur le litige, s’il y en a un", ar: "المراسلات المتعلقة بالنزاع، إن وُجد", da: "المراسلات على المشكل، إلا كان شي مشكل" },
    ],
    faqs: [
      [{ en: "What does it cost to form an LLC in Massachusetts?", fr: "Combien coûte la création d’une LLC au Massachusetts ?", ar: "كم يكلّف تأسيس شركة LLC في ماساتشوستس؟", da: "شحال كيكلف تأسيس شركة LLC ف ماساتشوستس؟" }, { en: "The state filing fee is $500, and there's a $500 annual report each year. Our $900 fee covers the filing, the EIN and a basic operating agreement.", fr: "La taxe de dépôt de l’État est de 500 $, et un rapport annuel à 500 $ est dû chaque année. Nos honoraires de 900 $ couvrent le dépôt, l’EIN et des statuts de base.", ar: "رسوم التسجيل لدى الولاية 500 دولار، وهناك تقرير سنوي بقيمة 500 دولار كل عام. وتشمل أتعابنا البالغة 900 دولار التسجيل ورقم EIN واتفاقية تشغيل أساسية.", da: "الرسوم ديال التسجيل عند الولاية 500 دولار، وكاين تقرير سنوي ب 500 دولار كل عام. والأتعاب ديالنا ديال 900 دولار فيها التسجيل، رقم EIN واتفاق تسيير بسيط." }],
      [{ en: "Do I need an operating agreement?", fr: "Ai-je besoin de statuts de fonctionnement ?", ar: "هل أحتاج إلى اتفاقية تشغيل؟", da: "واش محتاج اتفاق التسيير؟" }, { en: "Massachusetts doesn't require one, but with more than one owner it's the document that prevents most disputes.", fr: "Le Massachusetts ne l’impose pas, mais dès qu’il y a plus d’un associé, c’est le document qui évite la plupart des litiges.", ar: "لا تشترطها ماساتشوستس، لكن عند وجود أكثر من مالك فهي الوثيقة التي تمنع معظم النزاعات.", da: "ماساتشوستس ما كتفرضوش، ولكن إلا كانو كثر من مالك واحد، هو الورقة اللي كتمنع أغلب المشاكل." }],
    ],
  },
];
export const areaById = (id: string) => AREAS.find((a) => a.id === id);
export const areaBySlug = (s: string) => AREAS.find((a) => a.slug === s);

export type Lawyer = { id: string; slug: string; name: string; short: string; role: Tx; areas: string[]; admitted: number; bio: Tx; focus: Tx[]; typical: Tx[]; languages: Tx[]; rate: number; initials: string; first: string; email: string; ext: string; voice: Tx };
const ENGLISH: Tx = { en: "English", fr: "Anglais", ar: "الإنجليزية", da: "الإنجليزية" };
export const LAWYERS: Lawyer[] = [
  { id: "harlow", slug: "margaret-harlow", name: "Margaret Harlow", first: "Margaret", email: "margaret@harlowprice.example", ext: "101", short: "M. Harlow", areas: ["employment"], admitted: 2004, rate: 425, initials: "MH", languages: [ENGLISH],
    role: { en: "Founding partner", fr: "Associée fondatrice", ar: "شريكة مؤسِّسة", da: "شريكة مؤسِّسة" },
    voice: { en: "Most people who call me already suspect the answer. My job is to say it plainly, and to say what it would cost to do something about it.", fr: "La plupart des gens qui m’appellent devinent déjà la réponse. Mon travail, c’est de la dire clairement, et de dire ce qu’il en coûterait d’agir.", ar: "معظم من يتصلون بي يتوقعون الجواب مسبقًا. عملي أن أقوله بوضوح، وأن أقول كم سيكلّف التحرك بشأنه.", da: "أغلب الناس اللي كيعيطو ليا كيكونو عارفين الجواب من قبل. الخدمة ديالي نقولو بالواضح، ونقول شحال غادي يكلف باش ندير فيه شي حاجة." },
    bio: { en: "Margaret founded the firm in 2011 after years representing workers against large employers. She's direct about the odds and careful about costs, and she answers her own phone.", fr: "Margaret a fondé le cabinet en 2011 après des années à défendre des salariés face à de grands employeurs. Elle parle franchement des chances de succès, surveille les coûts et répond elle-même au téléphone.", ar: "أسّست مارغريت المكتب عام 2011 بعد سنوات من تمثيل العمال في مواجهة كبار أصحاب العمل. صريحة في تقدير الفرص، وحريصة على التكاليف، وتجيب على هاتفها بنفسها.", da: "مارغريت أسسات المكتب ف 2011 من بعد سنين وهي كتدافع على الخدامة ضد المشغّلين الكبار. كتهضر بالصراحة على الحظوظ، كتحضي المصاريف، وكتجاوب على التيليفون ديالها بنفسها." },
    focus: [{ en: "Wage and hour claims", fr: "Réclamations sur salaires et horaires", ar: "مطالبات الأجور وساعات العمل", da: "المطالبات ديال الخلصة والسوايع" }, { en: "Retaliation", fr: "Représailles", ar: "الانتقام الوظيفي", da: "الانتقام" }, { en: "Severance negotiation", fr: "Négociation des indemnités de départ", ar: "التفاوض على مكافأة نهاية الخدمة", da: "التفاوض على التعويض ديال الخروج" }],
    typical: [{ en: "Recovering unpaid overtime for hourly workers", fr: "Récupérer des heures supplémentaires impayées pour des salariés à l’heure", ar: "استرداد أجور الساعات الإضافية غير المدفوعة للعاملين بالساعة", da: "نرجعو السوايع الزايدين اللي ما تخلصوش للخدامة بالساعة" }, { en: "Negotiating better severance after a layoff", fr: "Négocier une meilleure indemnité après un licenciement économique", ar: "التفاوض على مكافأة أفضل بعد تسريح جماعي", da: "نتفاوضو على تعويض حسن من بعد التسريح" }, { en: "Advising on a non-compete before a job change", fr: "Conseiller sur une clause de non-concurrence avant un changement d’emploi", ar: "تقديم المشورة بشأن شرط عدم المنافسة قبل تغيير الوظيفة", da: "نعطيو الرأي على شرط عدم المنافسة قبل ما تبدل الخدمة" }] },
  { id: "price", slug: "daniel-price", name: "Daniel Price", first: "Daniel", email: "daniel@harlowprice.example", ext: "102", short: "D. Price", areas: ["property", "business"], admitted: 2008, rate: 395, initials: "DP", languages: [ENGLISH, { en: "Portuguese", fr: "Portugais", ar: "البرتغالية", da: "البرتغالية" }],
    role: { en: "Partner", fr: "Associé", ar: "شريك", da: "شريك" },
    voice: { en: "Nine property problems in ten are a deadline and a piece of paper. Find both and the rest is usually one letter.", fr: "Neuf problèmes immobiliers sur dix tiennent à un délai et à un bout de papier. Trouvez les deux, et le reste tient généralement en une lettre.", ar: "تسع من كل عشر مشكلات عقارية هي مهلة وورقة. جِد الاثنتين، ويكون الباقي عادةً رسالة واحدة.", da: "تسعة من كل عشرة د المشاكل ديال العقار هي أجل وورقة. لقا الجوج، والباقي غالبا رسالة وحدة." },
    bio: { en: "Daniel handles property and small-business work: closings, leases, LLCs and the disputes that come with them. Clients say he makes paperwork sound simple.", fr: "Daniel s’occupe de l’immobilier et des petites entreprises : ventes, baux, LLC et les litiges qui vont avec. Ses clients disent qu’il rend la paperasse simple.", ar: "يتولى دانيال قضايا العقارات والشركات الصغيرة: إتمام صفقات البيع، وعقود الإيجار، وشركات LLC، والنزاعات المرتبطة بها. يقول موكّلوه إنه يجعل الأوراق تبدو بسيطة.", da: "دانيال كيتكلف بالعقار والمقاولات الصغيرة: التوقيعات ديال البيع، عقود الكرا، شركات LLC، والمشاكل اللي كيجيو معاهم. الكليان كيقولو بلي كيخلي الوراق تبان ساهلة." },
    focus: [{ en: "Residential closings", fr: "Ventes de logements", ar: "إتمام صفقات المساكن", da: "التوقيعات ديال شرا الديور" }, { en: "Landlord–tenant disputes", fr: "Litiges entre propriétaires et locataires", ar: "النزاعات بين المالكين والمستأجرين", da: "المشاكل بين مول الدار والكاري" }, { en: "LLCs and operating agreements", fr: "LLC et statuts de fonctionnement", ar: "شركات LLC واتفاقيات التشغيل", da: "شركات LLC واتفاقات التسيير" }],
    typical: [{ en: "Getting a security deposit returned with interest", fr: "Récupérer un dépôt de garantie avec les intérêts", ar: "استرداد مبلغ التأمين مع الفوائد", da: "نرجعو لاكوسيون مع الفوايد" }, { en: "Closing a first home purchase", fr: "Finaliser un premier achat immobilier", ar: "إتمام شراء أول منزل", da: "نكمّلو شرا أول دار" }, { en: "Setting up a two-owner LLC with a clear exit plan", fr: "Créer une LLC à deux associés avec un plan de sortie clair", ar: "تأسيس شركة LLC لمالكَين مع خطة خروج واضحة", da: "نأسسو شركة LLC ديال جوج مالكين مع خطة خروج واضحة" }] },
  { id: "okonkwo", slug: "rachel-okonkwo", name: "Rachel Okonkwo", first: "Rachel", email: "rachel@harlowprice.example", ext: "103", short: "R. Okonkwo", areas: ["family"], admitted: 2014, rate: 350, initials: "RO", languages: [ENGLISH, { en: "Yoruba", fr: "Yoruba", ar: "اليوروبا", da: "اليوروبا" }],
    role: { en: "Senior associate", fr: "Collaboratrice senior", ar: "محامية مشاركة أولى", da: "محامية مشاركة كبيرة" },
    voice: { en: "I would rather spend an hour getting two people to an agreement than a year proving one of them right.", fr: "Je préfère passer une heure à amener deux personnes à un accord qu’un an à prouver que l’une d’elles a raison.", ar: "أفضّل أن أقضي ساعة في إيصال شخصين إلى اتفاق على أن أقضي سنة في إثبات أن أحدهما على حق.", da: "نفضّل ندوز ساعة باش نوصّل جوج د الناس لاتفاق، على ما ندوز عام باش نبيّن بلي واحد فيهم عندو الحق." },
    bio: { en: "Rachel focuses on family law and mediation. She believes the best outcome is usually an agreement both parents can live with, and she's good at getting there.", fr: "Rachel se consacre au droit de la famille et à la médiation. Elle pense que la meilleure issue est le plus souvent un accord avec lequel les deux parents peuvent vivre, et elle sait y parvenir.", ar: "تركّز رايتشل على قانون الأسرة والوساطة. وتؤمن بأن أفضل نتيجة هي عادةً اتفاق يستطيع الوالدان التعايش معه، وهي بارعة في الوصول إليه.", da: "رايتشل مركّزة على قانون الأسرة والوساطة. كتآمن بلي أحسن نتيجة غالبا هي اتفاق يقدرو يعيشو بيه الوالدين بجوج، وهي شاطرة باش توصل ليه." },
    focus: [{ en: "Uncontested divorce", fr: "Divorce par consentement mutuel", ar: "الطلاق بالتراضي", da: "الطلاق الاتفاقي" }, { en: "Parenting plans", fr: "Plans parentaux", ar: "خطط رعاية الأبناء", da: "التنظيم ديال الدراري" }, { en: "Prenuptial agreements", fr: "Contrats prénuptiaux", ar: "اتفاقيات ما قبل الزواج", da: "اتفاقات قبل الزواج" }],
    typical: [{ en: "Agreed divorces finalised in one hearing", fr: "Divorces à l’amiable conclus en une seule audience", ar: "طلاق بالتراضي يُحسم في جلسة واحدة", da: "طلاق اتفاقي كيتسالا ف جلسة وحدة" }, { en: "Parenting plans for parents who live apart", fr: "Plans parentaux pour des parents qui vivent séparément", ar: "خطط رعاية لوالدين يعيشان منفصلين", da: "التنظيم ديال الدراري لوالدين ساكنين بعاد على بعضياتهم" }, { en: "Prenups for couples with a family business", fr: "Contrats prénuptiaux pour des couples ayant une entreprise familiale", ar: "اتفاقيات ما قبل الزواج لأزواج يملكون شركة عائلية", da: "اتفاقات قبل الزواج لأزواج عندهم مقاولة عائلية" }] },
];
export const lawyerById = (id: string) => LAWYERS.find((l) => l.id === id);
export const lawyerBySlug = (s: string) => LAWYERS.find((l) => l.slug === s);

export const URGENT = /court date|hearing|tomorrow|deadline|evict|served|summons|this week|today|police|restraining|lockout|locked out|audience|tribunal|demain|délai|expuls|assignation|cette semaine|aujourd|محكمة|جلسة|غدا|غدًا|مهلة|إخلاء|استدعاء|هذا الأسبوع|الشرطة|المحكمة|الإفراغ|هاد السيمانة|البوليس|ليوم/i;
export const CURRENT_CLIENTS = ["Northside Property Management", "Bayview Logistics", "Copley Dental Group"];

export type Insight = { slug: string; area: string; title: Tx; dek: Tx; date: string; mins: number; by: string; body: [Tx, Tx][] };
export const INSIGHTS: Insight[] = [
  {
    slug: "security-deposits-in-massachusetts", area: "property", date: "2026-09-10", mins: 5, by: "price",
    title: { en: "Getting your security deposit back in Massachusetts", fr: "Récupérer son dépôt de garantie au Massachusetts", ar: "استرداد مبلغ التأمين في ماساتشوستس", da: "كيفاش ترجّع لاكوسيون ديالك ف ماساتشوستس" },
    dek: { en: "What landlords must do with your deposit, and what happens when they don't.", fr: "Ce que les propriétaires doivent faire de votre dépôt, et ce qui se passe quand ils ne le font pas.", ar: "ما يجب على المالكين فعله بمبلغ التأمين، وما يحدث حين لا يفعلون.", da: "شنو خاص مول الدار يدير بلاكوسيون ديالك، وشنو كيوقع إلا ما دارش." },
    body: [
      [{ en: "The rules are strict", fr: "Des règles strictes", ar: "القواعد صارمة", da: "القواعد صارمين" }, { en: "A Massachusetts landlord who takes a security deposit must keep it in a separate, interest-bearing account at a Massachusetts bank, give you a receipt naming the bank and account, and provide a statement of the apartment's condition when you move in. The deposit can't be more than one month's rent.", fr: "Un propriétaire du Massachusetts qui perçoit un dépôt de garantie doit le placer sur un compte séparé et rémunéré dans une banque du Massachusetts, vous remettre un reçu indiquant la banque et le compte, et vous fournir un état des lieux à l’entrée. Le dépôt ne peut pas dépasser un mois de loyer.", ar: "على المالك في ماساتشوستس الذي يأخذ مبلغ تأمين أن يودعه في حساب منفصل يدرّ فوائد لدى مصرف في ماساتشوستس، وأن يسلّمك إيصالًا يذكر المصرف والحساب، وأن يقدّم لك بيانًا بحالة الشقة عند انتقالك إليها. ولا يجوز أن يتجاوز المبلغ إيجار شهر واحد.", da: "مول الدار ف ماساتشوستس اللي كياخد لاكوسيون خاصو يحطها ف حساب بوحدو كيعطي الفوايد ف شي بنكة ف ماساتشوستس، يعطيك توصيل فيه سمية البنكة والحساب، ويعطيك ورقة فيها الحالة ديال الشقة ملي دخلتي. ولاكوسيون ما يمكنش تفوت الكرا ديال شهر واحد." }],
      [{ en: "When you move out", fr: "À votre départ", ar: "عند مغادرتك", da: "ملي تخرج" }, { en: "The landlord has 30 days after your tenancy ends to return the deposit with interest, or to give you an itemised list of damage, signed under the pains and penalties of perjury, with written evidence such as estimates or receipts. Normal wear and tear can't be deducted.", fr: "Le propriétaire dispose de 30 jours après la fin du bail pour restituer le dépôt avec les intérêts, ou pour vous remettre une liste détaillée des dégâts, signée sous peine des sanctions prévues pour faux serment, avec des justificatifs écrits comme des devis ou des factures. L’usure normale ne peut pas être déduite.", ar: "أمام المالك 30 يومًا بعد انتهاء الإيجار ليعيد المبلغ مع الفوائد، أو ليقدّم لك قائمة مفصّلة بالأضرار موقّعة تحت طائلة عقوبة اليمين الكاذبة، مع أدلة مكتوبة مثل عروض الأسعار أو الإيصالات. ولا يجوز خصم البلى العادي الناتج عن الاستعمال.", da: "مول الدار عندو 30 يوم من بعد ما يسالي الكرا باش يرجع ليك لاكوسيون مع الفوايد، ولا يعطيك لائحة مفصّلة ديال الخسائر، موقّعة تحت العقوبة ديال اليمين الكاذبة، مع حجج مكتوبة بحال الدوفيات ولا الفاكتورات. والتآكل العادي ديال الاستعمال ما يمكنش يتنقص." }],
      [{ en: "If they don't follow the law", fr: "S’il ne respecte pas la loi", ar: "إن لم يلتزم بالقانون", da: "إلا ما تبعش القانون" }, { en: "A landlord who fails to return the deposit properly, or who didn't keep it in a separate account, may have to pay you up to three times the deposit, plus interest, court costs and reasonable attorney's fees.", fr: "Un propriétaire qui ne restitue pas correctement le dépôt, ou qui ne l’a pas placé sur un compte séparé, peut être condamné à vous verser jusqu’à trois fois son montant, plus les intérêts, les frais de justice et des honoraires d’avocat raisonnables.", ar: "قد يُلزَم المالك الذي لا يعيد المبلغ على الوجه الصحيح، أو لم يودعه في حساب منفصل، بأن يدفع لك ما يصل إلى ثلاثة أضعافه، إضافة إلى الفوائد ومصاريف المحكمة وأتعاب محاماة معقولة.", da: "مول الدار اللي ما رجعش لاكوسيون كيف خاص، ولا ما حطّهاش ف حساب بوحدو، يقدر يتحكم عليه يخلصك حتى لتلت مرات قدها، زايد الفوايد، مصاريف المحكمة، وأتعاب المحامي المعقولة." }],
      [{ en: "What to do now", fr: "Que faire maintenant", ar: "ماذا تفعل الآن", da: "شنو تدير دابا" }, { en: "Write down your forwarding address and send it to your landlord. Gather your lease, the receipt, your move-in condition statement and photos. A demand letter citing the law resolves most cases without going to court.", fr: "Notez votre nouvelle adresse et envoyez-la à votre propriétaire. Rassemblez votre bail, le reçu, l’état des lieux d’entrée et vos photos. Une mise en demeure qui cite la loi règle la plupart des cas sans passer par le tribunal.", ar: "اكتب عنوانك الجديد وأرسله إلى المالك. اجمع عقد الإيجار والإيصال وبيان حالة المسكن عند الانتقال والصور. وخطاب إنذار يستشهد بالقانون يحلّ معظم الحالات دون اللجوء إلى المحكمة.", da: "كتب العنوان الجديد ديالك وصيفطو لمول الدار. جمع عقد الكرا، التوصيل، الورقة ديال الحالة ملي دخلتي، والتصاور. رسالة إنذار فيها القانون كتحل أغلب الحالات بلا ما توصل للمحكمة." }],
    ],
  },
  {
    slug: "fired-after-complaining-about-pay", area: "employment", date: "2026-08-21", mins: 4, by: "harlow",
    title: { en: "Fired after complaining about unpaid wages?", fr: "Licencié après vous être plaint de salaires impayés ?", ar: "فُصلت بعد أن اشتكيت من أجور غير مدفوعة؟", da: "طردوك من بعد ما شكيتي على الخلصة اللي ما تخلصاتش؟" },
    dek: { en: "How the Massachusetts Wage Act protects employees, and the steps to take.", fr: "Comment la loi du Massachusetts sur les salaires (Wage Act) protège les salariés, et les démarches à suivre.", ar: "كيف يحمي قانون الأجور في ماساتشوستس الموظفين، والخطوات الواجب اتباعها.", da: "كيفاش قانون الأجور ف ماساتشوستس كيحمي الخدامة، والخطوات اللي خاصك دير." },
    body: [
      [{ en: "What counts as unpaid wages", fr: "Ce qui compte comme salaire impayé", ar: "ما الذي يُعدّ أجرًا غير مدفوع", da: "شنو كيتحسب خلصة ما تخلصاتش" }, { en: "Unpaid hours, overtime, earned commissions, accrued vacation pay at the end of employment and final wages paid late can all be wage violations under Massachusetts law.", fr: "Les heures non payées, les heures supplémentaires, les commissions acquises, les congés payés accumulés en fin de contrat et le dernier salaire versé en retard peuvent tous constituer des violations au regard de la loi du Massachusetts.", ar: "الساعات غير المدفوعة، والساعات الإضافية، والعمولات المستحقة، وبدل الإجازات المتراكمة عند انتهاء الخدمة، والأجر الأخير المدفوع متأخرًا، كلها قد تُعدّ مخالفات للأجور بموجب قانون ماساتشوستس.", da: "السوايع اللي ما تخلصوش، السوايع الزايدين، الكوميسيونات اللي ربحتي، الكونجي اللي تجمّع ملي كتسالي الخدمة، والخلصة اللخرة اللي جات معطلة، كلهم يقدرو يكونو مخالفات ديال الخلصة حسب قانون ماساتشوستس." }],
      [{ en: "Retaliation is illegal", fr: "Les représailles sont illégales", ar: "الانتقام غير قانوني", da: "الانتقام ممنوع ف القانون" }, { en: "Employers can't fire, demote or punish an employee for complaining about a wage violation, whether the complaint was made to the employer or to the Attorney General's office.", fr: "Un employeur ne peut pas licencier, rétrograder ou sanctionner un salarié pour s’être plaint d’une violation en matière de salaire, que la plainte ait été adressée à l’employeur ou au bureau de l’Attorney General.", ar: "لا يجوز لصاحب العمل فصل موظف أو خفض رتبته أو معاقبته لأنه اشتكى من مخالفة في الأجور، سواء قُدّمت الشكوى إلى صاحب العمل أو إلى مكتب المدعي العام للولاية.", da: "المشغّل ما يقدرش يطرد ولا ينزّل ولا يعاقب شي خدام حيت شكا على مخالفة ف الخلصة، سواء الشكاية مشات للمشغّل ولا للمكتب ديال المدعي العام ديال الولاية." }],
      [{ en: "Damages are significant", fr: "Des dommages-intérêts importants", ar: "التعويضات كبيرة", da: "التعويضات كبار" }, { en: "Under the Wage Act, employees who win are generally entitled to three times their unpaid wages, plus attorney's fees. That's why many employers settle once a claim is properly made.", fr: "En vertu du Wage Act, les salariés qui obtiennent gain de cause ont en général droit à trois fois les salaires impayés, plus les honoraires d’avocat. C’est pourquoi beaucoup d’employeurs transigent dès qu’une réclamation est correctement formulée.", ar: "بموجب قانون الأجور، يحق عمومًا للموظفين الذين يكسبون القضية ثلاثة أضعاف أجورهم غير المدفوعة، إضافة إلى أتعاب المحاماة. ولهذا يلجأ كثير من أصحاب العمل إلى التسوية بمجرد تقديم المطالبة على نحو سليم.", da: "حسب قانون الأجور، الخدامة اللي كيربحو القضية غالبا عندهم الحق ف تلت مرات الخلصة اللي ما تخلصاتش، زايد أتعاب المحامي. داكشي علاش بزاف ديال المشغّلين كيتصالحو غير كتتحط المطالبة كيف خاص." }],
      [{ en: "The process", fr: "La procédure", ar: "الإجراءات", da: "المسطرة" }, { en: "Before going to court, an employee usually files a complaint with the Attorney General's Fair Labor Division, which can issue a right-to-sue letter. Claims generally must be brought within three years. Keep your pay stubs and any records of the hours you worked.", fr: "Avant d’aller au tribunal, le salarié dépose en général une plainte auprès de la Fair Labor Division de l’Attorney General, qui peut délivrer une autorisation d’agir en justice. Les réclamations doivent en principe être introduites dans les trois ans. Conservez vos fiches de paie et tout relevé de vos heures.", ar: "قبل اللجوء إلى المحكمة، يقدّم الموظف عادةً شكوى إلى قسم العمل العادل لدى المدعي العام للولاية، الذي يمكنه إصدار خطاب يأذن برفع الدعوى. ويجب عمومًا رفع المطالبات خلال ثلاث سنوات. احتفظ بقسائم رواتبك وبأي سجل لساعات عملك.", da: "قبل ما يمشي للمحكمة، الخدام غالبا كيحط شكاية عند قسم العمل العادل ديال المدعي العام ديال الولاية، اللي يقدر يعطيه رسالة كتأذن ليه يرفع الدعوى. والمطالبات غالبا خاصها تترفع ف ظرف تلت سنين. خلّي عندك ورقات الخلصة وأي تسجيل ديال السوايع اللي خدمتي." }],
    ],
  },
  {
    slug: "uncontested-divorce-in-massachusetts", area: "family", date: "2026-07-29", mins: 5, by: "okonkwo",
    title: { en: "Uncontested divorce in Massachusetts, step by step", fr: "Le divorce par consentement mutuel au Massachusetts, étape par étape", ar: "الطلاق بالتراضي في ماساتشوستس خطوة بخطوة", da: "الطلاق الاتفاقي ف ماساتشوستس، خطوة بخطوة" },
    dek: { en: "Filing a 1A divorce, what the court needs, and how long it takes.", fr: "Déposer un divorce 1A, ce que demande le tribunal, et combien de temps cela prend.", ar: "تقديم طلاق وفق المادة 1A، وما تحتاجه المحكمة، وكم يستغرق.", da: "كيفاش تحط طلاق 1A، شنو كتطلب المحكمة، وشحال كياخد." },
    body: [
      [{ en: "What a 1A divorce is", fr: "Qu’est-ce qu’un divorce 1A", ar: "ما هو الطلاق وفق المادة 1A", da: "شنو هو الطلاق 1A" }, { en: "When both spouses agree that the marriage is over and agree on everything (property, support, custody), they can file a joint petition under section 1A, with a signed separation agreement.", fr: "Lorsque les deux époux s’accordent sur la fin du mariage et sur tout le reste (biens, pensions, garde), ils peuvent déposer une requête conjointe au titre de la section 1A, avec une convention de séparation signée.", ar: "حين يتفق الزوجان على أن الزواج انتهى ويتفقان على كل شيء (الممتلكات والنفقة والحضانة)، يمكنهما تقديم عريضة مشتركة بموجب المادة 1A، مرفقة باتفاقية انفصال موقّعة.", da: "ملي الزوجين بجوج كيتافقو بلي الزواج سالا وكيتافقو على كلشي (الأملاك، النفقة، الحضانة)، يقدرو يحطّو طلب مشترك على حساب المادة 1A، مع اتفاق الفراق موقّع." }],
      [{ en: "The paperwork", fr: "Les documents", ar: "الأوراق", da: "الوراق" }, { en: "The joint petition, the separation agreement, an affidavit of irretrievable breakdown, both spouses' financial statements and, if there are children, a child support guidelines worksheet. A marriage certificate is filed too.", fr: "La requête conjointe, la convention de séparation, une déclaration sous serment de rupture irrémédiable, les déclarations financières des deux époux et, s’il y a des enfants, la grille de calcul de la pension alimentaire. Un acte de mariage est également déposé.", ar: "العريضة المشتركة، واتفاقية الانفصال، وإقرار مشفوع باليمين بالانهيار النهائي للزواج، والبيانات المالية للزوجين، وفي حال وجود أطفال، ورقة حساب نفقة الأطفال وفق الإرشادات. وتُقدَّم شهادة الزواج أيضًا.", da: "الطلب المشترك، اتفاق الفراق، تصريح باليمين بلي الزواج تهرّس نهائيا، التصريحات المالية ديال الزوجين بجوج، وإلا كانو الدراري، الورقة ديال حساب النفقة ديالهم. وكتتحط حتى شهادة الزواج." }],
      [{ en: "The hearing", fr: "L’audience", ar: "الجلسة", da: "الجلسة" }, { en: "The Probate and Family Court schedules a short hearing. The judge asks a few questions and approves the agreement if it's fair and reasonable.", fr: "Le Probate and Family Court fixe une courte audience. Le juge pose quelques questions et homologue l’accord s’il est juste et raisonnable.", ar: "تحدّد محكمة الوصايا والأسرة جلسة قصيرة. يطرح القاضي بعض الأسئلة ويوافق على الاتفاق إن كان عادلًا ومعقولًا.", da: "محكمة الوصايا والأسرة كتحدد جلسة قصيرة. القاضي كيسول شي أسئلة وكيوافق على الاتفاق إلا كان عادل ومعقول." }],
      [{ en: "The timeline", fr: "Le calendrier", ar: "المدة الزمنية", da: "المدة" }, { en: "Thirty days after the agreement is approved, a judgment of divorce nisi enters. Ninety days later the divorce becomes absolute, and you are legally divorced. Plan on roughly four months from the hearing.", fr: "Trente jours après l’homologation de l’accord, un jugement de divorce provisoire (nisi) est rendu. Quatre-vingt-dix jours plus tard, le divorce devient définitif et vous êtes légalement divorcés. Comptez environ quatre mois à partir de l’audience.", ar: "بعد ثلاثين يومًا من الموافقة على الاتفاق، يصدر حكم الطلاق المؤقت (nisi). وبعد تسعين يومًا يصبح الطلاق نهائيًا وتكونان مطلَّقين قانونيًا. احسب نحو أربعة أشهر من تاريخ الجلسة.", da: "تلاتين يوم من بعد ما يتوافق على الاتفاق، كيخرج الحكم المؤقت ديال الطلاق (nisi). ومن بعد تسعين يوم الطلاق كيولي نهائي وكتكونو مطلقين قانونيا. حسب تقريبا ربعة د الشهور من النهار ديال الجلسة." }],
    ],
  },
  {
    slug: "forming-an-llc-in-massachusetts", area: "business", date: "2026-06-30", mins: 4, by: "price",
    title: { en: "Forming an LLC in Massachusetts", fr: "Créer une LLC au Massachusetts", ar: "تأسيس شركة LLC في ماساتشوستس", da: "تأسيس شركة LLC ف ماساتشوستس" },
    dek: { en: "The filings, the fees and the agreement most owners skip.", fr: "Les formalités, les frais et l’accord que la plupart des associés oublient.", ar: "التسجيلات والرسوم والاتفاقية التي يتجاهلها معظم المالكين.", da: "التسجيلات، الرسوم، والاتفاق اللي أغلب المالكين كينساوه." },
    body: [
      [{ en: "File the certificate", fr: "Déposer le certificat", ar: "قدّم شهادة التأسيس", da: "حط شهادة التأسيس" }, { en: "An LLC is formed by filing a Certificate of Organization with the Secretary of the Commonwealth. The state filing fee is $500, and every LLC files an annual report, also $500.", fr: "Une LLC se crée en déposant un Certificate of Organization auprès du Secretary of the Commonwealth. La taxe de dépôt de l’État est de 500 $, et chaque LLC dépose un rapport annuel, également à 500 $.", ar: "تُؤسَّس شركة LLC بتقديم شهادة تنظيم (Certificate of Organization) لدى أمين سر الولاية. رسوم التسجيل 500 دولار، وتقدّم كل شركة LLC تقريرًا سنويًا رسومه 500 دولار أيضًا.", da: "شركة LLC كتتأسس ملي كتحط شهادة التنظيم (Certificate of Organization) عند أمين سر الولاية. الرسوم ديال التسجيل 500 دولار، وكل شركة LLC كتحط تقرير سنوي، حتى هو ب 500 دولار." }],
      [{ en: "Get an EIN", fr: "Obtenir un EIN", ar: "احصل على رقم EIN", da: "خود رقم EIN" }, { en: "An Employer Identification Number from the IRS is free and takes minutes online. You'll need it to open a business bank account.", fr: "Le numéro d’identification d’employeur (EIN) délivré par l’IRS est gratuit et s’obtient en quelques minutes en ligne. Il vous faudra pour ouvrir un compte bancaire professionnel.", ar: "رقم تعريف صاحب العمل (EIN) من مصلحة الضرائب (IRS) مجاني ويستغرق دقائق عبر الإنترنت. ستحتاجه لفتح حساب مصرفي للشركة.", da: "رقم التعريف ديال المشغّل (EIN) من عند IRS فابور وكياخد شي دقايق أونلاين. غادي تحتاجو باش تحل حساب بنكي ديال الشركة." }],
      [{ en: "Write an operating agreement", fr: "Rédiger des statuts de fonctionnement", ar: "اكتب اتفاقية تشغيل", da: "كتب اتفاق التسيير" }, { en: "Massachusetts doesn't require one, but if there's more than one owner, an operating agreement is what decides ownership, votes, what happens when someone wants out, and how disputes are settled.", fr: "Le Massachusetts ne l’impose pas, mais s’il y a plus d’un associé, ce sont ces statuts qui fixent la propriété, les votes, ce qui se passe quand l’un veut partir, et la manière de régler les litiges.", ar: "لا تشترطها ماساتشوستس، لكن إن كان هناك أكثر من مالك، فاتفاقية التشغيل هي التي تحدد الملكية والتصويت وما يحدث حين يريد أحدهم الخروج وكيفية تسوية النزاعات.", da: "ماساتشوستس ما كتفرضوش، ولكن إلا كانو كثر من مالك واحد، اتفاق التسيير هو اللي كيحدد الملكية، التصويت، شنو كيوقع إلا شي واحد بغا يخرج، وكيفاش كتتحل المشاكل." }],
      [{ en: "Keep it separate", fr: "Tout séparer", ar: "افصل بين الحسابات", da: "فرّق بين الفلوس" }, { en: "Use a separate bank account, sign contracts in the LLC's name and keep records. Mixing personal and business money can put the protection an LLC offers at risk.", fr: "Utilisez un compte bancaire distinct, signez les contrats au nom de la LLC et tenez une comptabilité. Mélanger argent personnel et argent de l’entreprise peut compromettre la protection qu’offre une LLC.", ar: "استخدم حسابًا مصرفيًا منفصلًا، ووقّع العقود باسم الشركة، واحتفظ بالسجلات. فخلط الأموال الشخصية بأموال الشركة قد يعرّض الحماية التي توفرها شركة LLC للخطر.", da: "خدم بحساب بنكي بوحدو، سيني الكونطراتات بسمية الشركة، وخلّي الحسابات مقيدين. إلا خلطتي الفلوس ديالك مع فلوس الشركة، تقدر تضيّع الحماية اللي كتعطيك شركة LLC." }],
    ],
  },
];

/* ---------- dates ---------- */
export const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const parse = (s: string) => new Date(s + "T12:00:00");
export const addDays = (s: string, n: number) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
export const dow = (s: string) => parse(s).getDay();
/** A YYYY-MM-DD date in a locale (Western digits; see kit/i18n/core.ts). English by default. */
export const fmt = (s: string, o: Intl.DateTimeFormatOptions = { weekday: "short", month: "short", day: "numeric" }, locale = "en-US") => parse(s).toLocaleDateString(locale, o);
export const nextWorkingDay = (s: string) => { let d = addDays(s, 1); while (dow(d) === 0 || dow(d) === 6) d = addDays(d, 1); return d; };
/** "2:30 pm" in English, "14:30" in French, "2:30 م" in Arabic and Darija. */
export const clockOf = (lang: Lang, h: number, m: number) => {
  const mm = String(m).padStart(2, "0");
  if (lang === "en") return `${((h + 11) % 12) + 1}:${mm} ${h < 12 ? "am" : "pm"}`;
  if (lang === "fr") return `${h}:${mm}`;
  return `${((h + 11) % 12) + 1}:${mm} ${h < 12 ? "ص" : "م"}`;
};
export const ampm = (t: string, lang: Lang = "en") => { const [h, m] = t.split(":").map(Number); return clockOf(lang, h, m); };

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return ((h >>> 0) % 10000) / 10000;
}
export const CALL_TIMES = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30"];
export const callFree = (lawyer: string, day: string, time: string) => hash(lawyer + day + time) > 0.45;

export type Matter = {
  ref: string; area: string; lawyer: string; urgent: boolean; story: string; otherParty: string; deadline: string;
  name: string; email: string; phone: string; contactPref: string; createdAt: number;
  conflict: boolean; call?: { day: string; time: string; how: "Phone" | "Video" }; notes: { at: number; text: string }[]; status: "open" | "withdrawn";
};

export function routeStory(text: string) {
  const area = AREAS.find((a) => a.keys.test(text)) ?? null;
  return { area, urgent: URGENT.test(text) };
}

/* ---------- photographs: switch a flag on when its file exists in /public/img/harlow ---------- */
export const PHOTOS = { harlow: true, price: true, okonkwo: true, meeting: true, exterior: true };
export type PhotoKey = keyof typeof PHOTOS;
export const PHOTO_ALT: Record<PhotoKey, Tx> = {
  harlow: { en: "Margaret Harlow in a navy blazer at her desk, in front of shelves of law books", fr: "Margaret Harlow en blazer bleu marine à son bureau, devant des rayonnages de livres de droit", ar: "مارغريت هارلو بسترة كحلية إلى مكتبها، أمام رفوف من كتب القانون", da: "مارغريت هارلو بفيستة زرقا غامقة ف المكتب ديالها، قدام رفوف عامرين بكتب القانون" },
  price: { en: "Daniel Price in a charcoal jacket at his desk, hands resting on a file", fr: "Daniel Price en veste anthracite à son bureau, les mains posées sur un dossier", ar: "دانيال برايس بسترة رمادية داكنة إلى مكتبه، ويداه على ملف", da: "دانيال برايس بفيستة رمادية غامقة ف المكتب ديالو، يديه على ملف" },
  okonkwo: { en: "Rachel Okonkwo in a green blouse and dark blazer at her desk, hands folded on a file", fr: "Rachel Okonkwo en chemisier vert et blazer sombre à son bureau, les mains jointes sur un dossier", ar: "رايتشل أوكونكوو ببلوزة خضراء وسترة داكنة إلى مكتبها، ويداها متشابكتان على ملف", da: "رايتشل أوكونكوو بقميجة خضرا وفيستة غامقة ف المكتب ديالها، يديها مجموعين فوق ملف" },
  meeting: { en: "Two people going through a marked-up agreement at the meeting table, a brass lamp and law books behind them", fr: "Deux personnes relisent un accord annoté à la table de réunion, une lampe en laiton et des livres de droit derrière elles", ar: "شخصان يراجعان اتفاقية عليها ملاحظات إلى طاولة الاجتماعات، وخلفهما مصباح نحاسي وكتب قانون", da: "جوج د الناس كيراجعو اتفاق فيه ملاحظات ف طابلة الاجتماعات، ومورهم لامبة ديال النحاس وكتب القانون" },
  exterior: { en: "The red-brick townhouse at 17 Harbor Lane at dusk, the lamp by its navy door lit and autumn leaves on the steps", fr: "La maison de ville en brique rouge au 17 Harbor Lane au crépuscule, la lanterne près de la porte bleu marine allumée et des feuilles d’automne sur les marches", ar: "المبنى المبني بالطوب الأحمر في 17 Harbor Lane عند الغسق، والمصباح قرب بابه الكحلي مضاء، وأوراق الخريف على الدرجات", da: "الدار ديال الياجور الحمر ف 17 Harbor Lane مع المغرب، اللامبة حدا الباب الزرق الغامق شاعلة، وورق الخريف على الدروج" },
};

/* ---------- the office ---------- */
export const OFFICE = {
  street: "17 Harbor Lane, Suite 400", city: "Boston, MA 02110",
  floor: { en: "Fourth floor. Step-free entrance and a lift.", fr: "Quatrième étage. Entrée de plain-pied et ascenseur.", ar: "الطابق الرابع. مدخل بلا درج ومصعد.", da: "الطابق الرابع. دخلة بلا دروج وأسانسور." } as Tx,
  hours: [
    [{ en: "Monday to Friday", fr: "Du lundi au vendredi", ar: "من الاثنين إلى الجمعة", da: "من الثنين حتى للجمعة" }, { en: "8:30 am to 6:00 pm", fr: "8:30 à 18:00", ar: "من 8:30 صباحًا إلى 6:00 مساءً", da: "من 8:30 الصباح حتى ل 6:00 العشية" }],
    [{ en: "Saturday and Sunday", fr: "Samedi et dimanche", ar: "السبت والأحد", da: "السبت والحد" }, { en: "Closed. Messages are read first thing Monday.", fr: "Fermé. Les messages sont lus dès lundi matin.", ar: "مغلق. تُقرأ الرسائل أول شيء صباح الاثنين.", da: "مسدود. الميساجات كيتقراو أول حاجة نهار الثنين." }],
  ] as [Tx, Tx][],
  stop: "South Station",
  lines: { en: "Red Line, Silver Line and Commuter Rail", fr: "Red Line, Silver Line et trains de banlieue", ar: "الخط الأحمر والخط الفضي وقطارات الضواحي", da: "الخط الحمر، الخط الفضي، وتران الضواحي" } as Tx,
  walk: 4,
  parking: { en: "Validated parking at the garage on Harbor Lane.", fr: "Stationnement remboursé au parking de Harbor Lane.", ar: "موقف سيارات مدفوع عنك في مرأب Harbor Lane.", da: "الباركينغ علينا ف الكاراج ديال Harbor Lane." } as Tx,
};

/* ---------- "Do you need a lawyer?" ---------- */
export type Verdict = "no" | "maybe" | "yes" | "urgent";
export const VERDICTS: Record<Verdict, { tag: Tx; line: Tx }> = {
  no: { tag: { en: "Probably not", fr: "Sans doute pas", ar: "على الأرجح لا", da: "غالبا لا" }, line: { en: "You probably do not need us.", fr: "Vous n’avez sans doute pas besoin de nous.", ar: "على الأرجح لا تحتاج إلينا.", da: "غالبا ما محتاجناش." } },
  maybe: { tag: { en: "Maybe", fr: "Peut-être", ar: "ربما", da: "يمكن" }, line: { en: "Maybe. Try the free step first.", fr: "Peut-être. Essayez d’abord l’étape gratuite.", ar: "ربما. جرّب الخطوة المجانية أولًا.", da: "يمكن. جرّب الخطوة الفابور هي اللولة." } },
  yes: { tag: { en: "Usually yes", fr: "En général, oui", ar: "عادةً نعم", da: "غالبا إيه" }, line: { en: "Yes, this is worth a lawyer.", fr: "Oui, cela vaut un avocat.", ar: "نعم، هذا يستحق محاميًا.", da: "إيه، هادي تستاهل محامي." } },
  urgent: { tag: { en: "Yes, today", fr: "Oui, aujourd’hui", ar: "نعم، اليوم", da: "إيه، ليوم" }, line: { en: "Yes, and do not wait.", fr: "Oui, et n’attendez pas.", ar: "نعم، ولا تنتظر.", da: "إيه، وما تسناش." } },
};
export type Situation = { key: string; label: Tx; verdict: Verdict; answer: Tx; cost: Tx; time: Tx; free: Tx; starter: Tx; guide?: string };
export { SITUATIONS };
export const situationBy = (area: string, key: string) => SITUATIONS[area]?.find((s) => s.key === key);

/* ---------- the reply promise, on Boston time ---------- */
const HOLIDAYS = ["2026-11-26", "2026-12-25", "2027-01-01", "2027-01-18", "2027-02-15", "2027-04-19", "2027-05-31", "2027-06-18", "2027-07-05", "2027-09-06", "2027-10-11", "2027-11-11", "2027-11-25", "2027-12-24"];
export const isOpenDay = (s: string) => dow(s) !== 0 && dow(s) !== 6 && !HOLIDAYS.includes(s);
export const nextOpenDay = (s: string) => { let d = addDays(s, 1); while (!isOpenDay(d)) d = addDays(d, 1); return d; };
export function bostonNow(d = new Date()) {
  const p: Record<string, string> = {};
  for (const x of new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(d)) p[x.type] = x.value;
  return { day: `${p.year}-${p.month}-${p.day}`, hour: Number(p.hour) % 24, minute: Number(p.minute) };
}
/** Before 5 pm on a working day a message counts as received today; otherwise the next working day. The reply is due one working day later. */
export function replyBy(d = new Date()) {
  const n = bostonNow(d);
  const open = isOpenDay(n.day) && n.hour < 17;
  const received = open ? n.day : nextOpenDay(n.day);
  const left = open ? (17 - n.hour) * 60 - n.minute : 0;
  return { ...n, open, weekend: !isOpenDay(n.day), received, by: nextOpenDay(received), left };
}
