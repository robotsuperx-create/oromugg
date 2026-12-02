import type { Locale } from "./config";

/**
 * Strings for the studio (ad campaigns) section. Placeholders: {n} a number, {i} a position, {brand} a brand name.
 * Kept serialisable: the gallery is a client component.
 */
export type StudioDict = {
  nav: string;
  eyebrow: string;
  title: string;
  lead: string;
  counts: [string, string][];
  filterLabel: string;
  all: string;
  example: string;
  site: string;
  reel: string;
  film: string;
  playFilm: string;
  secs: string;
  play: string;
  open: string;
  campaign: string;
  back: string;
  more: string;
  close: string;
  prev: string;
  next: string;
  tapSound: string;
  ads: {
    eyebrow: string;
    title: string;
    lead: string;
    steps: [string, string][];
    giveTitle: string;
    give: string[];
    getTitle: string;
    get: string[];
    honest: string;
    priceLabel: string;
    price: string;
    priceNote: string;
    cta: string;
  };
};

export const STUDIO_T: Record<Locale, StudioDict> = {
  en: {
    nav: "Studio",
    eyebrow: "The studio",
    title: "The studio that shows the work",
    lead: "Campaign images and short-form video at film quality, made with AI generation in Higgsfield and directed by hand, shot by shot. Six brands, each with ten stills, two product reels and a 30-second story film. The brands are invented examples: the products and campaigns exist only to show the work.",
    counts: [["6", "example brands"], ["58", "campaign stills"], ["18", "reels and story films"]],
    filterLabel: "Filter by brand",
    all: "All brands",
    example: "Example project",
    site: "Visit the example site",
    reel: "Reel",
    film: "Story film",
    playFilm: "Play the story film with sound",
    secs: "{n} s",
    play: "Play the {n}-second reel with sound",
    open: "Open image {i} of {n}",
    campaign: "{brand} campaign",
    back: "Earlier frames",
    more: "More frames",
    close: "Close",
    prev: "Previous",
    next: "Next",
    tapSound: "Tap for sound",
    ads: {
      eyebrow: "Paid social",
      title: "How the ads service works",
      lead: "For clients who want more than the creative: I plan the campaign, make the images and reels, launch them on the platforms where your customers are and manage the budget every week.",
      steps: [
        ["Brief", "Your product, your customer, the offer and the goal of the campaign. One call and a written brief, approved before anything is made."],
        ["Strategy and audiences", "Which platforms, which audiences, which messages to test against each other, and how the budget is split between them."],
        ["Creative production", "Images and vertical video in every format the platforms ask for, generated with AI and directed by hand until every frame is right. You approve them before launch."],
        ["Launch", "Campaigns built in your own ad accounts on Meta, Instagram, TikTok and Google, with conversion tracking checked before any money is spent."],
        ["Testing and budget pacing", "Creatives and audiences tested against each other; spend moves toward what works, paced so the budget lasts the whole month."],
        ["Weekly reporting", "Every week: what was spent, what it brought as your ad accounts report it, and what changes next week. A short call whenever you want one."],
      ],
      giveTitle: "What you give",
      give: [
        "Your product, brand files and any photos you already have",
        "Access to your ad accounts, or help opening them",
        "The goal and a monthly ad budget, paid by you directly to the platforms",
        "Quick approvals on the brief and the creatives",
      ],
      getTitle: "What you get",
      get: [
        "Images and reels sized for feed, stories and reels",
        "Campaigns set up in accounts that you own",
        "A report every week and the plan for the next one",
        "Every file and setting: nothing is locked to me",
      ],
      honest: "The six brands above are invented. Their campaigns never ran, so there are no results to show and none are claimed. On a real campaign, every number comes from your own ad accounts.",
      priceLabel: "Price",
      price: "On request",
      priceNote: "It depends on how many creatives you need, on how many platforms, and for how long.",
      cta: "Brief a campaign",
    },
  },

  fr: {
    nav: "Studio",
    eyebrow: "Le studio",
    title: "Le studio qui montre le travail",
    lead: "Images de campagne et vidéos courtes de qualité cinéma, générées par IA dans Higgsfield et dirigées à la main, plan par plan. Six marques, chacune avec dix visuels, deux reels produit et un film de 30 secondes qui raconte une histoire. Ces marques sont des exemples inventés : produits et campagnes n'existent que pour montrer le travail.",
    counts: [["6", "marques exemples"], ["58", "visuels de campagne"], ["18", "reels et films"]],
    filterLabel: "Filtrer par marque",
    all: "Toutes les marques",
    example: "Projet exemple",
    site: "Voir le site exemple",
    reel: "Reel",
    film: "Film",
    playFilm: "Lire le film avec le son",
    secs: "{n} s",
    play: "Lire le reel de {n} secondes avec le son",
    open: "Ouvrir l'image {i} sur {n}",
    campaign: "Campagne {brand}",
    back: "Images précédentes",
    more: "Images suivantes",
    close: "Fermer",
    prev: "Précédent",
    next: "Suivant",
    tapSound: "Touchez pour le son",
    ads: {
      eyebrow: "Social ads",
      title: "Comment fonctionne le service publicité",
      lead: "Pour les clients qui veulent plus que les créations : je planifie la campagne, je produis les images et les reels, je les lance sur les plateformes où se trouvent vos clients et je pilote le budget chaque semaine.",
      steps: [
        ["Brief", "Votre produit, votre client, l'offre et l'objectif de la campagne. Un appel et un brief écrit, validé avant toute production."],
        ["Stratégie et audiences", "Quelles plateformes, quelles audiences, quels messages tester les uns contre les autres, et comment répartir le budget entre eux."],
        ["Production des créations", "Images et vidéos verticales dans tous les formats demandés par les plateformes, générées par IA et dirigées à la main jusqu'à ce que chaque plan soit juste. Vous validez avant le lancement."],
        ["Lancement", "Campagnes créées dans vos propres comptes Meta, Instagram, TikTok et Google, avec le suivi des conversions vérifié avant la moindre dépense."],
        ["Tests et rythme du budget", "Créations et audiences testées entre elles ; la dépense va vers ce qui marche, à un rythme qui fait tenir le budget tout le mois."],
        ["Rapport hebdomadaire", "Chaque semaine : ce qui a été dépensé, ce que cela a rapporté selon vos comptes publicitaires, et ce qui change la semaine suivante. Un court appel quand vous le souhaitez."],
      ],
      giveTitle: "Ce que vous fournissez",
      give: [
        "Votre produit, vos fichiers de marque et les photos que vous avez déjà",
        "L'accès à vos comptes publicitaires, ou de l'aide pour les ouvrir",
        "L'objectif et un budget publicitaire mensuel, payé par vous directement aux plateformes",
        "Des validations rapides du brief et des créations",
      ],
      getTitle: "Ce que vous recevez",
      get: [
        "Des images et des reels aux formats fil, stories et reels",
        "Des campagnes montées dans des comptes qui vous appartiennent",
        "Un rapport chaque semaine et le plan de la semaine suivante",
        "Tous les fichiers et réglages : rien n'est bloqué chez moi",
      ],
      honest: "Les six marques ci-dessus sont inventées. Leurs campagnes n'ont jamais été diffusées : il n'y a donc aucun résultat à montrer, et aucun n'est annoncé. Sur une vraie campagne, chaque chiffre vient de vos propres comptes publicitaires.",
      priceLabel: "Tarif",
      price: "Sur devis",
      priceNote: "Selon le nombre de créations, de plateformes et la durée de la campagne.",
      cta: "Confier une campagne",
    },
  },

  ar: {
    nav: "الاستوديو",
    eyebrow: "الاستوديو",
    title: "الاستوديو الذي يُريك العمل",
    lead: "صور حملات وفيديوهات قصيرة بجودة سينمائية، مولّدة بالذكاء الاصطناعي في Higgsfield ومُخرَجة يدويًا لقطةً لقطة. ست علامات تجارية، لكل منها عشر صور وفيديوهان للمنتج وفيلم قصير من 30 ثانية يحكي قصة. هذه العلامات أمثلة مختلَقة: منتجاتها وحملاتها موجودة فقط لعرض العمل.",
    counts: [["6", "علامات نموذجية"], ["58", "صورة إعلانية"], ["18", "فيديو وفيلمًا قصيرًا"]],
    filterLabel: "التصفية حسب العلامة",
    all: "كل العلامات",
    example: "مشروع نموذجي",
    site: "زُر الموقع النموذجي",
    reel: "ريل",
    film: "فيلم قصير",
    playFilm: "شغّل الفيلم القصير بالصوت",
    secs: "{n} ث",
    play: "شغّل فيديو الـ{n} ثانية بالصوت",
    open: "افتح الصورة {i} من {n}",
    campaign: "حملة {brand}",
    back: "الصور السابقة",
    more: "صور أخرى",
    close: "إغلاق",
    prev: "السابق",
    next: "التالي",
    tapSound: "المس لتشغيل الصوت",
    ads: {
      eyebrow: "الإعلانات الممولة",
      title: "كيف تعمل خدمة الإعلانات",
      lead: "للعملاء الذين يريدون أكثر من المحتوى الإعلاني: أخطّط الحملة، وأصنع الصور والفيديوهات، وأطلقها على المنصات التي يوجد فيها عملاؤك، وأدير الميزانية كل أسبوع.",
      steps: [
        ["الموجز", "منتجك، وعميلك، والعرض، وهدف الحملة. مكالمة واحدة وموجز مكتوب تعتمده قبل أي إنتاج."],
        ["الاستراتيجية والجماهير", "أي المنصات، وأي الجماهير، وأي الرسائل نختبرها مقابل بعضها، وكيف تُوزَّع الميزانية بينها."],
        ["إنتاج المحتوى", "صور وفيديوهات عمودية بكل المقاسات التي تطلبها المنصات، مولّدة بالذكاء الاصطناعي ومُخرَجة يدويًا حتى تصبح كل لقطة كما ينبغي. تعتمدها قبل الإطلاق."],
        ["الإطلاق", "حملات تُنشأ في حساباتك الإعلانية الخاصة على Meta وInstagram وTikTok وGoogle، مع التحقق من تتبّع التحويلات قبل إنفاق أي مبلغ."],
        ["الاختبار وضبط الميزانية", "اختبار الإعلانات والجماهير مقابل بعضها، وتوجيه الإنفاق نحو ما ينجح، بوتيرة تجعل الميزانية تكفي الشهر كله."],
        ["التقرير الأسبوعي", "كل أسبوع: ما أُنفق، وما حقّقه كما تعرضه حساباتك الإعلانية، وما سيتغير في الأسبوع التالي. ومكالمة قصيرة متى أردت."],
      ],
      giveTitle: "ما تقدّمه",
      give: [
        "منتجك وملفات علامتك التجارية وأي صور لديك",
        "الوصول إلى حساباتك الإعلانية، أو المساعدة في فتحها",
        "الهدف وميزانية إعلانية شهرية تدفعها مباشرة للمنصات",
        "موافقات سريعة على الموجز والمحتوى",
      ],
      getTitle: "ما تحصل عليه",
      get: [
        "صور وفيديوهات بمقاسات المنشورات والقصص والريلز",
        "حملات مُعدّة في حسابات تملكها أنت",
        "تقرير كل أسبوع وخطة الأسبوع التالي",
        "كل الملفات والإعدادات: لا شيء مقفل عندي",
      ],
      honest: "العلامات الست أعلاه مختلَقة. لم تُنشر حملاتها قط، لذلك لا توجد نتائج لعرضها ولا نزعم أي نتيجة. في الحملة الحقيقية، يأتي كل رقم من حساباتك الإعلانية مباشرة.",
      priceLabel: "السعر",
      price: "حسب الطلب",
      priceNote: "يتوقف على عدد الإعلانات التي تحتاجها، وعدد المنصات، ومدة الحملة.",
      cta: "اطلب حملة",
    },
  },

  ary: {
    nav: "الستوديو",
    eyebrow: "الستوديو",
    title: "الستوديو اللي كيورّيك الخدمة",
    lead: "تصاور ديال الحملات وفيديوهات قصار بجودة ديال السينما، مصنوعين بالذكاء الاصطناعي فـ Higgsfield ومخرجين باليد، لقطة بلقطة. ستة ديال الماركات، كل وحدة فيها عشرة ديال التصاور، جوج ريلز ديال المنتوج وفيلم قصير ديال 30 ثانية كيحكي قصة. هاد الماركات أمثلة مخترعة: المنتوجات والحملات ديالهم كاينين غير باش نورّيك الخدمة.",
    counts: [["6", "ماركات نموذجية"], ["58", "تصويرة ديال الحملة"], ["18", "ريلز وفيلم قصير"]],
    filterLabel: "فرز على حساب الماركة",
    all: "كاع الماركات",
    example: "مشروع نموذجي",
    site: "شوف الموقع النموذجي",
    reel: "ريل",
    film: "فيلم قصير",
    playFilm: "شغّل الفيلم القصير بالصوت",
    secs: "{n} ث",
    play: "شغّل الريل ديال {n} ثانية بالصوت",
    open: "حلّ التصويرة {i} من {n}",
    campaign: "الحملة ديال {brand}",
    back: "التصاور اللي قبل",
    more: "تصاور أخرين",
    close: "سدّ",
    prev: "اللي قبل",
    next: "اللي من بعد",
    tapSound: "كليكي باش تسمع الصوت",
    ads: {
      eyebrow: "الإعلانات الممولة",
      title: "كيفاش كتخدم خدمة الإعلانات",
      lead: "للعملاء اللي بغاو كثر من الإعلانات بوحدهم: كنخطّط الحملة، كنصاوب التصاور والريلز، كنطلقهم فالمنصات فين كاينين الكليان ديالك، وكنتبّع الميزانية كل سيمانة.",
      steps: [
        ["البريف", "المنتوج ديالك، الكليان ديالك، العرض والهدف ديال الحملة. مكالمة وحدة وبريف مكتوب، كتوافق عليه قبل ما نبداو أي حاجة."],
        ["الستراتيجية والجمهور", "أشمن منصات، أشمن جمهور، أشمن ميساجات غادي نجرّبو ضد بعضياتهم، وكيفاش نقسمو الميزانية بيناتهم."],
        ["صناعة الإعلانات", "تصاور وفيديوهات عموديين بجميع المقاسات اللي كتطلب المنصات، مصنوعين بالذكاء الاصطناعي ومخرجين باليد حتى تولّي كل لقطة مزيانة. كتوافق عليهم قبل الإطلاق."],
        ["الإطلاق", "الحملات كتتصاوب فالحسابات الإعلانية ديالك نتا على Meta وInstagram وTikTok وGoogle، والتتبّع ديال النتائج كيتفحص قبل ما يبدا الصرف."],
        ["التجريب وتسيير الميزانية", "كنجرّبو الإعلانات والجمهور ضد بعضياتهم، كنحوّلو الصرف للي خدام، وبواحد الإيقاع اللي كيخلّي الميزانية توصل لآخر الشهر."],
        ["التقرير ديال السيمانة", "كل سيمانة: شحال تصرف، شنو جاب على حساب الحسابات الإعلانية ديالك، وشنو غادي يتبدّل السيمانة الجاية. ومكالمة قصيرة إلا بغيتي."],
      ],
      giveTitle: "شنو كتعطيني",
      give: [
        "المنتوج ديالك، الفيشيات ديال الماركة والتصاور اللي عندك",
        "الدخول للحسابات الإعلانية ديالك، ولا نعاونك تحلّهم",
        "الهدف وميزانية ديال الإعلانات كل شهر، كتخلّصها نتا نيشان للمنصات",
        "موافقة بالزربة على البريف والإعلانات",
      ],
      getTitle: "شنو كتاخد",
      get: [
        "تصاور وريلز بمقاسات البوست، الستوري والريلز",
        "حملات مصاوبين فحسابات ديالك نتا",
        "تقرير كل سيمانة والخطة ديال السيمانة الجاية",
        "كاع الفيشيات والإعدادات: حتى حاجة ما كتبقى مسدودة عندي",
      ],
      honest: "الستة ديال الماركات اللي الفوق مخترعين. الحملات ديالهم عمرها ما تنشرات، داكشي علاش ما كاين حتى نتيجة نورّيها وما كنقولو حتى نتيجة. فحملة حقيقية، كل رقم كيجي نيشان من الحسابات الإعلانية ديالك.",
      priceLabel: "الثمن",
      price: "على حساب الطلب",
      priceNote: "كيتعلّق بشحال من إعلان محتاج، فشحال من منصة، وشحال من وقت.",
      cta: "صيفط ليا البريف ديال الحملة",
    },
  },
};

export const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));
