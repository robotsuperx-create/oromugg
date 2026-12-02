/** Landing page words, in English, French, Arabic (MSA) and Moroccan Darija. */
import type { TxObj } from "@orom/saas-kit";

type Full = { en: string; fr: string; ar: string; da: string };
const t = <T extends Record<string, Full>>(x: T) => x;
const f = (en: string, fr: string, ar: string, da: string): Full => ({ en, fr, ar, da });

export const L = t({
  navHow: f("How it works", "Fonctionnement", "كيف يعمل", "كيفاش كيخدم"),
  navHandoff: f("Hand-off", "Relais humain", "التحويل إلى الفريق", "التحويل للفريق"),
  navChannels: f("Channels", "Canaux", "القنوات", "القنوات"),
  navPricing: f("Pricing", "Tarifs", "الأسعار", "الأثمنة"),
  navFaq: f("FAQ", "FAQ", "الأسئلة الشائعة", "الأسئلة"),
  sections: f("Sections", "Sections", "الأقسام", "الأقسام"),
  yourWorkspace: f("Your workspace", "Votre espace", "مساحة عملك", "المساحة ديالك"),

  h1: f("Answers your customers can check.", "Des réponses que vos clients peuvent vérifier.", "إجابات يستطيع عملاؤك التحقق منها.", "أجوبة يقدرو الكليان ديالك يتأكدو منها."),
  lede: f(
    "Supportly answers from your own help articles, highlights the passage behind every sentence and hands the conversation to your team the moment it isn’t sure.",
    "Supportly répond à partir de vos propres articles d’aide, surligne le passage derrière chaque phrase et passe la main à votre équipe dès qu’il a un doute.",
    "يجيب Supportly من مقالات المساعدة الخاصة بك، ويُبرز المقطع الذي تستند إليه كل جملة، ويحوّل المحادثة إلى فريقك في اللحظة التي لا يكون فيها متأكدًا.",
    "Supportly كيجاوب غير من المقالات ديال المساعدة ديالك، كيبيّن المقطع اللي جات منو كل جملة، وكيدوّز المحادثة للفريق ديالك فاللحظة اللي ما يكونش متأكد.",
  ),
  open: f("Open a workspace", "Ouvrir un espace", "افتح مساحة عمل", "حلّ مساحة"),
  continue: f("Continue to your workspace", "Continuer vers votre espace", "تابع إلى مساحة عملك", "كمّل للمساحة ديالك"),
  preparing: f("Preparing your workspace", "Préparation de votre espace", "جارٍ تجهيز مساحة عملك", "كنوجدو المساحة ديالك"),
  createFree: f("Create a free account", "Créer un compte gratuit", "أنشئ حسابًا مجانيًا", "صايب حساب فابور"),
  note: f(
    "No sign-up needed. It opens with Lumen Bikes, a fictional e-bike shop, already set up.",
    "Sans inscription. L’espace s’ouvre avec Lumen Bikes, une boutique de vélos électriques fictive, déjà configurée.",
    "دون تسجيل. تُفتح المساحة مع Lumen Bikes، متجر دراجات كهربائية خيالي، معدًّا مسبقًا.",
    "بلا تسجيل. المساحة كتحل فيها Lumen Bikes، حانوت ديال البيكالات الكهربائية ماشي حقيقي، واجد من قبل.",
  ),

  /* hero widget */
  stage: f("Live preview: ask Lumen Bikes a question", "Aperçu interactif : posez une question à Lumen Bikes", "معاينة تفاعلية: اطرح سؤالًا على Lumen Bikes", "معاينة حية: سوّل Lumen Bikes شي سؤال"),
  botRole: f("AI assistant", "Assistant IA", "مساعد ذكي", "مساعد بالذكاء الاصطناعي"),
  replies: f("Replies in seconds", "Répond en quelques secondes", "يرد خلال ثوانٍ", "كيجاوب فثواني"),
  tryQ: f("Try a question", "Essayez une question", "جرّب سؤالًا", "جرّب شي سؤال"),
  placeholder: f("Ask Lumen Bikes anything…", "Posez votre question à Lumen Bikes…", "اسأل Lumen Bikes عن أي شيء…", "سوّل Lumen Bikes على أي حاجة…"),
  yourQuestion: f("Your question", "Votre question", "سؤالك", "السؤال ديالك"),
  send: f("Send", "Envoyer", "إرسال", "صيفط"),
  searching: f("Searching the help center…", "Recherche dans le centre d’aide…", "يبحث في مركز المساعدة…", "كيقلّب فمركز المساعدة…"),
  thanks: f("Perfect, thanks!", "Parfait, merci !", "ممتاز، شكرًا!", "مزيان، شكرا!"),
  joined: f("Maya from Lumen Bikes joined", "Maya de Lumen Bikes a rejoint la conversation", "انضمّت مايا من Lumen Bikes", "مايا من Lumen Bikes دخلات للمحادثة"),
  handed: f("Handed to the team with the full conversation", "Transmise à l’équipe avec toute la conversation", "حُوّلت إلى الفريق مع المحادثة كاملة", "تدوّزات للفريق مع المحادثة كاملة"),
  lowReply: f(
    "I couldn’t find that in our help center, so I won’t guess. I’m passing you to a teammate, who will see this whole conversation.",
    "Je ne trouve pas cette information dans notre centre d’aide, alors je préfère ne pas deviner. Je vous passe un membre de l’équipe, qui verra toute la conversation.",
    "لم أجد هذا في مركز المساعدة لدينا، لذا لن أخمّن. سأحوّلك إلى أحد أعضاء الفريق، وسيرى المحادثة كاملة.",
    "ما لقيتش هادشي فمركز المساعدة ديالنا، وما بغيتش نخمّن. غادي ندوّزك لواحد من الفريق، وغادي يشوف المحادثة كاملة.",
  ),
  askedReply: f(
    "Of course. I’m passing you to a teammate now; they’ll see everything we said.",
    "Bien sûr. Je vous passe un membre de l’équipe, qui verra tout notre échange.",
    "بالتأكيد. سأحوّلك الآن إلى أحد أعضاء الفريق، وسيطّلع على كل ما قلناه.",
    "واخا. دابا ندوّزك لواحد من الفريق، وغادي يشوف كلشي اللي تقال.",
  ),
  agentHello: f(
    "Hi, Maya here from the Lumen Bikes team. I’ve read the conversation: how can I help?",
    "Bonjour, ici Maya de l’équipe Lumen Bikes. J’ai lu la conversation : comment puis-je vous aider ?",
    "مرحبًا، معك مايا من فريق Lumen Bikes. قرأت المحادثة، كيف يمكنني مساعدتك؟",
    "السلام، معاك مايا من الفريق ديال Lumen Bikes. قريت المحادثة، كيفاش نقدر نعاونك؟",
  ),
  checked: f("What Supportly checked", "Ce que Supportly a vérifié", "ما تحقّق منه Supportly", "شنو اللي تأكد منو Supportly"),
  helpCenter: f("Help center", "Centre d’aide", "مركز المساعدة", "مركز المساعدة"),
  cited: f("Cited", "Citée", "مُستشهد به", "مستعمل"),
  waitingSource: f("The passages behind the answer light up here.", "Les passages qui fondent la réponse s’allument ici.", "تُضاء هنا المقاطع التي بُنيت عليها الإجابة.", "المقاطع اللي بني عليها الجواب كيضويو هنا."),
  noPassage: f(
    "No passage reaches the hand-off level. Nothing is quoted, and a person takes over.",
    "Aucun passage n’atteint le seuil de relais : rien n’est cité, une personne prend le relais.",
    "لا يبلغ أي مقطع حدّ التحويل. لا يُقتبس شيء، ويتولى شخص المحادثة.",
    "حتى مقطع ما وصل لحدّ التحويل. ما كيتقتبس والو، وكيدخل بنادم.",
  ),
  askedPerson: f("The customer asked for a person, so nothing is quoted.", "Le client a demandé une personne : rien n’est cité.", "طلب العميل التحدث إلى شخص، لذا لا يُقتبس شيء.", "الكليان طلب يهضر مع بنادم، إذن ما كيتقتبس والو."),
  searched: f("Passages searched", "Passages consultés", "المقاطع التي بُحث فيها", "المقاطع اللي تقلّبات"),
  dSearching: f("Searching", "Recherche", "يبحث", "كيقلّب"),
  dAnswered: f("Answered from the help center", "Répondu depuis le centre d’aide", "أُجيب من مركز المساعدة", "جاوب من مركز المساعدة"),
  dHanded: f("Handed to a teammate", "Confiée à l’équipe", "حُوّلت إلى أحد الفريق", "تدوّزات لواحد من الفريق"),
  rBelow: f("Below the hand-off level", "Sous le seuil de relais", "أقل من حدّ التحويل", "تحت حدّ التحويل"),
  rAsked: f("Asked for a person", "Demande à parler à quelqu’un", "طلب التحدث مع شخص", "طلب يهضر مع بنادم"),
  idle: f("Pick a question to start", "Choisissez une question pour commencer", "اختر سؤالًا للبدء", "ختار شي سؤال باش تبدا"),
  caption: f(
    "A preview on Lumen Bikes’ help center. In your workspace it answers from your own articles.",
    "Aperçu sur le centre d’aide de Lumen Bikes. Dans votre espace, il répond à partir de vos propres articles.",
    "معاينة على مركز مساعدة Lumen Bikes. في مساحة عملك يجيب من مقالاتك أنت.",
    "معاينة على مركز المساعدة ديال Lumen Bikes. فالمساحة ديالك كيجاوب من المقالات ديالك نتا.",
  ),
  sourceOf: f("Source {n}", "Source {n}", "المصدر {n}", "المصدر {n}"),
  noSource: f("No source needed for this sentence", "Pas de source pour cette phrase", "لا تحتاج هذه الجملة إلى مصدر", "هاد الجملة ما محتاجاش مصدر"),

  /* how it works */
  howTitle: f("From help article to checked answer", "De l’article d’aide à la réponse vérifiée", "من مقال المساعدة إلى إجابة يمكن التحقق منها", "من المقال ديال المساعدة حتى لجواب تقدر تتأكد منو"),
  howSub: f("Three steps on every message. You can watch each one in the app.", "Trois étapes à chaque message, que vous pouvez suivre dans l’application.", "ثلاث خطوات مع كل رسالة، يمكنك متابعتها داخل التطبيق.", "ثلاثة ديال الخطوات مع كل ميساج، وتقدر تتبعهم فالتطبيق."),
  s1: f("Add the help articles you already have", "Ajoutez les articles d’aide que vous avez déjà", "أضف مقالات المساعدة التي لديك", "زيد المقالات ديال المساعدة اللي عندك ديجا"),
  s1b: f(
    "Paste your shipping, returns and product pages. Each one is split into short passages and indexed by meaning.",
    "Collez vos pages livraison, retours et produits. Chacune est découpée en courts passages, indexés par leur sens.",
    "الصق صفحات الشحن والإرجاع والمنتجات. تُقسَّم كل صفحة إلى مقاطع قصيرة تُفهرس حسب المعنى.",
    "لصق الصفحات ديال التوصيل والرجوع والمنتوجات. كل صفحة كتقطّع لمقاطع صغار وكتفهرس على حساب المعنى.",
  ),
  s2: f("Every sentence points to its passage", "Chaque phrase renvoie à son passage", "كل جملة تشير إلى مقطعها", "كل جملة كتورّي المقطع ديالها"),
  s2b: f(
    "The reply is written only from the passages that match, and each claim links back to where it came from.",
    "La réponse est rédigée uniquement à partir des passages correspondants, et chaque affirmation renvoie à sa source.",
    "تُكتب الإجابة من المقاطع المطابقة فقط، وكل معلومة تحيل إلى مصدرها.",
    "الجواب كيتكتب غير من المقاطع اللي متطابقين، وكل معلومة كترجع للبلاصة اللي جات منها.",
  ),
  s3: f("Unsure? A person takes over", "Un doute ? Une personne prend le relais", "غير متأكد؟ يتولى شخص المحادثة", "ما متأكدش؟ كيدخل بنادم"),
  s3b: f(
    "Below your confidence level, the conversation lands in the team inbox with a suggested reply and its source.",
    "Sous votre seuil de confiance, la conversation arrive dans la boîte de l’équipe avec une suggestion de réponse et sa source.",
    "تحت مستوى الثقة الذي تحدده، تصل المحادثة إلى صندوق وارد الفريق مع رد مقترح ومصدره.",
    "تحت مستوى الثقة اللي حددتي، المحادثة كتوصل للبواط ديال الفريق مع جواب مقترح والمصدر ديالو.",
  ),
  step: f("Step {n}", "Étape {n}", "الخطوة {n}", "الخطوة {n}"),
  indexed: f("Indexed", "Indexé", "مفهرس", "مفهرس"),
  indexing: f("Indexing", "Indexation", "قيد الفهرسة", "كيتفهرس"),
  newArticle: f("Warranty for commuters", "Garantie pour les trajets quotidiens", "الضمان لمستخدمي التنقل اليومي", "الضمانة ديال اللي كيتنقلو كل نهار"),
  lukas: f("My display shows error E07 after the update.", "Mon écran affiche l’erreur E07 depuis la mise à jour.", "تظهر على شاشتي رسالة الخطأ E07 بعد التحديث.", "الإكران ديالي كيطلع فيه الخطأ E07 من بعد التحديث."),
  suggested: f("Suggested reply", "Réponse suggérée", "رد مقترح", "جواب مقترح"),
  lukasDraft: f(
    "The motor, battery and display are covered for 2 years. Send us a photo of the error and we’ll ship the part for free.",
    "Le moteur, la batterie et l’écran sont garantis 2 ans. Envoyez-nous une photo de l’erreur et nous expédierons la pièce gratuitement.",
    "المحرك والبطارية والشاشة مشمولة بالضمان لمدة سنتين. أرسل لنا صورة للخطأ وسنشحن القطعة مجانًا.",
    "الموتور والباطري والإكران عندهم ضمانة ديال عامين. صيفط لينا تصويرة ديال الخطأ ونصيفطو ليك القطعة فابور.",
  ),
  useDraft: f("Use draft", "Utiliser", "استخدم المسودة", "خدم بالمسودة"),
  fromArticle: f("from {title}", "d’après {title}", "من «{title}»", "من «{title}»"),
  waitingFor: f("waiting {n} min", "en attente depuis {n} min", "ينتظر منذ {n} د", "كيتسنى هادي {n} د"),

  /* hand-off rules */
  hoTitle: f("You decide when it steps aside.", "Vous décidez quand il passe la main.", "أنت تقرر متى يتنحّى.", "نتا اللي كتقرر إمتى يدوّز للفريق."),
  hoSub: f(
    "Four rules decide when the assistant answers and when a person does. They run on every message.",
    "Quatre règles décident quand l’assistant répond et quand c’est une personne. Elles s’appliquent à chaque message.",
    "أربع قواعد تحدد متى يجيب المساعد ومتى يجيب شخص. تُطبَّق على كل رسالة.",
    "ربعة ديال القواعد كيقرّرو إمتى يجاوب المساعد وإمتى يجاوب بنادم. كيتطبّقو على كل ميساج.",
  ),
  r1: f("Below your confidence level", "Sous votre seuil de confiance", "تحت مستوى الثقة الذي تحدده", "تحت مستوى الثقة ديالك"),
  r1b: f("Pick the match it needs before it answers. Below that, the question goes to your team.", "Choisissez la correspondance exigée avant qu’il réponde. En dessous, la question part à l’équipe.", "اختر نسبة التطابق المطلوبة قبل أن يجيب. وما دونها يذهب السؤال إلى فريقك.", "ختار شحال خاص من تطابق قبل ما يجاوب. تحت منها، السؤال كيمشي للفريق ديالك."),
  r2: f("When a customer asks for a person", "Quand un client demande une personne", "عندما يطلب العميل التحدث إلى شخص", "ملي الكليان يطلب يهضر مع بنادم"),
  r2b: f("“Can I talk to someone?” always reaches a teammate.", "« Je peux parler à quelqu’un ? » arrive toujours à un membre de l’équipe.", "«هل يمكنني التحدث مع أحد؟» تصل دائمًا إلى أحد أعضاء الفريق.", "«واش نقدر نهضر مع شي حد؟» ديما كتوصل لواحد من الفريق."),
  r3: f("While a teammate is in the conversation", "Tant qu’un membre de l’équipe est dans la conversation", "ما دام أحد أعضاء الفريق في المحادثة", "ما دام واحد من الفريق داخل فالمحادثة"),
  r3b: f("The assistant stays quiet until someone hands it back.", "L’assistant se tait jusqu’à ce qu’on lui rende la main.", "يبقى المساعد صامتًا حتى يُعيد إليه أحدٌ المحادثة.", "المساعد كيسكت حتى شي حد يرجّعها ليه."),
  r4: f("When the month’s AI answers run out", "Quand les réponses IA du mois sont épuisées", "عند نفاد إجابات الذكاء الاصطناعي لهذا الشهر", "ملي تسالي الأجوبة ديال الذكاء الاصطناعي ديال الشهر"),
  r4b: f("New questions go to the team instead. Nothing is cut off.", "Les nouvelles questions vont à l’équipe. Rien n’est coupé.", "تذهب الأسئلة الجديدة إلى الفريق بدلًا من ذلك. لا ينقطع شيء.", "الأسئلة الجداد كيمشيو للفريق. حتى حاجة ما كتقطع."),
  tAnswers: f("Answers", "Répond", "يجيب", "كيجاوب"),
  tTeam: f("To the team", "À l’équipe", "إلى الفريق", "للفريق"),
  tSummary: f("{a} of {n} answered by the AI, {b} go to your team", "{a} sur {n} répondues par l’IA, {b} vont à l’équipe", "{a} من {n} يجيب عنها الذكاء الاصطناعي، و{b} تذهب إلى فريقك", "{a} من {n} كيجاوب عليهم الذكاء الاصطناعي، و{b} كيمشيو للفريق ديالك"),
  tHint: f("Drag to see which questions it answers.", "Faites glisser pour voir quelles questions il traite.", "اسحب لترى الأسئلة التي يجيب عنها.", "جرّ باش تشوف شمن أسئلة كيجاوب عليهم."),
  tMatch: f("Match", "Correspondance", "التطابق", "التطابق"),

  /* channels */
  chTitle: f("Your customers write where they already are.", "Vos clients écrivent là où ils sont déjà.", "يكتب عملاؤك من حيث هم أصلًا.", "الكليان ديالك كيكتبو من البلاصة اللي فيها ديجا."),
  chSub: f("Every channel lands in one inbox, with the same rules and the same sources.", "Chaque canal arrive dans une seule boîte, avec les mêmes règles et les mêmes sources.", "كل قناة تصل إلى صندوق وارد واحد، بالقواعد نفسها والمصادر نفسها.", "كل قناة كتوصل لبواط واحد، بنفس القواعد ونفس المصادر."),
  chWeb: f("Website chat", "Chat du site", "دردشة الموقع", "الشات ديال السيت"),
  chWebB: f("A small chat window on your store, in your colors, with your greeting.", "Une petite fenêtre de chat sur votre boutique, à vos couleurs, avec votre message d’accueil.", "نافذة دردشة صغيرة على متجرك، بألوانك وبرسالة الترحيب الخاصة بك.", "فنيترة ديال الشات صغيرة فالحانوت ديالك، بالألوان ديالك وبالترحيب ديالك."),
  chWebP: f("Every plan", "Toutes les offres", "كل الخطط", "كاع الباقات"),
  chMail: f("Email", "E-mail", "البريد الإلكتروني", "الإيميل"),
  chMailB: f("Questions sent to your support address get the same checked answers.", "Les questions envoyées à votre adresse de support reçoivent les mêmes réponses vérifiées.", "الأسئلة المرسلة إلى عنوان الدعم تحصل على الإجابات الموثّقة نفسها.", "الأسئلة اللي كتوصل لإيميل الدعم كياخدو نفس الأجوبة اللي تقدر تتأكد منها."),
  chMailP: f("Growth and Scale", "Growth et Scale", "Growth وScale", "Growth و Scale"),
  chWa: f("WhatsApp", "WhatsApp", "واتساب", "واتساب"),
  chWaB: f("Answers in the app your customers open most, with hand-off to your team.", "Des réponses dans l’application que vos clients ouvrent le plus, avec relais vers l’équipe.", "إجابات داخل التطبيق الذي يفتحه عملاؤك أكثر من غيره، مع التحويل إلى فريقك.", "أجوبة فالتطبيق اللي كيحلو الكليان ديالك بزاف، مع التحويل للفريق ديالك."),
  chWaP: f("Planned", "Prévu", "قيد التخطيط", "جاي من بعد"),
  oneInbox: f("One inbox", "Une seule boîte", "صندوق وارد واحد", "بواط واحد"),

  /* pricing, faq, band */
  prTitle: f("Plans that grow with your inbox.", "Des offres qui suivent votre boîte de réception.", "خطط تكبر مع صندوق الوارد لديك.", "باقات كيكبرو مع البواط ديالك."),
  prSub: f("Start free. Upgrade when the assistant answers more than you can read.", "Commencez gratuitement. Passez à l’offre supérieure quand l’assistant répond plus que vous ne pouvez lire.", "ابدأ مجانًا، وانتقل إلى خطة أعلى عندما يجيب المساعد أكثر مما يمكنك قراءته.", "بدا فابور. طلع لباقة كبر ملي المساعد يولّي كيجاوب كثر من داكشي اللي تقدر تقرا."),
  prCta: f("Create your workspace", "Créer votre espace", "أنشئ مساحة عملك", "صايب المساحة ديالك"),
  prNote: f(
    "Example pricing: there is no billing, and new workspaces start on Starter. The workspace you open from this page includes everything in Growth.",
    "Tarifs d’exemple : il n’y a pas de facturation, et les nouveaux espaces démarrent sur Starter. L’espace ouvert depuis cette page inclut tout Growth.",
    "أسعار على سبيل المثال: لا يوجد دفع، وتبدأ مساحات العمل الجديدة بخطة Starter. المساحة التي تفتحها من هذه الصفحة تتضمن كل ما في Growth.",
    "أثمنة غير مثال: ما كاين حتى خلاص، والمساحات الجداد كيبداو ب Starter. المساحة اللي كتحل من هاد الصفحة فيها كلشي ديال Growth.",
  ),
  faqTitle: f("Questions, answered.", "Vos questions, nos réponses.", "أسئلتك، مع إجاباتها.", "الأسئلة ديالك، بالأجوبة ديالها."),
  faqSub: f("And every answer here, like in the product, says where it comes from.", "Et chaque réponse ici, comme dans le produit, dit d’où elle vient.", "وكل إجابة هنا، كما في المنتج، تقول من أين جاءت.", "وكل جواب هنا، بحال فالمنتوج، كيقول منين جا."),
  bandTitle: f("Ask it something your customers ask.", "Posez-lui une question de vos clients.", "اطرح عليه سؤالًا يطرحه عملاؤك.", "سوّلو شي سؤال كيسوّلوه الكليان ديالك."),
  bandSub: f("It takes about a minute. Nothing to install.", "Il faut environ une minute. Rien à installer.", "يستغرق الأمر دقيقة تقريبًا، ولا شيء لتثبيته.", "كتاخد شي دقيقة. والو باش تنصّب."),
  tagline: f(
    "AI customer support that answers from your own help articles and shows the source of every reply.",
    "Un support client IA qui répond à partir de vos articles d’aide et montre la source de chaque réponse.",
    "دعم عملاء بالذكاء الاصطناعي يجيب من مقالات المساعدة الخاصة بك ويُظهر مصدر كل رد.",
    "دعم الكليان بالذكاء الاصطناعي، كيجاوب من المقالات ديال المساعدة ديالك وكيورّي المصدر ديال كل جواب.",
  ),
});

