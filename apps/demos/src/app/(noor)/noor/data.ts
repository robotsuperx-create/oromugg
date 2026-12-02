import type { Tx } from "@/kit/i18n/core";

export const BASE = "/noor";
export const NAME = "Noor Parfums";
export const ADDRESS = "14 rue de la Fontette, 06130 Grasse, France";
export const PARIS = "9 rue de Castiglione, 75001 Paris, France";
export const PHONE = "+33 4 93 55 01 31";
export const EMAIL = "atelier@noorparfums.example";

/**
 * Photographs. Each one has a drawn fallback, so the page is complete with every flag off.
 * Switch a flag on when its file exists in /public/img/noor/<name>.webp.
 */
export const PHOTOS = {
  "bottle-soleil": true,
  "bottle-nuit": true,
  "bottle-bois": true,
  "bottle-iris": true,
  harvest: true,
  still: true,
  organ: true,
  materials: true,
} as const;
export type PhotoKey = keyof typeof PHOTOS;
export const photo = (k: PhotoKey) => (PHOTOS[k] ? `/img/noor/${k}.webp` : null);

/** The house, as a ledger: the figure, its unit and the line beside it. */
export const HOUSE: { num: string; unit?: Tx; text: Tx }[] = [
  { num: "1931", text: { en: "The first still, bought second-hand from a lavender farm", fr: "Le premier alambic, acheté d’occasion à une ferme de lavande", ar: "أول جهاز تقطير، اشتُري مستعملًا من مزرعة خزامى", da: "أول قطّارة، تشرات مستعملة من فيرمة ديال الخزامى" } },
  { num: "4", text: { en: "Perfumers, each with one scent a year and no committee", fr: "Parfumeurs, chacun avec un parfum par an et aucun comité", ar: "عطّارين، لكلّ منهم عطر واحد في السنة، ودون أي لجنة", da: "عطّارين، كل واحد عندو عطر واحد ف العام، وبلا لجنة" } },
  { num: "214", text: { en: "Raw materials in the organ, 61 grown within sight of the atelier", fr: "Matières premières dans l’orgue, dont 61 cultivées à portée de vue de l’atelier", ar: "مادة خام في أرغن العطّار، 61 منها تُزرع على مرمى البصر من المشغل", da: "مادة خام ف الأورغ ديال العطّار، 61 منها مزروعة قدام عين الأتولييه" } },
  { num: "36", unit: { en: "months", fr: "mois", ar: "شهرًا", da: "شهر" }, text: { en: "From the first brief to the first bottle", fr: "Du premier brief au premier flacon", ar: "من الفكرة الأولى إلى أول قارورة", da: "من أول فكرة حتى لأول قرعة" } },
  { num: "6", text: { en: "Bespoke commissions a year, one perfumer each", fr: "Commandes sur mesure par an, un parfumeur chacune", ar: "طلبات عطور خاصة في السنة، لكلّ منها عطّار واحد", da: "طلبات ديال العطر على القياس ف العام، كل وحدة عندها عطّار واحد" } },
];

export const NOTES: { n: string; title: Tx; tick: Tx; kicker: Tx; clock: string; clockLabel: Tx; text: Tx; materials: Tx<string[]>; scent: number }[] = [
  { n: "01", title: { en: "Top notes", fr: "Notes de tête", ar: "النفحات العليا", da: "النفحات اللولة" }, tick: { en: "Top", fr: "Tête", ar: "العليا", da: "اللولة" },
    kicker: { en: "The first ten minutes", fr: "Les dix premières minutes", ar: "الدقائق العشر الأولى", da: "العشر دقايق اللولين" }, clock: "00:10", clockLabel: { en: "after it touches skin", fr: "après le contact avec la peau", ar: "بعد أن يلامس البشرة", da: "من بعد ما يقيس الجلد" },
    text: { en: "Bergamot from Calabria, pink pepper and a green fig leaf picked at dawn. What you smell in the shop; what is gone by the time you reach the car.", fr: "Bergamote de Calabre, baies roses et une feuille de figuier verte cueillie à l’aube. Ce que vous sentez en boutique ; ce qui a disparu quand vous arrivez à la voiture.", ar: "برغموت من كالابريا، وفلفل وردي، وورقة تين خضراء قُطفت عند الفجر. ما تشمّه في المتجر، وما يتلاشى قبل أن تصل إلى سيارتك.", da: "البرغموت من كالابريا، الفلفل الوردي وورقة ديال الكرمة خضرا تقطفات مع الفجر. داكشي اللي كتشمّ ف الحانوت؛ وكيمشي قبل ما توصل للطوموبيل." },
    materials: { en: ["Bergamot", "Pink pepper", "Fig leaf"], fr: ["Bergamote", "Baies roses", "Feuille de figuier"], ar: ["البرغموت", "الفلفل الوردي", "ورق التين"], da: ["البرغموت", "الفلفل الوردي", "ورقة الكرمة"] }, scent: 0 },
  { n: "02", title: { en: "Heart notes", fr: "Notes de cœur", ar: "نفحات القلب", da: "نفحات القلب" }, tick: { en: "Heart", fr: "Cœur", ar: "القلب", da: "القلب" },
    kicker: { en: "The first four hours", fr: "Les quatre premières heures", ar: "الساعات الأربع الأولى", da: "الربعة السوايع اللولين" }, clock: "04:00", clockLabel: { en: "into the afternoon", fr: "jusque dans l’après-midi", ar: "حتى منتصف العصر", da: "حتى للعشية" },
    text: { en: "Rose de Mai distilled the morning it is cut, iris pallida aged six years in the root, a trace of plum. The part people lean in for.", fr: "Rose de mai distillée le matin même de sa coupe, iris pallida vieilli six ans dans la racine, une trace de prune. Le moment où l’on se penche pour sentir.", ar: "ورد مايو يُقطَّر صباح قطفه، وسوسن باليدا عُتّق ست سنوات في جذره، ولمسة من البرقوق. الجزء الذي يميل الناس ليشمّوه.", da: "ورد ماي كيتقطّر نفس الصباح اللي كيتقطف، السوسن باليدا معتّق ستة سنين ف الجدر، وشوية ديال البرقوق. هادي هي اللحظة اللي كيقرّب فيها الواحد باش يشمّ." },
    materials: { en: ["Rose de Mai", "Iris pallida", "Plum"], fr: ["Rose de mai", "Iris pallida", "Prune"], ar: ["ورد مايو", "سوسن باليدا", "البرقوق"], da: ["ورد ماي", "السوسن باليدا", "البرقوق"] }, scent: 0.5 },
  { n: "03", title: { en: "Base notes", fr: "Notes de fond", ar: "النفحات القاعدية", da: "النفحات اللخرين" }, tick: { en: "Base", fr: "Fond", ar: "القاعدة", da: "اللخرة" },
    kicker: { en: "Until tomorrow", fr: "Jusqu’au lendemain", ar: "حتى الغد", da: "حتى لغدا" }, clock: "24:00", clockLabel: { en: "and still on the scarf", fr: "et toujours sur l’écharpe", ar: "وما زال على الوشاح", da: "وباقي ف الفولار" },
    text: { en: "Vetiver from Haiti, Laotian oud, ambrette seed and a cedar that still smells of the sawmill. What stays on a scarf for a week.", fr: "Vétiver d’Haïti, oud du Laos, graine d’ambrette et un cèdre qui sent encore la scierie. Ce qui reste une semaine sur une écharpe.", ar: "نجيل الهند من هايتي، وعود لاوسي، وبذور العنبريّة، وأرز ما زالت فيه رائحة المنشرة. ما يبقى على الوشاح أسبوعًا كاملًا.", da: "الفتيفر من هايتي، العود ديال لاوس، زريعة العنبرية، وأرز باقي فيه الريحة ديال المنشرة. داكشي اللي كيبقى ف الفولار سيمانة." },
    materials: { en: ["Vetiver", "Oud", "Ambrette"], fr: ["Vétiver", "Oud", "Ambrette"], ar: ["نجيل الهند", "العود", "العنبريّة"], da: ["الفتيفر", "العود", "العنبرية"] }, scent: 1 },
];

