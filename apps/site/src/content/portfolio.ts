import type { Locale } from "@/i18n/config";

/**
 * OROM UGG's example builds: 21 websites (apps/demos), 6 mobile apps (apps/mobile, web builds in apps/demos/public/apps)
 * and 3 SaaS products (apps/supportly, apps/clinicflow, apps/ledgerly). All are concept projects with invented data.
 * Posters live in /public/portfolio/<poster>-md.webp and -sm.webp.
 */
export type PortfolioKind = "saas" | "web" | "app";

export type PortfolioItem = {
  slug: string;
  name: string;
  kind: PortfolioKind;
  poster: string;
  stack: string;
  /** Path on the demos host, or a SaaS name. See demoUrl() in packages/ui/src/site.ts. */
  demo: string;
  line: Record<Locale, string>;
};

export const PORTFOLIO: PortfolioItem[] = [
  {
    slug: "supportly", name: "Supportly", kind: "saas", poster: "supportly", stack: "Next.js · Supabase · pgvector", demo: "supportly",
    line: {
      en: "AI support desk that answers from your own docs, shows its sources and hands off to a person.",
      fr: "Support IA qui répond à partir de vos documents, cite ses sources et passe la main à un humain.",
      ar: "مكتب دعم بالذكاء الاصطناعي يجيب من وثائقك، ويعرض مصادره، ويحوّل المحادثة لموظف عند الحاجة.",
      ary: "مكتب دعم بالذكاء الاصطناعي كيجاوب من الوثائق ديالك، كيبيّن المصادر ديالو، وكيدوّز لبنادم ملي كيخصّ.",
    },
  },
  {
    slug: "clinicflow", name: "ClinicFlow", kind: "saas", poster: "clinicflow", stack: "Next.js · Supabase · RLS", demo: "clinicflow",
    line: {
      en: "Clinic scheduling with drag-and-drop, private clinical notes and one-click invoices.",
      fr: "Planning de cabinet par glisser-déposer, notes cliniques privées et factures en un clic.",
      ar: "جدولة عيادة بالسحب والإفلات، وملاحظات طبية خاصة، وفواتير بنقرة واحدة.",
      ary: "مواعيد العيادة بالسحب والإفلات، ملاحظات طبية سرية، وفواتير بكليك وحدة.",
    },
  },
  {
    slug: "ledgerly", name: "Ledgerly", kind: "saas", poster: "ledgerly", stack: "Next.js · Supabase · Cron", demo: "ledgerly",
    line: {
      en: "Pipeline, time tracking and invoices for freelancers, with polite automatic payment reminders.",
      fr: "Pipeline, suivi du temps et factures pour indépendants, avec relances de paiement automatiques.",
      ar: "مسار العملاء وتتبع الوقت والفواتير للمستقلين، مع تذكيرات دفع تلقائية مهذبة.",
      ary: "متابعة العملاء، حساب الوقت والفواتير للفريلانسرز، مع تذكيرات ديال الخلاص أوتوماتيكية وبالأدب.",
    },
  },
  {
    slug: "brightsmile", name: "Brightsmile Dental", kind: "web", poster: "brightsmile", stack: "Next.js · Booking flow", demo: "brightsmile",
    line: {
      en: "Dental clinic site with a five-step booking flow and an on-page assistant.",
      fr: "Site de cabinet dentaire avec réservation en cinq étapes et assistant intégré.",
      ar: "موقع عيادة أسنان مع حجز من خمس خطوات ومساعد داخل الصفحة.",
      ary: "موقع ديال عيادة الأسنان فيه حجز فخمس خطوات ومساعد وسط الصفحة.",
    },
  },
  {
    slug: "northgate", name: "Northgate Realty", kind: "web", poster: "northgate", stack: "Next.js · Map search", demo: "northgate",
    line: {
      en: "Real-estate search on a live map, ranked by what matters to the buyer.",
      fr: "Recherche immobilière sur carte, classée selon les priorités de l'acheteur.",
      ar: "بحث عقاري على خريطة حية، مرتب حسب أولويات المشتري.",
      ary: "بحث على العقار فخريطة مباشرة، مرتّب على حساب داكشي اللي كيهمّ المشتري.",
    },
  },
  {
    slug: "olive-ember", name: "Olive & Ember", kind: "web", poster: "olive-ember", stack: "Next.js · Ordering", demo: "olive-ember",
    line: {
      en: "Restaurant with pickup ordering, live order tracking and table booking.",
      fr: "Restaurant avec commande à emporter, suivi en direct et réservation de table.",
      ar: "مطعم مع طلبات للاستلام، وتتبع مباشر للطلب، وحجز طاولات.",
      ary: "مطعم فيه الطلب للاستلام، تتبّع مباشر ديال الطلبية، وحجز الطبلة.",
    },
  },
  {
    slug: "maison-lune", name: "Maison Lune", kind: "web", poster: "maison-lune", stack: "Next.js · Commerce", demo: "maison-lune",
    line: {
      en: "Fashion store with bag, checkout and an order back-office.",
      fr: "Boutique de mode avec panier, paiement et back-office des commandes.",
      ar: "متجر أزياء مع سلة، ودفع، ولوحة لإدارة الطلبات.",
      ary: "متجر ديال الموضة فيه السلة، الخلاص، ولوحة باش تسيّر الطلبيات.",
    },
  },
  {
    slug: "alder-house", name: "The Alder House", kind: "web", poster: "alder-house", stack: "Next.js · Availability", demo: "alder-house",
    line: {
      en: "Boutique hotel with real availability, weekend pricing and reservations.",
      fr: "Hôtel de charme avec disponibilités réelles, tarifs week-end et réservations.",
      ar: "فندق بوتيك مع توفر حقيقي للغرف، وأسعار نهاية الأسبوع، وحجوزات.",
      ary: "أوطيل بوتيك فيه البيوت المتوفرة بصح، أثمنة ديال الويكاند، والحجز.",
    },
  },
  {
    slug: "keystone", name: "Keystone Renovations", kind: "web", poster: "keystone", stack: "Next.js · Estimator", demo: "keystone",
    line: {
      en: "Renovation estimator that prices a project in four questions.",
      fr: "Estimateur de rénovation qui chiffre un projet en quatre questions.",
      ar: "حاسبة ترميم تقدّر سعر المشروع من أربعة أسئلة.",
      ary: "حاسبة ديال الإصلاحات كتعطيك الثمن ديال المشروع فربعة ديال الأسئلة.",
    },
  },
  {
    slug: "forge", name: "Forge Fitness", kind: "web", poster: "forge", stack: "Next.js · Class booking", demo: "forge",
    line: {
      en: "Gym timetable with class booking, waitlists and memberships.",
      fr: "Planning de salle avec réservation de cours, listes d'attente et abonnements.",
      ar: "جدول نادٍ رياضي مع حجز الحصص، وقوائم انتظار، واشتراكات.",
      ary: "جدول ديال الجيم فيه حجز الحصص، لائحة الانتظار، والاشتراكات.",
    },
  },
  {
    slug: "harlow", name: "Harlow & Price", kind: "web", poster: "harlow", stack: "Next.js · Intake routing", demo: "harlow",
    line: {
      en: "Law firm intake that routes a plain-language enquiry to the right lawyer.",
      fr: "Accueil de cabinet d'avocats qui oriente une demande vers le bon avocat.",
      ar: "استقبال مكتب محاماة يوجّه الطلب المكتوب بلغة بسيطة إلى المحامي المناسب.",
      ary: "استقبال ديال مكتب محاماة كيوجّه الطلب المكتوب بكلام بسيط للمحامي المناسب.",
    },
  },
  {
    slug: "cabinet-moreau", name: "Cabinet Moreau", kind: "web", poster: "cabinet-moreau", stack: "Next.js · Client portal", demo: "cabinet-moreau",
    line: {
      en: "French accounting firm with a client portal and deadline reminders.",
      fr: "Cabinet d'expertise comptable avec espace client et rappels d'échéances.",
      ar: "مكتب محاسبة فرنسي مع بوابة للعملاء وتذكير بالمواعيد النهائية.",
      ary: "مكتب محاسبة فرنسي فيه بوابة للكليان وتذكير بالآجال.",
    },
  },
  {
    slug: "orbit", name: "Orbit", kind: "web", poster: "orbit", stack: "Next.js · Launch page", demo: "orbit",
    line: {
      en: "Launch site for an analytics product that answers questions in plain English.",
      fr: "Site de lancement d'un outil d'analyse qui répond en langage courant.",
      ar: "موقع إطلاق لأداة تحليلات تجيب عن الأسئلة بلغة بسيطة.",
      ary: "موقع إطلاق ديال أداة تحليلات كتجاوب على الأسئلة بكلام بسيط.",
    },
  },
  {
    slug: "meridian", name: "Meridian Freight", kind: "web", poster: "meridian", stack: "Next.js · WebGL · Motion", demo: "meridian",
    line: {
      en: "Freight company with a motorway rendered live in WebGL, a 150-million-km counter and a map that follows the scroll.",
      fr: "Transporteur avec une autoroute rendue en direct en WebGL, un compteur de 150 millions de km et une carte qui suit le défilement.",
      ar: "شركة شحن بطريق مرسوم حياً بـ WebGL، وعدّاد يصل إلى 150 مليون كم، وخريطة تتبع التمرير.",
      ary: "شركة شحن فيها أوطوروت مرسومة مباشرة بـ WebGL، كونتور ديال 150 مليون كم، وخريطة كتبع السكرول.",
    },
  },
  {
    slug: "noor", name: "Noor Parfums", kind: "web", poster: "noor", stack: "Next.js · WebGL · Motion", demo: "noor",
    line: {
      en: "Perfume house whose liquid-silk backdrop changes scent as you scroll through top, heart and base notes.",
      fr: "Maison de parfum dont le fond de soie liquide change de senteur au fil des notes de tête, de cœur et de fond.",
      ar: "دار عطور خلفيتها حرير سائل يتبدّل مع التمرير بين النوتات العليا والقلب والقاعدة.",
      ary: "دار ديال العطور، الخلفية ديالها حرير سايل كيتبدّل مع السكرول بين النوتات العليا، القلب والقاعدة.",
    },
  },
  {
    slug: "halden", name: "Halden", kind: "web", poster: "halden", stack: "Next.js · WebGL · Motion", demo: "halden",
    line: {
      en: "Alpine retreat with layered mountains and mist drawn in code; the light moves from dawn to dusk as you read.",
      fr: "Refuge alpin avec des montagnes et de la brume dessinées en code ; la lumière passe de l'aube au crépuscule pendant la lecture.",
      ar: "منتجع جبلي بجبال وضباب مرسومة بالكود؛ يتحوّل الضوء من الفجر إلى الغروب أثناء القراءة.",
      ary: "منتجع فالجبال، الجبال والضباب مرسومين بالكود؛ الضو كيدوز من الفجر للمغرب وانت كتقرا.",
    },
  },
  {
    slug: "vantage", name: "Vantage Orbital", kind: "web", poster: "vantage", stack: "Next.js · WebGL · Motion", demo: "vantage",
    line: {
      en: "Satellite company with the Earth's limb, city lights and a passing satellite rendered live behind the pitch.",
      fr: "Opérateur de satellites avec l'horizon terrestre, les lumières des villes et un satellite en orbite rendus en direct.",
      ar: "شركة أقمار صناعية بأفق الأرض وأضواء المدن وقمر يمرّ، كلها تُرسم حياً خلف النص.",
      ary: "شركة ديال الساتليتات فيها الأفق ديال الأرض، الضو ديال المدن وساتليت كيدوز، كلشي مرسوم مباشرة ورا النص.",
    },
  },
  {
    slug: "ferrand", name: "Ferrand & Co.", kind: "web", poster: "ferrand", stack: "Next.js · WebGL · Motion", demo: "ferrand",
    line: {
      en: "Watchmaker with a ray-marched gold bezel turning slowly in studio light, and a movement that scrolls apart.",
      fr: "Horloger avec une lunette en or rendue par ray marching qui tourne lentement, et un mouvement qui se dévoile au défilement.",
      ar: "صانع ساعات بإطار ذهبي مرسوم بتقنية ray marching يدور ببطء تحت إضاءة استوديو، وحركة تتفكك مع التمرير.",
      ary: "صانع ديال المكانات بإطار ذهبي مرسوم بـ ray marching كيدور بشوية تحت ضو الستوديو، وميكانيزم كيتفكّك مع السكرول.",
    },
  },
  {
    slug: "novastep", name: "Novastep", kind: "web", poster: "novastep", stack: "Next.js · Motion · Studio", demo: "novastep",
    line: {
      en: "Sneaker brand whose headline splits as the shoe lifts off, with a shoe customizer, a per-shoe size finder and a working bag.",
      fr: "Marque de sneakers dont le titre se fend quand la chaussure décolle, avec un studio de personnalisation, une taille par modèle et un vrai panier.",
      ar: "علامة أحذية رياضية ينشقّ عنوانها حين يقلع الحذاء، مع استوديو لتصميم الحذاء، ومقاس لكل موديل، وحقيبة شراء تعمل.",
      ary: "ماركة ديال السبرديلات العنوان ديالها كيتشقّ ملي السبرديلة كتطير، فيها ستوديو باش تصاوب ديالك، قياس لكل موديل، وصاك خدام.",
    },
  },
  {
    slug: "sucre-royale", name: "Sucré Royale", kind: "web", poster: "sucre-royale", stack: "Next.js · AI film · Motion", demo: "sucre-royale",
    line: {
      en: "Haute pâtisserie shown like a museum: a filmed gallery hero, macarons that pan past in a black void, a build-a-box and cake orders with live prices.",
      fr: "Haute pâtisserie exposée comme au musée : une galerie filmée en ouverture, des macarons qui défilent dans un vide noir, un écrin à composer et des gâteaux à commander, prix en direct.",
      ar: "حلويات راقية تُعرض كأنها في متحف: قاعة مصوّرة في الواجهة، وماكرون يمرّ في فراغ أسود، وعلبة تركّبها بنفسك، وكعكات تُطلب بسعر يتحدّث مباشرة.",
      ary: "حلويات راقية معروضة بحال ف المتحف: صالة مصوّرة ف الواجهة، ماكرون كيدوز ف فراغ كحل، علبة كتركّبها بيدك، وگاطوات كتطلبهم والثمن كيتبدّل مباشرة.",
    },
  },
  {
    slug: "vantor", name: "Vantor Motors", kind: "web", poster: "vantor", stack: "Next.js · Generated film · Configurator", demo: "vantor",
    line: {
      en: "Car showroom where each model's line draws itself as you scroll, with a live-priced configurator and night test-drive booking.",
      fr: "Showroom automobile où la ligne de chaque modèle se dessine au défilement, avec un configurateur au prix en direct et la réservation d'essais de nuit.",
      ar: "صالة عرض سيارات يُرسم فيها خطّ كل طراز مع التمرير، مع أداة تهيئة بسعر مباشر وحجز تجارب قيادة ليلية.",
      ary: "صالة ديال الطوموبيلات، الخط ديال كل موديل كيترسم مع السكرول، فيها تركيب بالثمن مباشرة وحجز تجربة ف الليل.",
    },
  },
  {
    slug: "lumiere-noire", name: "Lumière Noire", kind: "web", poster: "lumiere-noire", stack: "Next.js · AI campaign · Motion", demo: "lumiere-noire",
    line: {
      en: "Beauty house whose page turns from night to day as a disc of light opens on scroll, with a skin diagnostic that writes a routine.",
      fr: "Maison de beauté dont la page passe de la nuit au jour quand un disque de lumière s'ouvre au défilement, avec un diagnostic de peau qui écrit une routine.",
      ar: "دار جمال تتحوّل صفحتها من الليل إلى النهار حين ينفتح قرص من الضوء مع التمرير، مع تشخيص للبشرة يكتب روتينًا.",
      ary: "دار ديال الزين، الصفحة ديالها كتدوز من الليل للنهار ملي كيتحل قرص ديال الضو مع السكرول، وفيها تشخيص للبشرة كيكتب روتين.",
    },
  },
  {
    slug: "orbix", name: "Orbix", kind: "web", poster: "orbix", stack: "Next.js · Commerce · Motion", demo: "orbix",
    line: {
      en: "Phone-accessory shop whose range orbits a phone as you scroll, with a finder that checks every piece against your model and a bundle cart.",
      fr: "Boutique d'accessoires de téléphone dont la gamme gravite autour d'un téléphone au défilement, avec un outil qui vérifie chaque pièce pour votre modèle et un panier de lots.",
      ar: "متجر إكسسوارات هواتف تدور مجموعته حول هاتف أثناء التمرير، مع أداة تتحقق من توافق كل قطعة مع طرازك وسلة للحزم.",
      ary: "حانوت ديال الإكسسوارات ديال التيليفون، الحوايج ديالو كيدورو على تيليفون مع السكرول، فيه أداة كتشوف واش كل حاجة كتجي مع الموديل ديالك وباني ديال الباكات.",
    },
  },
  {
    slug: "hyperforge", name: "Hyperforge", kind: "web", poster: "hyperforge", stack: "Next.js · AI film · Configurator", demo: "hyperforge",
    line: {
      en: "Gaming-gear forge: a hero film that cools from molten orange to steel, an exploded keyboard and a PC builder that checks fit, power and price live.",
      fr: "Une forge pour le matériel gaming : un film d'ouverture qui refroidit de l'orange en fusion à l'acier, un clavier éclaté et un configurateur de PC qui vérifie compatibilité, puissance et prix en direct.",
      ar: "ورشة لعتاد الألعاب: فيلم افتتاحي يبرد من البرتقالي المنصهر إلى الفولاذ، ولوحة مفاتيح مفككة، ومُجمِّع حواسيب يتحقق من التوافق والطاقة والسعر مباشرة.",
      ary: "ورشة ديال العتاد ديال الگيمينگ: فيلم ف الواجهة كيبرد من البرتقالي الذايب للحديد، كلافي مفكّك، وأداة كتركّب بيها PC وكتشوف التوافق والطاقة والثمن ف الحين.",
    },
  },
  {
    slug: "app-brightsmile", name: "Brightsmile", kind: "app", poster: "app-brightsmile", stack: "Expo · iOS + Android", demo: "app-brightsmile",
    line: {
      en: "Calm patient app: tap a tooth on the chart to see its history, book a slot, tick off the day's care.",
      fr: "App patient tout en calme : touchez une dent pour voir son historique, réservez un créneau, cochez les soins du jour.",
      ar: "تطبيق هادئ للمرضى: المس سنًّا في المخطط لترى تاريخه، واحجز موعدًا، وتابع عناية اليوم.",
      ary: "تطبيق هادي للمرضى: كليكي على سنة فالرسم وشوف التاريخ ديالها، حجز موعد، وتبّع العناية ديال النهار.",
    },
  },
  {
    slug: "app-stride", name: "Stride", kind: "app", poster: "app-stride", stack: "Expo · iOS + Android", demo: "app-stride",
    line: {
      en: "Training app built like a race HUD: giant numbers, a live set tracker and a rest-timer dial.",
      fr: "App d'entraînement façon tableau de bord de course : chiffres géants, séries en direct et chrono de repos.",
      ar: "تطبيق تمارين بروح لوحة السباق: أرقام ضخمة، ومتابعة حيّة للمجموعات، ومؤقّت راحة دائري.",
      ary: "تطبيق ديال التمارين بحال لوحة ديال السباق: أرقام كبار، المجموعات مباشرة، وعدّاد الراحة.",
    },
  },
  {
    slug: "app-dashly", name: "Dashly", kind: "app", poster: "app-dashly", stack: "Expo · iOS + Android", demo: "app-dashly",
    line: {
      en: "Food delivery with a street-food poster soul: swipe the dishes, fill the basket, follow the scooter.",
      fr: "Livraison de repas à l'esprit affiche street-food : faites défiler les plats, remplissez le panier, suivez le scooter.",
      ar: "توصيل طعام بروح ملصقات أكل الشارع: تصفّح الأطباق، واملأ السلة، وتابع الدراجة حتى بابك.",
      ary: "توصيل الماكلة بروح ديال الزنقة: دوّز الأطباق، عمّر القفة، وتبّع الموطور حتى للباب.",
    },
  },
  {
    slug: "app-pennywise", name: "Pennywise", kind: "app", poster: "app-pennywise", stack: "Expo · iOS + Android", demo: "app-pennywise",
    line: {
      en: "Budgets as a private-bank ledger: envelopes that fill up, cheque-stub bills and a running balance.",
      fr: "Budgets façon registre de banque privée : enveloppes qui se remplissent, factures en talons de chèque, solde courant.",
      ar: "ميزانيات في شكل دفتر مصرف خاص: أظرف تمتلئ، وفواتير كقسائم شيكات، ورصيد يتحدّث مع كل قيد.",
      ary: "ميزانية بحال كناش ديال البنكة: أظرفة كيعمرو، فواتير بحال الشيكات، والرصيد كيتبدّل مع كل حركة.",
    },
  },
  {
    slug: "app-fieldpro", name: "FieldPro", kind: "app", poster: "app-fieldpro", stack: "Expo · iOS + Android", demo: "app-fieldpro",
    line: {
      en: "Rugged app for technicians: the route map first, work orders as stamped tickets, signatures on site.",
      fr: "App robuste pour techniciens : la tournée sur la carte d'abord, des bons de travail tamponnés, la signature sur place.",
      ar: "تطبيق متين للفنيين: الخريطة والمسار أولًا، وأوامر عمل مختومة، وتوقيع العميل في المكان.",
      ary: "تطبيق صحيح للتقنيين: الخريطة والطريق هوما اللولين، أوامر الخدمة مختومة، والتوقيع فالبلاصة.",
    },
  },
  {
    slug: "app-supportly", name: "Supportly Inbox", kind: "app", poster: "app-supportly", stack: "Expo · iOS + Android", demo: "app-supportly",
    line: {
      en: "The support inbox on the phone: swipe to resolve, send the AI's draft with its source in one tap.",
      fr: "La boîte de support sur mobile : glissez pour clore, envoyez le brouillon de l'IA et sa source d'un geste.",
      ar: "صندوق الدعم على الهاتف: اسحب لإغلاق المحادثة، وأرسل ردّ الذكاء الاصطناعي ومصدره بلمسة.",
      ary: "صندوق الدعم فالتيليفون: سحب باش تسدّ المحادثة، وصيفط الجواب ديال الروبو مع المصدر ديالو بضغطة.",
    },
  },
];