export const FAQ: { q: Full; a: Full }[] = [
  {
    q: f("Where do the answers come from?", "D’où viennent les réponses ?", "من أين تأتي الإجابات؟", "منين كيجيو الأجوبة؟"),
    a: f(
      "Only from the help articles you add. Each question is matched by meaning against your articles, and every sentence of the reply links the passage it came from. If nothing matches well enough, it does not guess.",
      "Uniquement des articles d’aide que vous ajoutez. Chaque question est comparée par le sens à vos articles, et chaque phrase de la réponse renvoie au passage dont elle vient. Si rien ne correspond assez, il ne devine pas.",
      "من مقالات المساعدة التي تضيفها فقط. يُطابَق كل سؤال مع مقالاتك حسب المعنى، وتشير كل جملة في الرد إلى المقطع الذي جاءت منه. وإذا لم يتطابق شيء بما يكفي، فلا يخمّن.",
      "غير من المقالات ديال المساعدة اللي كتزيد نتا. كل سؤال كيتقارن بالمعنى مع المقالات ديالك، وكل جملة فالجواب كتورّي المقطع اللي جات منو. إلا ما تطابق حتى شي حاجة مزيان، ما كيخمّنش.",
    ),
  },
  {
    q: f("What happens when it is not sure?", "Que se passe-t-il quand il n’est pas sûr ?", "ماذا يحدث عندما لا يكون متأكدًا؟", "شنو كيوقع ملي ما يكونش متأكد؟"),
    a: f(
      "Below the confidence level you choose, the conversation moves to your team’s inbox with the full history and a suggested reply quoted from your articles. The assistant stays quiet until a teammate hands it back.",
      "Sous le seuil de confiance que vous choisissez, la conversation passe dans la boîte de l’équipe avec tout l’historique et une suggestion de réponse tirée de vos articles. L’assistant se tait jusqu’à ce qu’un membre de l’équipe lui rende la main.",
      "تحت مستوى الثقة الذي تختاره، تنتقل المحادثة إلى صندوق وارد فريقك مع سجلها الكامل ورد مقترح مقتبس من مقالاتك. ويبقى المساعد صامتًا حتى يعيدها إليه أحد أعضاء الفريق.",
      "تحت مستوى الثقة اللي ختاريتي، المحادثة كتمشي للبواط ديال الفريق ديالك بالتاريخ ديالها كامل وجواب مقترح مقتبس من المقالات ديالك. والمساعد كيسكت حتى يرجّعها ليه واحد من الفريق.",
    ),
  },
  {
    q: f("Which AI writes the replies?", "Quelle IA rédige les réponses ?", "أي ذكاء اصطناعي يكتب الردود؟", "شمن ذكاء اصطناعي اللي كيكتب الأجوبة؟"),
    a: f(
      "When AI replies are switched on, Anthropic’s Claude writes a short answer from the matching passages only. Without it, Supportly quotes the most relevant sentences of your article word for word.",
      "Quand les réponses IA sont activées, Claude d’Anthropic rédige une réponse courte à partir des seuls passages correspondants. Sinon, Supportly cite mot pour mot les phrases les plus pertinentes de votre article.",
      "عند تفعيل ردود الذكاء الاصطناعي، يكتب Claude من Anthropic إجابة قصيرة من المقاطع المطابقة وحدها. ومن دونه، يقتبس Supportly أنسب الجمل من مقالك حرفيًا.",
      "ملي كتكون الأجوبة بالذكاء الاصطناعي مشعولة، Claude ديال Anthropic كيكتب جواب قصير غير من المقاطع اللي متطابقين. وبلا بيه، Supportly كينقل الجمل اللي مناسبين كثر من المقال ديالك كلمة بكلمة.",
    ),
  },
  {
    q: f("Can I try it on my own content?", "Puis-je l’essayer sur mon propre contenu ?", "هل يمكنني تجربته على محتواي الخاص؟", "واش نقدر نجرّبو على المحتوى ديالي؟"),
    a: f(
      "Yes. Open a workspace, add an article in Knowledge, then ask about it in Try the assistant. Your workspace is private and is deleted after 24 hours unless you keep it.",
      "Oui. Ouvrez un espace, ajoutez un article dans Base de connaissances, puis posez une question à son sujet dans Tester l’assistant. Votre espace est privé et supprimé au bout de 24 heures, sauf si vous le conservez.",
      "نعم. افتح مساحة عمل، وأضف مقالًا في قاعدة المعرفة، ثم اسأل عنه في «جرّب المساعد». مساحتك خاصة وتُحذف بعد 24 ساعة ما لم تحتفظ بها.",
      "إيه. حلّ مساحة، زيد مقال ف قاعدة المعرفة، ومن بعد سوّل عليه ف «جرّب المساعد». المساحة ديالك خاصة بيك وكتتمسح من بعد 24 ساعة إلا ما خلّيتيهاش.",
    ),
  },
  {
    q: f("Do I need to sign up?", "Faut-il s’inscrire ?", "هل أحتاج إلى التسجيل؟", "واش خاصني نتسجّل؟"),
    a: f(
      "No. The button at the top opens a private workspace straight away, with Lumen Bikes, a fictional e-bike shop, already set up. You can keep it later by choosing an email and a password.",
      "Non. Le bouton en haut de page ouvre tout de suite un espace privé, avec Lumen Bikes, une boutique de vélos électriques fictive, déjà configurée. Vous pourrez le garder ensuite en choisissant un e-mail et un mot de passe.",
      "لا. يفتح الزر في أعلى الصفحة مساحة عمل خاصة فورًا، مع Lumen Bikes، متجر دراجات كهربائية خيالي، معدًّا مسبقًا. ويمكنك الاحتفاظ بها لاحقًا باختيار بريد إلكتروني وكلمة مرور.",
      "لا. البوطونة اللي الفوق كتحل ليك مساحة خاصة دغيا، فيها Lumen Bikes، حانوت ديال البيكالات الكهربائية ماشي حقيقي، واجد. ومن بعد تقدر تخلّيها إلا ختاريتي إيميل وكلمة السر.",
    ),
  },
  {
    q: f("Can my whole team use the inbox?", "Toute mon équipe peut-elle utiliser la boîte de réception ?", "هل يمكن لفريقي كله استخدام صندوق الوارد؟", "واش الفريق ديالي كامل يقدر يخدم بالبواط؟"),
    a: f(
      "Yes. Hand-offs land in a shared inbox where any teammate can reply with saved replies, resolve the conversation or hand it back to the assistant.",
      "Oui. Les relais arrivent dans une boîte partagée où chaque membre peut répondre avec des réponses enregistrées, résoudre la conversation ou la rendre à l’assistant.",
      "نعم. تصل المحادثات المحوّلة إلى صندوق وارد مشترك، حيث يمكن لأي عضو أن يرد بردود محفوظة، أو يحلّ المحادثة، أو يعيدها إلى المساعد.",
      "إيه. المحادثات اللي تدوّزات كيوصلو لبواط مشترك، وأي واحد من الفريق يقدر يجاوب بالأجوبة المحفوظة، يحلّ المحادثة، ولا يرجّعها للمساعد.",
    ),
  },
];

