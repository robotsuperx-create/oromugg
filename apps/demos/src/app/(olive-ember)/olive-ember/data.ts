import type { MaybeTx, Tx } from "@/kit/i18n/core";

export const BASE = "/olive-ember";
export const TAX = 0.08875;

export type Diet = "V" | "VG" | "GF";
export type Allergen = "Dairy" | "Gluten" | "Molluscs" | "Sesame" | "Nuts" | "Fish" | "Eggs";
export type Dish = { id: string; name: Tx; desc: Tx; price: number; diet: Diet[]; allergens: Allergen[]; img?: string; popular?: boolean };
export type Section = { id: string; cat: Tx; note?: Tx; items: Dish[] };

export const MENU: Section[] = [
  { id: "small", cat: { en: "Small plates", fr: "Petites assiettes", ar: "أطباق صغيرة", da: "طباسل صغار" }, note: { en: "Two or three per person to start.", fr: "Deux ou trois par personne pour commencer.", ar: "طبقان أو ثلاثة لكل شخص في البداية.", da: "جوج ولا تلاتة لكل واحد باش تبداو." }, items: [
    { id: "lab", price: 12, diet: ["V"], allergens: ["Dairy", "Gluten"],
      name: { en: "Labneh, hot honey, za'atar", fr: "Labneh, miel pimenté, za’atar", ar: "لبنة، عسل حار، زعتر", da: "لبنة، عسل حارّ، زعتر" },
      desc: { en: "House-strained labneh, wildflower honey with Calabrian chilli, warm flatbread.", fr: "Labneh égouttée maison, miel de fleurs sauvages au piment de Calabre, galette chaude.", ar: "لبنة مصفّاة في مطبخنا، عسل أزهار برية بفلفل كالابريا الحار، وخبز رقيق ساخن.", da: "لبنة مصفّية عندنا، عسل الورد البري مع فلفل كالابريا الحار، وخبز رقيق سخون." } },
    { id: "oct", price: 19, diet: ["GF"], allergens: ["Molluscs", "Sesame"], img: "octopus", popular: true,
      name: { en: "Charred octopus, chickpea, lemon", fr: "Poulpe grillé, pois chiches, citron", ar: "أخطبوط مشوي على الجمر، حمّص، ليمون", da: "قرنيط مشوي، حمص، حامض" },
      desc: { en: "Spanish octopus braised then charred, smoked chickpea purée, preserved lemon.", fr: "Poulpe d’Espagne braisé puis saisi au feu, purée de pois chiches fumée, citron confit.", ar: "أخطبوط إسباني مطهو ببطء ثم مشوي، هريس حمّص مدخّن، وليمون مخلّل.", da: "قرنيط من صبانيا طايب على خاطرو ومن بعد مشوي، بيري ديال الحمص مدخّن، وحامض مرقد." } },
    { id: "bur", price: 16, diet: ["V"], allergens: ["Dairy", "Gluten"],
      name: { en: "Burrata, blistered tomatoes", fr: "Burrata, tomates éclatées", ar: "بوراتا، طماطم محمّصة", da: "بوراتا، مطيشة محمّرة" },
      desc: { en: "Puglian burrata, oven-blistered heirloom tomatoes, basil oil, sourdough crumb.", fr: "Burrata des Pouilles, tomates anciennes éclatées au four, huile de basilic, chapelure au levain.", ar: "بوراتا من بوليا، طماطم بلدية محمّصة في الفرن، زيت الريحان، وفتات خبز العجين المخمّر.", da: "بوراتا من بوليا، مطيشة بلدية محمّرة ف الفران، زيت الحبق، وفتات ديال خبز الخميرة البلدية." } },
    { id: "muh", price: 11, diet: ["VG"], allergens: ["Nuts", "Gluten"],
      name: { en: "Muhammara, walnuts, pomegranate", fr: "Muhammara, noix, grenade", ar: "محمّرة، جوز، رمان", da: "محمّرة، كركاع، رمان" },
      desc: { en: "Roasted red pepper and walnut dip with pomegranate molasses, crudités.", fr: "Crème de poivrons rouges rôtis et de noix, mélasse de grenade, crudités.", ar: "صلصة الفلفل الأحمر المشوي والجوز بدبس الرمان، مع خضار نيئة.", da: "دبّاغة ديال الفلفلة الحمرا المشوية والكركاع بدبس الرمان، مع خضرة طرية." } },
  ]},
  { id: "fire", cat: { en: "From the fire", fr: "Au feu de bois", ar: "من النار", da: "من العافية" }, note: { en: "Cooked over oak in the wood oven. Made to share.", fr: "Cuits au chêne dans le four à bois. À partager.", ar: "تُطهى على خشب البلوط في فرن الحطب. للمشاركة.", da: "كيطيبو على حطب البلوط ف فران الحطب. باش تقسموهم." }, items: [
    { id: "rib", price: 42, diet: ["GF"], allergens: [], img: "ribeye", popular: true,
      name: { en: "Dry-aged ribeye, charred leeks", fr: "Entrecôte maturée, poireaux grillés", ar: "ريب آي معتّق، كرّاث مشوي", da: "ريب آي معتّق، بوارو مشوي" },
      desc: { en: "28-day dry-aged ribeye (16 oz) from Hudson Valley, salsa verde, leeks from the embers.", fr: "Entrecôte maturée 28 jours (16 oz, environ 450 g) de la Hudson Valley, salsa verde, poireaux cuits sous la braise.", ar: "ريب آي معتّق 28 يومًا (16 أونصة، نحو 450 غ) من وادي هدسون، صلصة خضراء، وكرّاث مطهو في الجمر.", da: "ريب آي معتّق 28 يوم (16 أونصة، تقريبا 450 غرام) من وادي هدسون، صلصة خضرا، وبوارو طايب ف الجمر." } },
    { id: "lam", price: 34, diet: ["GF"], allergens: ["Dairy"],
      name: { en: "Lamb shoulder, pomegranate, mint", fr: "Épaule d’agneau, grenade, menthe", ar: "كتف خروف، رمان، نعناع", da: "كتف الحولي، رمان، نعناع" },
      desc: { en: "Eight-hour lamb shoulder, pomegranate glaze, mint yoghurt. Serves two.", fr: "Épaule d’agneau cuite huit heures, laquée à la grenade, yaourt à la menthe. Pour deux.", ar: "كتف خروف مطهو ثماني ساعات، بطلاء الرمان، ولبن بالنعناع. يكفي شخصين.", da: "كتف الحولي طايب تمن سوايع، مدهون بالرمان، وياغورت بالنعناع. كافي جوج." } },
    { id: "cau", price: 22, diet: ["V", "GF"], allergens: ["Sesame", "Nuts", "Dairy"],
      name: { en: "Whole cauliflower, tahini, pine nuts", fr: "Chou-fleur entier, tahini, pignons", ar: "قرنبيط كامل، طحينة، صنوبر", da: "شيفلور كامل، طحينة، صنوبر" },
      desc: { en: "Roasted whole in the oven, tahini, brown butter pine nuts, sumac.", fr: "Rôti entier au four, tahini, pignons au beurre noisette, sumac.", ar: "يُشوى كاملًا في الفرن، مع طحينة، وصنوبر بالزبدة المحمّرة، وسمّاق.", da: "مشوي كامل ف الفران، طحينة، صنوبر بالزبدة المحمّرة، وسماق." } },
    { id: "bas", price: 31, diet: ["GF"], allergens: ["Fish"], img: "fish",
      name: { en: "Sea bass, fennel, green olive", fr: "Bar, fenouil, olive verte", ar: "قاروص، شمر، زيتون أخضر", da: "قاروص، بسباس، زيتون خضر" },
      desc: { en: "Whole Mediterranean sea bass, shaved fennel, Castelvetrano olive salsa.", fr: "Bar de Méditerranée entier, fenouil en fines lamelles, salsa d’olives Castelvetrano.", ar: "قاروص متوسطي كامل، شرائح شمر رقيقة، وصلصة زيتون كاستلفيترانو.", da: "قاروص متوسطي كامل، بسباس مقطّع رقيق، وصلصة ديال زيتون كاستلفيترانو." } },
  ]},
  { id: "bread", cat: { en: "Bread & sweets", fr: "Pains & douceurs", ar: "خبز وحلويات", da: "الخبز والحلو" }, items: [
    { id: "fla", price: 14, diet: ["V"], allergens: ["Gluten", "Dairy"], img: "flatbread", popular: true,
      name: { en: "Ember flatbread, burrata, tomato", fr: "Galette à la braise, burrata, tomate", ar: "خبز الجمر، بوراتا، طماطم", da: "خبز الجمر، بوراتا، مطيشة" },
      desc: { en: "Long-fermented dough, tomato, burrata, oregano, finished with olive oil.", fr: "Pâte à longue fermentation, tomate, burrata, origan, filet d’huile d’olive.", ar: "عجين مخمّر طويلًا، طماطم، بوراتا، أوريغانو، ولمسة أخيرة من زيت الزيتون.", da: "عجينة مخمّرة مدة طويلة، مطيشة، بوراتا، زعتر، وشوية ديال زيت الزيتون ف اللخر." } },
    { id: "cak", price: 11, diet: ["V"], allergens: ["Gluten", "Dairy", "Eggs"], img: "dessert",
      name: { en: "Olive oil cake, roasted figs", fr: "Gâteau à l’huile d’olive, figues rôties", ar: "كعكة زيت الزيتون، تين محمّص", da: "كيكة بزيت الزيتون، كرموس مشوي" },
      desc: { en: "Moist olive oil cake, figs roasted in honey, crème fraîche.", fr: "Gâteau moelleux à l’huile d’olive, figues rôties au miel, crème fraîche.", ar: "كعكة طرية بزيت الزيتون، تين محمّص بالعسل، وقشدة طازجة.", da: "كيكة طرية بزيت الزيتون، كرموس مشوي بالعسل، وكريمة فريش." } },
    { id: "bak", price: 11, diet: ["V"], allergens: ["Nuts", "Gluten", "Dairy"],
      name: { en: "Pistachio baklava, orange blossom", fr: "Baklava à la pistache, fleur d’oranger", ar: "بقلاوة بالفستق، ماء الزهر", da: "بقلاوة بالبيسطاش، ماء الزهر" },
      desc: { en: "Made in house each morning, orange blossom syrup, rose petals.", fr: "Faite maison chaque matin, sirop à la fleur d’oranger, pétales de rose.", ar: "تُحضَّر في مطبخنا كل صباح، مع شراب ماء الزهر وبتلات الورد.", da: "كنوجدوها عندنا كل صباح، بشربات ماء الزهر ووريقات الورد." } },
  ]},
];

