import type { I18n, Tx } from "@/kit/i18n/core";

export const BASE = "/brightsmile";
export const ADDRESS = "214 Larch Street, Portland, OR 97205";
export const STREET = "214 Larch Street";
export const PHONE = "(503) 555-0142";
export const EMAIL = "hello@brightsmile.example";
export const LATE_CANCEL_FEE = 50;

/** Whole dollars in the page's language: $1,250 · 1 250 $ · $1,250 kept left to right in Arabic. */
export const usd = (i: I18n, n: number) => i.money(n, "USD", { minimumFractionDigits: 0, maximumFractionDigits: 0 });
export const FREE: Tx = { en: "Free", fr: "Gratuit", ar: "مجانًا", da: "بلاش" };
/** A price, or "Free" for nothing. */
export const priceOrFree = (i: I18n, n: number) => (n === 0 ? i.t(FREE) : usd(i, n));

export type Cover = "preventive" | "basic" | "major" | "cosmetic" | "ortho";
export const COVER: Record<Cover, { label: Tx; ppo: number; note: Tx }> = {
  preventive: { ppo: 1, label: { en: "Preventive", fr: "Prévention", ar: "الوقاية", da: "الوقاية" },
    note: { en: "Most PPO plans cover checkups, cleanings and X-rays in full, without touching your deductible.", fr: "La plupart des assurances PPO remboursent intégralement bilans, détartrages et radios, sans toucher à votre franchise.", ar: "تغطي معظم خطط تأمين PPO الفحوص والتنظيف والأشعة بالكامل، دون المساس بمبلغ التحمّل.", da: "أغلب التأمينات PPO كيخلصو الفحص والتنظيف والراديو كاملين، بلا ما يقربو للفرانشيز ديالك." } },
  basic: { ppo: 0.8, label: { en: "Basic", fr: "Soins courants", ar: "العلاجات الأساسية", da: "العلاجات العادية" },
    note: { en: "Fillings, emergency care and root canals are usually covered at about 80% after the deductible.", fr: "Les obturations, les urgences et les dévitalisations sont en général remboursées à environ 80 % après la franchise.", ar: "عادةً ما تُغطّى الحشوات وعلاجات الطوارئ وعلاج العصب بنحو 80% بعد مبلغ التحمّل.", da: "الحشوات والمستعجلات وعلاج العصب غالبا كيتخلصو تقريبا 80% من بعد الفرانشيز." } },
  major: { ppo: 0.5, label: { en: "Major", fr: "Soins lourds", ar: "العلاجات الكبرى", da: "العلاجات الكبار" },
    note: { en: "Crowns, bridges and implants are usually covered at about 50% after the deductible, up to your annual maximum.", fr: "Couronnes, bridges et implants sont en général remboursés à environ 50 % après la franchise, dans la limite de votre plafond annuel.", ar: "عادةً ما تُغطّى التيجان والجسور والزرعات بنحو 50% بعد مبلغ التحمّل، حتى السقف السنوي.", da: "الكورونات والبونتات والزرعات غالبا كيتخلصو تقريبا 50% من بعد الفرانشيز، حتى للسقف ديال العام." } },
  cosmetic: { ppo: 0, label: { en: "Cosmetic", fr: "Esthétique", ar: "التجميلية", da: "التجميل" },
    note: { en: "Whitening and purely cosmetic work aren't covered by insurance. HSA and FSA cards can't be used for it either.", fr: "Le blanchiment et les soins purement esthétiques ne sont pas pris en charge par l’assurance, ni payables avec une carte HSA ou FSA.", ar: "لا يغطي التأمين التبييض والأعمال التجميلية البحتة، ولا يمكن استخدام بطاقات HSA وFSA لها أيضًا.", da: "التأمين ما كيخلصش التبييض والخدمة ديال التجميل، وحتى كارطات HSA وFSA ما كيتقبلوش فيها." } },
  ortho: { ppo: 0.5, label: { en: "Orthodontic", fr: "Orthodontie", ar: "تقويم الأسنان", da: "تقويم السنان" },
    note: { en: "If your plan includes orthodontics, it usually pays about 50% up to a lifetime limit, often $1,500.", fr: "Si votre contrat inclut l’orthodontie, il paie en général environ 50 % dans la limite d’un plafond à vie, souvent 1 500 $.", ar: "إذا كانت خطتك تشمل التقويم، فهي تدفع عادةً نحو 50% حتى سقف مدى الحياة، غالبًا ⁦$1,500⁩.", da: "إلا كان التأمين ديالك فيه التقويم، غالبا كيخلص تقريبا 50% حتى لسقف ديال العمر، بزاف ديال المرات ⁦$1,500⁩." } },
};

export type Group = "Prevent" | "Repair" | "Smile" | "Urgent";
export type Treatment = {
  id: string; slug: string; name: Tx; group: Group; cover: Cover;
  short: Tx; intro: Tx; who: Tx; steps: [Tx, Tx][]; after: Tx; faqs: [Tx, Tx][];
  /** The first visit for it; `fromLabel` prints "From $180" for treatments priced after an exam. */
  visit: { name: Tx; mins: number; price: number; fromLabel?: boolean };
  /** Where the treatment itself starts, in dollars. */
  from: number; color: string;
};