export type Perfume = {
  slug: string; no: string; name: string; family: Tx; notes: Tx; price: number; small: number; refill: number;
  liquid: [string, string]; glass: string; story: Tx; long: Tx;
  perfumer: Tx; year: number; strength: Tx;
  pyramid: { top: Tx<string[]>; heart: Tx<string[]>; base: Tx<string[]> };
  photo: PhotoKey; ground: Tx; alt: Tx;
};

const EDP: Tx = { en: "Eau de parfum, 18%", fr: "Eau de parfum, 18 %", ar: "ماء عطر، 18%", da: "أو دو پارفان، 18%" };
const EXTRAIT: Tx = { en: "Extrait de parfum, 24%", fr: "Extrait de parfum, 24 %", ar: "خلاصة عطر، 24%", da: "إكسترې دو پارفان، 24%" };

export const PERFUMES: Perfume[] = [
  {
    slug: "soleil-de-grasse", no: "01", name: "Soleil de Grasse", price: 240, small: 96, refill: 144,
    family: { en: "Amber floral", fr: "Floral ambré", ar: "زهري عنبري", da: "زهري عنبري" },
    notes: { en: "Orange blossom, honey, benzoin", fr: "Fleur d’oranger, miel, benjoin", ar: "زهر البرتقال، العسل، الجاوي", da: "الزهر، العسل، الجاوي" },
    liquid: ["#ffd98a", "#8a4a08"], glass: "rgba(243, 234, 217, .35)",
    story: { en: "The afternoon the orange trees bloom and the whole valley smells of it.", fr: "L’après-midi où les orangers fleurissent et où toute la vallée en est parfumée.", ar: "عصر اليوم الذي تُزهر فيه أشجار البرتقال، فيعبق الوادي كلّه برائحتها.", da: "العشية اللي كيتفتح فيها الزهر ف شجر الليمون، والوادي كامل كيفوح بالريحة ديالو." },
    long: { en: "Bitter orange flowers are picked on the terraces above the atelier for nine days in April. This is what the house smells like that week, with the windows open and honey on the table.", fr: "Les fleurs de bigaradier sont cueillies sur les terrasses au-dessus de l’atelier pendant neuf jours en avril. Voilà l’odeur de la maison cette semaine-là, fenêtres ouvertes et miel sur la table.", ar: "تُقطف أزهار البرتقال المرّ من المدرّجات فوق المشغل تسعة أيام في أبريل. هذه رائحة البيت في ذلك الأسبوع، والنوافذ مفتوحة والعسل على المائدة.", da: "الزهر ديال الليمون المر كيتقطف من المدرجات اللي فوق الأتولييه تسعة أيام ف أبريل. هادي هي الريحة ديال الدار ديك السيمانة، الشراجم محلولين والعسل فوق الطبلة." },
    perfumer: { en: "Hélène Aubry", fr: "Hélène Aubry", ar: "هيلين أوبري", da: "هيلين أوبري" }, year: 2023, strength: EDP,
    pyramid: {
      top: { en: ["Bitter orange", "Petitgrain"], fr: ["Bigarade", "Petitgrain"], ar: ["البرتقال المرّ", "بتيغرين"], da: ["الليمون المر", "بتيغرين"] },
      heart: { en: ["Orange blossom", "Honey", "Neroli"], fr: ["Fleur d’oranger", "Miel", "Néroli"], ar: ["زهر البرتقال", "العسل", "النيرولي"], da: ["الزهر", "العسل", "النيرولي"] },
      base: { en: ["Siam benzoin", "Labdanum", "Beeswax absolute"], fr: ["Benjoin de Siam", "Labdanum", "Absolue de cire d’abeille"], ar: ["جاوي سيام", "اللادن", "خلاصة شمع العسل"], da: ["الجاوي ديال سيام", "اللادن", "خلاصة الشمع ديال النحل"] },
    },
    photo: "bottle-soleil", ground: { en: "On dark stone, with orange blossom", fr: "Sur pierre sombre, avec des fleurs d’oranger", ar: "على حجر داكن، مع زهر البرتقال", da: "فوق حجرة غامقة، مع الزهر" },
    alt: { en: "A heavy clear-glass bottle of amber-gold perfume with a brushed-gold cap on dark stone among orange blossom flowers", fr: "Un lourd flacon de verre clair rempli d’un parfum ambre doré, au bouchon doré brossé, posé sur une pierre sombre parmi des fleurs d’oranger", ar: "قارورة ثقيلة من الزجاج الشفاف فيها عطر بلون العنبر الذهبي، بغطاء ذهبي مصقول، على حجر داكن بين أزهار البرتقال", da: "قرعة تقيلة ديال الزاج الشفاف فيها عطر بلون العنبر الذهبي، بغطا ذهبي، فوق حجرة غامقة وسط الزهر" },
  },
  {
    slug: "nuit-de-mai", no: "02", name: "Nuit de Mai", price: 260, small: 104, refill: 156,
    family: { en: "Rose chypre", fr: "Chypré rosé", ar: "شيبر وردي", da: "شيبر وردي" },
    notes: { en: "Rose de Mai, plum, patchouli", fr: "Rose de mai, prune, patchouli", ar: "ورد مايو، البرقوق، الباتشولي", da: "ورد ماي، البرقوق، الپاتشولي" },
    liquid: ["#f08aa3", "#4b0a2a"], glass: "rgba(243, 217, 230, .35)",
    story: { en: "A rose cut at four in the morning, before the sun takes its water.", fr: "Une rose coupée à quatre heures du matin, avant que le soleil ne lui prenne son eau.", ar: "وردة قُطفت في الرابعة فجرًا، قبل أن تأخذ الشمس ماءها.", da: "وردة تقطفات مع الربعة ديال الصباح، قبل ما تاخد ليها الشمس الما ديالها." },
    long: { en: "The field is forty metres from the still, and the roses are in the copper before breakfast. Plum and a dry patchouli keep it from turning sweet. It macerates for 1,200 hours in the dark.", fr: "Le champ est à quarante mètres de l’alambic, et les roses sont dans le cuivre avant le petit-déjeuner. La prune et un patchouli sec l’empêchent de devenir sucré. Il macère 1 200 heures dans l’obscurité.", ar: "يبعد الحقل أربعين مترًا عن جهاز التقطير، والورود في النحاس قبل الفطور. البرقوق والباتشولي الجاف يمنعانه من أن يصير حلوًا. ويُنقع 1,200 ساعة في العتمة.", da: "الفدّان بعيد ب ربعين متر على القطّارة، والورد كيكون ف النحاس قبل الفطور. البرقوق والپاتشولي الناشف كيمنعوه يولي حلو. وكيتنقع 1,200 ساعة ف الظلمة." },
    perfumer: { en: "Bastien Rey", fr: "Bastien Rey", ar: "باستيان ري", da: "باستيان ري" }, year: 2021, strength: EXTRAIT,
    pyramid: {
      top: { en: ["Calabrian bergamot", "Pink pepper"], fr: ["Bergamote de Calabre", "Baies roses"], ar: ["برغموت كالابريا", "الفلفل الوردي"], da: ["برغموت كالابريا", "الفلفل الوردي"] },
      heart: { en: ["Rose de Mai", "Plum"], fr: ["Rose de mai", "Prune"], ar: ["ورد مايو", "البرقوق"], da: ["ورد ماي", "البرقوق"] },
      base: { en: ["Patchouli heart", "Oakmoss", "Ambrette seed"], fr: ["Cœur de patchouli", "Mousse de chêne", "Graine d’ambrette"], ar: ["قلب الباتشولي", "طحلب البلوط", "بذور العنبريّة"], da: ["قلب الپاتشولي", "طحلب البلوط", "زريعة العنبرية"] },
    },
    photo: "bottle-nuit", ground: { en: "On burgundy silk, with May rose petals", fr: "Sur une soie bordeaux, avec des pétales de rose de mai", ar: "على حرير عنابي، مع بتلات ورد مايو", da: "فوق حرير عنابي، مع وريقات ورد ماي" },
    alt: { en: "The same heavy clear-glass bottle filled with rose-pink perfume on dark burgundy silk scattered with rose petals", fr: "Le même lourd flacon de verre clair, rempli d’un parfum rose, sur une soie bordeaux sombre parsemée de pétales de rose", ar: "القارورة الثقيلة نفسها من الزجاج الشفاف مملوءة بعطر وردي، على حرير عنابي داكن تتناثر عليه بتلات الورد", da: "نفس القرعة التقيلة ديال الزاج الشفاف عامرة بعطر وردي، فوق حرير عنابي غامق مفروشة عليه وريقات الورد" },
  },
  {
    slug: "bois-dencre", no: "03", name: "Bois d'Encre", price: 320, small: 128, refill: 192,
    family: { en: "Woody oud", fr: "Boisé oud", ar: "خشبي بالعود", da: "خشبي بالعود" },
    notes: { en: "Vetiver, oud, ink accord", fr: "Vétiver, oud, accord encre", ar: "نجيل الهند، العود، توليفة الحبر", da: "الفتيفر، العود، تركيبة الحبر" },
    liquid: ["#9fc48f", "#0d2a1c"], glass: "rgba(217, 243, 225, .35)",
    story: { en: "Wet paper, a fountain pen and a wooden desk in a cold room.", fr: "Du papier mouillé, un stylo-plume et un bureau en bois dans une pièce froide.", ar: "ورق مبلول، وقلم حبر، ومكتب خشبي في غرفة باردة.", da: "كاغط فازگ، ستيلو ديال الحبر، وبيرو ديال الخشب ف بيت باردة." },
    long: { en: "Written for a client who wanted to smell like the room she works in. Vetiver roots from Les Cayes, a plantation oud from Laos and an ink accord that took fourteen months to get right.", fr: "Composé pour une cliente qui voulait sentir comme la pièce où elle travaille. Des racines de vétiver des Cayes, un oud de plantation du Laos et un accord encre qui a demandé quatorze mois de mise au point.", ar: "كُتب لعميلة أرادت أن تفوح برائحة الغرفة التي تعمل فيها. جذور نجيل الهند من ليه كاي، وعود مزروع من لاوس، وتوليفة حبر استغرق ضبطها أربعة عشر شهرًا.", da: "تصاوب لكليانة بغات تكون الريحة ديالها بحال البيت اللي كتخدم فيها. جدور الفتيفر من ليه كاي، عود مزروع من لاوس، وتركيبة ديال الحبر خداو ربعطاش شهر باش تجي مزيانة." },
    perfumer: { en: "Inès Carbonel", fr: "Inès Carbonel", ar: "إينيس كاربونيل", da: "إينيس كاربونيل" }, year: 2024, strength: EXTRAIT,
    pyramid: {
      top: { en: ["Juniper berry", "Ink accord"], fr: ["Baie de genièvre", "Accord encre"], ar: ["حبّ العرعر", "توليفة الحبر"], da: ["حب العرعار", "تركيبة الحبر"] },
      heart: { en: ["Haitian vetiver", "Atlas cedar"], fr: ["Vétiver d’Haïti", "Cèdre de l’Atlas"], ar: ["نجيل الهند الهايتي", "أرز الأطلس"], da: ["الفتيفر ديال هايتي", "أرز الأطلس"] },
      base: { en: ["Laotian oud", "Ambrette seed", "Guaiac wood"], fr: ["Oud du Laos", "Graine d’ambrette", "Bois de gaïac"], ar: ["العود اللاوسي", "بذور العنبريّة", "خشب الغاياك"], da: ["العود ديال لاوس", "زريعة العنبرية", "خشب الغاياك"] },
    },
    photo: "bottle-bois", ground: { en: "On wet wood, with vetiver roots", fr: "Sur du bois mouillé, avec des racines de vétiver", ar: "على خشب مبلول، مع جذور نجيل الهند", da: "فوق خشب فازگ، مع جدور الفتيفر" },
    alt: { en: "The same heavy clear-glass bottle filled with deep green perfume on dark wet wood beside vetiver roots", fr: "Le même lourd flacon de verre clair, rempli d’un parfum vert profond, sur du bois sombre et mouillé à côté de racines de vétiver", ar: "القارورة الثقيلة نفسها من الزجاج الشفاف مملوءة بعطر أخضر داكن، على خشب داكن مبلول بجانب جذور نجيل الهند", da: "نفس القرعة التقيلة ديال الزاج الشفاف عامرة بعطر خضر غامق، فوق خشب غامق فازگ حدا جدور الفتيفر" },
  },
  {
    slug: "iris-blanc", no: "04", name: "Iris Blanc", price: 290, small: 116, refill: 174,
    family: { en: "Powdery iris", fr: "Iris poudré", ar: "سوسن بودري", da: "سوسن بودري" },
    notes: { en: "Iris pallida, ambrette, white musk", fr: "Iris pallida, ambrette, musc blanc", ar: "سوسن باليدا، العنبريّة، المسك الأبيض", da: "السوسن باليدا، العنبرية، المسك البيض" },
    liquid: ["#e9e4f5", "#5e5a7a"], glass: "rgba(236, 232, 245, .35)",
    story: { en: "Linen pulled from a cupboard that has not been opened since spring.", fr: "Du linge tiré d’une armoire qu’on n’a pas ouverte depuis le printemps.", ar: "كتّان أُخرج من خزانة لم تُفتح منذ الربيع.", da: "كتّان خارج من شي خزانة ما تحلّاتش من الربيع." },
    long: { en: "The oldest scent still made by the house. The iris roots are lifted, dried and left for six years before they are ground; nothing about it can be hurried, and nothing about it has changed since 2014.", fr: "Le plus ancien parfum encore fabriqué par la maison. Les racines d’iris sont arrachées, séchées et laissées six ans avant d’être broyées ; rien ne peut y être pressé, et rien n’y a changé depuis 2014.", ar: "أقدم عطر ما زال البيت يصنعه. تُقلع جذور السوسن وتُجفَّف وتُترك ست سنوات قبل طحنها؛ لا شيء فيه يمكن استعجاله، ولم يتغيّر فيه شيء منذ 2014.", da: "أقدم عطر باقي كتصاوبو الدار. جدور السوسن كيتقلعو، كينشفو وكيتخلاو ستة سنين قبل ما يتطحنو؛ حتى حاجة فيه ما كتقبل الزربة، وحتى حاجة ما تبدلات فيه من 2014." },
    perfumer: { en: "Paul Viguier", fr: "Paul Viguier", ar: "بول فيغيي", da: "بول فيغيي" }, year: 2014, strength: EDP,
    pyramid: {
      top: { en: ["Pear skin", "Aldehydes"], fr: ["Peau de poire", "Aldéhydes"], ar: ["قشر الإجاص", "الألدهيدات"], da: ["قشرة البوعويد", "الألدهيدات"] },
      heart: { en: ["Iris pallida", "Violet leaf"], fr: ["Iris pallida", "Feuille de violette"], ar: ["سوسن باليدا", "ورق البنفسج"], da: ["السوسن باليدا", "ورقة البنفسج"] },
      base: { en: ["Ambrette seed", "White musk", "Sandalwood"], fr: ["Graine d’ambrette", "Musc blanc", "Bois de santal"], ar: ["بذور العنبريّة", "المسك الأبيض", "خشب الصندل"], da: ["زريعة العنبرية", "المسك البيض", "خشب الصندل"] },
    },
    photo: "bottle-iris", ground: { en: "On white linen, with iris petals", fr: "Sur du lin blanc, avec des pétales d’iris", ar: "على كتّان أبيض، مع بتلات السوسن", da: "فوق كتّان بيض، مع وريقات السوسن" },
    alt: { en: "The same heavy clear-glass bottle filled with pale lilac perfume on white linen with iris petals", fr: "Le même lourd flacon de verre clair, rempli d’un parfum lilas pâle, sur du lin blanc avec des pétales d’iris", ar: "القارورة الثقيلة نفسها من الزجاج الشفاف مملوءة بعطر ليلكي فاتح، على كتّان أبيض مع بتلات السوسن", da: "نفس القرعة التقيلة ديال الزاج الشفاف عامرة بعطر موڤ فاتح، فوق كتّان بيض مع وريقات السوسن" },
  },
];