/** Wine names are the producers' own and stay as written; the notes are translated. */
export const DRINKS: { cat: Tx; items: [MaybeTx, Tx, number][] }[] = [
  { cat: { en: "Wine by the glass", fr: "Vins au verre", ar: "نبيذ بالكأس", da: "النبيذ بالكاس" }, items: [
    ["Assyrtiko, Santorini 2023", { en: "Crisp, saline, citrus", fr: "Vif, salin, agrumes", ar: "منعش، مالح قليلًا، حمضيات", da: "فريش، فيه شوية ديال الملحة، حوامض" }, 16],
    ["Xinomavro rosé, Naoussa 2023", { en: "Dry, wild strawberry", fr: "Sec, fraise des bois", ar: "جاف، فراولة برية", da: "ناشف، فريز بري" }, 14],
    ["Nero d'Avola, Sicily 2021", { en: "Plum, dried herbs", fr: "Prune, herbes séchées", ar: "برقوق، أعشاب مجففة", da: "برقوق، عشوب ناشفين" }, 15],
    [{ en: "Orange: Rkatsiteli, Kakheti 2022", fr: "Orange : Rkatsiteli, Kakheti 2022", ar: "نبيذ برتقالي: Rkatsiteli, Kakheti 2022", da: "نبيذ برتقالي: Rkatsiteli, Kakheti 2022" }, { en: "Amber, apricot, tea", fr: "Ambré, abricot, thé", ar: "كهرماني، مشمش، شاي", da: "لون العنبر، مشماش، أتاي" }, 17],
  ] },
  { cat: { en: "Cocktails", fr: "Cocktails", ar: "كوكتيلات", da: "كوكتيلات" }, items: [
    ["Ember Negroni", { en: "Smoked gin, Campari, vermouth", fr: "Gin fumé, Campari, vermouth", ar: "جين مدخّن، كامباري، فيرموث", da: "جين مدخّن، كامباري، فيرموث" }, 17],
    [{ en: "Fig & thyme spritz", fr: "Spritz figue & thym", ar: "سبريتز التين والزعتر", da: "سبريتز الكرموس والزعتر" }, { en: "Fig shrub, cava, thyme", fr: "Shrub de figue, cava, thym", ar: "شراب التين بالخل، كافا، زعتر", da: "شراب الكرموس بالخل، كافا، زعتر" }, 15],
    [{ en: "Garden (no alcohol)", fr: "Garden (sans alcool)", ar: "Garden (بدون كحول)", da: "Garden (بلا كحول)" }, { en: "Cucumber, mint, lime, tonic", fr: "Concombre, menthe, citron vert, tonic", ar: "خيار، نعناع، ليم، تونيك", da: "خيار، نعناع، ليمون خضر، تونيك" }, 10],
  ] },
];