export const TREATMENTS: Treatment[] = [
  {
    id: "checkup", slug: "checkup-and-clean", group: "Prevent", cover: "preventive", color: "#d7f5ea", from: 210,
    name: { en: "Checkup & clean", fr: "Bilan et détartrage", ar: "فحص وتنظيف", da: "فحص وتنظيف" },
    short: { en: "Exam, cleaning, polish and X-rays when they're due.", fr: "Examen, détartrage, polissage et radios quand elles sont dues.", ar: "فحص وتنظيف وتلميع، وأشعة عند موعدها.", da: "فحص، تنظيف، تلميع، والراديو ملي يجي الوقت ديالو." },
    intro: { en: "A full checkup with your dentist and a cleaning with our hygienist, in one visit. We look for early signs of decay and gum disease, check your bite and screen for anything unusual in your mouth.", fr: "Un bilan complet avec votre dentiste et un détartrage avec notre hygiéniste, en une seule visite. Nous cherchons les premiers signes de carie et de maladie des gencives, vérifions votre occlusion et repérons tout ce qui sort de l’ordinaire.", ar: "فحص كامل مع طبيب أسنانك وتنظيف مع أخصائي صحة الفم، في زيارة واحدة. نبحث عن العلامات المبكرة للتسوّس وأمراض اللثة، ونفحص إطباق أسنانك، ونتحقق من أي شيء غير معتاد في فمك.", da: "فحص كامل مع طبيب السنان ديالك وتنظيف مع الأخصائي ديالنا، ف زيارة وحدة. كنقلبو على أول العلامات ديال السوسة ومرض اللثة، كنشوفو كيفاش كيتسدو السنان، وكنتأكدو ما كاين حتى حاجة ماشي عادية ف فمك." },
    who: { en: "Everyone, every six months. Some people with gum problems come every three or four.", fr: "Tout le monde, tous les six mois. Certaines personnes ayant des problèmes de gencives viennent tous les trois ou quatre mois.", ar: "الجميع، كل ستة أشهر. وبعض من يعانون مشكلات في اللثة يأتون كل ثلاثة أو أربعة أشهر.", da: "كلشي، كل ستة شهور. شي ناس اللي عندهم مشاكل ف اللثة كيجيو كل تلت ولا ربع شهور." },
    steps: [
      [{ en: "Catch up", fr: "On fait le point", ar: "نتعرّف على جديدك", da: "كنتعاودو" }, { en: "We go through any changes in your health or medicines and anything that's been bothering you.", fr: "Nous passons en revue les changements de santé ou de traitement, et ce qui vous gêne.", ar: "نراجع أي تغيّر في صحتك أو أدويتك، وأي شيء يزعجك.", da: "كنشوفو واش تبدّل شي حاجة ف الصحة ولا الدوا ديالك، وشنو اللي مقلقك." }],
      [{ en: "Cleaning", fr: "Détartrage", ar: "التنظيف", da: "التنظيف" }, { en: "Your hygienist removes plaque and tartar, then polishes and flosses.", fr: "L’hygiéniste retire la plaque et le tartre, puis polit et passe le fil.", ar: "يزيل أخصائي صحة الفم البلاك والجير، ثم يلمّع الأسنان وينظّف ما بينها بالخيط.", da: "الأخصائي كيحيّد البلاك والجير، ومن بعد كيلمّع وكيدوز الخيط." }],
      [{ en: "X-rays if due", fr: "Radios si besoin", ar: "الأشعة عند موعدها", da: "الراديو إلا جا الوقت ديالو" }, { en: "Usually once a year, using low-dose digital sensors.", fr: "En général une fois par an, avec des capteurs numériques à faible dose.", ar: "عادةً مرة في السنة، بأجهزة استشعار رقمية منخفضة الجرعة.", da: "غالبا مرة ف العام، بكابتورات رقمية خفاف." }],
      [{ en: "Exam", fr: "Examen", ar: "الفحص", da: "الفحص" }, { en: "Your dentist checks every tooth, your gums and your bite, and shows you anything worth watching on screen.", fr: "Votre dentiste examine chaque dent, vos gencives et votre occlusion, et vous montre à l’écran ce qui mérite d’être surveillé.", ar: "يفحص طبيبك كل سنّ ولثتك وإطباق أسنانك، ويريك على الشاشة ما يستحق المتابعة.", da: "الطبيب كيشوف كل سنة، اللثة والسدّة ديال السنان، وكيورّيك ف الشاشة شنو اللي خاصو يتبّع." }],
    ],
    after: { en: "You can eat and drink straight away. If we found anything, you leave with a written plan and real prices.", fr: "Vous pouvez manger et boire tout de suite. Si nous avons trouvé quelque chose, vous repartez avec un plan écrit et les vrais prix.", ar: "يمكنك الأكل والشرب فورًا. وإن وجدنا شيئًا، تغادر ومعك خطة مكتوبة بأسعار حقيقية.", da: "تقدر تاكل وتشرب دغيا. وإلا لقينا شي حاجة، كتخرج بخطة مكتوبة وأثمنة حقيقية." },
    faqs: [
      [{ en: "Does it hurt?", fr: "Est-ce que ça fait mal ?", ar: "هل هو مؤلم؟", da: "واش كيضر؟" }, { en: "A cleaning can feel scratchy where there's tartar, but it shouldn't hurt. Tell us and we'll slow down or use a numbing gel.", fr: "Le détartrage peut gratter là où il y a du tartre, mais il ne doit pas faire mal. Dites-le-nous : nous ralentissons ou appliquons un gel anesthésiant.", ar: "قد تشعر بخدش خفيف حيث يوجد الجير، لكنه لا ينبغي أن يؤلم. أخبرنا وسنبطئ أو نستخدم هلامًا مخدّرًا.", da: "التنظيف يقدر يحكّ شوية فين كاين الجير، ولكن ما خاصوش يضر. قولها لينا ونبطّاو ولا نحطو جيل كيبنّج." }],
      [{ en: "How often do I need X-rays?", fr: "Tous les combien faut-il des radios ?", ar: "كم مرة أحتاج إلى الأشعة؟", da: "شحال من مرة خاصني الراديو؟" }, { en: "For most adults, small bitewing X-rays once a year and a full set every three to five years.", fr: "Pour la plupart des adultes, de petites radios rétrocoronaires une fois par an et un bilan complet tous les trois à cinq ans.", ar: "لمعظم البالغين، صور أشعة صغيرة للتيجان مرة في السنة، ومجموعة كاملة كل ثلاث إلى خمس سنوات.", da: "لأغلب الكبار، راديوات صغار مرة ف العام، وسيري كامل كل تلت حتى لخمس سنين." }],
    ],
    visit: { name: { en: "Checkup & clean", fr: "Bilan et détartrage", ar: "فحص وتنظيف", da: "فحص وتنظيف" }, mins: 60, price: 210 },
  },
  {
    id: "kids", slug: "childrens-dentistry", group: "Prevent", cover: "preventive", color: "#fff1c9", from: 120,
    name: { en: "Children's dentistry", fr: "Soins des enfants", ar: "طب أسنان الأطفال", da: "سنان الدراري" },
    short: { en: "Gentle first visits, sealants and fluoride from age one.", fr: "Premières visites en douceur, scellements et fluor dès un an.", ar: "زيارات أولى لطيفة، وسدّ الشقوق والفلورايد من عمر السنة.", da: "أول زيارات بالشوية، السدّ ديال الشقوق والفليور من عام." },
    intro: { en: "Dr. Reyes sees children from their first tooth. First visits are short and playful: a ride in the chair, counting teeth and a look with the mirror, so the next visit feels normal.", fr: "La docteure Reyes reçoit les enfants dès leur première dent. Les premières visites sont courtes et ludiques : un tour sur le fauteuil, on compte les dents, un coup d’œil au miroir, pour que la suivante paraisse normale.", ar: "تستقبل د. رييس الأطفال منذ ظهور سنّهم الأولى. الزيارات الأولى قصيرة ومرحة: جولة على الكرسي، وعدّ الأسنان، ونظرة بالمرآة، لتبدو الزيارة التالية أمرًا عاديًا.", da: "د. رييس كتشوف الدراري من أول سنة. أول الزيارات قصار وفيهم اللعب: دورة فوق الكرسي، كنحسبو السنان، وشوفة بالمراية، باش الزيارة الجاية تبان عادية." },
    who: { en: "Children from their first birthday, or within six months of the first tooth, then every six months.", fr: "Les enfants dès leur premier anniversaire, ou dans les six mois qui suivent la première dent, puis tous les six mois.", ar: "الأطفال منذ عيد ميلادهم الأول، أو خلال ستة أشهر من ظهور السن الأولى، ثم كل ستة أشهر.", da: "الدراري من أول عيد ميلاد، ولا ف ستة شهور من بعد ما تطلع أول سنة، ومن بعد كل ستة شهور." },
    steps: [
      [{ en: "Meet and play", fr: "On fait connaissance", ar: "تعارف ولعب", da: "نتعارفو ونلعبو" }, { en: "Your child explores the chair and the tools before anything happens.", fr: "Votre enfant découvre le fauteuil et les instruments avant toute chose.", ar: "يستكشف طفلك الكرسي والأدوات قبل أي شيء.", da: "الولد ولا البنت كيكتشفو الكرسي والأدوات قبل ما يوقع والو." }],
      [{ en: "Count and clean", fr: "On compte et on nettoie", ar: "عدّ وتنظيف", da: "نحسبو وننقّيو" }, { en: "A gentle look, a polish if they're happy, and fluoride varnish.", fr: "Un examen tout en douceur, un polissage si l’enfant est d’accord, et un vernis fluoré.", ar: "فحص لطيف، وتلميع إن كان مرتاحًا، وطلاء الفلورايد.", da: "شوفة بالشوية، تلميع إلا كان فرحان، وطلاء ديال الفليور." }],
      [{ en: "Talk with you", fr: "On en parle ensemble", ar: "حديث معك", da: "نهضرو معاك" }, { en: "Brushing, snacks, thumb-sucking: practical advice for your child's age.", fr: "Brossage, grignotage, succion du pouce : des conseils pratiques adaptés à son âge.", ar: "التفريش، والوجبات الخفيفة، ومصّ الإبهام: نصائح عملية تناسب عمر طفلك.", da: "الشيتة، الكاسكروطات، مصّ الصبع: نصايح عملية على قد العمر ديالو." }],
    ],
    after: { en: "No eating or drinking for 30 minutes after fluoride varnish. Then they're free to go.", fr: "Ni manger ni boire pendant 30 minutes après le vernis fluoré. Ensuite, c’est fini.", ar: "لا أكل ولا شرب لمدة 30 دقيقة بعد طلاء الفلورايد. ثم يمكنه الانصراف.", da: "لا ماكلة لا شراب 30 دقيقة من بعد طلاء الفليور. ومن بعد يقدر يمشي." },
    faqs: [
      [{ en: "Can I stay with my child?", fr: "Puis-je rester avec mon enfant ?", ar: "هل يمكنني البقاء مع طفلي؟", da: "واش نقدر نبقى مع ولدي؟" }, { en: "Yes, always. Younger children can sit on your lap for their first visits.", fr: "Oui, toujours. Les plus petits peuvent s’asseoir sur vos genoux pour leurs premières visites.", ar: "نعم، دائمًا. ويمكن للأطفال الأصغر سنًا الجلوس في حضنك في زياراتهم الأولى.", da: "إيه، ديما. الدراري الصغار يقدرو يجلسو ف حجرك ف أول الزيارات." }],
      [{ en: "What are sealants?", fr: "Qu’est-ce qu’un scellement de sillons ?", ar: "ما هو سدّ الشقوق؟", da: "شنو هو السدّ ديال الشقوق؟" }, { en: "A thin coating painted into the grooves of back teeth to keep decay out. Quick, painless and usually covered by insurance.", fr: "Une fine couche appliquée dans les sillons des molaires pour empêcher la carie d’entrer. Rapide, indolore et en général remboursé.", ar: "طبقة رقيقة تُطلى في أخاديد الأضراس الخلفية لمنع التسوّس. سريع وغير مؤلم، ويغطيه التأمين عادةً.", da: "طبقة رقيقة كتطلى ف الشقوق ديال الضراس باش ما تدخلش السوسة. دغيا، بلا وجع، وغالبا التأمين كيخلصو." }],
    ],
    visit: { name: { en: "Child's checkup", fr: "Bilan enfant", ar: "فحص الطفل", da: "فحص الدراري" }, mins: 30, price: 120 },
  },
  {
    id: "emergency", slug: "emergency-dentist", group: "Urgent", cover: "basic", color: "#ffd9c7", from: 95,
    name: { en: "Emergency visit", fr: "Consultation d’urgence", ar: "زيارة طارئة", da: "زيارة مستعجلة" },
    short: { en: "Same-day slots held every morning for pain, breaks and swelling.", fr: "Des créneaux le jour même, gardés chaque matin pour la douleur, les dents cassées et les gonflements.", ar: "مواعيد في اليوم نفسه نحجزها كل صباح للألم والكسور والتورّم.", da: "مواعيد ف نفس النهار كنحضيوها كل صباح للوجع، السنان المهرسة والنفخة." },
    intro: { en: "We keep emergency slots free every weekday morning and on Saturdays. We'll find the cause, get you out of pain and, where we can, fix the problem in the same visit.", fr: "Nous gardons des créneaux d’urgence libres chaque matin de semaine et le samedi. Nous trouvons la cause, soulageons la douleur et, quand c’est possible, réglons le problème dans la même visite.", ar: "نترك مواعيد طوارئ شاغرة كل صباح من أيام الأسبوع وأيام السبت. نجد السبب، ونخلّصك من الألم، ونعالج المشكلة في الزيارة نفسها متى أمكن.", da: "كنخليو مواعيد ديال المستعجل خاويين كل صباح من التنين حتى للجمعة ونهار السبت. كنلقاو السبب، كنحيّدو ليك الوجع، وإلا قدرنا كنصلحو المشكل ف نفس الزيارة." },
    who: { en: "Toothache, a broken or knocked-out tooth, a lost filling or crown, swelling or bleeding that won't stop.", fr: "Rage de dents, dent cassée ou expulsée, obturation ou couronne perdue, gonflement ou saignement qui ne s’arrête pas.", ar: "ألم الأسنان، أو سنّ مكسورة أو مقتلعة، أو حشوة أو تاج مفقود، أو تورّم أو نزيف لا يتوقف.", da: "وجع السنان، سنة مهرسة ولا طاحت، حشوة ولا كورونة طاحت، نفخة ولا دم ما بغاش يحبس." },
    steps: [
      [{ en: "Call or book", fr: "Appelez ou réservez", ar: "اتصل أو احجز", da: "عيّط ولا حجز" }, { en: "Book online or call us. If you're in severe pain, call so we can fit you in sooner.", fr: "Réservez en ligne ou appelez-nous. Si la douleur est forte, appelez : nous vous prendrons plus tôt.", ar: "احجز أونلاين أو اتصل بنا. وإن كان الألم شديدًا فاتصل لنستقبلك في وقت أقرب.", da: "حجز أونلاين ولا عيّط لينا. إلا كان الوجع قوي، عيّط باش ندخلوك قبل." }],
      [{ en: "Find the cause", fr: "Trouver la cause", ar: "تحديد السبب", da: "نلقاو السبب" }, { en: "An exam and an X-ray of the area.", fr: "Un examen et une radio de la zone.", ar: "فحص وصورة أشعة للمنطقة.", da: "فحص وراديو ديال البلاصة." }],
      [{ en: "Relief first", fr: "D’abord soulager", ar: "تخفيف الألم أولًا", da: "الراحة هي اللولة" }, { en: "We numb the area and treat the pain, then talk you through options and prices.", fr: "Nous anesthésions la zone et traitons la douleur, puis vous expliquons les options et les prix.", ar: "نخدّر المنطقة ونعالج الألم، ثم نشرح لك الخيارات والأسعار.", da: "كنبنّجو البلاصة وكنعالجو الوجع، ومن بعد كنشرحو ليك الاختيارات والأثمنة." }],
    ],
    after: { en: "Depends on the treatment. You leave with written aftercare and a direct number to call.", fr: "Cela dépend du soin. Vous repartez avec des consignes écrites et un numéro direct.", ar: "يتوقف ذلك على العلاج. تغادر ومعك تعليمات مكتوبة للعناية ورقم مباشر للاتصال.", da: "على حساب العلاج. كتخرج بنصايح مكتوبين ونمرة مباشرة تعيّط ليها." },
    faqs: [
      [{ en: "What if it's after hours?", fr: "Et en dehors des horaires ?", ar: "وماذا لو كان ذلك خارج أوقات العمل؟", da: "وإلا كان برا الأوقات ديال الخدمة؟" }, { en: "Call our number and follow the prompt for the on-call dentist. For facial swelling that affects breathing or swallowing, go to the emergency room.", fr: "Appelez notre numéro et suivez les instructions pour joindre le dentiste de garde. En cas de gonflement du visage qui gêne la respiration ou la déglutition, allez aux urgences.", ar: "اتصل برقمنا واتبع التعليمات للوصول إلى طبيب المناوبة. وإذا أثّر تورّم الوجه على التنفس أو البلع، فتوجّه إلى قسم الطوارئ.", da: "عيّط للنمرة ديالنا وتبّع التعليمات باش توصل للطبيب ديال الپيرمانونس. إلا كانت النفخة ف الوجه كتأثر على التنفس ولا البلع، سير للمستعجلات." }],
      [{ en: "Is the exam fee included in treatment?", fr: "Le prix de l’examen est-il compris dans le soin ?", ar: "هل رسوم الفحص مشمولة في العلاج؟", da: "واش ثمن الفحص داخل ف العلاج؟" }, { en: "The $95 covers the emergency exam and X-ray. Treatment is priced separately and agreed with you before we start.", fr: "Les 95 $ couvrent l’examen d’urgence et la radio. Le soin est chiffré à part et convenu avec vous avant de commencer.", ar: "يغطي مبلغ ⁦$95⁩ فحص الطوارئ والأشعة. ويُسعَّر العلاج على حدة ونتفق عليه معك قبل البدء.", da: "الـ⁦$95⁩ فيها الفحص المستعجل والراديو. العلاج عندو ثمنو بوحدو وكنتفاهمو عليه معاك قبل ما نبداو." }],
    ],
    visit: { name: { en: "Emergency exam", fr: "Examen d’urgence", ar: "فحص طارئ", da: "فحص مستعجل" }, mins: 30, price: 95 },
  },
  {
    id: "fillings", slug: "tooth-coloured-fillings", group: "Repair", cover: "basic", color: "#e9e1ff", from: 180,
    name: { en: "Tooth-coloured fillings", fr: "Obturations couleur dent", ar: "حشوات بلون الأسنان", da: "حشوات بلون السنة" },
    short: { en: "Composite fillings matched to your tooth shade.", fr: "Obturations en composite assorties à la teinte de vos dents.", ar: "حشوات مركّبة مطابقة للون سنّك.", da: "حشوات كومپوزيت على قد اللون ديال سنتك." },
    intro: { en: "We repair cavities and small chips with composite resin matched to the shade of your tooth. No metal, and most fillings are done in under an hour.", fr: "Nous réparons les caries et les petits éclats avec une résine composite assortie à la teinte de votre dent. Pas de métal, et la plupart des obturations prennent moins d’une heure.", ar: "نعالج التسوّس والكسور الصغيرة براتنج مركّب مطابق للون سنّك. بلا معدن، ومعظم الحشوات تُنجز في أقل من ساعة.", da: "كنصلحو السوسة والتهريسات الصغار براتنج كومپوزيت على قد اللون ديال سنتك. بلا حديد، وأغلب الحشوات كيتداروا ف أقل من ساعة." },
    who: { en: "Cavities, small chips and old metal fillings that have started to fail.", fr: "Caries, petits éclats et anciens amalgames qui commencent à lâcher.", ar: "التسوّس والكسور الصغيرة والحشوات المعدنية القديمة التي بدأت تتلف.", da: "السوسة، التهريسات الصغار والحشوات القدام ديال الحديد اللي بداو يخسرو." },
    steps: [
      [{ en: "Numb", fr: "Anesthésie", ar: "التخدير", da: "التبنيج" }, { en: "A numbing gel first, then local anaesthetic so you feel nothing.", fr: "D’abord un gel anesthésiant, puis une anesthésie locale : vous ne sentez rien.", ar: "هلام مخدّر أولًا، ثم تخدير موضعي فلا تشعر بشيء.", da: "جيل كيبنّج هو اللول، ومن بعد بنج موضعي باش ما تحس بوالو." }],
      [{ en: "Clean out", fr: "Nettoyage", ar: "التنظيف", da: "التنقية" }, { en: "We remove the decay and shape the tooth.", fr: "Nous retirons la carie et préparons la dent.", ar: "نزيل التسوّس ونشكّل السن.", da: "كنحيّدو السوسة وكنوجدو السنة." }],
      [{ en: "Fill and set", fr: "Obturation", ar: "الحشو والتثبيت", da: "الحشو والتثبيت" }, { en: "Composite in layers, each hardened with a blue light, then shaped and polished.", fr: "Le composite en couches, chacune durcie à la lumière bleue, puis modelé et poli.", ar: "طبقات من المادة المركّبة، تُصلَّب كل منها بضوء أزرق، ثم تُشكَّل وتُلمَّع.", da: "الكومپوزيت طبقة على طبقة، كل وحدة كتقسح بضو زرق، ومن بعد كتتشكل وتتلمّع." }],
    ],
    after: { en: "Wait for the numbness to wear off before eating, usually two to three hours. Mild sensitivity for a few days is normal.", fr: "Attendez que l’anesthésie se dissipe avant de manger, en général deux à trois heures. Une légère sensibilité pendant quelques jours est normale.", ar: "انتظر زوال التخدير قبل الأكل، عادةً ساعتين إلى ثلاث. والحساسية الخفيفة لبضعة أيام أمر طبيعي.", da: "تسنّى حتى يمشي البنج قبل ما تاكل، غالبا جوج ولا تلت سوايع. شوية ديال الحساسية شي يامات حاجة عادية." },
    faqs: [
      [{ en: "How long do they last?", fr: "Combien de temps tiennent-elles ?", ar: "كم تدوم؟", da: "شحال كيدومو؟" }, { en: "Typically seven to ten years, longer with good care.", fr: "En général sept à dix ans, davantage avec un bon entretien.", ar: "عادةً من سبع إلى عشر سنوات، وأكثر مع العناية الجيدة.", da: "غالبا من سبعة حتى لعشرة سنين، وكثر إلا تهليتي فيهم." }],
      [{ en: "Can you replace my old silver fillings?", fr: "Pouvez-vous remplacer mes vieux amalgames ?", ar: "هل يمكنكم استبدال حشواتي الفضية القديمة؟", da: "واش تقدرو تبدلو الحشوات القدام ديال الفضة؟" }, { en: "Yes, when they're cracked or leaking. We don't replace sound fillings just for looks unless you ask.", fr: "Oui, lorsqu’ils sont fissurés ou fuient. Nous ne remplaçons pas une obturation saine pour l’esthétique, sauf si vous le demandez.", ar: "نعم، إذا كانت متشققة أو تسرّب. ولا نستبدل الحشوات السليمة لأجل المظهر فقط إلا بطلبك.", da: "إيه، إلا كانو مشقّقين ولا كيدخلو. ما كنبدلوش حشوة مزيانة غير على قبل الشكل إلا طلبتيها." }],
    ],
    visit: { name: { en: "Filling", fr: "Obturation", ar: "حشوة", da: "حشوة" }, mins: 45, price: 180, fromLabel: true },
  },
  {
    id: "root-canal", slug: "root-canal-treatment", group: "Repair", cover: "basic", color: "#d7f5ea", from: 950,
    name: { en: "Root canal treatment", fr: "Traitement de canal", ar: "علاج قناة الجذر", da: "علاج العصب" },
    short: { en: "Save an infected tooth, usually in one or two visits.", fr: "Sauver une dent infectée, en général en une ou deux visites.", ar: "إنقاذ سنّ ملتهبة، عادةً في زيارة أو زيارتين.", da: "نسلكو سنة فيها الإنفيكسيون، غالبا ف زيارة ولا جوج." },
    intro: { en: "When the nerve inside a tooth is infected, a root canal removes the infection and seals the tooth so you can keep it. With modern anaesthetic it feels much like a long filling.", fr: "Quand le nerf d’une dent est infecté, le traitement de canal élimine l’infection et scelle la dent pour la conserver. Avec l’anesthésie moderne, cela ressemble à une longue obturation.", ar: "حين يلتهب العصب داخل السن، يزيل علاج القناة الالتهاب ويُحكم إغلاق السن فتحتفظ بها. ومع التخدير الحديث يشبه الأمر حشوة طويلة.", da: "ملي كيتّعفن العصب لداخل السنة، علاج القناة كيحيّد الإنفيكسيون وكيسدّ السنة باش تبقى عندك. ومع البنج ديال دابا كيشبه لحشوة طويلة." },
    who: { en: "Lingering pain with hot or cold, pain when biting, or an abscess seen on an X-ray.", fr: "Une douleur persistante au chaud ou au froid, une douleur à la mastication, ou un abcès visible à la radio.", ar: "ألم مستمر مع الساخن أو البارد، أو ألم عند العض، أو خرّاج يظهر في الأشعة.", da: "وجع كيبقى مع السخون ولا البارد، وجع ملي كتعض، ولا دمّالة بانت ف الراديو." },
    steps: [
      [{ en: "Numb", fr: "Anesthésie", ar: "التخدير", da: "التبنيج" }, { en: "Local anaesthetic, and a rubber shield to keep the tooth clean and dry.", fr: "Une anesthésie locale, et une digue en caoutchouc pour garder la dent propre et sèche.", ar: "تخدير موضعي، وحاجز مطاطي يُبقي السن نظيفة وجافة.", da: "بنج موضعي، وحاجز ديال الكاوتشو باش تبقى السنة نقية وناشفة." }],
      [{ en: "Clean the canals", fr: "Nettoyer les canaux", ar: "تنظيف القنوات", da: "تنقية القنوات" }, { en: "We remove the infected nerve and clean the root canals.", fr: "Nous retirons le nerf infecté et nettoyons les canaux.", ar: "نزيل العصب الملتهب وننظّف قنوات الجذر.", da: "كنحيّدو العصب المعفّن وكننقّيو القنوات ديال الجدر." }],
      [{ en: "Seal", fr: "Obturation", ar: "الإغلاق", da: "السدّ" }, { en: "The canals are filled and the tooth sealed. Back teeth usually need a crown afterwards.", fr: "Les canaux sont obturés et la dent scellée. Les dents du fond ont en général besoin d’une couronne ensuite.", ar: "تُحشى القنوات وتُغلق السن. وتحتاج الأضراس الخلفية عادةً إلى تاج بعد ذلك.", da: "القنوات كيتعمّرو والسنة كتتسدّ. الضراس اللورانيين غالبا خاصهم كورونة من بعد." }],
    ],
    after: { en: "The tooth can be tender for a few days; over-the-counter pain relief is usually enough. Avoid chewing hard food on it until it's restored.", fr: "La dent peut être sensible quelques jours ; un antidouleur sans ordonnance suffit en général. Évitez de mâcher dur de ce côté avant la restauration.", ar: "قد تكون السن حساسة لبضعة أيام، وتكفي عادةً المسكّنات المتاحة دون وصفة. تجنّب مضغ الأطعمة الصلبة عليها حتى ترميمها.", da: "السنة تقدر تبقى حساسة شي يامات، وغالبا دوا ديال الوجع من الفرماسيان كافي. ما تمضغش حاجة قاسحة عليها حتى تتصلح." },
    faqs: [
      [{ en: "Is it painful?", fr: "Est-ce douloureux ?", ar: "هل هو مؤلم؟", da: "واش كيضر؟" }, { en: "Most patients say it feels like a filling. The pain usually comes from the infection beforehand, not the treatment.", fr: "La plupart des patients disent que c’est comme une obturation. La douleur vient en général de l’infection avant, pas du soin.", ar: "يقول معظم المرضى إنه يشبه الحشوة. فالألم يأتي عادةً من الالتهاب قبل العلاج، لا من العلاج نفسه.", da: "أغلب المرضى كيقولو بحال حشوة. الوجع غالبا كيجي من الإنفيكسيون قبل، ماشي من العلاج." }],
      [{ en: "Why do I need a crown after?", fr: "Pourquoi une couronne ensuite ?", ar: "لماذا أحتاج إلى تاج بعده؟", da: "علاش خاصني كورونة من بعد؟" }, { en: "Back teeth that have had root canals become brittle. A crown protects them from cracking.", fr: "Les dents du fond dévitalisées deviennent fragiles. Une couronne les protège des fissures.", ar: "تصبح الأضراس الخلفية المعالَجة عصبيًا هشّة، والتاج يحميها من التشقق.", da: "الضراس اللورانيين اللي تعالج ليهم العصب كيوليو ضعاف. الكورونة كتحميهم من التشقاق." }],
    ],
    visit: { name: { en: "Root canal consultation", fr: "Consultation pour un traitement de canal", ar: "استشارة علاج العصب", da: "استشارة علاج العصب" }, mins: 30, price: 95 },
  },
  {
    id: "crowns", slug: "crowns-and-bridges", group: "Repair", cover: "major", color: "#fff1c9", from: 1250,
    name: { en: "Crowns & bridges", fr: "Couronnes et bridges", ar: "التيجان والجسور", da: "الكورونات والبونتات" },
    short: { en: "Porcelain crowns to protect and rebuild damaged teeth.", fr: "Des couronnes en céramique pour protéger et reconstruire les dents abîmées.", ar: "تيجان من البورسلين لحماية الأسنان المتضررة وإعادة بنائها.", da: "كورونات ديال البورسلين باش نحميو ونعاودو نبنيو السنان المضرورين." },
    intro: { en: "A crown covers a tooth that's cracked, heavily filled or root-treated. A bridge replaces a missing tooth by anchoring to the teeth on either side. Ours are porcelain, shaded to match.", fr: "Une couronne recouvre une dent fissurée, très obturée ou dévitalisée. Un bridge remplace une dent manquante en s’appuyant sur ses voisines. Les nôtres sont en céramique, à la teinte de vos dents.", ar: "يغطي التاج سنًّا متشققة أو كثيرة الحشوات أو معالَجة عصبيًا. ويعوّض الجسر سنًّا مفقودة بالارتكاز على السنّين المجاورتين. تيجاننا من البورسلين بلون مطابق.", da: "الكورونة كتغطي سنة مشقّقة، فيها بزاف ديال الحشو ولا تعالج ليها العصب. البونت كيعوّض سنة ناقصة وكيتشد ف السنان اللي حداها. ديالنا ديال البورسلين وبنفس اللون." },
    who: { en: "Cracked or weak teeth, after a root canal, or to replace a single missing tooth.", fr: "Dents fissurées ou fragiles, après une dévitalisation, ou pour remplacer une seule dent manquante.", ar: "الأسنان المتشققة أو الضعيفة، أو بعد علاج العصب، أو لتعويض سنّ واحدة مفقودة.", da: "السنان المشقّقين ولا الضعاف، من بعد علاج العصب، ولا باش تعوّض سنة وحدة ناقصة." },
    steps: [
      [{ en: "Prepare", fr: "Préparation", ar: "التحضير", da: "التوجاد" }, { en: "We shape the tooth and take a 3D scan instead of a mould.", fr: "Nous préparons la dent et faisons un scan 3D au lieu d’une empreinte.", ar: "نشكّل السن ونأخذ مسحًا ثلاثي الأبعاد بدل القالب.", da: "كنوجدو السنة وكنديرو سكانير 3D فبلاصة القالب." }],
      [{ en: "Temporary", fr: "Provisoire", ar: "تاج مؤقت", da: "مؤقتة" }, { en: "You wear a temporary crown for about two weeks.", fr: "Vous portez une couronne provisoire pendant environ deux semaines.", ar: "تضع تاجًا مؤقتًا لنحو أسبوعين.", da: "كتلبس كورونة مؤقتة تقريبا جوج سيمانات." }],
      [{ en: "Fit", fr: "Pose", ar: "التركيب", da: "التركيب" }, { en: "We check the fit, colour and bite, then bond the permanent crown.", fr: "Nous vérifions l’ajustement, la teinte et l’occlusion, puis collons la couronne définitive.", ar: "نتحقق من الملاءمة واللون والإطباق، ثم نثبّت التاج الدائم.", da: "كنشوفو واش جات مزيانة، اللون والسدّة، ومن بعد كنلصقو الكورونة النهائية." }],
    ],
    after: { en: "Avoid sticky food with the temporary crown. Once the permanent one is fitted, look after it like your other teeth.", fr: "Évitez les aliments collants avec la couronne provisoire. Une fois la définitive posée, entretenez-la comme vos autres dents.", ar: "تجنّب الأطعمة اللزجة مع التاج المؤقت. وبعد تركيب الدائم، اعتنِ به كباقي أسنانك.", da: "بعّد من الماكلة اللي كتلصق مع الكورونة المؤقتة. وملي تتركب النهائية، تهلّا فيها بحال السنان الآخرين." },
    faqs: [
      [{ en: "How long does a crown last?", fr: "Combien de temps dure une couronne ?", ar: "كم يدوم التاج؟", da: "شحال كتدوم الكورونة؟" }, { en: "Often fifteen years or more.", fr: "Souvent quinze ans ou plus.", ar: "غالبًا خمس عشرة سنة أو أكثر.", da: "بزاف ديال المرات خمسطاش عام ولا كثر." }],
      [{ en: "Will it look natural?", fr: "Aura-t-elle l’air naturelle ?", ar: "هل سيبدو طبيعيًا؟", da: "واش غادي تبان طبيعية؟" }, { en: "Yes. We match the shade in daylight and you approve it before it's bonded.", fr: "Oui. Nous choisissons la teinte à la lumière du jour et vous la validez avant le collage.", ar: "نعم. نطابق اللون في ضوء النهار وتوافق عليه قبل تثبيته.", da: "إيه. كنختارو اللون ف ضو النهار ونتا كتوافق عليه قبل ما نلصقوها." }],
    ],
    visit: { name: { en: "Crown consultation", fr: "Consultation couronne", ar: "استشارة التاج", da: "استشارة الكورونة" }, mins: 30, price: 95 },
  },
  {
    id: "implants", slug: "dental-implants", group: "Repair", cover: "major", color: "#e9e1ff", from: 4200,
    name: { en: "Dental implants", fr: "Implants dentaires", ar: "زراعة الأسنان", da: "زراعة السنان" },
    short: { en: "A permanent replacement for a missing tooth.", fr: "Le remplacement durable d’une dent manquante.", ar: "بديل دائم لسنّ مفقودة.", da: "تعويض دايم لسنة ناقصة." },
    intro: { en: "An implant is a small titanium post placed in the jaw, topped with a porcelain crown. It looks, feels and works like your own tooth and doesn't need the neighbouring teeth for support.", fr: "Un implant est une petite vis en titane placée dans la mâchoire, surmontée d’une couronne en céramique. Il a l’aspect, la sensation et la fonction d’une vraie dent, sans s’appuyer sur les dents voisines.", ar: "الزرعة دعامة صغيرة من التيتانيوم توضع في الفك ويعلوها تاج من البورسلين. تبدو وتعمل كسنّك الطبيعية، ولا تحتاج إلى دعم من الأسنان المجاورة.", da: "الزرعة هي بيسة صغيرة ديال التيتان كتحط ف الفك، وفوقها كورونة ديال البورسلين. كتبان وكتخدم بحال سنتك، وما محتاجاش السنان اللي حداها." },
    who: { en: "Adults missing one or more teeth with healthy gums and enough bone, which we check with a 3D scan.", fr: "Les adultes à qui il manque une ou plusieurs dents, avec des gencives saines et assez d’os, ce que nous vérifions au scan 3D.", ar: "البالغون الذين فقدوا سنًّا أو أكثر ولديهم لثة سليمة وعظم كافٍ، وهو ما نتحقق منه بالمسح ثلاثي الأبعاد.", da: "الكبار اللي ناقصاهم سنة ولا كثر، واللثة ديالهم صحيحة والعظم كافي، وهادشي كنشوفوه بسكانير 3D." },
    steps: [
      [{ en: "Consultation", fr: "Consultation", ar: "الاستشارة", da: "الاستشارة" }, { en: "A 3D scan, a look at your options side by side and a written price.", fr: "Un scan 3D, vos options comparées côte à côte et un prix écrit.", ar: "مسح ثلاثي الأبعاد، ومقارنة خياراتك جنبًا إلى جنب، وسعر مكتوب.", da: "سكانير 3D، كنقارنو الاختيارات ديالك وحدة حدا وحدة، وثمن مكتوب." }],
      [{ en: "Placement", fr: "Pose", ar: "الزرع", da: "الزرع" }, { en: "The implant is placed under local anaesthetic. Most people go back to work the next day.", fr: "L’implant est posé sous anesthésie locale. La plupart des gens reprennent le travail le lendemain.", ar: "توضع الزرعة تحت تخدير موضعي. ويعود معظم الناس إلى العمل في اليوم التالي.", da: "الزرعة كتحط بالبنج الموضعي. أغلب الناس كيرجعو للخدمة غدّا." }],
      [{ en: "Crown", fr: "Couronne", ar: "التاج", da: "الكورونة" }, { en: "After two to four months of healing, we fit the crown.", fr: "Après deux à quatre mois de cicatrisation, nous posons la couronne.", ar: "بعد شهرين إلى أربعة أشهر من الالتئام، نركّب التاج.", da: "من بعد جوج حتى لربعة شهور ديال البرا، كنركبو الكورونة." }],
    ],
    after: { en: "Soft food and gentle cleaning for the first week after placement. We see you a week later to check healing.", fr: "Alimentation molle et nettoyage en douceur la première semaine. Nous vous revoyons une semaine plus tard pour contrôler la cicatrisation.", ar: "طعام لين وتنظيف لطيف في الأسبوع الأول بعد الزرع. ونراك بعد أسبوع لنطمئن على الالتئام.", da: "ماكلة رطبة وتنظيف بالشوية ف السيمانة اللولة. كنشوفوك من بعد سيمانة باش نتأكدو من البرا." },
    faqs: [
      [{ en: "Implant or bridge?", fr: "Implant ou bridge ?", ar: "زرعة أم جسر؟", da: "زرعة ولا بونت؟" }, { en: "Implants last longer and don't touch neighbouring teeth; bridges are quicker and cost less upfront. We show you both with real costs.", fr: "L’implant dure plus longtemps et ne touche pas aux dents voisines ; le bridge est plus rapide et coûte moins cher au départ. Nous vous montrons les deux avec leurs vrais coûts.", ar: "الزرعة تدوم أطول ولا تمسّ الأسنان المجاورة، والجسر أسرع وأقل تكلفة في البداية. نعرض لك الخيارين بتكلفتهما الحقيقية.", da: "الزرعة كتدوم كثر وما كتقربش للسنان اللي حداها؛ البونت أسرع وأرخص ف اللول. كنورّيوك بجوج بالثمن الحقيقي." }],
      [{ en: "Is the consultation charged?", fr: "La consultation est-elle payante ?", ar: "هل الاستشارة مدفوعة؟", da: "واش الاستشارة بالفلوس؟" }, { en: "$120, which includes the 3D scan, and it's taken off the treatment price if you go ahead.", fr: "120 $, scan 3D compris, déduits du prix du traitement si vous le faites.", ar: "⁦$120⁩ تشمل المسح ثلاثي الأبعاد، وتُخصم من سعر العلاج إن قررت المتابعة.", da: "⁦$120⁩ فيها السكانير 3D، وكتنقص من ثمن العلاج إلا كمّلتي." }],
    ],
    visit: { name: { en: "Implant consultation", fr: "Consultation implant", ar: "استشارة الزراعة", da: "استشارة الزرعة" }, mins: 45, price: 120 },
  },
  {
    id: "whitening", slug: "teeth-whitening", group: "Smile", cover: "cosmetic", color: "#ffd9c7", from: 295,
    name: { en: "Teeth whitening", fr: "Blanchiment dentaire", ar: "تبييض الأسنان", da: "تبييض السنان" },
    short: { en: "In-chair whitening in one visit, or custom take-home trays.", fr: "Blanchiment au fauteuil en une visite, ou gouttières sur mesure à la maison.", ar: "تبييض في العيادة بزيارة واحدة، أو قوالب مخصّصة للاستعمال في المنزل.", da: "تبييض ف الكرسي ف زيارة وحدة، ولا قوالب على قدك تستعملهم ف الدار." },
    intro: { en: "Professional whitening uses a peroxide gel at a strength only a dentist can provide, with your gums protected. Choose a single in-chair visit, or custom trays to wear at home over two weeks.", fr: "Le blanchiment professionnel utilise un gel au peroxyde à une concentration que seul un dentiste peut proposer, gencives protégées. Choisissez une séance unique au fauteuil, ou des gouttières sur mesure à porter chez vous pendant deux semaines.", ar: "يستخدم التبييض الاحترافي هلام البيروكسيد بتركيز لا يقدّمه إلا طبيب الأسنان، مع حماية اللثة. اختر زيارة واحدة في العيادة، أو قوالب مخصّصة تضعها في المنزل لمدة أسبوعين.", da: "التبييض الاحترافي كيستعمل جيل ديال الپيروكسيد بقوة غير الطبيب اللي يقدر يعطيها، واللثة محمية. ختار جلسة وحدة ف الكرسي، ولا قوالب على قدك تلبسهم ف الدار جوج سيمانات." },
    who: { en: "Adults with healthy teeth and gums. Whitening doesn't change the colour of crowns, veneers or fillings, so we check first.", fr: "Les adultes aux dents et gencives saines. Le blanchiment ne change pas la couleur des couronnes, facettes ou obturations : nous vérifions d’abord.", ar: "البالغون ذوو الأسنان واللثة السليمة. التبييض لا يغيّر لون التيجان أو القشور أو الحشوات، لذا نتحقق أولًا.", da: "الكبار اللي سنانهم ولثتهم صحاح. التبييض ما كيبدلش اللون ديال الكورونات، الفاسيت ولا الحشوات، داكشي علاش كنشوفو هو اللول." },
    steps: [
      [{ en: "Check", fr: "Vérification", ar: "الفحص", da: "التشييك" }, { en: "A quick exam to make sure your teeth and gums are healthy, and a shade photo.", fr: "Un examen rapide pour s’assurer que dents et gencives sont saines, et une photo de la teinte.", ar: "فحص سريع للتأكد من سلامة الأسنان واللثة، وصورة للون.", da: "فحص سريع باش نتأكدو السنان واللثة صحاح، وتصويرة ديال اللون." }],
      [{ en: "Whiten", fr: "Blanchiment", ar: "التبييض", da: "التبييض" }, { en: "In-chair: three 15-minute rounds of gel. At home: we scan for trays and show you how to use them.", fr: "Au fauteuil : trois applications de gel de 15 minutes. À la maison : nous scannons pour les gouttières et vous montrons comment les utiliser.", ar: "في العيادة: ثلاث جولات من الهلام مدة كل منها 15 دقيقة. في المنزل: نمسح أسنانك لصنع القوالب ونريك كيف تستعملها.", da: "ف الكرسي: تلت مرات ديال الجيل، 15 دقيقة كل وحدة. ف الدار: كنديرو سكانير للقوالب وكنورّيوك كيفاش تستعملهم." }],
      [{ en: "Compare", fr: "Comparaison", ar: "المقارنة", da: "المقارنة" }, { en: "A second shade photo, side by side with the first.", fr: "Une seconde photo de la teinte, côte à côte avec la première.", ar: "صورة ثانية للون، بجانب الأولى.", da: "تصويرة تانية ديال اللون، حدا اللولة." }],
    ],
    after: { en: "Some sensitivity for a day or two is normal. Avoid coffee, red wine and smoking for 48 hours.", fr: "Une sensibilité pendant un jour ou deux est normale. Évitez café, vin rouge et tabac pendant 48 heures.", ar: "بعض الحساسية ليوم أو يومين أمر طبيعي. تجنّب القهوة والنبيذ الأحمر والتدخين لمدة 48 ساعة.", da: "شوية ديال الحساسية نهار ولا جوج حاجة عادية. بعّد من القهوة والشراب الحمر والكارو 48 ساعة." },
    faqs: [
      [{ en: "How long does it last?", fr: "Combien de temps ça dure ?", ar: "كم يدوم؟", da: "شحال كيدوم؟" }, { en: "One to three years, depending on coffee, tea, wine and smoking. Top-up gel keeps it fresh.", fr: "Un à trois ans, selon le café, le thé, le vin et le tabac. Un gel d’entretien prolonge l’effet.", ar: "من سنة إلى ثلاث سنوات، بحسب القهوة والشاي والنبيذ والتدخين. وهلام التجديد يحافظ عليه.", da: "من عام حتى لتلت سنين، على حساب القهوة، الأتاي، الشراب والكارو. جيل ديال الصيانة كيخليه ديما جديد." }],
      [{ en: "Is it safe for enamel?", fr: "Est-ce sans danger pour l’émail ?", ar: "هل هو آمن على المينا؟", da: "واش ما كيضرش المينا؟" }, { en: "Yes, professional whitening is safe when done under a dentist's care.", fr: "Oui, le blanchiment professionnel est sans danger lorsqu’il est encadré par un dentiste.", ar: "نعم، التبييض الاحترافي آمن حين يتم تحت إشراف طبيب الأسنان.", da: "إيه، التبييض الاحترافي ما فيه خطر ملي كيتدار تحت العين ديال الطبيب." }],
    ],
    visit: { name: { en: "In-chair whitening", fr: "Blanchiment au fauteuil", ar: "تبييض في العيادة", da: "تبييض ف الكرسي" }, mins: 90, price: 450 },
  },
  {
    id: "aligners", slug: "clear-aligners", group: "Smile", cover: "ortho", color: "#d7f5ea", from: 3900,
    name: { en: "Clear aligners", fr: "Aligneurs transparents", ar: "مقوّمات شفافة", da: "تقويم شفاف" },
    short: { en: "Straighten teeth with near-invisible aligners. Free consultation.", fr: "Redresser les dents avec des aligneurs presque invisibles. Consultation gratuite.", ar: "تقويم الأسنان بمقوّمات شبه خفية. الاستشارة مجانية.", da: "قوّم سنانك بقوالب شفافة ما كيبانوش تقريبا. الاستشارة بلاش." },
    intro: { en: "Clear aligners move your teeth with a series of thin, removable trays, changed every week or two. We scan your teeth in 3D and show you the expected result on screen before you decide.", fr: "Les aligneurs transparents déplacent vos dents grâce à une série de gouttières fines et amovibles, changées toutes les une à deux semaines. Nous scannons vos dents en 3D et vous montrons le résultat attendu à l’écran avant que vous décidiez.", ar: "تحرّك المقوّمات الشفافة أسنانك بسلسلة من القوالب الرقيقة القابلة للنزع، تُستبدل كل أسبوع أو أسبوعين. نمسح أسنانك ثلاثيًا ونريك النتيجة المتوقعة على الشاشة قبل أن تقرر.", da: "التقويم الشفاف كيحرّك سنانك بسيري ديال قوالب رقاق كيتحيّدو، كتبدلهم كل سيمانة ولا جوج. كنديرو سكانير 3D لسنانك وكنورّيوك النتيجة ف الشاشة قبل ما تقرر." },
    who: { en: "Adults and teens with crowding, gaps or a mild bite problem.", fr: "Adultes et adolescents avec des dents chevauchées, des espaces ou un léger problème d’occlusion.", ar: "البالغون والمراهقون الذين يعانون تزاحم الأسنان أو الفراغات أو مشكلة خفيفة في الإطباق.", da: "الكبار والشباب اللي عندهم السنان راكبين على بعضياتهم، فراغات، ولا مشكل خفيف ف السدّة." },
    steps: [
      [{ en: "Free consultation", fr: "Consultation gratuite", ar: "استشارة مجانية", da: "استشارة بلاش" }, { en: "A 3D scan, no messy moulds, and a preview of your result.", fr: "Un scan 3D, sans empreinte désagréable, et un aperçu de votre résultat.", ar: "مسح ثلاثي الأبعاد بلا قوالب مزعجة، ومعاينة لنتيجتك.", da: "سكانير 3D، بلا قوالب موسخين، وشوفة على النتيجة ديالك." }],
      [{ en: "Your plan", fr: "Votre plan", ar: "خطتك", da: "الخطة ديالك" }, { en: "A written plan with the number of aligners, the timeline and the full price.", fr: "Un plan écrit avec le nombre d’aligneurs, le calendrier et le prix total.", ar: "خطة مكتوبة بعدد المقوّمات والجدول الزمني والسعر الكامل.", da: "خطة مكتوبة فيها شحال من قالب، المدة والثمن كامل." }],
      [{ en: "Check-ins", fr: "Suivi", ar: "المتابعة", da: "التتبع" }, { en: "A short visit every six to eight weeks to check progress.", fr: "Une courte visite toutes les six à huit semaines pour suivre l’avancement.", ar: "زيارة قصيرة كل ستة إلى ثمانية أسابيع لمتابعة التقدّم.", da: "زيارة قصيرة كل ستة حتى لتمنية سيمانات باش نشوفو فين وصلنا." }],
    ],
    after: { en: "Wear aligners 22 hours a day and take them out to eat. Retainers at night keep the result.", fr: "Portez les aligneurs 22 heures par jour et retirez-les pour manger. Une contention la nuit garde le résultat.", ar: "ضع المقوّمات 22 ساعة يوميًا وانزعها عند الأكل. والمثبّتات الليلية تحافظ على النتيجة.", da: "لبس القوالب 22 ساعة ف النهار وحيّدهم ملي تاكل. والقالب ديال الليل كيحافظ على النتيجة." },
    faqs: [
      [{ en: "How long does it take?", fr: "Combien de temps ça prend ?", ar: "كم يستغرق ذلك؟", da: "شحال كياخد؟" }, { en: "Most treatments take six to eighteen months.", fr: "La plupart des traitements durent de six à dix-huit mois.", ar: "تستغرق معظم العلاجات من ستة إلى ثمانية عشر شهرًا.", da: "أغلب العلاجات كياخدو من ستة حتى لتمنطاش شهر." }],
      [{ en: "Can I pay monthly?", fr: "Puis-je payer en mensualités ?", ar: "هل يمكنني الدفع شهريًا؟", da: "واش نقدر نخلص بالشهر؟" }, { en: "Yes, interest-free over 12 or 24 months.", fr: "Oui, sans intérêts sur 12 ou 24 mois.", ar: "نعم، دون فوائد على 12 أو 24 شهرًا.", da: "إيه، بلا فوايد على 12 ولا 24 شهر." }],
    ],
    visit: { name: { en: "Aligner consultation", fr: "Consultation aligneurs", ar: "استشارة التقويم", da: "استشارة التقويم" }, mins: 30, price: 0 },
  },
];