/* ------------------------------------------------------------------ hero scenarios */
export type Scenario = {
  id: string;
  q: Full;
  article?: { title: Full; passages: Full[] };
  /** Reply sentences; `ref` is the 1-based passage it came from, or null for courtesy sentences. */
  answer?: { text: Full; ref: number | null }[];
  confidence: number;
  retrieval: { title: Full; score: number }[];
  handoff?: "low" | "asked";
  agent?: Full;
  /** Words (any language) that send a typed question to this scenario. */
  keys: string[];
};

const T_SHIP = f("Shipping & delivery", "Livraison et expédition", "الشحن والتوصيل", "الشحن والتوصيل");
const T_BATT = f("Battery, charging & range", "Batterie, recharge et autonomie", "البطارية والشحن والمدى", "الباطري والشارج والمسافة");
const T_ORDER = f("Order tracking & changes", "Suivi et modification de commande", "تتبع الطلبات وتعديلها", "تتبع الكوموند والتبديلات");
const T_RET = f("Returns, refunds & warranty", "Retours, remboursements et garantie", "الإرجاع والاسترداد والضمان", "الرجوع والتعويض والضمانة");
const T_SIZE = f("Sizing & models", "Tailles et modèles", "المقاسات والطرازات", "القياسات والموديلات");
const T_PAY = f("Payments & financing", "Paiement et financement", "الدفع والتمويل", "الخلاص والتمويل");
export const ARTICLE_TITLES = { ship: T_SHIP, batt: T_BATT, order: T_ORDER, ret: T_RET, size: T_SIZE, pay: T_PAY };