/** Find your scent: three questions, each answer leaning toward one of the four (index into PERFUMES). */
export const FINDER: { id: string; ask: Tx; lead: Tx; options: { say: Tx; to: number }[] }[] = [
  {
    id: "hour", ask: { en: "When would you wear it?", fr: "Quand le porteriez-vous ?", ar: "متى ستضعه؟", da: "إمتى غادي تحطّو؟" }, lead: { en: "I would wear it", fr: "Je le porterais", ar: "سأضعه", da: "غادي نحطّو" },
    options: [
      { say: { en: "in the afternoon sun", fr: "au soleil de l’après-midi", ar: "في شمس العصر", da: "ف شمس العشية" }, to: 0 },
      { say: { en: "in the hour before dawn", fr: "dans l’heure qui précède l’aube", ar: "في الساعة التي تسبق الفجر", da: "ف الساعة اللي قبل الفجر" }, to: 1 },
      { say: { en: "late, with the lamp on", fr: "tard, la lampe allumée", ar: "في وقت متأخّر، والمصباح مضاء", da: "معطّل، والضو شاعل" }, to: 2 },
      { say: { en: "first thing in the morning", fr: "dès le matin", ar: "أوّل الصباح", da: "مع الصباح بكري" }, to: 3 },
    ],
  },
  {
    id: "place", ask: { en: "Where should it take you?", fr: "Où devrait-il vous emmener ?", ar: "إلى أين تريده أن يأخذك؟", da: "فين بغيتيه يدّيك؟" }, lead: { en: "to take me back to", fr: "pour me ramener à", ar: "ليعيدني إلى", da: "باش يرجّعني ل" },
    options: [
      { say: { en: "an orange grove in April", fr: "une orangeraie en avril", ar: "بستان برتقال في أبريل", da: "جنان ديال الليمون ف أبريل" }, to: 0 },
      { say: { en: "a rose field at four in the morning", fr: "un champ de roses à quatre heures du matin", ar: "حقل ورد في الرابعة فجرًا", da: "فدّان ديال الورد مع الربعة ديال الصباح" }, to: 1 },
      { say: { en: "a study with rain on the window", fr: "un bureau, la pluie contre la vitre", ar: "غرفة مكتب والمطر على النافذة", da: "بيت ديال القراية والشتا كتضرب ف الشرجم" }, to: 2 },
      { say: { en: "a cupboard of folded linen", fr: "une armoire de linge plié", ar: "خزانة ملأى بالكتّان المطويّ", da: "خزانة عامرة بالكتّان المطوي" }, to: 3 },
    ],
  },
  {
    id: "touch", ask: { en: "What do you like to touch?", fr: "Qu’aimez-vous toucher ?", ar: "ما الذي تحبّ أن تلمسه؟", da: "شنو كتبغي تقيس؟" }, lead: { en: "and I like the feel of", fr: "et j’aime le toucher", ar: "وأحبّ ملمس", da: "وكنبغي الحسّة ديال" },
    options: [
      { say: { en: "sun-warmed stone", fr: "de la pierre chauffée au soleil", ar: "حجر دفّأته الشمس", da: "حجرة سخّناتها الشمس" }, to: 0 },
      { say: { en: "heavy silk", fr: "d’une soie lourde", ar: "حرير ثقيل", da: "الحرير التقيل" }, to: 1 },
      { say: { en: "paper and old wood", fr: "du papier et du vieux bois", ar: "الورق والخشب القديم", da: "الكاغط والخشب القديم" }, to: 2 },
      { say: { en: "cool pressed cotton", fr: "d’un coton frais et repassé", ar: "قطن بارد مكويّ", da: "القطن البارد المصيّر" }, to: 3 },
    ],
  },
];