export const treatmentById = (id: string) => TREATMENTS.find((t) => t.id === id);
export const treatmentBySlug = (s: string) => TREATMENTS.find((t) => t.slug === s);
/** The price of the first visit: "$210", "From $180" or "Free". */
export const priceText = (i: I18n, t: Treatment) => {
  if (t.visit.price === 0) return i.t(FREE);
  const p = usd(i, t.visit.price);
  return t.visit.fromLabel ? i.t({ en: `From ${p}`, fr: `Dès ${p}`, ar: `ابتداءً من ${p}`, da: `من ${p}` }) : p;
};
/** "from $210" for a treatment. */
export const fromText = (i: I18n, t: Treatment) => i.t({ en: `from ${usd(i, t.from)}`, fr: `dès ${usd(i, t.from)}`, ar: `ابتداءً من ${usd(i, t.from)}`, da: `من ${usd(i, t.from)}` });
export const GROUPS = ["Prevent", "Repair", "Smile", "Urgent"] as const;
export const GROUP_LINES: Record<Group, Tx> = {
  Prevent: { en: "Keep teeth healthy and catch problems early.", fr: "Garder des dents saines et repérer les problèmes tôt.", ar: "حافظ على صحة أسنانك واكتشف المشكلات مبكرًا.", da: "حافظ على سنانك صحاح وشد المشاكل بكري." },
  Repair: { en: "Fix what's broken, comfortably.", fr: "Réparer ce qui est abîmé, confortablement.", ar: "إصلاح ما تضرّر، براحة تامة.", da: "نصلحو اللي تهرس، وانت مرتاح." },
  Smile: { en: "Change how your smile looks.", fr: "Changer l’apparence de votre sourire.", ar: "غيّر مظهر ابتسامتك.", da: "بدّل الشكل ديال الضحكة ديالك." },
  Urgent: { en: "Pain, breaks and swelling, seen today.", fr: "Douleur, casse et gonflement, pris en charge aujourd’hui.", ar: "الألم والكسور والتورّم، نستقبلها اليوم.", da: "الوجع، التهريس والنفخة، كنشوفوهم اليوم." },
};
/** The kind of care, as a label. */
export const GROUP_WORD: Record<Group, Tx> = {
  Prevent: { en: "Prevention", fr: "Prévention", ar: "الوقاية", da: "الوقاية" },
  Repair: { en: "Repair", fr: "Réparation", ar: "الإصلاح", da: "الإصلاح" },
  Smile: { en: "Cosmetic", fr: "Esthétique", ar: "التجميل", da: "التجميل" },
  Urgent: { en: "Urgent", fr: "Urgence", ar: "طوارئ", da: "مستعجل" },
};