export const ALL = MENU.flatMap((s) => s.items);
export const dish = (id: string) => ALL.find((d) => d.id === id)!;
export const usd = (n: number) => `$${n.toFixed(2)}`;
export const DIETS: Record<Diet, Tx> = {
  V: { en: "Vegetarian", fr: "Végétarien", ar: "نباتي", da: "نباتي" },
  VG: { en: "Vegan", fr: "Végétalien", ar: "نباتي صرف", da: "ڤيغان" },
  GF: { en: "Gluten-free", fr: "Sans gluten", ar: "خالٍ من الغلوتين", da: "بلا غلوتين" },
};
/** The marks printed beside a dish. French menus write SG for sans gluten. */
export const DIET_MARK: Record<Diet, Tx> = {
  V: { en: "V", fr: "V", ar: "V" },
  VG: { en: "VG", fr: "VG", ar: "VG" },
  GF: { en: "GF", fr: "SG", ar: "GF" },
};
export const ALLERGENS: Record<Allergen, Tx> = {
  Dairy: { en: "dairy", fr: "produits laitiers", ar: "الحليب ومشتقاته", da: "الحليب ومشتقاتو" },
  Gluten: { en: "gluten", fr: "gluten", ar: "الغلوتين", da: "الغلوتين" },
  Molluscs: { en: "molluscs", fr: "mollusques", ar: "الرخويات", da: "الرخويات" },
  Sesame: { en: "sesame", fr: "sésame", ar: "السمسم", da: "الجلجلان" },
  Nuts: { en: "nuts", fr: "fruits à coque", ar: "المكسرات", da: "الفواكه الجافة" },
  Fish: { en: "fish", fr: "poisson", ar: "السمك", da: "الحوت" },
  Eggs: { en: "eggs", fr: "œufs", ar: "البيض", da: "البيض" },
};