/** The twelve materials that do most of the work, as the organ lists them. */
export const MATERIALS: { key: string; name: Tx; from: Tx; part: Tx; note: Tx; own?: boolean }[] = [
  { key: "rose", name: { en: "Rose de Mai", fr: "Rose de mai", ar: "ورد مايو", da: "ورد ماي" }, from: { en: "Grasse, the house field", fr: "Grasse, le champ de la maison", ar: "غراس، حقل البيت", da: "غراس، الفدّان ديال الدار" }, part: { en: "Petals", fr: "Pétales", ar: "البتلات", da: "الوريقات" }, note: { en: "Cut before seven, in the still by eight", fr: "Coupée avant sept heures, dans l’alambic à huit", ar: "تُقطف قبل السابعة، وفي جهاز التقطير عند الثامنة", da: "كتقطف قبل السبعة، وف القطّارة مع التمنية" }, own: true },
  { key: "orange", name: { en: "Orange blossom", fr: "Fleur d’oranger", ar: "زهر البرتقال", da: "الزهر" }, from: { en: "Grasse, the upper terraces", fr: "Grasse, les terrasses du haut", ar: "غراس، المدرّجات العليا", da: "غراس، المدرجات الفوقانيين" }, part: { en: "Flowers", fr: "Fleurs", ar: "الأزهار", da: "النوار" }, note: { en: "Nine days in April", fr: "Neuf jours en avril", ar: "تسعة أيام في أبريل", da: "تسعة أيام ف أبريل" }, own: true },
  { key: "tuberose", name: { en: "Tuberose", fr: "Tubéreuse", ar: "مسك الروم", da: "مسك الليل" }, from: { en: "Grasse, the lower terraces", fr: "Grasse, les terrasses du bas", ar: "غراس، المدرّجات السفلى", da: "غراس، المدرجات التحتانيين" }, part: { en: "Flowers", fr: "Fleurs", ar: "الأزهار", da: "النوار" }, note: { en: "Picked at night in August", fr: "Cueillie de nuit en août", ar: "تُقطف ليلًا في أغسطس", da: "كيتقطف فالليل ف غشت" }, own: true },
  { key: "iris", name: { en: "Iris pallida", fr: "Iris pallida", ar: "سوسن باليدا", da: "السوسن باليدا" }, from: { en: "Grasse, the north slope", fr: "Grasse, le versant nord", ar: "غراس، السفح الشمالي", da: "غراس، الجيهة الشمالية" }, part: { en: "Root", fr: "Racine", ar: "الجذر", da: "الجدر" }, note: { en: "Aged six years before grinding", fr: "Vieillie six ans avant d’être broyée", ar: "يُعتَّق ست سنوات قبل الطحن", da: "كيتعتّق ستة سنين قبل الطحين" }, own: true },
  { key: "orris", name: { en: "Orris butter", fr: "Beurre d’iris", ar: "زبدة السوسن", da: "زبدة السوسن" }, from: { en: "Made in the atelier", fr: "Fait à l’atelier", ar: "تُصنع في المشغل", da: "كتصاوب ف الأتولييه" }, part: { en: "From the iris root", fr: "Issu de la racine d’iris", ar: "من جذر السوسن", da: "من الجدر ديال السوسن" }, note: { en: "Forty kilos of root to one of butter", fr: "Quarante kilos de racines pour un kilo de beurre", ar: "أربعون كيلوغرامًا من الجذور لكيلوغرام واحد من الزبدة", da: "ربعين كيلو ديال الجدور على كيلو واحد ديال الزبدة" }, own: true },
  { key: "bergamot", name: { en: "Calabrian bergamot", fr: "Bergamote de Calabre", ar: "برغموت كالابريا", da: "برغموت كالابريا" }, from: { en: "Reggio Calabria, Italy", fr: "Reggio de Calabre, Italie", ar: "ريدجو كالابريا، إيطاليا", da: "ريدجو كالابريا، إيطاليا" }, part: { en: "Peel", fr: "Zeste", ar: "القشر", da: "القشرة" }, note: { en: "Cold-pressed in December", fr: "Pressée à froid en décembre", ar: "يُعصر على البارد في ديسمبر", da: "كيتعصر بارد ف دجنبر" } },
  { key: "pepper", name: { en: "Pink pepper", fr: "Baies roses", ar: "الفلفل الوردي", da: "الفلفل الوردي" }, from: { en: "La Réunion", fr: "La Réunion", ar: "لا ريونيون", da: "لا ريونيون" }, part: { en: "Berries", fr: "Baies", ar: "الحبّات", da: "الحبّات" }, note: { en: "Dried in the shade", fr: "Séchées à l’ombre", ar: "تُجفَّف في الظل", da: "كينشفو ف الظل" } },
  { key: "vetiver", name: { en: "Haitian vetiver", fr: "Vétiver d’Haïti", ar: "نجيل الهند الهايتي", da: "الفتيفر ديال هايتي" }, from: { en: "Les Cayes, Haiti", fr: "Les Cayes, Haïti", ar: "ليه كاي، هايتي", da: "ليه كاي، هايتي" }, part: { en: "Roots", fr: "Racines", ar: "الجذور", da: "الجدور" }, note: { en: "From one cooperative since 1988", fr: "D’une même coopérative depuis 1988", ar: "من تعاونية واحدة منذ 1988", da: "من تعاونية وحدة من 1988" } },
  { key: "cedar", name: { en: "Atlas cedar", fr: "Cèdre de l’Atlas", ar: "أرز الأطلس", da: "أرز الأطلس" }, from: { en: "Middle Atlas, Morocco", fr: "Moyen Atlas, Maroc", ar: "الأطلس المتوسط، المغرب", da: "الأطلس المتوسط، المغرب" }, part: { en: "Wood", fr: "Bois", ar: "الخشب", da: "الخشب" }, note: { en: "Sawmill offcuts only", fr: "Chutes de scierie uniquement", ar: "من بقايا المنشرة فقط", da: "غير البقايا ديال المنشرة" } },
  { key: "oud", name: { en: "Laotian oud", fr: "Oud du Laos", ar: "العود اللاوسي", da: "العود ديال لاوس" }, from: { en: "Vientiane province, Laos", fr: "Province de Vientiane, Laos", ar: "مقاطعة فيينتيان، لاوس", da: "إقليم فيينتيان، لاوس" }, part: { en: "Resinous wood", fr: "Bois résineux", ar: "خشب راتنجي", da: "خشب فيه العلك" }, note: { en: "Plantation-grown, never wild", fr: "De plantation, jamais sauvage", ar: "مزروع، وليس بريًّا أبدًا", da: "مزروع، عمرو ما كان بري" } },
  { key: "ambrette", name: { en: "Ambrette seed", fr: "Graine d’ambrette", ar: "بذور العنبريّة", da: "زريعة العنبرية" }, from: { en: "Piura, Peru", fr: "Piura, Pérou", ar: "بيورا، البيرو", da: "بيورا، البيرو" }, part: { en: "Seeds", fr: "Graines", ar: "البذور", da: "الزريعة" }, note: { en: "The musk that is a plant", fr: "Le musc qui est une plante", ar: "المسك الذي هو نبات", da: "المسك اللي هو نبتة" } },
  { key: "benzoin", name: { en: "Siam benzoin", fr: "Benjoin de Siam", ar: "جاوي سيام", da: "الجاوي ديال سيام" }, from: { en: "Houaphan, Laos", fr: "Houaphan, Laos", ar: "هوافان، لاوس", da: "هوافان، لاوس" }, part: { en: "Resin tears", fr: "Larmes de résine", ar: "دموع الراتنج", da: "دموع العلك" }, note: { en: "Tapped once a year", fr: "Récolté une fois par an", ar: "يُستخرج مرّة في السنة", da: "كيتجمع مرة ف العام" } },
];