export type Person = { id: string; slug: string; name: Tx; short: Tx; title: string; role: Tx; initials: string; days: number[]; does: string[]; bio: Tx; interests: Tx[]; languages: Tx[]; since: number; hue: string };
const L = {
  English: { en: "English", fr: "anglais", ar: "الإنجليزية", da: "النگليزية" },
  Igbo: { en: "Igbo", fr: "igbo", ar: "الإيغبو", da: "الإيغبو" },
  Swedish: { en: "Swedish", fr: "suédois", ar: "السويدية", da: "السويدية" },
  Spanish: { en: "Spanish", fr: "espagnol", ar: "الإسبانية", da: "الصبليونية" },
  French: { en: "French", fr: "français", ar: "الفرنسية", da: "الفرنسية" },
} satisfies Record<string, Tx>;
export const TEAM: Person[] = [
  { id: "okafor", slug: "dr-amara-okafor", title: "DDS", initials: "AO", days: [1, 2, 3, 4, 5], does: ["checkup", "fillings", "root-canal", "crowns", "implants", "emergency"], since: 2012, hue: "linear-gradient(135deg, #6a4cf0, #2ec4a0)",
    name: { en: "Dr. Amara Okafor", fr: "Dr Amara Okafor", ar: "د. أمارا أوكافور", da: "د. أمارا أوكافور" }, short: { en: "Dr. Okafor", fr: "Dr Okafor", ar: "د. أوكافور", da: "د. أوكافور" },
    role: { en: "General & family dentistry", fr: "Dentisterie générale et familiale", ar: "طب الأسنان العام والعائلي", da: "طب السنان العام ديال العائلة" },
    bio: { en: "Amara opened Brightsmile in 2012 after a decade in community clinics. She's known for explaining every option with real prices, and for root canals people describe as \"easier than expected\".", fr: "Amara a ouvert Brightsmile en 2012 après dix ans en centres de santé de quartier. On la connaît pour expliquer chaque option avec de vrais prix, et pour des dévitalisations que les patients trouvent « plus faciles que prévu ».", ar: "افتتحت أمارا Brightsmile عام 2012 بعد عقد في العيادات المجتمعية. تُعرف بشرح كل خيار بأسعار حقيقية، وبعلاجات عصب يصفها المرضى بأنها «أسهل مما توقعوا».", da: "أمارا حلّات Brightsmile ف 2012 من بعد عشر سنين ف المصحات ديال الحومة. معروفة كتشرح كل اختيار بالثمن الحقيقي، وبعلاج العصب اللي كيقولو عليه الناس «ساهل كثر مما كنا كنتسناو»." },
    interests: [{ en: "Root canals", fr: "Traitements de canal", ar: "علاج العصب", da: "علاج العصب" }, { en: "Implants", fr: "Implants", ar: "الزراعة", da: "الزرعات" }, { en: "Treatment planning", fr: "Plans de traitement", ar: "تخطيط العلاج", da: "تخطيط العلاج" }], languages: [L.English, L.Igbo] },
  { id: "lindqvist", slug: "dr-erik-lindqvist", title: "DMD", initials: "EL", days: [2, 3, 4, 5, 6], does: ["whitening", "aligners", "crowns", "fillings", "checkup"], since: 2016, hue: "linear-gradient(135deg, #ff9a7a, #6a4cf0)",
    name: { en: "Dr. Erik Lindqvist", fr: "Dr Erik Lindqvist", ar: "د. إريك ليندكفيست", da: "د. إريك ليندكفيست" }, short: { en: "Dr. Lindqvist", fr: "Dr Lindqvist", ar: "د. ليندكفيست", da: "د. ليندكفيست" },
    role: { en: "Cosmetic dentistry & aligners", fr: "Dentisterie esthétique et aligneurs", ar: "تجميل الأسنان والتقويم الشفاف", da: "تجميل السنان والتقويم الشفاف" },
    bio: { en: "Erik plans smiles with 3D scans and photos so you can see the result before any work starts. He'll also tell you when you don't need anything doing.", fr: "Erik prépare chaque sourire avec des scans 3D et des photos pour que vous voyiez le résultat avant tout soin. Il vous dira aussi quand vous n’avez besoin de rien.", ar: "يخطط إريك للابتسامات بالمسح ثلاثي الأبعاد والصور لترى النتيجة قبل بدء أي عمل. وسيخبرك أيضًا حين لا تحتاج إلى أي شيء.", da: "إريك كيخطط للضحكة بالسكانير 3D والتصاور باش تشوف النتيجة قبل ما يبدا أي خدمة. وغادي يقولها ليك حتى ملي ما تكونش محتاج والو." },
    interests: [{ en: "Clear aligners", fr: "Aligneurs transparents", ar: "المقوّمات الشفافة", da: "التقويم الشفاف" }, { en: "Whitening", fr: "Blanchiment", ar: "التبييض", da: "التبييض" }, { en: "Porcelain crowns", fr: "Couronnes en céramique", ar: "تيجان البورسلين", da: "كورونات البورسلين" }], languages: [L.English, L.Swedish] },
  { id: "reyes", slug: "dr-sofia-reyes", title: "DDS", initials: "SR", days: [1, 3, 4, 5, 6], does: ["kids", "checkup", "fillings", "emergency"], since: 2018, hue: "linear-gradient(135deg, #2ec4a0, #ffc94d)",
    name: { en: "Dr. Sofia Reyes", fr: "Dr Sofia Reyes", ar: "د. صوفيا رييس", da: "د. صوفيا رييس" }, short: { en: "Dr. Reyes", fr: "Dr Reyes", ar: "د. رييس", da: "د. رييس" },
    role: { en: "Children & nervous patients", fr: "Enfants et patients anxieux", ar: "الأطفال والمرضى القلقون", da: "الدراري والناس اللي كيخافو" },
    bio: { en: "Sofia sees children from their first tooth and adults who haven't been to a dentist in years. She agrees a stop signal with you before she starts, and she means it.", fr: "Sofia reçoit les enfants dès leur première dent et les adultes qui n’ont pas vu de dentiste depuis des années. Elle convient avec vous d’un signal d’arrêt avant de commencer, et elle le respecte.", ar: "تستقبل صوفيا الأطفال منذ سنّهم الأولى، والبالغين الذين لم يزوروا طبيب أسنان منذ سنوات. تتفق معك على إشارة للتوقف قبل أن تبدأ، وتلتزم بها فعلًا.", da: "صوفيا كتشوف الدراري من أول سنة، والكبار اللي هادي سنين ما مشاو عند طبيب السنان. كتتفاهم معاك على إشارة باش توقف قبل ما تبدا، وكتحترمها بصح." },
    interests: [{ en: "First visits", fr: "Premières visites", ar: "الزيارات الأولى", da: "أول الزيارات" }, { en: "Dental anxiety", fr: "Peur du dentiste", ar: "القلق من طبيب الأسنان", da: "الخوف من طبيب السنان" }, { en: "Sealants and prevention", fr: "Scellements et prévention", ar: "سدّ الشقوق والوقاية", da: "سدّ الشقوق والوقاية" }], languages: [L.English, L.Spanish] },
  { id: "martin", slug: "jules-martin", title: "RDH", initials: "JM", days: [1, 2, 3, 4, 5], does: ["checkup"], since: 2015, hue: "linear-gradient(135deg, #ffc94d, #ff9a7a)",
    name: { en: "Jules Martin", fr: "Jules Martin", ar: "جول مارتان", da: "جول مارتان" }, short: { en: "Jules", fr: "Jules", ar: "جول", da: "جول" },
    role: { en: "Dental hygienist", fr: "Hygiéniste dentaire", ar: "أخصائي صحة الفم", da: "أخصائي نظافة السنان" },
    bio: { en: "Jules has cleaned teeth at Brightsmile for ten years and has a gentle touch with tender gums. Ask about the best brush for you; there's always an opinion.", fr: "Jules détartre chez Brightsmile depuis dix ans et a la main douce avec les gencives sensibles. Demandez-lui quelle brosse vous convient : il a toujours un avis.", ar: "ينظّف جول الأسنان في Brightsmile منذ عشر سنوات، ويده لطيفة مع اللثة الحساسة. اسأله عن أفضل فرشاة لك، فلديه رأي دائمًا.", da: "جول كينقّي السنان ف Brightsmile هادي عشر سنين، ويدّو خفيفة مع اللثة الحساسة. سولو على أحسن شيتة ليك؛ ديما عندو رأي." },
    interests: [{ en: "Gum health", fr: "Santé des gencives", ar: "صحة اللثة", da: "صحة اللثة" }, { en: "Cleanings for sensitive teeth", fr: "Détartrage des dents sensibles", ar: "تنظيف الأسنان الحساسة", da: "تنظيف السنان الحساسين" }, { en: "Brushing coaching", fr: "Conseils de brossage", ar: "تدريب على التفريش", da: "كيفاش تشيّت مزيان" }], languages: [L.English, L.French] },
];
export const personById = (id: string) => TEAM.find((p) => p.id === id);
export const personBySlug = (s: string) => TEAM.find((p) => p.slug === s);