export const HOURS: [Tx, string][] = [
  [{ en: "Tuesday – Thursday", fr: "Mardi – jeudi", ar: "الثلاثاء – الخميس", da: "التلات – الخميس" }, "17:30 – 22:30"],
  [{ en: "Friday – Saturday", fr: "Vendredi – samedi", ar: "الجمعة – السبت", da: "الجمعة – السبت" }, "17:30 – 23:30"],
  [{ en: "Sunday", fr: "Dimanche", ar: "الأحد", da: "الحد" }, "12:00 – 15:00, 17:30 – 22:00"],
  [{ en: "Monday", fr: "Lundi", ar: "الاثنين", da: "التنين" }, "closed"],
];
export const CLOSED: Tx = { en: "Closed", fr: "Fermé", ar: "مغلق", da: "مسدود" };
export const ADDRESS = "214 Wythe Ave, Brooklyn, NY 11249";
export const PHONE = { label: "(718) 555-0123", href: "tel:+17185550123" };
export const EMAIL = "hello@oliveember.example";

/** The same opening hours as minutes after midnight, New York time. Index 0 is Sunday. */
export const SERVICE: [number, number][][] = [
  [[720, 900], [1050, 1320]],
  [],
  [[1050, 1350]],
  [[1050, 1350]],
  [[1050, 1350]],
  [[1050, 1410]],
  [[1050, 1410]],
];