/** The atelier, as four plates. `art` picks the drawn fallback when the photograph is not there yet. */
export const ESSAY: { key: PhotoKey; plate: string; hour: Tx; title: Tx; text: Tx; alt: Tx }[] = [
  { key: "harvest", plate: "I", hour: { en: "04:10", fr: "04:10", ar: "04:10" }, title: { en: "The harvest", fr: "La récolte", ar: "القطاف", da: "القطفة" },
    text: { en: "Twenty people, wicker baskets and head torches. A picker takes about six kilos of roses an hour, and stops the moment the sun reaches the row.", fr: "Vingt personnes, des paniers en osier et des lampes frontales. Un cueilleur ramasse environ six kilos de roses à l’heure, et s’arrête dès que le soleil atteint le rang.", ar: "عشرون شخصًا، وسلال من الخيزران، ومصابيح على الرؤوس. يقطف الواحد نحو ستة كيلوغرامات من الورد في الساعة، ويتوقّف لحظة تبلغ الشمس الصفّ.", da: "عشرين واحد، سلال ديال القصب وضواو فوق الراس. الواحد كيقطف تقريبا ستة كيلو ديال الورد ف الساعة، وكيوقف غير توصل الشمس للصف." },
    alt: { en: "Hands picking pink May roses into a wicker basket at dawn in a field near Grasse, dew on the petals", fr: "Des mains cueillant des roses de mai roses dans un panier en osier à l’aube, dans un champ près de Grasse, de la rosée sur les pétales", ar: "أيدٍ تقطف ورد مايو الوردي في سلّة من الخيزران عند الفجر في حقل قرب غراس، والندى على البتلات", da: "يدين كيقطفو ورد ماي الوردي ف سلة ديال القصب مع الفجر ف فدّان حدا غراس، والندى فوق الوريقات" } },
  { key: "still", plate: "II", hour: { en: "07:30", fr: "07:30", ar: "07:30" }, title: { en: "The copper still", fr: "L’alambic de cuivre", ar: "جهاز التقطير النحاسي", da: "القطّارة ديال النحاس" },
    text: { en: "The petals are weighed within the hour. What is not in the copper by breakfast is composted, not kept.", fr: "Les pétales sont pesés dans l’heure. Ce qui n’est pas dans le cuivre au petit-déjeuner part au compost, rien n’est gardé.", ar: "تُوزن البتلات خلال ساعة. وما لا يكون في النحاس قبل الفطور يذهب سمادًا، ولا يُحتفظ به.", da: "الوريقات كيتوزنو ف ساعة. واللي ما كانش ف النحاس قبل الفطور كيمشي للغبار، ما كيتخبّاش." },
    alt: { en: "An old copper perfume still in a stone distillery, steam rising, baskets of rose petals beside it", fr: "Un vieil alambic de parfumeur en cuivre dans une distillerie en pierre, de la vapeur qui monte, des paniers de pétales de rose à côté", ar: "جهاز تقطير عطور نحاسي قديم في معمل تقطير حجري، والبخار يتصاعد، وسلال من بتلات الورد بجانبه", da: "قطّارة قديمة ديال النحاس ف معمل ديال الحجر، البخار طالع، وسلال ديال وريقات الورد حداها" } },
  { key: "organ", plate: "III", hour: { en: "14:00", fr: "14:00", ar: "14:00" }, title: { en: "The organ", fr: "L’orgue", ar: "الأرغن", da: "الأورغ" },
    text: { en: "214 vials in three tiers around one desk. Each perfumer works alone here, one formula at a time, with a pencil and a scale that reads to a hundredth of a gram.", fr: "214 fioles sur trois gradins autour d’un seul bureau. Chaque parfumeur y travaille seul, une formule à la fois, avec un crayon et une balance précise au centième de gramme.", ar: "214 قارورة صغيرة على ثلاث درجات حول مكتب واحد. يعمل كل عطّار هنا وحده، تركيبة واحدة في كل مرة، بقلم رصاص وميزان يقيس حتى جزء من مئة من الغرام.", da: "214 قرعة صغيرة ف تلاتة ديال الدروج دايرين ببيرو واحد. كل عطّار كيخدم هنا بوحدو، تركيبة وحدة ف المرة، بقلم ديال الرصاص وميزان كيقيس حتى لجزء من مية ديال الغرام." },
    alt: { en: "A perfumer's organ: tiers of small amber glass vials around a wooden desk, a hand holding a paper blotter", fr: "L’orgue d’un parfumeur : des gradins de petites fioles en verre ambré autour d’un bureau en bois, une main tenant une mouillette", ar: "أرغن العطّار: درجات من القوارير الزجاجية الكهرمانية الصغيرة حول مكتب خشبي، ويد تمسك شريط اختبار ورقيًّا", da: "الأورغ ديال العطّار: دروج ديال قريعات صغار ديال الزاج العنبري دايرين ببيرو ديال الخشب، ويد شادة ورقة ديال التجريب" } },
  { key: "materials", plate: "IV", hour: { en: "All year", fr: "Toute l’année", ar: "طوال السنة", da: "العام كامل" }, title: { en: "The table", fr: "La table", ar: "الطاولة", da: "الطبلة" },
    text: { en: "Roots, resins, peels and seeds as they arrive, before anything is done to them. New material is smelled blind by all four before it is allowed on a shelf.", fr: "Racines, résines, zestes et graines tels qu’ils arrivent, avant toute transformation. Chaque nouvelle matière est sentie à l’aveugle par les quatre avant d’avoir droit à une étagère.", ar: "جذور وراتنجات وقشور وبذور كما تصل، قبل أن يُفعل بها أي شيء. ويشمّ الأربعة كل مادة جديدة دون معرفة اسمها قبل أن يُسمح لها بمكان على الرف.", da: "جدور، علك، قشور وزريعة كيف كيوصلو، قبل ما يتدار ليهم والو. أي مادة جديدة كيشمّوها الربعة بلا ما يعرفو شنو هي قبل ما تدخل للرف." },
    alt: { en: "Raw perfume materials laid out on dark slate: iris roots, vetiver, resin tears, dried rose buds and orange peel", fr: "Des matières premières de parfumerie disposées sur une ardoise sombre : racines d’iris, vétiver, larmes de résine, boutons de rose séchés et zeste d’orange", ar: "مواد عطرية خام مصفوفة على لوح أردواز داكن: جذور السوسن، ونجيل الهند، ودموع الراتنج، وبراعم ورد مجفّفة، وقشر برتقال", da: "مواد خام ديال العطر مصفوفين فوق لوحة ديال الحجر الكحل: جدور السوسن، الفتيفر، دموع العلك، الورد الناشف وقشور الليمون" } },
];