export const INSURERS = ["Delta Dental", "Aetna", "Cigna", "MetLife", "Guardian", "United Concordia"];
/** "Delta Dental, Aetna, … and United Concordia" in the page's language. */
export const insurersText = (i: I18n) => `${INSURERS.slice(0, -1).join(", ")} ${i.t({ en: "and", fr: "et", ar: "و", da: "و" })} ${INSURERS.at(-1)}`;
export const CARE_PLAN = { monthly: 29, yearly: 319, includes: [
  { en: "Two checkups and cleanings a year", fr: "Deux bilans et détartrages par an", ar: "فحصان وتنظيفان في السنة", da: "جوج فحوصات وتنظيفات ف العام" },
  { en: "All routine X-rays", fr: "Toutes les radios de routine", ar: "كل صور الأشعة الروتينية", da: "كاع الراديوات العادية" },
  { en: "One emergency exam a year", fr: "Un examen d’urgence par an", ar: "فحص طارئ واحد في السنة", da: "فحص مستعجل واحد ف العام" },
  { en: "15% off all other treatment", fr: "15 % de remise sur tous les autres soins", ar: "خصم 15% على كل العلاجات الأخرى", da: "15% ناقصة على كاع العلاجات الأخرى" },
  { en: "No waiting periods, no annual maximum", fr: "Aucun délai de carence, aucun plafond annuel", ar: "بلا فترات انتظار ولا سقف سنوي", da: "بلا مدة ديال التسناية، بلا سقف ديال العام" },
] as Tx[] };