/** The home page carte: the menu regrouped the way the kitchen sends it out. */
export const CARTE: { id: string; title: Tx; note: Tx; ids: string[]; anchor: string }[] = [
  { id: "small", title: { en: "Small plates", fr: "Petites assiettes", ar: "أطباق صغيرة", da: "طباسل صغار" }, note: { en: "two or three each, to start", fr: "deux ou trois chacun, pour commencer", ar: "اثنان أو ثلاثة لكلٍّ منكم، للبداية", da: "جوج ولا تلاتة لكل واحد، باش تبداو" }, ids: ["lab", "oct", "bur", "muh"], anchor: "small" },
  { id: "oven", title: { en: "From the oven", fr: "Du four", ar: "من الفرن", da: "من الفران" }, note: { en: "ninety seconds to forty minutes", fr: "de quatre-vingt-dix secondes à quarante minutes", ar: "من تسعين ثانية إلى أربعين دقيقة", da: "من تسعين ثانية حتى لربعين دقيقة" }, ids: ["fla", "cau"], anchor: "fire" },
  { id: "share", title: { en: "Whole, to share", fr: "Entiers, à partager", ar: "كاملة، للمشاركة", da: "كاملين، باش تقسموهم" }, note: { en: "carved at the pass, for two or more", fr: "découpés au passe, pour deux ou plus", ar: "تُقطَّع عند منصة التقديم، لشخصين أو أكثر", da: "كيتقطعو ف الكونتوار، لجوج ولا كثر" }, ids: ["bas", "lam", "rib"], anchor: "fire" },
  { id: "sweet", title: { en: "Sweets", fr: "Douceurs", ar: "حلويات", da: "الحلو" }, note: { en: "baked in the falling heat", fr: "cuites dans la chaleur qui retombe", ar: "تُخبز في حرارة الفرن وهي تنخفض", da: "كيطيبو ف السخانة وهي كتنقص" }, ids: ["cak", "bak"], anchor: "bread" },
];