/** A bottle is refilled, not replaced. */
export const REFILL: { n: string; title: Tx; text: Tx }[] = [
  { n: "I", title: { en: "Bring it, or post it", fr: "Apportez-le, ou envoyez-le", ar: "أحضرها، أو أرسلها بالبريد", da: "جيبها، ولا صيفطها فالبوسطة" }, text: { en: "Either boutique takes it across the counter. By post we send a padded case with the return label already on it.", fr: "Les deux boutiques le prennent au comptoir. Par la poste, nous envoyons un étui rembourré avec l’étiquette de retour déjà collée.", ar: "يستلمها أيّ من المتجرين عبر الكاونتر. وبالبريد نرسل علبة مبطّنة عليها ملصق الإرجاع جاهزًا.", da: "جوج الحوانت كيقبلوها ف الكونطوار. وفالبوسطة كنصيفطو ليك علبة مبطّنة وفيها الإتيكيت ديال الرجوع واجدة." } },
  { n: "II", title: { en: "Washed, filled, sealed", fr: "Lavé, rempli, scellé", ar: "تُغسل، وتُملأ، وتُختم", da: "كتغسل، كتعمر، وكتختم" }, text: { en: "The glass is rinsed in alcohol, filled from the same batch book as the original and sealed by hand with a new collar.", fr: "Le verre est rincé à l’alcool, rempli selon le même registre de fabrication que l’original et scellé à la main avec une nouvelle bague.", ar: "يُشطف الزجاج بالكحول، ويُملأ من سجلّ الدفعة نفسه الذي صُنع منه الأصل، ويُختم باليد بطوق جديد.", da: "الزاج كيتشلل بالكحول، كيتعمر من نفس الكارني ديال الصنعة بحال الأصلية، وكيتختم باليد بطوق جديد." } },
  { n: "III", title: { en: "The year is engraved", fr: "L’année est gravée", ar: "تُنقش السنة", da: "العام كيتنقش" }, text: { en: "Each refill adds its year under the first, on the base. The oldest bottle we still fill carries twenty-six.", fr: "Chaque recharge ajoute son année sous la première, sur la base. Le plus ancien flacon que nous remplissons encore en porte vingt-six.", ar: "كل تعبئة تضيف سنتها تحت الأولى، على قاعدة القارورة. وأقدم قارورة ما زلنا نعبّئها تحمل ستًّا وعشرين سنة.", da: "كل تعبئة كتزيد العام ديالها تحت اللول، ف القاعدة. وأقدم قرعة باقيين كنعمروها فيها ستة وعشرين عام." } },
];