export const SCENARIOS: Scenario[] = [
  {
    id: "ship",
    q: f("Do you ship to the UK, and how long does it take?", "Livrez-vous au Royaume-Uni, et en combien de temps ?", "هل تشحنون إلى المملكة المتحدة، وكم يستغرق ذلك؟", "واش كتوصّلو لبريطانيا، وشحال كياخد؟"),
    article: {
      title: T_SHIP,
      passages: [
        f("We ship to the United States, Canada, the United Kingdom and every EU country.", "Nous livrons aux États-Unis, au Canada, au Royaume-Uni et dans tous les pays de l’UE.", "نشحن إلى الولايات المتحدة وكندا والمملكة المتحدة وجميع دول الاتحاد الأوروبي.", "كنوصّلو لميريكان، كندا، بريطانيا وكاع الدول ديال الاتحاد الأوروبي."),
        f("Delivery times: United States and Canada 3 to 6 business days. United Kingdom and EU 4 to 8 business days.", "Délais : États-Unis et Canada 3 à 6 jours ouvrés. Royaume-Uni et UE 4 à 8 jours ouvrés.", "مدة التوصيل: الولايات المتحدة وكندا من 3 إلى 6 أيام عمل. المملكة المتحدة والاتحاد الأوروبي من 4 إلى 8 أيام عمل.", "مدة التوصيل: ميريكان وكندا من 3 حتى ل 6 أيام ديال الخدمة. بريطانيا وأوروبا من 4 حتى ل 8 أيام ديال الخدمة."),
        f("Customs and import duties for UK and EU deliveries are already included in the price you pay at checkout.", "Les droits de douane pour le Royaume-Uni et l’UE sont déjà inclus dans le prix payé à la commande.", "الرسوم الجمركية لشحنات المملكة المتحدة والاتحاد الأوروبي مشمولة مسبقًا في السعر الذي تدفعه عند الطلب.", "الديوانة ديال بريطانيا وأوروبا داخلة ديجا فالثمن اللي كتخلّص ملي كتكوموندي."),
      ],
    },
    answer: [
      { text: f("Yes, we ship to the United Kingdom.", "Oui, nous livrons au Royaume-Uni.", "نعم، نشحن إلى المملكة المتحدة.", "إيه، كنوصّلو لبريطانيا."), ref: 1 },
      { text: f("Delivery takes 4 to 8 business days.", "La livraison prend 4 à 8 jours ouvrés.", "يستغرق التوصيل من 4 إلى 8 أيام عمل.", "التوصيل كياخد من 4 حتى ل 8 أيام ديال الخدمة."), ref: 2 },
      { text: f("Customs duties are already included at checkout, so there is nothing extra to pay on delivery.", "Les droits de douane sont déjà inclus à la commande : rien de plus à payer à la livraison.", "الرسوم الجمركية مشمولة عند الدفع، فلا شيء إضافي تدفعه عند الاستلام.", "الديوانة داخلة ديجا فالثمن، يعني ما غاتخلّص والو زايد ملي توصلك."), ref: 3 },
    ],
    confidence: 0.94,
    retrieval: [{ title: T_SHIP, score: 0.94 }, { title: T_RET, score: 0.71 }, { title: T_ORDER, score: 0.66 }],
    keys: ["ship", "deliver", "uk", "united kingdom", "britain", "how long", "livr", "royaume", "délai", "شحن", "توصيل", "بريطانيا", "المملكة", "كتوصّلو", "توصّلو", "شحال"],
  },
  {
    id: "battery",
    q: f("Can I take the battery on a plane?", "Puis-je prendre la batterie en avion ?", "هل يمكنني أخذ البطارية في الطائرة؟", "واش نقدر نهز الباطري معايا فالطيارة؟"),
    article: {
      title: T_BATT,
      passages: [
        f("The 500 Wh battery charges from empty to full in about 4.5 hours with the included charger.", "La batterie de 500 Wh se recharge entièrement en 4 h 30 environ avec le chargeur fourni.", "تُشحن البطارية بسعة 500 واط ساعة بالكامل في نحو 4.5 ساعات بالشاحن المرفق.", "الباطري ديال 500 Wh كتعمّر كاملة فشي 4 سوايع ونص بالشارجور اللي جاي معاها."),
        f("Airlines do not allow e-bike batteries above 160 Wh in the cabin or in checked luggage.", "Les compagnies aériennes n’acceptent pas les batteries de vélo de plus de 160 Wh, ni en cabine ni en soute.", "لا تسمح شركات الطيران ببطاريات الدراجات الكهربائية التي تزيد عن 160 واط ساعة في المقصورة ولا في الأمتعة المسجّلة.", "شركات الطيران ما كيقبلوش الباطريات ديال البيكالات اللي فوق 160 Wh، لا فالكابين لا فالباگاج."),
        f("For long trips, store the battery indoors between 10 and 20 °C at 50 to 70% charge.", "Pour un long voyage, rangez la batterie à l’intérieur entre 10 et 20 °C, chargée entre 50 et 70 %.", "عند السفر الطويل، احفظ البطارية في الداخل بين 10 و20 درجة مئوية بشحن بين 50 و70%.", "إلا غادي تسافر بزاف، خلّي الباطري فالداخل بين 10 و 20 درجة، مشارجية بين 50 و 70%."),
      ],
    },
    answer: [
      { text: f("No, it can’t fly with you: airlines don’t allow e-bike batteries above 160 Wh, in the cabin or in checked luggage.", "Non, elle ne peut pas voyager avec vous : les compagnies n’acceptent pas les batteries de plus de 160 Wh, ni en cabine ni en soute.", "لا، لا يمكنها السفر معك: لا تسمح شركات الطيران بالبطاريات التي تزيد عن 160 واط ساعة، لا في المقصورة ولا في الأمتعة المسجّلة.", "لا، ما تقدرش تطير معاك: شركات الطيران ما كيقبلوش الباطريات اللي فوق 160 Wh، لا فالكابين لا فالباگاج."), ref: 2 },
      { text: f("Lumen batteries are 500 Wh.", "Les batteries Lumen font 500 Wh.", "بطاريات Lumen بسعة 500 واط ساعة.", "الباطريات ديال Lumen فيهم 500 Wh."), ref: 1 },
    ],
    confidence: 0.91,
    retrieval: [{ title: T_BATT, score: 0.91 }, { title: T_SHIP, score: 0.68 }, { title: T_SIZE, score: 0.55 }],
    keys: ["battery", "plane", "fly", "flight", "airline", "batterie", "avion", "vol", "بطارية", "البطارية", "طائرة", "الطائرة", "الباطري", "الطيارة", "طيارة"],
  },
  {
    id: "damaged",
    q: f("My bike arrived with a bent fender. What now?", "Mon vélo est arrivé avec un garde-boue tordu. Que faire ?", "وصلت دراجتي وواقي الطين فيها معوجّ. ماذا أفعل؟", "البيكالة وصلاتني والگارد-بو ديالها معووج. شنو ندير؟"),
    article: {
      title: T_ORDER,
      passages: [
        f("You can change or cancel your order for free until it ships.", "Vous pouvez modifier ou annuler votre commande gratuitement tant qu’elle n’est pas expédiée.", "يمكنك تعديل طلبك أو إلغاؤه مجانًا ما دام لم يُشحن بعد.", "تقدر تبدّل ولا تلغي الكوموند فابور ما دام ما خرجاتش."),
        f("If your order arrived damaged, take photos of the box and the damage within 48 hours of delivery and send them to us.", "Si votre commande est arrivée abîmée, photographiez le carton et les dégâts dans les 48 heures suivant la livraison et envoyez-nous les photos.", "إذا وصل طلبك تالفًا، فالتقط صورًا للعلبة وللضرر خلال 48 ساعة من التسليم وأرسلها إلينا.", "إلا وصلاتك الكوموند مهرّسة، صوّر الكارطونة والضرر فـ 48 ساعة من نهار التوصيل وصيفطهم لينا."),
        f("We ship replacement parts or a new bike at no cost.", "Nous envoyons gratuitement les pièces de rechange ou un vélo neuf.", "نشحن قطع الغيار أو دراجة جديدة دون أي تكلفة.", "كنصيفطو القطع ولا بيكالة جديدة فابور."),
      ],
    },
    answer: [
      { text: f("Sorry about that!", "Désolé pour ce désagrément !", "نأسف لذلك!", "سمح لينا على هادشي!"), ref: null },
      { text: f("Please send us photos of the box and the fender within 48 hours of delivery.", "Envoyez-nous des photos du carton et du garde-boue dans les 48 heures suivant la livraison.", "أرسل لنا صورًا للعلبة وواقي الطين خلال 48 ساعة من التسليم.", "صيفط لينا تصاور ديال الكارطونة والگارد-بو فـ 48 ساعة من نهار التوصيل."), ref: 2 },
      { text: f("We’ll ship a replacement part at no cost.", "Nous vous enverrons la pièce de rechange gratuitement.", "سنشحن لك قطعة بديلة دون أي تكلفة.", "غادي نصيفطو ليك قطعة جديدة فابور."), ref: 3 },
    ],
    confidence: 0.88,
    retrieval: [{ title: T_ORDER, score: 0.88 }, { title: T_RET, score: 0.81 }, { title: T_SHIP, score: 0.64 }],
    keys: ["damage", "broken", "bent", "fender", "arrived", "dent", "abîm", "cass", "tordu", "garde-boue", "تالف", "معوج", "مكسور", "مهرّس", "مهرس", "معووج", "وصلات"],
  },
  {
    id: "discount",
    q: f("Can I get a discount if I buy two bikes?", "Ai-je droit à une remise si j’achète deux vélos ?", "هل أحصل على خصم إذا اشتريت دراجتين؟", "واش كاين شي تخفيض إلا شريت جوج بيكالات؟"),
    confidence: 0.58,
    retrieval: [{ title: T_PAY, score: 0.58 }, { title: T_SIZE, score: 0.52 }, { title: T_SHIP, score: 0.47 }],
    handoff: "low",
    agent: f(
      "Hi! Yes: you get 10% off the second bike. I’ve just sent the code to your email.",
      "Bonjour ! Oui : 10 % de remise sur le deuxième vélo. Je viens de vous envoyer le code par e-mail.",
      "مرحبًا! نعم، تحصل على خصم 10% على الدراجة الثانية. أرسلت لك الرمز للتو عبر البريد الإلكتروني.",
      "السلام! إيه، كاين 10% ديال التخفيض على البيكالة الثانية. صيفطت ليك الكود دابا فالإيميل.",
    ),
    keys: ["discount", "two bikes", "promo", "coupon", "remise", "réduction", "خصم", "تخفيض", "جوج"],
  },
];