/** One day of the wood oven, lit at noon. `h` is hours after 12:00; temperatures are in °C. */
export type OvenStop = { h: number; time: string; title: Tx; back: number; front: number; text: Tx; cooking: Tx[] };
export const OVEN_DAY: OvenStop[] = [
  { h: 0, time: "12:00", back: 20, front: 20,
    title: { en: "The fire is lit", fr: "On allume le feu", ar: "إشعال النار", da: "كنشعلو العافية" },
    text: { en: "Forty kilos of oak and cherry, stacked at the back. Nobody cooks for the first two hours: the brick has to drink the heat before it gives any back.", fr: "Quarante kilos de chêne et de cerisier, empilés au fond. Personne ne cuisine pendant les deux premières heures : la brique doit boire la chaleur avant d’en rendre.", ar: "أربعون كيلوغرامًا من خشب البلوط والكرز مرصوصة في العمق. لا أحد يطهو في الساعتين الأوليين: على الطوب أن يشرب الحرارة قبل أن يعيد منها شيئًا.", da: "ربعين كيلو ديال حطب البلوط وحب الملوك مرصوصين اللور. حتى واحد ما كيطيب ف أول جوج سوايع: الياجور خاصو يشرب السخانة عاد يرجعها." },
    cooking: [{ en: "Nothing yet", fr: "Rien pour l’instant", ar: "لا شيء بعد", da: "مازال والو" }] },
  { h: 3, time: "15:00", back: 390, front: 190,
    title: { en: "Bread", fr: "Le pain", ar: "الخبز", da: "الخبز" },
    text: { en: "The first flatbreads test the floor. The dough was mixed two days ago; on a hot floor each one takes ninety seconds and comes out blistered.", fr: "Les premières galettes testent la sole. La pâte a été pétrie il y a deux jours ; sur une sole bien chaude, chacune cuit en quatre-vingt-dix secondes et ressort boursouflée.", ar: "أول أرغفة الخبز الرقيق تختبر أرضية الفرن. عُجن العجين قبل يومين؛ وعلى أرضية ساخنة يحتاج كل رغيف تسعين ثانية ويخرج منتفخًا ومحمّصًا.", da: "أول خبيزات كيجرّبو الأرضية ديال الفران. العجينة تعجنات هادي يوماين؛ وفوق أرضية سخونة كل وحدة كتاخد تسعين ثانية وكتخرج منفوخة ومحمّرة." },
    cooking: [{ en: "Ember flatbread", fr: "Galette à la braise", ar: "خبز الجمر", da: "خبز الجمر" }, { en: "Tomatoes for the burrata", fr: "Tomates pour la burrata", ar: "طماطم البوراتا", da: "المطيشة ديال البوراتا" }] },
  { h: 5.5, time: "17:30", back: 485, front: 250,
    title: { en: "Doors", fr: "Ouverture", ar: "فتح الأبواب", da: "كنحلّو الباب" },
    text: { en: "Full heat. Small plates leave first: octopus charred at the mouth of the oven, peppers blackened for the muhammara, cauliflower already forty minutes in.", fr: "Pleine chaleur. Les petites assiettes partent en premier : le poulpe saisi à la gueule du four, les poivrons noircis pour la muhammara, le chou-fleur déjà au four depuis quarante minutes.", ar: "الحرارة في أوجها. تخرج الأطباق الصغيرة أولًا: أخطبوط يُشوى عند فوهة الفرن، وفلفل يُحرَق للمحمّرة، وقرنبيط قضى أربعين دقيقة في الفرن.", da: "السخانة ف القمة ديالها. الطباسل الصغار هوما اللولين: القرنيط كيتشوى ف فم الفران، الفلفلة كتتحرق للمحمّرة، والشيفلور عندو ربعين دقيقة لداخل." },
    cooking: [{ en: "Charred octopus", fr: "Poulpe grillé", ar: "أخطبوط مشوي", da: "قرنيط مشوي" }, { en: "Whole cauliflower", fr: "Chou-fleur entier", ar: "قرنبيط كامل", da: "شيفلور كامل" }, { en: "Muhammara", fr: "Muhammara", ar: "محمّرة", da: "محمّرة" }] },
  { h: 6.5, time: "18:30", back: 482, front: 252,
    title: { en: "Fish", fr: "Le poisson", ar: "السمك", da: "الحوت" },
    text: { en: "Whole sea bass goes in near the front, where the oven runs at 250°C. Nine minutes, turned once, and straight to the pass with fennel and green olive.", fr: "Le bar entier entre près de l’ouverture, là où le four tourne à 250 °C. Neuf minutes, retourné une fois, et droit au passe avec le fenouil et l’olive verte.", ar: "يدخل القاروص الكامل قرب المقدّمة، حيث تبلغ حرارة الفرن 250 درجة مئوية. تسع دقائق، يُقلب مرة واحدة، ثم مباشرة إلى منصة التقديم مع الشمر والزيتون الأخضر.", da: "القاروص الكامل كيدخل قريب من القدام، فين الفران فيه 250 درجة. تسع دقايق، كنقلبوه مرة وحدة، ونيشان للكونتوار مع البسباس والزيتون الخضر." },
    cooking: [{ en: "Sea bass", fr: "Bar", ar: "قاروص", da: "قاروص" }, { en: "Ember flatbread", fr: "Galette à la braise", ar: "خبز الجمر", da: "خبز الجمر" }] },
  { h: 8, time: "20:00", back: 455, front: 300,
    title: { en: "Embers", fr: "La braise", ar: "الجمر", da: "الجمر" },
    text: { en: "The fire is pulled forward and the coals are raked flat. Ribeye cooks right over them and the leeks are buried in the ash until they collapse.", fr: "On ramène le feu vers l’avant et on étale les braises. L’entrecôte cuit juste au-dessus, et les poireaux sont enfouis sous la cendre jusqu’à ce qu’ils s’effondrent.", ar: "تُسحب النار إلى الأمام ويُسوّى الجمر. يُطهى الريب آي فوقه مباشرة، ويُدفن الكرّاث في الرماد حتى يلين تمامًا.", da: "كنجبدو العافية للقدام وكنفرشو الجمر. الريب آي كيطيب فوقو نيشان، والبوارو كيتدفن ف الرماد حتى كيرطاب مزيان." },
    cooking: [{ en: "Dry-aged ribeye", fr: "Entrecôte maturée", ar: "ريب آي معتّق", da: "ريب آي معتّق" }, { en: "Charred leeks", fr: "Poireaux grillés", ar: "كرّاث مشوي", da: "بوارو مشوي" }] },
  { h: 10.5, time: "22:30", back: 430, front: 265,
    title: { en: "Last orders", fr: "Dernières commandes", ar: "آخر الطلبات", da: "آخر الطلبات" },
    text: { en: "No more wood goes on. Olive oil cake and the last baklava bake in the falling heat. On Fridays and Saturdays this happens an hour later.", fr: "On ne remet plus de bois. Le gâteau à l’huile d’olive et les dernières baklavas cuisent dans la chaleur qui retombe. Les vendredis et samedis, c’est une heure plus tard.", ar: "لا يُضاف مزيد من الحطب. تُخبز كعكة زيت الزيتون وآخر البقلاوة في حرارة تنخفض. أيام الجمعة والسبت يحدث ذلك بعد ساعة.", da: "ما بقيناش كنزيدو الحطب. كيكة زيت الزيتون وآخر البقلاوة كيطيبو ف السخانة وهي كتنقص. نهار الجمعة والسبت كيوقع هادشي ساعة من بعد." },
    cooking: [{ en: "Olive oil cake", fr: "Gâteau à l’huile d’olive", ar: "كعكة زيت الزيتون", da: "كيكة بزيت الزيتون" }, { en: "Pistachio baklava", fr: "Baklava à la pistache", ar: "بقلاوة بالفستق", da: "بقلاوة بالبيسطاش" }] },
  { h: 12.5, time: "00:30", back: 240, front: 165,
    title: { en: "After close", fr: "Après la fermeture", ar: "بعد الإغلاق", da: "من بعد ما نسدّو" },
    text: { en: "Lamb shoulders go in on what is left of the heat and the door is sealed. Eight hours later they come out, and at noon the fire is lit again.", fr: "Les épaules d’agneau entrent dans ce qui reste de chaleur, et la porte est scellée. Elles ressortent huit heures plus tard, et à midi on rallume le feu.", ar: "تدخل أكتاف الخروف على ما تبقّى من الحرارة ويُغلق الباب بإحكام. تخرج بعد ثماني ساعات، وعند الظهر تُشعل النار من جديد.", da: "أكتاف الحولي كيدخلو على داكشي اللي بقى من السخانة وكنسدّو الباب مزيان. كيخرجو من بعد تمن سوايع، ومع الطناش كنشعلو العافية من جديد." },
    cooking: [{ en: "Lamb shoulder, for tomorrow", fr: "Épaule d’agneau, pour demain", ar: "كتف خروف، لليوم التالي", da: "كتف الحولي، ديال غدا" }] },
];