export const BOUTIQUES: { id: string; city: Tx; name: Tx; address: string[]; hours: [Tx, MaybeTime][]; does: Tx; way: Tx; open: [number, number, number, number] }[] = [
  {
    id: "grasse", city: { en: "Grasse", fr: "Grasse", ar: "غراس", da: "غراس" }, name: { en: "The atelier", fr: "L’atelier", ar: "المشغل", da: "الأتولييه" }, address: ["14 rue de la Fontette", "06130 Grasse"],
    hours: [[{ en: "Tuesday to Saturday", fr: "Du mardi au samedi", ar: "من الثلاثاء إلى السبت", da: "من التلات حتى للسبت" }, "10:00 – 18:00"], [{ en: "Sunday and Monday", fr: "Dimanche et lundi", ar: "الأحد والإثنين", da: "الحد والتنين" }, { en: "Closed", fr: "Fermé", ar: "مغلق", da: "مسدود" }], [{ en: "May to mid-June", fr: "De mai à mi-juin", ar: "من مايو إلى منتصف يونيو", da: "من ماي حتى لنص يونيو" }, { en: "The field, by arrangement", fr: "Le champ, sur rendez-vous", ar: "الحقل، باتّفاق مسبق", da: "الفدّان، بالموعد" }]],
    does: { en: "Consultations, refills, engraving and the cellar.", fr: "Consultations, recharges, gravure et la cave.", ar: "الاستشارات، والتعبئة، والنقش، والقبو.", da: "الاستشارات، التعبئة، النقش، والكاڤ." },
    way: { en: "Twenty-five minutes by train from Cannes. Taxis wait at the station; the atelier is in the old town, behind the cathedral.", fr: "Vingt-cinq minutes de train depuis Cannes. Des taxis attendent à la gare ; l’atelier est dans la vieille ville, derrière la cathédrale.", ar: "خمس وعشرون دقيقة بالقطار من كان. تنتظر سيارات الأجرة عند المحطة؛ والمشغل في المدينة القديمة خلف الكاتدرائية.", da: "خمسة وعشرين دقيقة فالتران من كان. الطاكسيات كيتسناو ف لاكار؛ والأتولييه ف المدينة القديمة، مور الكاتدرائية." },
    open: [2, 6, 10, 18],
  },
  {
    id: "paris", city: { en: "Paris", fr: "Paris", ar: "باريس", da: "باريس" }, name: { en: "The boutique", fr: "La boutique", ar: "المتجر", da: "البوتيك" }, address: ["9 rue de Castiglione", "75001 Paris"],
    hours: [[{ en: "Monday to Saturday", fr: "Du lundi au samedi", ar: "من الإثنين إلى السبت", da: "من التنين حتى للسبت" }, "11:00 – 19:00"], [{ en: "Sunday", fr: "Dimanche", ar: "الأحد", da: "الحد" }, { en: "Closed", fr: "Fermé", ar: "مغلق", da: "مسدود" }], [{ en: "December", fr: "Décembre", ar: "ديسمبر", da: "دجنبر" }, { en: "Open until 20:00", fr: "Ouvert jusqu’à 20:00", ar: "مفتوح حتى 20:00", da: "محلول حتى ل 20:00" }]],
    does: { en: "Consultations, refills and the whole collection.", fr: "Consultations, recharges et toute la collection.", ar: "الاستشارات، والتعبئة، والمجموعة كاملة.", da: "الاستشارات، التعبئة، والكوليكسيون كاملة." },
    way: { en: "Between place Vendôme and the Tuileries garden. Métro Tuileries or Concorde, both five minutes on foot.", fr: "Entre la place Vendôme et le jardin des Tuileries. Métro Tuileries ou Concorde, à cinq minutes à pied.", ar: "بين ساحة فاندوم وحديقة التويلري. محطة مترو Tuileries أو Concorde، كلتاهما على بُعد خمس دقائق سيرًا.", da: "بين ساحة ڤاندوم والجردة ديال التويلري. الميترو Tuileries ولا Concorde، بجوج خمسة دقايق على رجليك." },
    open: [1, 6, 11, 19],
  },
];
/** A cell of opening hours: a time range shared by every language, or words. */
export type MaybeTime = string | Tx;