/** Opening hours as minutes, Sunday first. */
export const HOURS_TEXT_DAYS: Tx[] = [
  { en: "Monday to Friday", fr: "Du lundi au vendredi", ar: "من الاثنين إلى الجمعة", da: "من التنين حتى للجمعة" },
  { en: "Saturday", fr: "Samedi", ar: "السبت", da: "السبت" },
  { en: "Sunday", fr: "Dimanche", ar: "الأحد", da: "الحد" },
];
/** Opening hours as a patient reads them: ["Monday to Friday", "8:00 am to 6:00 pm"]. */
export function hoursText(i: I18n): [string, string][] {
  const span = (a: string, b: string) => i.t({ en: `${clock(i, a)} to ${clock(i, b)}`, fr: `${clock(i, a)} à ${clock(i, b)}`, ar: `من ${clock(i, a)} إلى ${clock(i, b)}`, da: `من ${clock(i, a)} حتى ${clock(i, b)}` });
  return [
    [i.t(HOURS_TEXT_DAYS[0]), span("08:00", "18:00")],
    [i.t(HOURS_TEXT_DAYS[1]), span("09:00", "13:00")],
    [i.t(HOURS_TEXT_DAYS[2]), i.t({ en: "Closed", fr: "Fermé", ar: "مغلق", da: "مسدود" })],
  ];
}

export const FAQ: [Tx, Tx][] = [
  [{ en: "Do you take my insurance?", fr: "Acceptez-vous mon assurance ?", ar: "هل تقبلون تأميني؟", da: "واش كتقبلو التأمين ديالي؟" },
    { en: `We're in network with ${INSURERS.slice(0, -1).join(", ")} and ${INSURERS.at(-1)} PPO plans, and we file claims for you. Out of network? We'll still file the claim.`, fr: `Nous sommes conventionnés avec les contrats PPO ${INSURERS.slice(0, -1).join(", ")} et ${INSURERS.at(-1)}, et nous envoyons les demandes de remboursement pour vous. Hors réseau ? Nous les envoyons quand même.`, ar: `نحن ضمن شبكة خطط PPO لدى ${INSURERS.slice(0, -1).join("، ")} و${INSURERS.at(-1)}، ونقدّم المطالبات نيابةً عنك. خارج الشبكة؟ سنقدّم المطالبة رغم ذلك.`, da: `حنا ف الشبكة ديال التأمينات PPO ديال ${INSURERS.slice(0, -1).join("، ")} و${INSURERS.at(-1)}، وكنصيفطو الملف ديال التعويض بلاصتك. برا الشبكة؟ حتى هو كنصيفطوه.` }],
  [{ en: "How much is a checkup without insurance?", fr: "Combien coûte un bilan sans assurance ?", ar: "كم يكلّف الفحص بدون تأمين؟", da: "شحال كيسوا الفحص بلا تأمين؟" },
    { en: "A checkup and clean is $210 including X-rays when due. Our Care plan covers two a year for $29 a month.", fr: "Un bilan avec détartrage coûte 210 $, radios comprises quand elles sont dues. Notre forfait Care en couvre deux par an pour 29 $ par mois.", ar: "يكلّف الفحص والتنظيف ⁦$210⁩ شاملًا الأشعة عند موعدها. ويغطي اشتراك Care اثنين في السنة مقابل ⁦$29⁩ شهريًا.", da: "الفحص والتنظيف كيسواو ⁦$210⁩ والراديو داخل ملي يجي الوقت ديالو. الاشتراك ديال Care كيغطي جوج ف العام بـ⁦$29⁩ ف الشهر." }],
  [{ en: "Are you open on Saturdays?", fr: "Êtes-vous ouverts le samedi ?", ar: "هل تفتحون أيام السبت؟", da: "واش حالّين نهار السبت؟" },
    { en: "Yes, from 9:00 to 13:00, with emergency slots held every Saturday morning.", fr: "Oui, de 9 h à 13 h, avec des créneaux d’urgence gardés chaque samedi matin.", ar: "نعم، من 9:00 إلى 13:00، مع مواعيد طوارئ محجوزة كل صباح سبت.", da: "إيه، من 9:00 حتى 13:00، ومواعيد ديال المستعجل محضيين كل سبت الصباح." }],
  [{ en: "I'm nervous about the dentist. Can you help?", fr: "J’ai peur du dentiste. Pouvez-vous m’aider ?", ar: "أخاف من طبيب الأسنان. هل يمكنكم مساعدتي؟", da: "كنخاف من طبيب السنان. واش تقدرو تعاونوني؟" },
    { en: "Dr. Reyes specialises in nervous patients. We agree a stop signal, explain everything before we start, and offer nitrous oxide (laughing gas) if you'd like it.", fr: "La docteure Reyes est spécialisée dans les patients anxieux. Nous convenons d’un signal d’arrêt, expliquons tout avant de commencer et proposons le protoxyde d’azote (gaz hilarant) si vous le souhaitez.", ar: "د. رييس متخصصة في المرضى القلقين. نتفق على إشارة للتوقف، ونشرح كل شيء قبل البدء، ونقدّم أكسيد النيتروز (الغاز المضحك) إن رغبت.", da: "د. رييس متخصصة ف الناس اللي كيخافو. كنتفاهمو على إشارة باش نوقفو، كنشرحو كلشي قبل ما نبداو، وكنعطيو الغاز اللي كيضحّك إلا بغيتي." }],
  [{ en: "What if I need to cancel?", fr: "Et si je dois annuler ?", ar: "ماذا لو احتجت إلى الإلغاء؟", da: "وإلا خاصني نلغي؟" },
    { en: `Cancel or move your appointment online up to 24 hours before at no charge. Later than that, or if you miss it, there's a $${LATE_CANCEL_FEE} fee.`, fr: `Annulez ou déplacez votre rendez-vous en ligne jusqu’à 24 heures avant, sans frais. Au-delà, ou si vous ne venez pas, ${LATE_CANCEL_FEE} $ sont facturés.`, ar: `ألغِ موعدك أو غيّره أونلاين حتى 24 ساعة قبله دون أي رسوم. بعد ذلك، أو إذا لم تحضر، تُفرض رسوم قدرها ⁦$${LATE_CANCEL_FEE}⁩.`, da: `لغي ولا بدّل الموعد ديالك أونلاين حتى 24 ساعة قبل، بلاش. من بعد، ولا إلا ما جيتيش، كتخلص ⁦$${LATE_CANCEL_FEE}⁩.` }],
  [{ en: "Where do I park?", fr: "Où me garer ?", ar: "أين أركن سيارتي؟", da: "فين نحط الطوموبيل؟" },
    { en: "Free parking behind the building, entered from 15th Avenue. The nearest Streetcar stop is a two-minute walk.", fr: "Parking gratuit derrière le bâtiment, accès par la 15e Avenue. L’arrêt de Streetcar le plus proche est à deux minutes à pied.", ar: "موقف مجاني خلف المبنى، مدخله من الجادة الخامسة عشرة. وأقرب محطة ترام على بُعد دقيقتين سيرًا.", da: "باركينگ بلاش مور البني، الدخلة ديالو من الشارع 15. وأقرب محطة ديال الترامواي جوج دقايق على رجليك." }],
];