/** Where it comes from. Distances are from the restaurant door. */
export const PRODUCERS: { what: Tx; who: Tx; where: Tx; miles: number; when: Tx }[] = [
  { miles: 96, what: { en: "Vegetables", fr: "Légumes", ar: "الخضار", da: "الخضرة" }, who: { en: "Two family farms", fr: "Deux fermes familiales", ar: "مزرعتان عائليتان", da: "جوج فيرمات عائليات" }, where: { en: "Hudson Valley, NY", fr: "Hudson Valley, NY", ar: "وادي هدسون، نيويورك", da: "وادي هدسون، نيويورك" }, when: { en: "Three deliveries a week", fr: "Trois livraisons par semaine", ar: "ثلاث توصيلات في الأسبوع", da: "تلت مرات ف السيمانة" } },
  { miles: 104, what: { en: "Beef", fr: "Bœuf", ar: "لحم البقر", da: "لحم البگري" }, who: { en: "Grass-fed, dry-aged 28 days", fr: "Nourri à l’herbe, maturé 28 jours", ar: "مُغذّى على العشب، معتّق 28 يومًا", da: "كاكل الربيع، معتّق 28 يوم" }, where: { en: "Hudson Valley, NY", fr: "Hudson Valley, NY", ar: "وادي هدسون، نيويورك", da: "وادي هدسون، نيويورك" }, when: { en: "Whole ribs, cut in house", fr: "Côtes entières, découpées sur place", ar: "أضلاع كاملة تُقطَّع في مطبخنا", da: "الضلوعة كاملة، كنقطعوها عندنا" } },
  { miles: 112, what: { en: "Oak and cherry", fr: "Chêne et cerisier", ar: "البلوط والكرز", da: "البلوط وحب الملوك" }, who: { en: "One wood lot, seasoned two years", fr: "Une seule parcelle, bois séché deux ans", ar: "غابة واحدة، خشب مجفّف سنتين", da: "غابة وحدة، حطب ناشف عامين" }, where: { en: "Catskills, NY", fr: "Catskills, NY", ar: "جبال كاتسكيل، نيويورك", da: "جبال كاتسكيل، نيويورك" }, when: { en: "A tonne every month", fr: "Une tonne par mois", ar: "طنّ كل شهر", da: "طن كل شهر" } },
  { miles: 118, what: { en: "Fish", fr: "Poisson", ar: "السمك", da: "الحوت" }, who: { en: "Day boats", fr: "Bateaux de pêche à la journée", ar: "قوارب الصيد اليومي", da: "فلايك ديال الصيد اليومي" }, where: { en: "Montauk, NY", fr: "Montauk, NY", ar: "مونتوك، نيويورك", da: "مونتوك، نيويورك" }, when: { en: "Tuesdays and Fridays", fr: "Mardis et vendredis", ar: "الثلاثاء والجمعة", da: "التلات والجمعة" } },
  { miles: 232, what: { en: "Flour", fr: "Farine", ar: "الدقيق", da: "الدقيق" }, who: { en: "Stone-milled wheat", fr: "Blé moulu à la meule de pierre", ar: "قمح مطحون بالرحى الحجرية", da: "زرع مطحون ف الرحى ديال الحجر" }, where: { en: "Finger Lakes, NY", fr: "Finger Lakes, NY", ar: "فينغر ليكس، نيويورك", da: "فينغر ليكس، نيويورك" }, when: { en: "Milled to order", fr: "Moulue à la commande", ar: "يُطحن عند الطلب", da: "كيتطحن على حساب الطلب" } },
  { miles: 4930, what: { en: "Olive oil", fr: "Huile d’olive", ar: "زيت الزيتون", da: "زيت الزيتون" }, who: { en: "One Koroneiki grove", fr: "Une oliveraie de Koroneiki", ar: "بستان زيتون واحد من صنف كورونيكي", da: "جنان واحد ديال الزيتون كورونيكي" }, where: { en: "Messinia, Greece", fr: "Messénie, Grèce", ar: "ميسينيا، اليونان", da: "ميسينيا، اليونان" }, when: { en: "Pressed each November", fr: "Pressée chaque novembre", ar: "يُعصر كل نوفمبر", da: "كيتعصر كل نونبر" } },
];