/** Typed questions that ask for a person go straight to the team. */
export const PERSON = /\b(human|person|someone|agent|representative|humain|quelqu|conseiller)\b|شخص|إنسان|موظف|بنادم|شي حد|واحد من الفريق/i;

/** The slider demo in the hand-off section: realistic questions and the match each one gets. */
export const THRESHOLD_QS: { q: Full; score: number }[] = [
  { q: f("How long does delivery to Canada take?", "Combien de temps pour une livraison au Canada ?", "كم يستغرق التوصيل إلى كندا؟", "شحال كياخد التوصيل لكندا؟"), score: 0.93 },
  { q: f("What’s the warranty on the motor?", "Quelle est la garantie du moteur ?", "ما مدة الضمان على المحرك؟", "شحال الضمانة ديال الموتور؟"), score: 0.9 },
  { q: f("Can I pay in instalments?", "Puis-je payer en plusieurs fois ?", "هل يمكنني الدفع بالتقسيط؟", "واش نقدر نخلّص بالتقسيط؟"), score: 0.86 },
  { q: f("Which City size fits 160 cm?", "Quelle taille de City pour 1,60 m ?", "أي مقاس من City يناسب طول 160 سم؟", "شمن قياس ديال City مزيان ل 160 سم؟"), score: 0.82 },
  { q: f("My display shows error E07.", "Mon écran affiche l’erreur E07.", "تظهر على شاشتي رسالة الخطأ E07.", "الإكران ديالي كيبان فيه E07."), score: 0.74 },
  { q: f("Do you sell skateboards?", "Vendez-vous des skateboards ?", "هل تبيعون ألواح التزلج؟", "واش كتبيعو السكيت؟"), score: 0.61 },
];

export type { TxObj };