/** Forty minutes with a perfumer. */
export const CONSULT: { at: string; title: Tx; text: Tx }[] = [
  { at: "0′", title: { en: "Raw materials, unnamed", fr: "Des matières premières, sans nom", ar: "مواد خام، بلا أسماء", da: "مواد خام، بلا سميات" }, text: { en: "Eight blotters with no labels. You say which you would smell again.", fr: "Huit mouillettes sans étiquette. Vous dites lesquelles vous sentiriez à nouveau.", ar: "ثمانية شرائط اختبار بلا ملصقات. تقول أيّها تودّ أن تشمّه مرّة أخرى.", da: "تمنية ديال الورقات بلا إتيكيت. نتا كتقول شمن وحدة بغيتي تعاود تشمّها." } },
  { at: "12′", title: { en: "Three finished scents", fr: "Trois parfums finis", ar: "ثلاثة عطور مكتملة", da: "تلاتة ديال العطور واجدين" }, text: { en: "Chosen from what you kept. One on each wrist, one on paper.", fr: "Choisis d’après ce que vous avez gardé. Un sur chaque poignet, un sur papier.", ar: "تُختار بناءً على ما احتفظت به. واحد على كل معصم، وواحد على الورق.", da: "مختارين على حساب داكشي اللي خلّيتي. واحد ف كل معصم، وواحد ف الورقة." } },
  { at: "28′", title: { en: "A walk round the block", fr: "Un tour du pâté de maisons", ar: "جولة حول المبنى", da: "دورة ف الحومة" }, text: { en: "A scent changes in the first half hour. So you leave, and come back.", fr: "Un parfum change dans la première demi-heure. Alors vous sortez, et vous revenez.", ar: "يتغيّر العطر في نصف الساعة الأولى. لذا تخرج، ثم تعود.", da: "العطر كيتبدّل ف النص ساعة اللولة. داكشي علاش كتخرج، ومن بعد كترجع." } },
  { at: "40′", title: { en: "Two samples, a week", fr: "Deux échantillons, une semaine", ar: "عيّنتان، وأسبوع", da: "جوج عينات، وسيمانة" }, text: { en: "You go home with two vials. Nothing is for sale in the room.", fr: "Vous repartez avec deux fioles. Rien n’est à vendre dans la pièce.", ar: "تعود إلى بيتك بقارورتين صغيرتين. لا شيء معروض للبيع في الغرفة.", da: "كترجع للدار بجوج قريعات صغار. حتى حاجة ما كتباع ف البيت." } },
];

/** Values the consultation form keeps: the perfume names, or "unknown". */
export const SCENT_CHOICES = [...PERFUMES.map((p) => p.name), "unknown"];
export const UNKNOWN_SCENT: Tx = { en: "I don't know yet", fr: "Je ne sais pas encore", ar: "لا أعرف بعد", da: "باقي ما عرفتش" };

export const FAQ: [Tx, Tx][] = [
  [{ en: "What happens at a consultation?", fr: "Comment se déroule une consultation ?", ar: "ماذا يحدث في الاستشارة؟", da: "شنو كيوقع ف الاستشارة؟" },
    { en: "Forty minutes with a perfumer in the Grasse atelier or the Paris boutique. You smell raw materials first, then three or four finished scents chosen for you. Nothing is for sale in the room.", fr: "Quarante minutes avec un parfumeur, à l’atelier de Grasse ou à la boutique de Paris. Vous sentez d’abord des matières premières, puis trois ou quatre parfums finis choisis pour vous. Rien n’est à vendre dans la pièce.", ar: "أربعون دقيقة مع عطّار في مشغل غراس أو متجر باريس. تشمّ المواد الخام أولًا، ثم ثلاثة أو أربعة عطور مكتملة اختيرت لك. لا شيء معروض للبيع في الغرفة.", da: "ربعين دقيقة مع عطّار ف الأتولييه ديال غراس ولا البوتيك ديال باريس. كتشمّ المواد الخام هي اللولة، ومن بعد تلاتة ولا ربعة ديال العطور واجدين مختارين ليك. حتى حاجة ما كتباع ف البيت." }],
  [{ en: "Can I order a bespoke perfume?", fr: "Puis-je commander un parfum sur mesure ?", ar: "هل يمكنني طلب عطر خاص؟", da: "واش نقدر نطلب عطر على القياس؟" },
    { en: "Yes. A bespoke scent takes between eight and fourteen months, starts with two visits and is formulated by one perfumer only. There are six commissions a year.", fr: "Oui. Un parfum sur mesure demande entre huit et quatorze mois, commence par deux visites et est composé par un seul parfumeur. Il y a six commandes par an.", ar: "نعم. يستغرق العطر الخاص بين ثمانية وأربعة عشر شهرًا، ويبدأ بزيارتين، ويركّبه عطّار واحد فقط. وهناك ست طلبات في السنة.", da: "إيه. العطر على القياس كياخد بين تمنية وربعطاش شهر، كيبدا بجوج زيارات وكيركّبو عطّار واحد برك. كاينين ستة ديال الطلبات ف العام." }],
  [{ en: "Do you ship outside Europe?", fr: "Livrez-vous hors d’Europe ?", ar: "هل تشحنون خارج أوروبا؟", da: "واش كتصيفطو برا أوروبا؟" },
    { en: "To the United States, the United Kingdom, Switzerland and Japan, by insured courier, within five working days. Discovery sets ship everywhere.", fr: "Aux États-Unis, au Royaume-Uni, en Suisse et au Japon, par coursier assuré, sous cinq jours ouvrés. Les coffrets découverte sont livrés partout.", ar: "إلى الولايات المتحدة والمملكة المتحدة وسويسرا واليابان، عبر شركة شحن مؤمَّنة، خلال خمسة أيام عمل. أمّا علب الاكتشاف فتُشحن إلى كل مكان.", da: "لميريكان، لنگلترا، لسويسرا وللجابون، مع شركة ديال التوصيل مأمنة، ف خمسة أيام ديال الخدمة. والعلب ديال الاكتشاف كنصيفطوها لكل بلاصة." }],
  [{ en: "Are the bottles refillable?", fr: "Les flacons sont-ils rechargeables ?", ar: "هل القوارير قابلة لإعادة التعبئة؟", da: "واش القرعات كيتعاودو يتعمرو؟" },
    { en: "Every bottle is refillable in either boutique or by post; a refill costs 60% of the original and the glass is engraved with the year of the first fill.", fr: "Chaque flacon se recharge dans les deux boutiques ou par la poste ; une recharge coûte 60 % du prix d’origine et le verre est gravé de l’année du premier remplissage.", ar: "كل قارورة قابلة لإعادة التعبئة في أيّ من المتجرين أو بالبريد؛ وتكلّف التعبئة 60% من السعر الأصلي، ويُنقش على الزجاج عام التعبئة الأولى.", da: "كل قرعة تقدر تعاود تعمرها ف جوج الحوانت ولا فالبوسطة؛ التعبئة كتسوى 60% من الثمن الأصلي، والزاج كيتنقش عليه العام ديال أول تعبئة." }],
];