export const TRANSIT: { line: MaybeTx; stop: string; walk: Tx }[] = [
  { line: "L", stop: "Bedford Av", walk: { en: "6 min on foot", fr: "6 min à pied", ar: "6 دقائق مشيًا", da: "6 دقايق على رجليك" } },
  { line: "G", stop: "Metropolitan Av", walk: { en: "13 min on foot", fr: "13 min à pied", ar: "13 دقيقة مشيًا", da: "13 دقيقة على رجليك" } },
  { line: { en: "Ferry", fr: "Ferry", ar: "عبّارة", da: "بابور" }, stop: "North Williamsburg", walk: { en: "8 min on foot", fr: "8 min à pied", ar: "8 دقائق مشيًا", da: "8 دقايق على رجليك" } },
  { line: "B32", stop: "Wythe Av & N 3rd St", walk: { en: "at the door", fr: "devant la porte", ar: "عند الباب", da: "قدّام الباب" } },
];

export type Cart = Record<string, number>;
export type Order = { id: string; lines: [string, number][]; subtotal: number; tax: number; tip: number; fee: number; total: number; mode: "Pickup" | "Delivery"; when: string; name: string; phone: string; address?: string; notes?: string; placedAt: number };
/** `seating` is stored as one of the SEATING keys. */
export type Res = { id: string; party: number; date: string; time: string; name: string; email: string; phone: string; note?: string; seating: string };

export const STAGES: Tx[] = [
  { en: "Received", fr: "Reçue", ar: "تم الاستلام", da: "توصّلنا بيها" },
  { en: "On the fire", fr: "Sur le feu", ar: "على النار", da: "فوق العافية" },
  { en: "Plating", fr: "Dressage", ar: "التقديم في الأطباق", da: "كنحطّو ف الطباسل" },
  { en: "Ready", fr: "Prête", ar: "جاهز", da: "واجدة" },
];
export const MODES: Record<Order["mode"], Tx> = {
  Pickup: { en: "Pickup", fr: "À emporter", ar: "استلام", da: "تجي تاخدها" },
  Delivery: { en: "Delivery", fr: "Livraison", ar: "توصيل", da: "توصيل" },
};
export const SLOTS = ["17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30"];
export const PARTY_MAX = 8;

/** Whether a table is still open for a date (YYYY-MM-DD), a time slot and a party size. */
export const slotFree = (date: string, time: string, party: number) => (date.charCodeAt(8) * 7 + date.charCodeAt(9) + time.charCodeAt(1) * 3 + party) % 4 !== 0;