/* ---------- articles ---------- */
export const ARTICLES: { slug: string; title: Tx; dek: Tx; date: string; mins: number; by: string; body: [Tx, Tx][] }[] = [
  {
    slug: "your-childs-first-dental-visit", date: "2026-09-18", mins: 4, by: "reyes",
    title: { en: "Your child's first dental visit", fr: "La première visite de votre enfant chez le dentiste", ar: "أول زيارة لطفلك إلى طبيب الأسنان", da: "أول زيارة ديال ولدك عند طبيب السنان" },
    dek: { en: "When to go, what happens, and how to make it something they look forward to.", fr: "Quand y aller, comment ça se passe, et comment en faire un moment qu’il attend avec plaisir.", ar: "متى تذهب، وماذا يحدث، وكيف تجعلها زيارة ينتظرها طفلك بشوق.", da: "إمتى تمشي، شنو كيوقع، وكيفاش تخليها زيارة يتسناها بالفرحة." },
    body: [
      [{ en: "When to book", fr: "Quand prendre rendez-vous", ar: "متى تحجز", da: "إمتى تحجز" }, { en: "Dental associations recommend a first visit by your child's first birthday, or within six months of the first tooth appearing. Early visits are short and mostly about getting used to us.", fr: "Les associations dentaires recommandent une première visite avant le premier anniversaire, ou dans les six mois qui suivent l’apparition de la première dent. Ces premières visites sont courtes et servent surtout à s’habituer à nous.", ar: "توصي جمعيات طب الأسنان بزيارة أولى قبل عيد ميلاد طفلك الأول، أو خلال ستة أشهر من ظهور السن الأولى. الزيارات المبكرة قصيرة، وغايتها في الغالب أن يألفنا.", da: "الجمعيات ديال طب السنان كتنصح بأول زيارة قبل العيد ميلاد اللول، ولا ف ستة شهور من بعد ما تطلع أول سنة. أول الزيارات قصار، وأغلبها باش يولف علينا." }],
      [{ en: "What happens", fr: "Comment ça se passe", ar: "ماذا يحدث", da: "شنو كيوقع" }, { en: "We count teeth, look at the gums and check how the bite is developing. If your child is happy, we'll polish and paint on fluoride varnish, which strengthens enamel.", fr: "Nous comptons les dents, regardons les gencives et vérifions comment se met en place l’occlusion. Si votre enfant est d’accord, nous polissons et appliquons un vernis fluoré, qui renforce l’émail.", ar: "نعدّ الأسنان، وننظر إلى اللثة، ونتابع نمو الإطباق. وإن كان طفلك مرتاحًا، نلمّع الأسنان ونطليها بالفلورايد الذي يقوّي المينا.", da: "كنحسبو السنان، كنشوفو اللثة، وكنتبعو كيفاش كتكبر السدّة. إلا كان ولدك مرتاح، كنلمّعو وكنطليو الفليور اللي كيقوّي المينا." }],
      [{ en: "How to prepare", fr: "Comment le préparer", ar: "كيف تهيّئه", da: "كيفاش توجدو" }, { en: "Keep it matter-of-fact. Read a picture book about the dentist, play \"count the teeth\" at home, and book a time of day when they're usually rested. Avoid words like \"hurt\" or \"needle\"; we use friendlier ones.", fr: "Restez simple. Lisez un album sur le dentiste, jouez à « compter les dents » à la maison, et choisissez un moment de la journée où il est reposé. Évitez les mots comme « mal » ou « piqûre » : nous en employons de plus doux.", ar: "تعامل مع الأمر ببساطة. اقرأ معه كتابًا مصوّرًا عن طبيب الأسنان، والعبا لعبة «عدّ الأسنان» في البيت، واحجز في وقت يكون فيه مرتاحًا عادةً. وتجنّب كلمات مثل «ألم» أو «إبرة»؛ فنحن نستعمل كلمات ألطف.", da: "خليها حاجة عادية. قرا معاه كتاب فيه تصاور على طبيب السنان، لعبو «نحسبو السنان» ف الدار، وحجز ف وقت غالبا كيكون فيه مرتاح. بعّد من كلمات بحال «وجع» ولا «إبرة»؛ حنا كنستعملو كلمات أحنّ." }],
      [{ en: "Between visits", fr: "Entre deux visites", ar: "بين الزيارات", da: "بين الزيارات" }, { en: "Brush twice a day with a smear of fluoride toothpaste for under-threes and a pea-sized amount after that. Keep sweet snacks and drinks to mealtimes.", fr: "Brossez deux fois par jour avec une trace de dentifrice fluoré avant trois ans, puis l’équivalent d’un petit pois. Gardez les en-cas et boissons sucrés pour les repas.", ar: "نظّف أسنانه مرتين يوميًا بلطخة صغيرة من معجون الفلورايد قبل سن الثالثة، ثم بقدر حبة البازلاء بعدها. واجعل الحلويات والمشروبات المحلّاة مع الوجبات فقط.", da: "شيّت ليه جوج مرات ف النهار بشوية صغيرة ديال المعجون بالفليور قبل تلت سنين، ومن بعد قد حبة جلبانة. والحلويات والمشروبات بالسكر غير مع الماكلة." }],
    ],
  },
  {
    slug: "whitening-what-actually-works", date: "2026-08-27", mins: 5, by: "lindqvist",
    title: { en: "Whitening: what actually works", fr: "Blanchiment : ce qui marche vraiment", ar: "التبييض: ما الذي ينجح فعلًا", da: "التبييض: شنو اللي خدام بصح" },
    dek: { en: "Strips, charcoal, LED kits and professional whitening, compared honestly.", fr: "Bandes, charbon, kits LED et blanchiment professionnel, comparés honnêtement.", ar: "الشرائط والفحم وأجهزة LED والتبييض الاحترافي، في مقارنة صريحة.", da: "الشرائط، الفاخر، الكيتات ديال LED والتبييض الاحترافي، مقارنين بلا تزويق." },
    body: [
      [{ en: "Why teeth change colour", fr: "Pourquoi les dents changent de couleur", ar: "لماذا يتغيّر لون الأسنان", da: "علاش كيتبدل اللون ديال السنان" }, { en: "Coffee, tea, red wine and smoking stain the surface of teeth. Age, some medicines and old injuries change colour from the inside, which surface products can't reach.", fr: "Le café, le thé, le vin rouge et le tabac tachent la surface des dents. L’âge, certains médicaments et d’anciens chocs changent la couleur de l’intérieur, là où les produits de surface n’arrivent pas.", ar: "القهوة والشاي والنبيذ الأحمر والتدخين تصبغ سطح الأسنان. أما العمر وبعض الأدوية والإصابات القديمة فتغيّر اللون من الداخل، حيث لا تصل منتجات السطح.", da: "القهوة، الأتاي، الشراب الحمر والكارو كيصبغو الوجه ديال السنان. العمر، شي أدوية والضربات القدام كيبدلو اللون من لداخل، فين ما كيوصلوش المنتوجات ديال السطح." }],
      [{ en: "Toothpastes and charcoal", fr: "Dentifrices et charbon", ar: "معاجين الأسنان والفحم", da: "المعاجين والفاخر" }, { en: "Whitening toothpastes remove surface stains with mild abrasives; they don't change the tooth's colour. Charcoal products are abrasive and can wear enamel, so we don't recommend them.", fr: "Les dentifrices blanchissants retirent les taches de surface avec des abrasifs doux ; ils ne changent pas la couleur de la dent. Les produits au charbon sont abrasifs et peuvent user l’émail : nous ne les conseillons pas.", ar: "تزيل معاجين التبييض البقع السطحية بمواد كاشطة خفيفة، لكنها لا تغيّر لون السن. ومنتجات الفحم كاشطة وقد تُتلف المينا، لذا لا ننصح بها.", da: "المعاجين ديال التبييض كيحيّدو التبقيعات ديال السطح بمواد كتحكّ بالشوية؛ ما كيبدلوش اللون ديال السنة. المنتوجات ديال الفاخر كتحكّ وتقدر تاكل المينا، داكشي علاش ما كننصحوش بيهم." }],
      [{ en: "Strips and kits", fr: "Bandes et kits", ar: "الشرائط والأطقم", da: "الشرائط والكيتات" }, { en: "Over-the-counter strips use low-strength peroxide. They can lighten teeth a little, but they don't fit closely, so results are uneven and the gel can irritate gums.", fr: "Les bandes vendues sans ordonnance contiennent un peroxyde faiblement dosé. Elles éclaircissent un peu, mais épousent mal les dents : le résultat est inégal et le gel peut irriter les gencives.", ar: "تستخدم الشرائط المتاحة دون وصفة بيروكسيدًا منخفض التركيز. قد تفتّح الأسنان قليلًا، لكنها لا تلتصق جيدًا، فتأتي النتائج غير متساوية وقد يهيّج الهلام اللثة.", da: "الشرائط اللي كيتباعو بلا وصفة فيهم پيروكسيد خفيف. يقدرو يفتّحو السنان شوية، ولكن ما كيتلصقوش مزيان، فالنتيجة كتجي ماشي متساوية والجيل يقدر يقلق اللثة." }],
      [{ en: "Professional whitening", fr: "Le blanchiment professionnel", ar: "التبييض الاحترافي", da: "التبييض الاحترافي" }, { en: "A dentist can use stronger peroxide gel with your gums protected, in custom trays or in the chair. It works on deeper stains, and we check first that crowns or fillings won't end up a different shade.", fr: "Un dentiste peut utiliser un gel au peroxyde plus concentré en protégeant vos gencives, en gouttières sur mesure ou au fauteuil. Il agit sur les taches profondes, et nous vérifions d’abord que couronnes et obturations ne se retrouveront pas d’une autre teinte.", ar: "يستطيع طبيب الأسنان استخدام هلام بيروكسيد أقوى مع حماية لثتك، في قوالب مخصّصة أو في العيادة. وهو يعالج البقع العميقة، ونتأكد أولًا من أن التيجان أو الحشوات لن تبقى بلون مختلف.", da: "الطبيب يقدر يستعمل جيل پيروكسيد أقوى واللثة ديالك محمية، ف قوالب على قدك ولا ف الكرسي. كيخدم على التبقيعات العميقة، وكنتأكدو هو اللول بلي الكورونات ولا الحشوات ما غاديش يبقاو بلون آخر." }],
    ],
  },
  {
    slug: "clear-aligners-or-braces", date: "2026-07-30", mins: 4, by: "lindqvist",
    title: { en: "Clear aligners or braces?", fr: "Aligneurs transparents ou bagues ?", ar: "مقوّمات شفافة أم تقويم ثابت؟", da: "تقويم شفاف ولا الحدايد؟" },
    dek: { en: "How they differ in comfort, cost, speed and the effort they ask of you.", fr: "Ce qui les distingue en confort, en coût, en rapidité et en efforts demandés.", ar: "كيف يختلفان في الراحة والتكلفة والسرعة والجهد المطلوب منك.", da: "فاش كيختالفو ف الراحة، الثمن، السرعة والمجهود اللي كيطلبو منك." },
    body: [
      [{ en: "How they work", fr: "Comment ça marche", ar: "كيف يعملان", da: "كيفاش كيخدمو" }, { en: "Braces move teeth with brackets and a wire adjusted every few weeks. Aligners move teeth with a series of removable trays, each slightly different from the last.", fr: "Les bagues déplacent les dents avec des attaches et un fil ajusté toutes les quelques semaines. Les aligneurs les déplacent avec une série de gouttières amovibles, chacune un peu différente de la précédente.", ar: "يحرّك التقويم الثابت الأسنان بحاصرات وسلك يُعدَّل كل بضعة أسابيع. أما المقوّمات الشفافة فتحرّكها بسلسلة قوالب قابلة للنزع، يختلف كل منها قليلًا عن سابقه.", da: "الحدايد كيحرّكو السنان بالبراكيتات وخيط كيتضبط كل شي سيمانات. التقويم الشفاف كيحرّكهم بسيري ديال قوالب كيتحيّدو، كل واحد مختلف شوية على اللي قبلو." }],
      [{ en: "What suits each", fr: "À chacun ses indications", ar: "ما يناسب كلًّا منهما", da: "شنو اللي مناسب لكل واحد" }, { en: "Aligners handle most crowding, gaps and mild bite problems. Complex bites and big rotations can still be faster with braces.", fr: "Les aligneurs traitent la plupart des chevauchements, espaces et petits problèmes d’occlusion. Les occlusions complexes et les grandes rotations restent parfois plus rapides avec des bagues.", ar: "تعالج المقوّمات الشفافة معظم حالات التزاحم والفراغات ومشكلات الإطباق الخفيفة. أما الإطباق المعقّد والدوران الكبير فقد يكون التقويم الثابت فيهما أسرع.", da: "التقويم الشفاف كيعالج أغلب السنان الراكبين، الفراغات والمشاكل الخفاف ف السدّة. السدّة المعقّدة والدوران الكبير ممكن يكونو أسرع بالحدايد." }],
      [{ en: "The effort", fr: "L’effort demandé", ar: "الجهد المطلوب", da: "المجهود" }, { en: "Aligners only work if you wear them about 22 hours a day. Braces are always on, so they're more forgiving if you'd forget.", fr: "Les aligneurs ne fonctionnent que si vous les portez environ 22 heures par jour. Les bagues sont toujours en place : plus indulgentes si vous êtes du genre à oublier.", ar: "لا تنجح المقوّمات الشفافة إلا إذا ارتديتها نحو 22 ساعة يوميًا. أما التقويم الثابت فموجود دائمًا، فهو أكثر تسامحًا إن كنت كثير النسيان.", da: "التقويم الشفاف ما كيخدم غير إلا لبستيه تقريبا 22 ساعة ف النهار. الحدايد ديما ف بلاصتهم، داكشي علاش أحسن إلا كنتي كتنسى." }],
      [{ en: "Cost", fr: "Le coût", ar: "التكلفة", da: "الثمن" }, { en: "In Portland, both typically cost between $3,500 and $7,000 depending on the complexity. Insurance with orthodontic cover usually pays toward either.", fr: "À Portland, les deux coûtent en général entre 3 500 $ et 7 000 $ selon la complexité. Une assurance avec garantie orthodontie participe dans les deux cas.", ar: "في بورتلاند، تتراوح تكلفة كليهما عادةً بين ⁦$3,500⁩ و⁦$7,000⁩ بحسب التعقيد. والتأمين الذي يشمل التقويم يساهم عادةً في أيٍّ منهما.", da: "ف بورتلاند، بجوج غالبا كيسواو بين ⁦$3,500⁩ و⁦$7,000⁩ على حساب الصعوبة. والتأمين اللي فيه التقويم غالبا كيعاون ف أي واحد فيهم." }],
    ],
  },
];

/* ---------- schedule ---------- */
export const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const parse = (s: string) => new Date(s + "T12:00:00");
export const addDays = (s: string, n: number) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
export const dow = (s: string) => parse(s).getDay();
/** A calendar date in the page's language: "Mon, Nov 16" by default. */
export const fmt = (i: I18n, s: string, o: Intl.DateTimeFormatOptions = { weekday: "short", month: "short", day: "numeric" }) => i.date(s, { ...o, timeZone: "UTC" });
export const fmtLong = (i: I18n, s: string) => fmt(i, s, { weekday: "long", month: "long", day: "numeric" });
export const toMin = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
export const toTime = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
/** A clock time as a patient reads it: "2:30 pm" in English, "14 h 30" in French, "14:30" in Arabic and Darija. */
export const clock = (i: I18n, t: string) => {
  const m = toMin(t); const h = Math.floor(m / 60); const mm = String(m % 60).padStart(2, "0");
  if (i.lang === "en") return `${((h + 11) % 12) + 1}:${mm} ${h < 12 ? "am" : "pm"}`;
  if (i.lang === "fr") return mm === "00" ? `${h} h` : `${h} h ${mm}`;
  return `${h}:${mm}`;
};

export function openHours(day: string): [number, number] | null {
  const d = dow(day);
  if (d === 0) return null;
  if (d === 6) return [9 * 60, 13 * 60];
  return [8 * 60, 18 * 60];
}

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return ((h >>> 0) % 10000) / 10000;
}

export type Appt = {
  ref: string; treatment: string; person: string; date: string; time: string; mins: number; price: number;
  patient: { first: string; last: string; email: string; phone: string; forWhom: "me" | "child" | "other"; childName?: string; isNew: boolean; insurer: string; notes: string; sms: boolean };
  status: "booked" | "cancelled"; createdAt: number; cancelledAt?: number; fee?: number; replaces?: string; replacedBy?: string;
};

/** Is a 15-minute block taken in the clinic's existing diary? Deterministic so every visitor sees the same diary. */
function diaryBusy(person: string, day: string, start: number) {
  const block = Math.floor(start / 30);
  return hash(`${person}${day}${block}`) < 0.42;
}

/** Start times a provider can offer for a visit of `mins` minutes on a day, on a half-hour grid. */
export function slotsFor(person: Person, day: string, mins: number, appts: Appt[], today: string, nowMin: number, ignoreRef?: string): string[] {
  const hours = openHours(day);
  if (!hours || !person.days.includes(dow(day))) return [];
  const weekday = dow(day) !== 6;
  const mine = appts.filter((a) => a.status === "booked" && a.person === person.id && a.date === day && a.ref !== ignoreRef);
  const out: string[] = [];
  for (let s = hours[0]; s + mins <= hours[1]; s += 30) {
    if (weekday && s < 13 * 60 && s + mins > 12 * 60) continue; // lunch, 12 to 1
    if (day === today && s < nowMin + 60) continue;
    let free = true;
    for (let m = s; m < s + mins; m += 15) if (diaryBusy(person.id, day, m)) { free = false; break; }
    if (!free) continue;
    if (mine.some((a) => s < toMin(a.time) + a.mins && toMin(a.time) < s + mins)) continue;
    out.push(toTime(s));
  }
  return out;
}

export function insuranceEstimate(price: number, cover: Cover, pay: "ppo" | "care" | "self", deductibleLeft = 50): { you: number; plan: number; note: Tx } {
  if (pay === "self") return { you: price, plan: 0, note: { en: "Self-pay price. We give you a written estimate before any treatment.", fr: "Prix sans assurance. Nous vous remettons un devis écrit avant tout soin.", ar: "سعر الدفع الذاتي. نقدّم لك تقديرًا مكتوبًا قبل أي علاج.", da: "الثمن إلا خلصتي من جيبك. كنعطيوك تقدير مكتوب قبل أي علاج." } };
  if (pay === "care") {
    if (cover === "preventive") return { you: 0, plan: price, note: { en: "Included in the Care plan.", fr: "Compris dans le forfait Care.", ar: "مشمول في اشتراك Care.", da: "داخل ف الاشتراك ديال Care." } };
    const off = Math.round(price * 0.15);
    return { you: price - off, plan: off, note: { en: "15% off with the Care plan.", fr: "15 % de remise avec le forfait Care.", ar: "خصم 15% مع اشتراك Care.", da: "15% ناقصة مع الاشتراك ديال Care." } };
  }
  const rate = COVER[cover].ppo;
  if (rate === 0) return { you: price, plan: 0, note: COVER[cover].note };
  const ded = cover === "preventive" ? 0 : Math.min(deductibleLeft, price);
  const planPays = Math.round((price - ded) * rate);
  return { you: price - planPays, plan: planPays, note: COVER[cover].note };
}

/* ---------- photos ----------
   One flag per photograph. A flag goes to true only when its file exists in /public/img/brightsmile/<key>.webp;
   until then the page draws a designed stand-in (monogram card, counting strip, comfort tray). */
export const PHOTOS: Record<string, boolean> = { okafor: true, lindqvist: true, reyes: true, martin: true, kids: true, tools: true };
/** Pixel size of each photograph, for width/height (portraits 4:5, scenes 3:2). */
export const PHOTO_SIZE: Record<string, [number, number]> = { okafor: [928, 1152], lindqvist: [928, 1152], reyes: [928, 1152], martin: [928, 1152], kids: [1264, 848], tools: [1264, 848] };
export const photoSrc = (key: string) => `/img/brightsmile/${key}.webp`;

/* ---------- people, in their own words ---------- */
export const PROFILE: Record<string, { voice: Tx; creds: Tx; tint: string; deep: string }> = {
  okafor: { tint: "#e9e1ff", deep: "#4b30c8",
    voice: { en: "I draw the options on paper, write the price next to each one, and then you choose.", fr: "Je dessine les options sur papier, j’écris le prix à côté de chacune, puis c’est vous qui choisissez.", ar: "أرسم الخيارات على الورق، وأكتب السعر بجانب كل منها، ثم تختار أنت.", da: "كنرسم الاختيارات ف الورقة، كنكتب الثمن حدا كل واحد، ومن بعد نتا اللي كتختار." },
    creds: { en: "DDS · dentist since 2002 · founded Brightsmile in 2012", fr: "DDS · dentiste depuis 2002 · fondatrice de Brightsmile en 2012", ar: "DDS · طبيبة أسنان منذ 2002 · أسّست Brightsmile عام 2012", da: "DDS · طبيبة سنان من 2002 · سّسات Brightsmile ف 2012" } },
  lindqvist: { tint: "#ffd9c7", deep: "#a2401c",
    voice: { en: "If your teeth are fine as they are, I will say so. That is a perfectly good appointment.", fr: "Si vos dents vont bien comme elles sont, je vous le dirai. C’est un très bon rendez-vous.", ar: "إن كانت أسنانك بخير كما هي، فسأقول لك ذلك. وهذا موعد جيد تمامًا.", da: "إلا كانو سنانك مزيانين كيف ما هوما، غادي نقولها ليك. وهاداك موعد مزيان بزاف." },
    creds: { en: "DMD · dentist since 2009 · here since 2016", fr: "DMD · dentiste depuis 2009 · ici depuis 2016", ar: "DMD · طبيب أسنان منذ 2009 · معنا منذ 2016", da: "DMD · طبيب سنان من 2009 · معانا من 2016" } },
  reyes: { tint: "#d7f5ea", deep: "#12705a",
    voice: { en: "Raise your left hand and I stop. Every time, straight away.", fr: "Levez la main gauche et je m’arrête. À chaque fois, tout de suite.", ar: "ارفع يدك اليسرى فأتوقف. في كل مرة، وعلى الفور.", da: "هزّ يدك اليسرى ونوقف. كل مرة، ف البلاصة." },
    creds: { en: "DDS · dentist since 2013 · here since 2018", fr: "DDS · dentiste depuis 2013 · ici depuis 2018", ar: "DDS · طبيبة أسنان منذ 2013 · معنا منذ 2018", da: "DDS · طبيبة سنان من 2013 · معانا من 2018" } },
  martin: { tint: "#fff1c9", deep: "#7a5a00",
    voice: { en: "Tender gums get the slow setting. Tell me where, and I go gently there.", fr: "Les gencives sensibles ont droit à la vitesse lente. Dites-moi où, et j’y vais doucement.", ar: "اللثة الحساسة تحظى بالسرعة البطيئة. أخبرني أين، وسأتمهّل هناك.", da: "اللثة الحساسة عندها الفيتيس البطيئة. قولي فين، ونمشي تما بالشوية." },
    creds: { en: "RDH · hygienist since 2011 · here since 2015", fr: "RDH · hygiéniste depuis 2011 · ici depuis 2015", ar: "RDH · أخصائي صحة الفم منذ 2011 · معنا منذ 2015", da: "RDH · أخصائي من 2011 · معانا من 2015" } },
};
/** "Dr. Okafor" for dentists, the first name for everyone else. */
export const shortName = (i: I18n, p: Person) => i.t(p.short);
/** One letter or abbreviation per weekday, Sunday first, for the small day marks. */
export const DAY_LETTERS: Tx<string[]> = {
  en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  fr: ["dim", "lun", "mar", "mer", "jeu", "ven", "sam"],
  ar: ["ح", "ن", "ث", "ر", "خ", "ج", "س"],
};

/* ---------- prices with a typical plan ---------- */
/** The "from" price of the treatment itself. */
export const fromNum = (t: Treatment) => t.from;
/** What a patient on a typical PPO plan pays for a price in a cover class, with $50 of deductible left. */
export const ppoYou = (price: number, cover: Cover) => insuranceEstimate(price, cover, "ppo").you;
/** Short text for the schedule's PPO column. */
export function ppoText(i: I18n, t: Treatment) {
  if (t.visit.price === 0) return i.t(FREE);
  if (COVER[t.cover].ppo === 0) return i.t({ en: "Not covered", fr: "Non remboursé", ar: "غير مشمول", da: "ما مغطّيش" });
  const you = ppoYou(t.visit.price, t.cover);
  return you === 0 ? usd(i, 0) : i.t({ en: `About ${usd(i, you)}`, fr: `Environ ${usd(i, you)}`, ar: `نحو ${usd(i, you)}`, da: `تقريبا ${usd(i, you)}` });
}
/** "about $0 with a typical PPO plan", or nothing when the plan does not apply. */
export function ppoWith(i: I18n, t: Treatment) {
  if (t.visit.price === 0 || COVER[t.cover].ppo === 0) return "";
  const p = ppoText(i, t);
  return i.t({ en: `${p.toLowerCase()} with a PPO plan`, fr: `${p.toLowerCase()} avec une assurance PPO`, ar: `${p} مع تأمين PPO`, da: `${p} مع تأمين PPO` });
}

/* ---------- next free times ---------- */
export type NextSlot = { date: string; time: string; person: string };
/** The soonest free start times for a visit across everyone who offers it: at most two from one day, a couple of hours apart. */
export function nextSlots(treatmentId: string, appts: Appt[], today: string, nowMin: number, count = 3, span = 21, onlyDay?: string): NextSlot[] {
  const t = treatmentById(treatmentId);
  if (!t) return [];
  const who = TEAM.filter((p) => p.does.includes(t.id));
  const out: NextSlot[] = [];
  for (let i = 0; i < span && out.length < count; i++) {
    const d = addDays(today, i);
    if (onlyDay && d !== onlyDay) continue;
    const byTime = new Map<string, string>();
    for (const p of who) for (const time of slotsFor(p, d, t.visit.mins, appts, today, nowMin)) if (!byTime.has(time)) byTime.set(time, p.id);
    const times = [...byTime.keys()].sort();
    if (!times.length) continue;
    const picks = onlyDay ? times : [times[0], times.find((x) => toMin(x) >= toMin(times[0]) + 120) ?? times[1]].filter(Boolean);
    for (const time of picks) if (out.length < count) out.push({ date: d, time, person: byTime.get(time)! });
  }
  return out;
}
/** A booking link that lands on the details step with the time already held. */
export const slotHref = (treatmentId: string, s: NextSlot) => `${BASE}/book?treatment=${treatmentId}&person=${s.person}&date=${s.date}&time=${s.time}`;
/** "Today", "Tomorrow" or "Mon, Nov 16". */
export const dayWord = (i: I18n, d: string, today: string) => (d === today ? i.t(TODAY) : d === addDays(today, 1) ? i.t(TOMORROW) : fmt(i, d));
export const TODAY: Tx = { en: "Today", fr: "Aujourd’hui", ar: "اليوم", da: "اليوم" };
export const TOMORROW: Tx = { en: "Tomorrow", fr: "Demain", ar: "غدًا", da: "غدّا" };
/** "30 min" in each language. */
export const mins = (i: I18n, n: number) => i.t({ en: `${n} min`, fr: `${n} min`, ar: `${n} دقيقة`, da: `${n} دقيقة` });

/** Words used across pages (server and client). */
export const C = {
  home: { en: "Home", fr: "Accueil", ar: "الرئيسية", da: "الرئيسية" },
  book: { en: "Book online", fr: "Prendre rendez-vous", ar: "احجز موعدًا", da: "خود موعد" },
  mine: { en: "My appointments", fr: "Mes rendez-vous", ar: "مواعيدي", da: "المواعيد ديالي" },
  emergencyHelp: { en: "Emergency help", fr: "Aide en urgence", ar: "مساعدة طارئة", da: "مساعدة مستعجلة" },
  advice: { en: "Advice", fr: "Conseils", ar: "نصائح", da: "نصايح" },
} satisfies Record<string, Tx>;
