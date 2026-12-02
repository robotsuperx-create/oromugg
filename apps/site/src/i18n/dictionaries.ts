import type { Locale } from "./config";

export type Pkg = {
  name: string;
  who: string;
  price: string;
  period: string;
  includes: string[];
  /** The tech component every bundle carries (site, page, app, automation). */
  tech?: string;
  /** Complete visual identity, connected to the client's social platforms. */
  brand?: string;
  featured?: boolean;
};

export type Dict = {
  meta: { title: string; description: string };
  nav: { services: string; portfolio: string; studio: string; packages: string; contact: string; cta: string };
  studioTabs: { campaigns: string; creators: string };
  portfolio: {
    heading: string;
    intro: string;
    note: string;
    filters: { all: string; web: string; app: string; saas: string };
    kinds: { web: string; app: string; saas: string };
    view: string;
    likeThis: string;
    built: string;
    hint: string;
    showAll: string;
    prev: string;
    next: string;
  };
  hero: {
    kicker: string;
    title: string[];
    tagline: string;
    text: string;
    primary: string;
    secondary: string;
  };
  band: string[];
  proof: { value: string; label: string }[];
  services: {
    heading: string;
    intro: string;
    items: { title: string; text: string; points: string[] }[];
  };
  creators: {
    tab: string;
    soon: string;
    heading: string;
    intro: string;
    note: string;
    join: string;
    joinText: string;
    people: { name: string; niche: string; city: string; reach: string }[];
  };
  packages: {
    heading: string;
    intro: string;
    techNote: string;
    techLabel: string;
    brandLabel: string;
    tabs: { business: string; individuals: string; single: string };
    currency: string;
    business: Pkg[];
    individuals: Pkg[];
    single: Pkg[];
    cta: string;
  };
  process: { heading: string; steps: { title: string; text: string }[] };
  contact: {
    heading: string;
    intro: string;
    whatsapp: string;
    form: {
      name: string; phone: string; business: string; need: string; message: string;
      needs: string[]; submit: string; sending: string; sent: string; error: string;
    };
    location: string;
  };
  footer: { tagline: string; rights: string };
};

/* ───────────────────────── العربية الفصحى ───────────────────────── */
const ar: Dict = {
  meta: {
    title: "OROM UGG — وكالة إنتاج وتسويق رقمي وتقنية في الجهة الشرقية",
    description:
      "تصوير سينمائي، شبكة مبدعين محليين، إعلانات ممولة، ومواقع ومتاجر وتطبيقات. نحوّل محلّك أو مشروعك إلى علامة يعرفها الناس في وجدة والجهة الشرقية.",
  },
  nav: { services: "الخدمات", portfolio: "أعمالنا", studio: "الاستوديو", packages: "الباقات", contact: "تواصل", cta: "اطلب عرضاً" },
  hero: {
    kicker: "وكالة إنتاج وتسويق رقمي وتقنية — وجدة والجهة الشرقية",
    title: ["دورنا التحليق بعملك", "للمستوى الأعلى"],
    tagline: "ربحك أنت، ربحنا نحن",
    text:
      "من أول لقطة إلى أول زبون يدخل من الباب: فريق واحد يصوّر محتواك بجودة سينمائية، وينشره عبر شبكة مبدعين يتابعهم أكثر من 100 ألف شخص في الجهة الشرقية، ويدير إعلاناتك، ويبني موقعك ومتجرك وتطبيقك حتى تتحول المشاهدات إلى مبيعات.",
    primary: "احجز مكالمة مجانية",
    secondary: "شاهد أعمالنا",
  },
  band: ["تصوير سينمائي", "مؤثرون", "إعلانات ممولة", "مواقع إلكترونية", "متاجر", "تطبيقات", "هوية بصرية", "صفحات هبوط"],
  proof: [
    { value: "+100K", label: "متابع محلي تصل إليهم شبكتنا" },
    { value: "48h", label: "من التصوير إلى النشر" },
    { value: "4", label: "ركائز في فريق واحد: إنتاج، مبدعون، إعلانات، تقنية" },
    { value: "100%", label: "من الجهة الشرقية، للجهة الشرقية" },
  ],
  services: {
    heading: "أربع خدمات، نتيجة واحدة: زبائن أكثر",
    intro: "لا نبيع فيديوهات ولا منشورات ولا صفحات. نبيع ما يحدث بعدها.",
    items: [
      {
        title: "إنتاج سينمائي",
        text: "تصوير بكاميرات احترافية، إضاءة، صوت نقي، ومونتاج مبني على ما تحبه الخوارزميات لا على الذوق فقط.",
        points: ["فيديوهات ريلز وتيك توك", "تصوير المنتجات والأماكن", "تغطية الافتتاحات والفعاليات"],
      },
      {
        title: "شبكة المبدعين",
        text: "وجوه محلية يعرفها الناس ويثقون بها. تختار المبدع الأنسب لجمهورك، ونتكفل نحن بالسيناريو والتصوير والنشر.",
        points: ["ظهور في صفحات يتابعها عشرات الآلاف", "تنسيق كامل من الفكرة إلى النشر", "تقرير وصول بعد كل حملة"],
      },
      {
        title: "إعلانات ممولة",
        text: "حملات على فيسبوك وإنستغرام وتيك توك تستهدف مدينتك وحيّك بالضبط، مع تحسين يومي حتى ينخفض سعر كل زبون.",
        points: ["استهداف جغرافي دقيق", "اختبار عدة نسخ من الإعلان", "تقرير شهري بالأرقام"],
      },
      {
        title: "مواقع، متاجر وتطبيقات",
        text: "موقع سريع يظهر في غوغل، متجر إلكتروني، تطبيق حجز أو طلب، وأتمتة تربط واتساب بنظامك. هذا الموقع الذي تتصفحه الآن مثال على ما نبنيه.",
        points: ["مواقع تعريفية ومتاجر إلكترونية", "تطبيقات ويب وهاتف", "أتمتة واتساب ولوحات تحكم"],
      },
    ],
  },
  studioTabs: { campaigns: "حملات إعلامية بالذكاء الاصطناعي", creators: "حملات إعلامية بمؤثرين حقيقيين" },
  portfolio: {
    heading: "أعمالنا",
    intro: "عملنا على مشاريع كثيرة لعملائنا، لكننا نحترم خصوصيتهم، فلا ننشر عنهم أي شيء. ما تراه هنا نماذج من إنجازنا نملكها نحن: 21 موقعاً و6 تطبيقات و3 أنظمة SaaS، وضعناها لتقريب الفكرة فقط.",
    note: "نستطيع بناء أي موقع أو تطبيق تحتاجه، حتى لو لم يكن له نموذج هنا.",
    filters: { all: "الكل", web: "مواقع", app: "تطبيقات", saas: "أنظمة SaaS" },
    kinds: { web: "موقع", app: "تطبيق", saas: "نظام SaaS" },
    view: "شاهد النموذج",
    likeThis: "أريد مثله",
    built: "هذا الموقع بُني بنفس الأدوات التي نبني بها مواقع عملائنا: Next.js وSupabase وVercel. أربع لغات، نموذج متصل بقاعدة بيانات، وسرعة كاملة على الهاتف.",
    hint: "تدور وحدها، اسحبها لتديرها، واضغط على الشاشة الأمامية لفتح النموذج",
    showAll: "عرض كل النماذج",
    prev: "السابق",
    next: "التالي",
  },
  creators: {
    tab: "حملات إعلامية بمؤثرين حقيقيين",
    soon: "الفيديوهات قريباً",
    heading: "اختر الوجه الذي يناسب جمهورك",
    intro:
      "شبكة من المبدعين المحليين في وجدة وبركان والناظور، كل واحد منهم يملك جمهوراً حقيقياً في مجاله. أنت تختار، ونحن نصوّر وننشر ونقيس.",
    note: "الأرقام تقريبية ومحدّثة شهرياً.",
    join: "صانع محتوى؟ انضم إلى الشبكة",
    joinText: "ندفع لك مقابل كل فيديو إعلاني، ونتكفل بالتصوير والمونتاج. أنت تظهر وتتحدث فقط.",
    people: [
      { name: "مريم", niche: "لايف ستايل ومطاعم", city: "الجهة الشرقية", reach: "100K+" },
      { name: "مبدع ٢", niche: "سيارات وتقنية", city: "وجدة", reach: "قريباً" },
      { name: "مبدعة ٣", niche: "جمال وموضة", city: "بركان", reach: "قريباً" },
      { name: "مبدع ٤", niche: "رياضة وصحة", city: "الناظور", reach: "قريباً" },
    ],
  },
  packages: {
    heading: "باقات واضحة، بلا مفاجآت",
    intro: "اختر ما يناسب حجم مشروعك اليوم. يمكنك الانتقال بين الباقات في أي وقت.",
    techNote: "كل باقة تتضمن صفحة هبوط وموقعاً إلكترونياً احترافياً وهوية بصرية كاملة مربوطة بمنصات التواصل الاجتماعي. وأي خدمة يمكن طلبها وحدها من تبويب «خدمات منفردة».",
    techLabel: "الموقع والصفحات",
    brandLabel: "الهوية البصرية",
    tabs: { business: "محلات وشركات", individuals: "أفراد ومهن حرة", single: "خدمات منفردة" },
    currency: "درهم",
    business: [
      {
        name: "الإعلان السريع",
        who: "افتتاح، عرض موسمي، فعالية",
        price: "من 2,900",
        period: "لمرة واحدة",
        includes: ["فيديو سينمائي مع مؤثر (3 إلى 15 دقيقة)", "ظهور مبدع من الشبكة", "نشر على صفحته وصفحتك", "تقرير وصول"],
        tech: "صفحة هبوط للعرض + موقع إلكتروني احترافي",
        brand: "هوية بصرية كاملة (شعار، ألوان، خطوط) مع تهيئة صفحاتك على إنستغرام وفيسبوك وتيك توك",
      },
      {
        name: "الشهرية المتكاملة",
        who: "مطاعم، محلات، عيادات",
        price: "من 4,500",
        period: "شهرياً — الإعداد الأول مشمول",
        featured: true,
        includes: ["4 فيديوهات شهرياً", "إدارة الصفحات والرد على الرسائل", "إعلانات ممولة مُدارة (الميزانية الإعلانية منفصلة)", "ظهور مبدع مرتين شهرياً", "تقرير شهري بالأرقام"],
        tech: "موقع إلكتروني احترافي متعدد الصفحات + صفحة هبوط لكل حملة + استضافة وصيانة",
        brand: "هوية بصرية كاملة + قوالب منشورات شهرية مربوطة بكل منصات التواصل",
      },
      {
        name: "التحول الرقمي",
        who: "مشروع جديد أو انتقال أونلاين",
        price: "من 3,900",
        period: "دفعة واحدة",
        includes: ["جلسة تصوير إطلاق", "حملة إطلاق لمدة شهر", "تدريب على إدارة المتجر", "تقرير نهاية الإطلاق"],
        tech: "موقع احترافي أو متجر إلكتروني + صفحات هبوط + أتمتة واتساب للطلبات",
        brand: "هوية بصرية كاملة + دليل علامة + ربط جميع منصات التواصل",
      },
      {
        name: "المؤسسات والفنادق",
        who: "عقود سنوية وحجم أكبر",
        price: "عرض مخصص",
        period: "حسب الحجم",
        includes: ["فريق مخصص", "إنتاج أسبوعي", "عدة مبدعين", "لوحة متابعة للنتائج"],
        tech: "منصة أو تطبيق مخصص + موقع احترافي + صفحات هبوط + لوحة تحكم",
        brand: "هوية مؤسسية كاملة + دليل علامة + ربط كل المنصات والمواد المطبوعة",
      },
    ],
    individuals: [
      {
        name: "الانطلاقة الشخصية",
        who: "مستقل، مؤثر ناشئ، مشروع فردي",
        price: "من 1,900",
        period: "دفعة واحدة",
        includes: ["فيديو تقديمي احترافي", "جلسة تصوير ساعتين", "نسختان: عمودية وأفقية"],
        tech: "صفحة هبوط + موقع احترافي باسمك",
        brand: "هوية بصرية كاملة مربوطة بحساباتك على التواصل",
      },
      {
        name: "الحضور الاحترافي",
        who: "طبيب، محامٍ، حرفي، مستقل",
        price: "من 2,500",
        period: "دفعة واحدة",
        featured: true,
        includes: ["جلسة تصوير صور احترافية", "ظهور في خرائط غوغل", "سنة استضافة ونطاق"],
        tech: "موقع احترافي بثلاث لغات + صفحة هبوط + حجز عبر واتساب",
        brand: "هوية بصرية كاملة + تهيئة صفحات التواصل بها",
      },
      {
        name: "كوتشينغ الظهور",
        who: "علامة شخصية، صانع محتوى",
        price: "من 2,900",
        period: "4 جلسات",
        includes: ["التحدث بثقة أمام الكاميرا", "تصوير نفسك بهاتفك", "خطة محتوى شهرية"],
        tech: "موقع شخصي احترافي + صفحة هبوط (Link in bio)",
        brand: "هوية بصرية كاملة لعلامتك الشخصية مربوطة بمنصاتك",
      },
      {
        name: "العلامة الشخصية الكاملة",
        who: "خبير، مدرب، مؤثر يريد الاحتراف",
        price: "من 4,900",
        period: "دفعة واحدة",
        includes: ["4 فيديوهات احترافية", "حملة إعلانية لمدة شهر", "جلسة تصوير صور", "تقرير نتائج"],
        tech: "موقع احترافي + صفحات هبوط + سنة استضافة",
        brand: "هوية بصرية كاملة + دليل علامة + قوالب منشورات لكل منصة",
      },
    ],
    single: [
      { name: "صفحة هبوط", who: "عرض، حملة، إطلاق", price: "من 200", period: "دفعة واحدة", includes: ["صفحة سريعة مصممة لتجلب الطلبات", "مربوطة بإعلاناتك", "زر واتساب"] },
      { name: "موقع إلكتروني احترافي", who: "محل، عيادة، مكتب، مهنة حرة", price: "من 1,500", period: "دفعة واحدة", includes: ["صفحة أو عدة صفحات حسب طلبك، بثلاث لغات", "مهيأ لغوغل والهاتف", "نموذج تواصل وواتساب"] },
      { name: "متجر إلكتروني", who: "بيع المنتجات أونلاين", price: "من 1,500", period: "دفعة واحدة", includes: ["كتالوج وسلة ودفع عند الاستلام", "ربط التوصيل", "تدريب على الإدارة"] },
      { name: "فيديو سينمائي مع مؤثر", who: "مع مريم أو مبدع من الشبكة", price: "1,000", period: "للفيديو", includes: ["من 3 إلى 15 دقيقة حسب طلبك", "سيناريو وتصوير ومونتاج", "نشر على صفحة المؤثر"] },
      { name: "فيديو إعلاني", who: "منتج، مكان، عرض", price: "من 700", period: "للفيديو", includes: ["تصوير سينمائي", "مونتاج للخوارزميات", "نسختان: عمودية وأفقية"] },
      { name: "تطبيق صغير", who: "حجز، طلبات، بطاقة وفاء", price: "من 15,000", period: "حسب المشروع", includes: ["تصميم وتطوير كامل", "لوحة تحكم", "نشر على المتاجر"] },
      { name: "تطبيق متوسط", who: "عدة أدوار ولوحة إدارة", price: "من 20,000", period: "حسب المشروع", includes: ["حسابات ومستخدمون", "دفع وإشعارات", "لوحة تحكم كاملة"] },
      { name: "تطبيق كبير", who: "منصة كاملة لعملك", price: "من 40,000", period: "حتى 150,000 حسب الحجم", includes: ["ويب وهاتف معاً", "ربط بالأنظمة", "دعم بعد الإطلاق"] },
      { name: "تطبيق بحجم عالمي", who: "منصة ضخمة بملايين المستخدمين", price: "عرض خاص", period: "نتفق على الثمن في الخاص", includes: ["دراسة كاملة للمشروع", "فريق مخصص", "خطة إطلاق ونمو"] },
      { name: "هوية بصرية", who: "شعار وألوان وقوالب", price: "من 800", period: "دفعة واحدة", includes: ["شعار بثلاث صيغ", "دليل ألوان وخطوط", "ربط بمنصات التواصل"] },
      { name: "أتمتة واتساب", who: "ردود، حجوزات، متابعة", price: "من 700", period: "دفعة واحدة", includes: ["ردود تلقائية", "تأكيد وتذكير", "ربط بقاعدة بيانات"] },
      { name: "ربط وتكامل أنظمة", who: "CRM، فواتير، توصيل", price: "من 800", period: "دفعة واحدة", includes: ["CRM وفواتير", "توصيل ودفع", "ربط واتساب"] },
      { name: "تصوير منتجات", who: "مطاعم، متاجر، حرفيون", price: "من 500", period: "للجلسة", includes: ["حتى 20 منتجاً", "معالجة الصور", "جاهزة للمتجر"] },
      { name: "إدارة إعلانات", who: "فيسبوك، إنستغرام، تيك توك", price: "من 600", period: "شهرياً + الميزانية", includes: ["إعداد واستهداف", "تحسين يومي", "تقرير شهري"] },
      { name: "إدارة صفحات التواصل", who: "إنستغرام، فيسبوك، تيك توك", price: "من 600", period: "شهرياً", includes: ["12 منشوراً شهرياً", "الرد على الرسائل", "تقرير تفاعل"] },
      { name: "تحسين محركات البحث", who: "الظهور في غوغل محلياً", price: "من 500", period: "شهرياً", includes: ["كلمات مفتاحية محلية", "تحسين الصفحات", "تقرير ترتيب"] },
      { name: "استضافة وصيانة", who: "أي موقع أو متجر", price: "150", period: "شهرياً", includes: ["نطاق واستضافة", "نسخ احتياطي وتحديثات", "تعديلات صغيرة شهرية"] },
      { name: "استشارة البداية", who: "من أين أبدأ؟", price: "150", period: "جلسة 45 دقيقة", includes: ["تشخيص حضورك الرقمي", "خطة من 3 خطوات", "تُخصم من أي باقة لاحقة"] },
    ],
    cta: "اطلب هذه الباقة",
  },
  process: {
    heading: "كيف نعمل",
    steps: [
      { title: "مكالمة تشخيص", text: "نفهم مشروعك وجمهورك وهدفك خلال 20 دقيقة. مجاناً." },
      { title: "سيناريو ومبدع", text: "نقترح فكرة الفيديو والوجه الأنسب، وتوافق قبل أن نصوّر." },
      { title: "تصوير ومونتاج", text: "يوم تصوير في مكانك، والفيديو جاهز خلال 48 ساعة." },
      { title: "نشر وإعلان", text: "ننشر عبر الشبكة ونطلق الحملة الممولة ونراقبها يومياً." },
      { title: "تقرير وتحسين", text: "أرقام واضحة: مشاهدات، رسائل، زيارات. ثم نكرر ما نجح." },
    ],
  },
  contact: {
    heading: "لنتحدث عن مشروعك",
    intro: "اترك معلوماتك ونتصل بك خلال 24 ساعة، أو راسلنا مباشرة على واتساب.",
    whatsapp: "واتساب مباشر",
    form: {
      name: "الاسم",
      phone: "الهاتف",
      business: "اسم المشروع أو المحل",
      need: "ما الذي تحتاجه؟",
      message: "أخبرنا أكثر (اختياري)",
      needs: ["فيديو إعلاني", "باقة شهرية", "موقع أو متجر", "تطبيق أو أتمتة", "ظهور مبدع", "لست متأكداً بعد"],
      submit: "أرسل الطلب",
      sending: "جارٍ الإرسال…",
      sent: "وصلنا طلبك. سنتصل بك خلال 24 ساعة.",
      error: "تعذر الإرسال. جرّب واتساب مباشرة.",
    },
    location: "وجدة، الجهة الشرقية، المغرب",
  },
  footer: {
    tagline: "وكالة إنتاج وتسويق رقمي وتقنية من الجهة الشرقية.",
    rights: "جميع الحقوق محفوظة.",
  },
};

/* ───────────────────────── الدارجة المغربية ───────────────────────── */
const ary: Dict = {
  meta: {
    title: "OROM UGG — وكالة ديال الإنتاج والتسويق الرقمي والتقنية فالجهة الشرقية",
    description:
      "تصوير سينمائي، شبكة ديال المبدعين المحليين، إعلانات ممولة، ومواقع ومتاجر وتطبيقات. كنحوّلو محلك ولا مشروعك لعلامة كيعرفوها الناس فوجدة والجهة الشرقية.",
  },
  nav: { services: "الخدمات", portfolio: "الخدمة ديالنا", studio: "الستوديو", packages: "العروض", contact: "تواصل معانا", cta: "طلب عرض" },
  hero: {
    kicker: "وكالة ديال الإنتاج والتسويق الرقمي والتقنية — وجدة والجهة الشرقية",
    title: ["دورنا نطلّعو بخدمتك", "لمستوى أعلى"],
    tagline: "ربحك نتا، ربحنا حنا",
    text:
      "من أول لقطة حتى لأول كليان كيدخل من الباب: فريق واحد كيصوّر ليك المحتوى بجودة سينمائية، كينشرو عبر شبكة ديال المبدعين كيتبعوهم كثر من 100 ألف واحد فالجهة الشرقية، كيدير ليك الإعلانات، وكيبني ليك الموقع والمتجر والتطبيق حتى يتحوّلو المشاهدات لمبيعات.",
    primary: "حجز مكالمة فابور",
    secondary: "شوف الخدمة ديالنا",
  },
  band: ["تصوير سينمائي", "مؤثرين", "إعلانات ممولة", "مواقع", "متاجر", "تطبيقات", "هوية بصرية", "صفحات هبوط"],
  proof: [
    { value: "+100K", label: "متابع محلي كتوصل ليهم الشبكة ديالنا" },
    { value: "48h", label: "من التصوير للنشر" },
    { value: "4", label: "ركائز ففريق واحد: إنتاج، مبدعين، إعلانات، تقنية" },
    { value: "100%", label: "من الجهة الشرقية، للجهة الشرقية" },
  ],
  services: {
    heading: "ربع خدمات، نتيجة وحدة: كليان كثر",
    intro: "ما كنبيعوش فيديوهات ولا بوسطات ولا صفحات. كنبيعو اللي كيوقع من بعد.",
    items: [
      {
        title: "إنتاج سينمائي",
        text: "تصوير بكاميرات احترافية، إضاءة، صوت نقي، ومونطاج مبني على اللي كتبغيه الخوارزميات ماشي غير على الذوق.",
        points: ["ريلز وتيك توك", "تصوير المنتوجات والبلايص", "الافتتاحات والمناسبات"],
      },
      {
        title: "شبكة المبدعين",
        text: "وجوه محلية كيعرفوها الناس وكيتيقو فيها. كتختار المبدع اللي كيناسب الجمهور ديالك، وحنا كنتكلفو بالسيناريو والتصوير والنشر.",
        points: ["ظهور فصفحات كيتبعوها عشرات الآلاف", "تنسيق كامل من الفكرة حتى للنشر", "تقرير ديال الوصول من بعد كل حملة"],
      },
      {
        title: "إعلانات ممولة",
        text: "حملات على فيسبوك وإنستغرام وتيك توك كتستهدف مدينتك وحيّك بالضبط، مع تحسين كل نهار باش ينقص ثمن كل كليان.",
        points: ["استهداف جغرافي دقيق", "تجريب بزاف ديال النسخ ديال الإعلان", "تقرير شهري بالأرقام"],
      },
      {
        title: "مواقع، متاجر وتطبيقات",
        text: "موقع سريع كيبان فگوگل، متجر إلكتروني، تطبيق ديال الحجز ولا الطلب، وأتمتة كتربط واتساب بالنظام ديالك. هاد الموقع اللي كتقرا فيه دابا مثال على اللي كنبنيو.",
        points: ["مواقع تعريفية ومتاجر إلكترونية", "تطبيقات ويب وتيليفون", "أتمتة واتساب ولوحات تحكم"],
      },
    ],
  },
  studioTabs: { campaigns: "حملات إعلامية بالذكاء الاصطناعي", creators: "حملات إعلامية بمؤثرين حقيقيين" },
  portfolio: {
    heading: "الخدمة ديالنا",
    intro: "خدمنا على بزاف ديال المشاريع للكليان ديالنا، ولكن كنحترمو الخصوصية ديالهم، داكشي علاش ما كننشرو عليهم والو. اللي كتشوف هنا نماذج ديالنا حنا: 21 موقع، 6 تطبيقات و3 أنظمة SaaS، حطيناهم غير باش نقرّبو ليك الفكرة.",
    note: "نقدرو نبنيو ليك أي موقع ولا تطبيق محتاجو، واخا ما يكونش عندو نموذج هنا.",
    filters: { all: "كلشي", web: "مواقع", app: "تطبيقات", saas: "أنظمة SaaS" },
    kinds: { web: "موقع", app: "تطبيق", saas: "نظام SaaS" },
    view: "شوف النموذج",
    likeThis: "بغيت بحالو",
    built: "هاد الموقع مبني بنفس الأدوات اللي كنبنيو بيها مواقع الكليان ديالنا: Next.js وSupabase وVercel. ربع لغات، فورم مربوط بقاعدة البيانات، وسرعة كاملة فالتيليفون.",
    hint: "كتدور بوحدها، جرّها باش تدوّرها، وكليكي على الشاشة اللي قدامك باش تحل النموذج",
    showAll: "شوف كاع النماذج",
    prev: "اللي قبل",
    next: "اللي من بعد",
  },
  creators: {
    tab: "حملات إعلامية بمؤثرين حقيقيين",
    soon: "الفيديوهات جايين قريب",
    heading: "ختار الوجه اللي كيناسب الجمهور ديالك",
    intro:
      "شبكة ديال المبدعين المحليين فوجدة وبركان والناظور، كل واحد فيهم عندو جمهور حقيقي فالمجال ديالو. نتا كتختار، وحنا كنصوّرو وكننشرو وكنقيسو.",
    note: "الأرقام تقريبية وكتتحدث كل شهر.",
    join: "صانع محتوى؟ دخل معانا فالشبكة",
    joinText: "كنخلصوك على كل فيديو إعلاني، وكنتكلفو بالتصوير والمونطاج. نتا غير كتبان وكتهضر.",
    people: [
      { name: "مريم", niche: "لايف ستايل وريسطوهات", city: "الجهة الشرقية", reach: "100K+" },
      { name: "مبدع 2", niche: "طوموبيلات وتكنولوجيا", city: "وجدة", reach: "قريباً" },
      { name: "مبدعة 3", niche: "جمال وموضة", city: "بركان", reach: "قريباً" },
      { name: "مبدع 4", niche: "رياضة وصحة", city: "الناظور", reach: "قريباً" },
    ],
  },
  packages: {
    heading: "عروض واضحة، بلا مفاجآت",
    intro: "ختار اللي كيناسب حجم المشروع ديالك اليوم. تقدر تبدل العرض فأي وقت.",
    techNote: "كل عرض فيه صفحة هبوط وموقع إلكتروني احترافي وهوية بصرية كاملة مربوطة بمنصات التواصل الاجتماعي. وأي خدمة تقدر تطلبها بوحدها من تبويب «خدمات بوحدها».",
    techLabel: "الموقع والصفحات",
    brandLabel: "الهوية البصرية",
    tabs: { business: "محلات وشركات", individuals: "أفراد ومهن حرة", single: "خدمات بوحدها" },
    currency: "درهم",
    business: [
      {
        name: "الإعلان السريع",
        who: "افتتاح، عرض موسمي، مناسبة",
        price: "من 2,900",
        period: "مرة وحدة",
        includes: ["فيديو سينمائي مع مؤثر (3 حتى 15 دقيقة)", "ظهور مبدع من الشبكة", "نشر فالصفحة ديالو والصفحة ديالك", "تقرير ديال الوصول"],
        tech: "صفحة هبوط ديال العرض + موقع إلكتروني احترافي",
        brand: "هوية بصرية كاملة (لوگو، ألوان، خطوط) مع تهيئة الصفحات ديالك فإنستغرام وفيسبوك وتيك توك",
      },
      {
        name: "الشهرية الكاملة",
        who: "ريسطوهات، محلات، كلينيكات",
        price: "من 4,500",
        period: "كل شهر — الإعداد الأول داخل",
        featured: true,
        includes: ["4 فيديوهات فالشهر", "تسيير الصفحات والرد على الميساجات", "إعلانات ممولة مسيّرة (الميزانية ديال الإعلان منفصلة)", "ظهور مبدع جوج مرات فالشهر", "تقرير شهري بالأرقام"],
        tech: "موقع إلكتروني احترافي بزاف ديال الصفحات + صفحة هبوط لكل حملة + استضافة وصيانة",
        brand: "هوية بصرية كاملة + قوالب ديال البوسطات كل شهر مربوطة بكل منصات التواصل",
      },
      {
        name: "التحول الرقمي",
        who: "مشروع جديد ولا انتقال أونلاين",
        price: "من 3,900",
        period: "دفعة وحدة",
        includes: ["جلسة تصوير ديال الإطلاق", "حملة إطلاق ديال شهر", "تكوين على تسيير المتجر", "تقرير نهاية الإطلاق"],
        tech: "موقع احترافي ولا متجر إلكتروني + صفحات هبوط + أتمتة واتساب ديال الطلبات",
        brand: "هوية بصرية كاملة + دليل العلامة + ربط كل منصات التواصل",
      },
      {
        name: "المؤسسات والفنادق",
        who: "عقود سنوية وحجم كبر",
        price: "عرض خاص",
        period: "على حساب الحجم",
        includes: ["فريق مخصص", "إنتاج أسبوعي", "بزاف ديال المبدعين", "لوحة متابعة ديال النتائج"],
        tech: "منصة ولا تطبيق خاص + موقع احترافي + صفحات هبوط + لوحة تحكم",
        brand: "هوية مؤسسية كاملة + دليل العلامة + ربط كل المنصات والمطبوعات",
      },
    ],
    individuals: [
      {
        name: "الانطلاقة الشخصية",
        who: "فريلانسر، مؤثر جديد، مشروع فردي",
        price: "من 1,900",
        period: "دفعة وحدة",
        includes: ["فيديو تقديمي احترافي", "جلسة تصوير ديال ساعتين", "جوج نسخ: عمودية وأفقية"],
        tech: "صفحة هبوط + موقع احترافي بسميتك",
        brand: "هوية بصرية كاملة مربوطة بالحسابات ديالك فالتواصل",
      },
      {
        name: "الحضور الاحترافي",
        who: "طبيب، محامي، حرفي، فريلانسر",
        price: "من 2,500",
        period: "دفعة وحدة",
        featured: true,
        includes: ["جلسة تصوير صور احترافية", "ظهور فخرائط گوگل", "عام ديال الاستضافة والنطاق"],
        tech: "موقع احترافي بثلاث لغات + صفحة هبوط + حجز عبر واتساب",
        brand: "هوية بصرية كاملة + تهيئة صفحات التواصل بيها",
      },
      {
        name: "كوتشينغ الظهور",
        who: "علامة شخصية، صانع محتوى",
        price: "من 2,900",
        period: "4 جلسات",
        includes: ["تهضر بثقة قدام الكاميرا", "تصوّر راسك بالتيليفون ديالك", "خطة محتوى شهرية"],
        tech: "موقع شخصي احترافي + صفحة هبوط (Link in bio)",
        brand: "هوية بصرية كاملة للعلامة الشخصية ديالك مربوطة بالمنصات ديالك",
      },
      {
        name: "العلامة الشخصية الكاملة",
        who: "خبير، مدرب، مؤثر باغي يحترف",
        price: "من 4,900",
        period: "دفعة وحدة",
        includes: ["4 فيديوهات احترافية", "حملة إعلانية ديال شهر", "جلسة تصوير صور", "تقرير ديال النتائج"],
        tech: "موقع احترافي + صفحات هبوط + عام ديال الاستضافة",
        brand: "هوية بصرية كاملة + دليل العلامة + قوالب بوسطات لكل منصة",
      },
    ],
    single: [
      { name: "صفحة هبوط", who: "عرض، حملة، إطلاق", price: "من 200", period: "دفعة وحدة", includes: ["صفحة سريعة مصممة باش تجيب الطلبات", "مربوطة بالإعلانات ديالك", "بوطونة واتساب"] },
      { name: "موقع إلكتروني احترافي", who: "محل، كلينيك، مكتب، مهنة حرة", price: "من 1,500", period: "دفعة وحدة", includes: ["صفحة ولا بزاف ديال الصفحات على حساب طلبك، بثلاث لغات", "مهيأ لگوگل والتيليفون", "فورم ديال التواصل وواتساب"] },
      { name: "متجر إلكتروني", who: "بيع المنتوجات أونلاين", price: "من 1,500", period: "دفعة وحدة", includes: ["كاتالوغ وسلة وخلاص عند التوصيل", "ربط التوصيل", "تكوين على التسيير"] },
      { name: "فيديو سينمائي مع مؤثر", who: "مع مريم ولا مبدع من الشبكة", price: "1,000", period: "للفيديو", includes: ["من 3 حتى 15 دقيقة على حساب طلبك", "سيناريو وتصوير ومونطاج", "نشر فالصفحة ديال المؤثر"] },
      { name: "فيديو إعلاني", who: "منتوج، بلاصة، عرض", price: "من 700", period: "للفيديو", includes: ["تصوير سينمائي", "مونطاج للخوارزميات", "جوج نسخ: عمودية وأفقية"] },
      { name: "تطبيق صغير", who: "حجز، طلبات، كارط ديال الوفاء", price: "من 15,000", period: "على حساب المشروع", includes: ["تصميم وتطوير كامل", "لوحة تحكم", "نشر فالستورات"] },
      { name: "تطبيق متوسط", who: "بزاف ديال الأدوار ولوحة الإدارة", price: "من 20,000", period: "على حساب المشروع", includes: ["حسابات ومستخدمين", "خلاص وإشعارات", "لوحة تحكم كاملة"] },
      { name: "تطبيق كبير", who: "منصة كاملة للخدمة ديالك", price: "من 40,000", period: "حتى 150,000 على حساب الحجم", includes: ["ويب وتيليفون بجوج", "ربط بالأنظمة", "دعم من بعد الإطلاق"] },
      { name: "تطبيق بحجم عالمي", who: "منصة ضخمة بملايين ديال المستخدمين", price: "عرض خاص", period: "نتافقو على الثمن فالخاص", includes: ["دراسة كاملة للمشروع", "فريق مخصص", "خطة ديال الإطلاق والنمو"] },
      { name: "هوية بصرية", who: "لوگو وألوان وقوالب", price: "من 800", period: "دفعة وحدة", includes: ["لوگو بثلاث صيغ", "دليل الألوان والخطوط", "ربط بمنصات التواصل"] },
      { name: "أتمتة واتساب", who: "ردود، حجوزات، متابعة", price: "من 700", period: "دفعة وحدة", includes: ["ردود أوتوماتيكية", "تأكيد وتذكير", "ربط بقاعدة البيانات"] },
      { name: "ربط وتكامل الأنظمة", who: "CRM، فواتير، توصيل", price: "من 800", period: "دفعة وحدة", includes: ["CRM وفواتير", "توصيل وخلاص", "ربط واتساب"] },
      { name: "تصوير المنتوجات", who: "ريسطوهات، متاجر، حرفيين", price: "من 500", period: "للجلسة", includes: ["حتى 20 منتوج", "معالجة الصور", "واجدين للمتجر"] },
      { name: "تسيير الإعلانات", who: "فيسبوك، إنستغرام، تيك توك", price: "من 600", period: "كل شهر + الميزانية", includes: ["إعداد واستهداف", "تحسين كل نهار", "تقرير شهري"] },
      { name: "تسيير صفحات التواصل", who: "إنستغرام، فيسبوك، تيك توك", price: "من 600", period: "كل شهر", includes: ["12 بوسط فالشهر", "الرد على الميساجات", "تقرير ديال التفاعل"] },
      { name: "تحسين محركات البحث SEO", who: "الظهور فگوگل محلياً", price: "من 500", period: "كل شهر", includes: ["كلمات مفتاحية محلية", "تحسين الصفحات", "تقرير ديال الترتيب"] },
      { name: "استضافة وصيانة", who: "أي موقع ولا متجر", price: "150", period: "كل شهر", includes: ["نطاق واستضافة", "نسخ احتياطية وتحديثات", "تعديلات صغيرة كل شهر"] },
      { name: "استشارة البداية", who: "منين نبدا؟", price: "150", period: "جلسة 45 دقيقة", includes: ["تشخيص الحضور الرقمي ديالك", "خطة ب3 خطوات", "كتتخصم من أي عرض من بعد"] },
    ],
    cta: "طلب هاد العرض",
  },
  process: {
    heading: "كيفاش كنخدمو",
    steps: [
      { title: "مكالمة تشخيص", text: "كنفهمو المشروع ديالك والجمهور والهدف ف20 دقيقة. فابور." },
      { title: "سيناريو ومبدع", text: "كنقترحو فكرة الفيديو والوجه المناسب، وكتوافق قبل ما نصوّرو." },
      { title: "تصوير ومونطاج", text: "نهار تصوير عندك فالبلاصة، والفيديو واجد ف48 ساعة." },
      { title: "نشر وإعلان", text: "كننشرو عبر الشبكة وكنطلقو الحملة الممولة وكنراقبوها كل نهار." },
      { title: "تقرير وتحسين", text: "أرقام واضحة: مشاهدات، ميساجات، زيارات. ومن بعد كنعاودو اللي نجح." },
    ],
  },
  contact: {
    heading: "نهضرو على المشروع ديالك",
    intro: "خلي المعلومات ديالك وغنعيطو ليك ف24 ساعة، ولا صيفط لينا مباشرة فواتساب.",
    whatsapp: "واتساب مباشر",
    form: {
      name: "السمية",
      phone: "التيليفون",
      business: "سمية المشروع ولا المحل",
      need: "آش محتاج؟",
      message: "قول لينا كثر (اختياري)",
      needs: ["فيديو إعلاني", "عرض شهري", "موقع ولا متجر", "تطبيق ولا أتمتة", "ظهور مبدع", "مازال ما متأكدش"],
      submit: "صيفط الطلب",
      sending: "كيتصيفط…",
      sent: "وصلنا الطلب ديالك. غنعيطو ليك ف24 ساعة.",
      error: "ما قدرناش نصيفطو. جرب واتساب مباشرة.",
    },
    location: "وجدة، الجهة الشرقية، المغرب",
  },
  footer: {
    tagline: "وكالة ديال الإنتاج والتسويق الرقمي والتقنية من الجهة الشرقية.",
    rights: "جميع الحقوق محفوظة.",
  },
};

/* ───────────────────────── Français ───────────────────────── */
const fr: Dict = {
  meta: {
    title: "OROM UGG — Agence de production, marketing digital et tech à l'Oriental",
    description:
      "Vidéo cinématographique, réseau de créateurs locaux, publicité payante, sites, boutiques et applications. Nous transformons votre commerce en marque connue à Oujda et dans l'Oriental.",
  },
  nav: { services: "Services", portfolio: "Réalisations", studio: "Studio", packages: "Offres", contact: "Contact", cta: "Demander un devis" },
  hero: {
    kicker: "Agence de production, marketing digital & tech — Oujda et l'Oriental",
    title: ["Notre rôle : faire décoller", "votre business"],
    tagline: "Votre gain, c'est le nôtre",
    text:
      "De la première prise au premier client qui passe la porte : une seule équipe filme votre contenu en qualité cinéma, le diffuse via un réseau de créateurs suivis par plus de 100 000 personnes dans l'Oriental, pilote vos publicités, et construit votre site, votre boutique et votre application jusqu'à ce que les vues deviennent des ventes.",
    primary: "Réserver un appel gratuit",
    secondary: "Voir nos réalisations",
  },
  band: ["Vidéo cinéma", "Créateurs", "Publicité", "Sites web", "Boutiques", "Applications", "Identité visuelle", "Landing pages"],
  proof: [
    { value: "+100K", label: "abonnés locaux atteints par notre réseau" },
    { value: "48h", label: "du tournage à la publication" },
    { value: "4", label: "piliers dans une équipe : production, créateurs, publicité, tech" },
    { value: "100%", label: "de l'Oriental, pour l'Oriental" },
  ],
  services: {
    heading: "Quatre services, un seul résultat : plus de clients",
    intro: "Nous ne vendons ni vidéos, ni posts, ni pages. Nous vendons ce qui se passe après.",
    items: [
      {
        title: "Production cinéma",
        text: "Caméras pro, lumière, son propre et un montage construit pour les algorithmes, pas seulement pour le goût.",
        points: ["Reels et TikTok", "Produits et lieux", "Ouvertures et événements"],
      },
      {
        title: "Réseau de créateurs",
        text: "Des visages locaux que les gens connaissent et croient. Vous choisissez le créateur adapté à votre public ; nous gérons script, tournage et diffusion.",
        points: ["Présence sur des pages suivies par des dizaines de milliers", "Coordination complète de l'idée à la publication", "Rapport de portée après chaque campagne"],
      },
      {
        title: "Publicité payante",
        text: "Campagnes Facebook, Instagram et TikTok ciblant précisément votre ville et votre quartier, optimisées chaque jour pour faire baisser le coût par client.",
        points: ["Ciblage géographique précis", "Tests de plusieurs versions", "Rapport mensuel chiffré"],
      },
      {
        title: "Sites, boutiques & applications",
        text: "Un site rapide visible sur Google, une boutique en ligne, une application de réservation ou de commande, et des automatisations qui relient WhatsApp à votre système. Le site que vous lisez est un exemple de ce que nous construisons.",
        points: ["Sites vitrine et boutiques en ligne", "Applications web et mobile", "Automatisation WhatsApp et tableaux de bord"],
      },
    ],
  },
  studioTabs: { campaigns: "Campagnes médias par IA", creators: "Campagnes médias avec de vrais influenceurs" },
  portfolio: {
    heading: "Nos réalisations",
    intro: "Nous avons réalisé de nombreux projets pour nos clients, mais nous respectons leur confidentialité : nous ne publions rien à leur sujet. Ce que vous voyez ici sont nos propres modèles, 21 sites, 6 applications et 3 logiciels SaaS, présentés uniquement pour illustrer l'idée.",
    note: "Nous pouvons construire n'importe quel site ou application, même s'il n'a pas de modèle ici.",
    filters: { all: "Tout", web: "Sites", app: "Applications", saas: "SaaS" },
    kinds: { web: "Site", app: "Application", saas: "SaaS" },
    view: "Voir l'exemple",
    likeThis: "Je veux le même",
    built: "Ce site est construit avec les mêmes outils que ceux de nos clients : Next.js, Supabase, Vercel. Quatre langues, un formulaire relié à une base de données, et une vitesse totale sur mobile.",
    hint: "Elle tourne toute seule : faites-la glisser, cliquez sur l'écran de face pour ouvrir l'exemple",
    showAll: "Voir tous les exemples",
    prev: "Précédent",
    next: "Suivant",
  },
  creators: {
    tab: "Campagnes médias avec de vrais influenceurs",
    soon: "Vidéos bientôt en ligne",
    heading: "Choisissez le visage qui parle à votre public",
    intro:
      "Un réseau de créateurs locaux à Oujda, Berkane et Nador, chacun avec une vraie audience dans son domaine. Vous choisissez ; nous filmons, diffusons et mesurons.",
    note: "Chiffres indicatifs, mis à jour chaque mois.",
    join: "Créateur de contenu ? Rejoignez le réseau",
    joinText: "Nous vous payons pour chaque vidéo publicitaire et gérons tournage et montage. Vous n'avez qu'à apparaître et parler.",
    people: [
      { name: "Meryem", niche: "Lifestyle & restaurants", city: "l'Oriental", reach: "100K+" },
      { name: "Créateur 2", niche: "Auto & tech", city: "Oujda", reach: "Bientôt" },
      { name: "Créatrice 3", niche: "Beauté & mode", city: "Berkane", reach: "Bientôt" },
      { name: "Créateur 4", niche: "Sport & santé", city: "Nador", reach: "Bientôt" },
    ],
  },
  packages: {
    heading: "Des offres claires, sans surprise",
    intro: "Choisissez selon la taille de votre projet aujourd'hui. Vous pouvez changer d'offre à tout moment.",
    techNote: "Chaque offre inclut une page d'atterrissage, un site web professionnel et une identité visuelle complète reliée à vos réseaux sociaux. Tout service peut aussi être commandé seul dans l'onglet « Services à l'unité ».",
    techLabel: "Site & pages",
    brandLabel: "Identité visuelle",
    tabs: { business: "Commerces & entreprises", individuals: "Particuliers & indépendants", single: "Services à l'unité" },
    currency: "MAD",
    business: [
      { name: "Pub express", who: "Ouverture, promo, événement", price: "dès 2 900", period: "une fois", includes: ["Vidéo cinéma avec un créateur (3 à 15 min)", "Un créateur du réseau", "Diffusion sur sa page et la vôtre", "Rapport de portée"], tech: "Page d'atterrissage de l'offre + site web professionnel", brand: "Identité visuelle complète (logo, couleurs, typographies) avec mise en place de vos pages Instagram, Facebook et TikTok" },
      { name: "Mensuelle complète", who: "Restaurants, commerces, cliniques", price: "dès 4 500", period: "par mois — mise en place initiale incluse", featured: true, includes: ["4 vidéos par mois", "Gestion des pages et des messages", "Publicité gérée (budget média séparé)", "Créateur deux fois par mois", "Rapport mensuel chiffré"], tech: "Site web professionnel multi-pages + une page d'atterrissage par campagne + hébergement et maintenance", brand: "Identité visuelle complète + gabarits de publications mensuels reliés à tous vos réseaux" },
      { name: "Transformation digitale", who: "Nouveau projet ou passage en ligne", price: "dès 3 900", period: "une fois", includes: ["Tournage de lancement", "Campagne de lancement d'un mois", "Formation à la gestion de la boutique", "Rapport de fin de lancement"], tech: "Site professionnel ou boutique en ligne + pages d'atterrissage + automatisation WhatsApp des commandes", brand: "Identité visuelle complète + charte graphique + liaison de tous vos réseaux" },
      { name: "Institutions & hôtels", who: "Contrats annuels, gros volumes", price: "Sur devis", period: "selon le volume", includes: ["Équipe dédiée", "Production hebdomadaire", "Plusieurs créateurs", "Tableau de bord des résultats"], tech: "Plateforme ou application sur mesure + site professionnel + pages d'atterrissage + tableau de bord", brand: "Identité institutionnelle complète + charte graphique + liaison de tous les réseaux et supports imprimés" },
    ],
    individuals: [
      { name: "Lancement personnel", who: "Freelance, créateur débutant, projet individuel", price: "dès 1 900", period: "une fois", includes: ["Vidéo de présentation professionnelle", "Tournage de deux heures", "Deux formats : vertical et horizontal"], tech: "Page d'atterrissage + site professionnel à votre nom", brand: "Identité visuelle complète reliée à vos comptes sociaux" },
      { name: "Présence professionnelle", who: "Médecin, avocat, artisan, freelance", price: "dès 2 500", period: "une fois", featured: true, includes: ["Séance photo professionnelle", "Présence sur Google Maps", "Un an d'hébergement et de domaine"], tech: "Site professionnel en trois langues + page d'atterrissage + réservation WhatsApp", brand: "Identité visuelle complète + mise en place de vos pages sociales" },
      { name: "Coaching caméra", who: "Marque personnelle, créateur de contenu", price: "dès 2 900", period: "4 séances", includes: ["Parler avec assurance face caméra", "Se filmer avec son téléphone", "Plan de contenu mensuel"], tech: "Site personnel professionnel + page d'atterrissage (link in bio)", brand: "Identité visuelle complète de votre marque personnelle reliée à vos plateformes" },
      { name: "Marque personnelle complète", who: "Expert, coach, créateur qui passe pro", price: "dès 4 900", period: "une fois", includes: ["4 vidéos professionnelles", "Campagne publicitaire d'un mois", "Séance photo", "Rapport de résultats"], tech: "Site professionnel + pages d'atterrissage + un an d'hébergement", brand: "Identité visuelle complète + charte graphique + gabarits pour chaque plateforme" },
    ],
    single: [
      { name: "Page d'atterrissage", who: "Offre, campagne, lancement", price: "dès 200", period: "une fois", includes: ["Une page rapide pensée pour convertir", "Reliée à vos publicités", "Bouton WhatsApp"] },
      { name: "Site web professionnel", who: "Commerce, clinique, cabinet, indépendant", price: "dès 1 500", period: "une fois", includes: ["Une ou plusieurs pages selon votre besoin, 3 langues", "Optimisé Google et mobile", "Formulaire et WhatsApp"] },
      { name: "Boutique en ligne", who: "Vendre des produits en ligne", price: "dès 1 500", period: "une fois", includes: ["Catalogue, panier, paiement à la livraison", "Liaison livraison", "Formation à la gestion"] },
      { name: "Vidéo cinéma avec un créateur", who: "Avec Meryem ou un créateur du réseau", price: "1 000", period: "la vidéo", includes: ["De 3 à 15 minutes selon votre besoin", "Script, tournage et montage", "Diffusion sur la page du créateur"] },
      { name: "Vidéo publicitaire", who: "Produit, lieu, offre", price: "dès 700", period: "la vidéo", includes: ["Tournage cinéma", "Montage pour les algorithmes", "Deux formats"] },
      { name: "Petite application", who: "Réservation, commandes, fidélité", price: "dès 15 000", period: "selon le projet", includes: ["Conception et développement", "Tableau de bord", "Publication sur les stores"] },
      { name: "Application moyenne", who: "Plusieurs rôles et une administration", price: "dès 20 000", period: "selon le projet", includes: ["Comptes et utilisateurs", "Paiement et notifications", "Tableau de bord complet"] },
      { name: "Grande application", who: "Une plateforme complète pour votre activité", price: "dès 40 000", period: "jusqu'à 150 000 selon l'ampleur", includes: ["Web et mobile", "Intégrations", "Suivi après lancement"] },
      { name: "Application d'envergure mondiale", who: "Plateforme pour des millions d'utilisateurs", price: "Sur devis", period: "prix convenu en privé", includes: ["Étude complète du projet", "Équipe dédiée", "Plan de lancement et de croissance"] },
      { name: "Identité visuelle", who: "Logo, couleurs, gabarits", price: "dès 800", period: "une fois", includes: ["Logo en trois versions", "Guide couleurs et typographies", "Reliée à vos réseaux"] },
      { name: "Automatisation WhatsApp", who: "Réponses, réservations, suivi", price: "dès 700", period: "une fois", includes: ["Réponses automatiques", "Confirmation et rappels", "Liaison base de données"] },
      { name: "Intégrations & connexions", who: "CRM, facturation, livraison", price: "dès 800", period: "une fois", includes: ["CRM et facturation", "Livraison et paiement", "Liaison WhatsApp"] },
      { name: "Photos produits", who: "Restaurants, boutiques, artisans", price: "dès 500", period: "la séance", includes: ["Jusqu'à 20 produits", "Retouche", "Prêtes pour la boutique"] },
      { name: "Gestion publicitaire", who: "Facebook, Instagram, TikTok", price: "dès 600", period: "par mois + budget", includes: ["Paramétrage et ciblage", "Optimisation quotidienne", "Rapport mensuel"] },
      { name: "Gestion des réseaux sociaux", who: "Instagram, Facebook, TikTok", price: "dès 600", period: "par mois", includes: ["12 publications par mois", "Réponse aux messages", "Rapport d'engagement"] },
      { name: "Référencement SEO", who: "Être trouvé sur Google localement", price: "dès 500", period: "par mois", includes: ["Mots-clés locaux", "Optimisation des pages", "Rapport de positions"] },
      { name: "Hébergement & maintenance", who: "Tout site ou boutique", price: "150", period: "par mois", includes: ["Domaine et hébergement", "Sauvegardes et mises à jour", "Petites modifications"] },
      { name: "Consultation de départ", who: "Par où commencer ?", price: "150", period: "séance de 45 min", includes: ["Diagnostic de votre présence en ligne", "Plan en 3 étapes", "Déduite de toute offre ultérieure"] },
    ],
    cta: "Demander cette offre",
  },
  process: {
    heading: "Comment nous travaillons",
    steps: [
      { title: "Appel de diagnostic", text: "Votre projet, votre public, votre objectif, en 20 minutes. Gratuit." },
      { title: "Script et créateur", text: "Nous proposons l'idée et le visage adapté ; vous validez avant le tournage." },
      { title: "Tournage et montage", text: "Une journée chez vous, vidéo livrée sous 48 heures." },
      { title: "Diffusion et publicité", text: "Publication via le réseau, lancement de la campagne, suivi quotidien." },
      { title: "Rapport et optimisation", text: "Des chiffres clairs : vues, messages, visites. Puis on répète ce qui marche." },
    ],
  },
  contact: {
    heading: "Parlons de votre projet",
    intro: "Laissez vos coordonnées, nous vous rappelons sous 24 h. Ou écrivez-nous directement sur WhatsApp.",
    whatsapp: "WhatsApp direct",
    form: {
      name: "Nom",
      phone: "Téléphone",
      business: "Nom du projet ou du commerce",
      need: "De quoi avez-vous besoin ?",
      message: "Dites-nous en plus (facultatif)",
      needs: ["Une vidéo publicitaire", "Une offre mensuelle", "Un site ou une boutique", "Une application ou une automatisation", "Un créateur", "Je ne sais pas encore"],
      submit: "Envoyer la demande",
      sending: "Envoi…",
      sent: "Demande reçue. Nous vous rappelons sous 24 h.",
      error: "Envoi impossible. Essayez WhatsApp.",
    },
    location: "Oujda, Oriental, Maroc",
  },
  footer: {
    tagline: "Agence de production, marketing digital et tech, née dans l'Oriental.",
    rights: "Tous droits réservés.",
  },
};

/* ───────────────────────── English ───────────────────────── */
const en: Dict = {
  meta: {
    title: "OROM UGG — Production, digital marketing & tech agency, Eastern Morocco",
    description:
      "Cinematic video, a network of local creators, paid ads, websites, stores and apps. We turn your shop or project into a brand people know in Oujda and the Oriental region.",
  },
  nav: { services: "Services", portfolio: "Our work", studio: "Studio", packages: "Packages", contact: "Contact", cta: "Get a quote" },
  hero: {
    kicker: "Production, digital marketing & tech agency — Oujda and the Oriental",
    title: ["Our role: taking your business", "to the next level"],
    tagline: "Your win is our win",
    text:
      "From the first frame to the first customer through the door: one team films your content at cinema quality, publishes it through a creator network followed by 100,000+ people in the Oriental, runs your ads, and builds your website, store and app until views become sales.",
    primary: "Book a free call",
    secondary: "See our work",
  },
  band: ["Cinematic video", "Creators", "Paid ads", "Websites", "Stores", "Apps", "Visual identity", "Landing pages"],
  proof: [
    { value: "+100K", label: "local followers reached by our network" },
    { value: "48h", label: "from shoot to publish" },
    { value: "4", label: "pillars in one team: production, creators, ads, tech" },
    { value: "100%", label: "from the Oriental, for the Oriental" },
  ],
  services: {
    heading: "Four services, one result: more customers",
    intro: "We don't sell videos, posts or pages. We sell what happens next.",
    items: [
      { title: "Cinematic production", text: "Pro cameras, lighting, clean audio and an edit built for the algorithm, not just for taste.", points: ["Reels and TikTok", "Products and places", "Openings and events"] },
      { title: "Creator network", text: "Local faces people know and trust. You pick the creator who fits your audience; we handle script, shoot and publishing.", points: ["Exposure on pages followed by tens of thousands", "Full coordination from idea to post", "Reach report after every campaign"] },
      { title: "Paid advertising", text: "Facebook, Instagram and TikTok campaigns targeting your exact city and neighbourhood, optimised daily to lower your cost per customer.", points: ["Precise geo-targeting", "Multiple ad variants tested", "Monthly numbers report"] },
      { title: "Websites, stores & apps", text: "A fast site that shows up on Google, an online store, a booking or ordering app, and automations that connect WhatsApp to your system. The site you're reading is an example of what we build.", points: ["Brochure sites and online stores", "Web and mobile apps", "WhatsApp automation and dashboards"] },
    ],
  },
  studioTabs: { campaigns: "AI media campaigns", creators: "Media campaigns with real influencers" },
  portfolio: {
    heading: "Our work",
    intro: "We have built many projects for our clients, but we respect their privacy, so we publish nothing about them. What you see here are our own models: 21 websites, 6 apps and 3 SaaS products, shown only to give you the idea.",
    note: "We can build any site or app you need, even if there is no model for it here.",
    filters: { all: "All", web: "Websites", app: "Apps", saas: "SaaS" },
    kinds: { web: "Website", app: "App", saas: "SaaS" },
    view: "View example",
    likeThis: "I want one like it",
    built: "This site is built with the same tools we use for clients: Next.js, Supabase, Vercel. Four languages, a form wired to a database, and full speed on mobile.",
    hint: "It turns by itself: drag to spin it, click the front screen to open the example",
    showAll: "Show all examples",
    prev: "Previous",
    next: "Next",
  },
  creators: {
    tab: "Media campaigns with real influencers",
    soon: "Videos coming soon",
    heading: "Pick the face that speaks to your audience",
    intro: "A network of local creators across Oujda, Berkane and Nador, each with a real audience in their niche. You choose; we film, publish and measure.",
    note: "Figures are indicative and updated monthly.",
    join: "Content creator? Join the network",
    joinText: "We pay you per ad video and handle shooting and editing. You just show up and talk.",
    people: [
      { name: "Meryem", niche: "Lifestyle & restaurants", city: "the Oriental region", reach: "100K+" },
      { name: "Creator 2", niche: "Cars & tech", city: "Oujda", reach: "Soon" },
      { name: "Creator 3", niche: "Beauty & fashion", city: "Berkane", reach: "Soon" },
      { name: "Creator 4", niche: "Sport & health", city: "Nador", reach: "Soon" },
    ],
  },
  packages: {
    heading: "Clear packages, no surprises",
    intro: "Choose what fits your project today. Switch packages any time.",
    techNote: "Every package includes a landing page, a professional website and a complete visual identity connected to your social media. Any service can also be ordered alone from the “Single services” tab.",
    techLabel: "Site & pages",
    brandLabel: "Visual identity",
    tabs: { business: "Shops & companies", individuals: "Individuals & freelancers", single: "Single services" },
    currency: "MAD",
    business: [
      { name: "Express ad", who: "Opening, seasonal offer, event", price: "from 2,900", period: "one-off", includes: ["Cinematic video with a creator (3 to 15 min)", "One creator from the network", "Published on their page and yours", "Reach report"], tech: "Landing page for the offer + professional website", brand: "Complete visual identity (logo, colours, type) with your Instagram, Facebook and TikTok pages set up to match" },
      { name: "Monthly complete", who: "Restaurants, shops, clinics", price: "from 4,500", period: "per month — initial setup included", featured: true, includes: ["4 videos per month", "Page and inbox management", "Managed paid ads (ad budget separate)", "Creator twice a month", "Monthly numbers report"], tech: "Multi-page professional website + a landing page per campaign + hosting and maintenance", brand: "Complete visual identity + monthly post templates connected to all your platforms" },
      { name: "Digital transformation", who: "New project or going online", price: "from 3,900", period: "one-off", includes: ["Launch shoot", "One-month launch campaign", "Store management training", "End-of-launch report"], tech: "Professional website or online store + landing pages + WhatsApp order automation", brand: "Complete visual identity + brand guide + all social platforms connected" },
      { name: "Institutions & hotels", who: "Annual contracts, larger volume", price: "Custom", period: "by scope", includes: ["Dedicated team", "Weekly production", "Multiple creators", "Results dashboard"], tech: "Custom platform or app + professional website + landing pages + dashboard", brand: "Complete corporate identity + brand guide + all platforms and print materials connected" },
    ],
    individuals: [
      { name: "Personal launch", who: "Freelancer, new creator, solo project", price: "from 1,900", period: "one-off", includes: ["Professional intro video", "Two-hour shoot", "Two cuts: vertical and horizontal"], tech: "Landing page + professional site in your name", brand: "Complete visual identity connected to your social accounts" },
      { name: "Professional presence", who: "Doctor, lawyer, craftsman, freelancer", price: "from 2,500", period: "one-off", featured: true, includes: ["Professional photo session", "Google Maps listing", "One year of hosting and domain"], tech: "Trilingual professional website + landing page + WhatsApp booking", brand: "Complete visual identity + your social pages set up to match" },
      { name: "On-camera coaching", who: "Personal brand, content creator", price: "from 2,900", period: "4 sessions", includes: ["Speaking confidently on camera", "Filming yourself with your phone", "Monthly content plan"], tech: "Professional personal site + landing page (link in bio)", brand: "Complete visual identity for your personal brand, connected to your platforms" },
      { name: "Complete personal brand", who: "Expert, coach, creator going pro", price: "from 4,900", period: "one-off", includes: ["4 professional videos", "One-month ad campaign", "Photo session", "Results report"], tech: "Professional website + landing pages + one year of hosting", brand: "Complete visual identity + brand guide + post templates for every platform" },
    ],
    single: [
      { name: "Landing page", who: "Offer, campaign, launch", price: "from 200", period: "one-off", includes: ["A fast page built to convert", "Wired to your ads", "WhatsApp button"] },
      { name: "Professional website", who: "Shop, clinic, office, freelancer", price: "from 1,500", period: "one-off", includes: ["One page or many, as you need, in 3 languages", "Google and mobile ready", "Contact form and WhatsApp"] },
      { name: "Online store", who: "Sell products online", price: "from 1,500", period: "one-off", includes: ["Catalogue, cart, cash on delivery", "Delivery integration", "Management training"] },
      { name: "Cinematic video with a creator", who: "With Meryem or a creator from the network", price: "1,000", period: "per video", includes: ["3 to 15 minutes, as you need", "Script, shoot and edit", "Posted on the creator's page"] },
      { name: "Ad video", who: "Product, place, offer", price: "from 700", period: "per video", includes: ["Cinematic shoot", "Algorithm-ready edit", "Two cuts"] },
      { name: "Small app", who: "Booking, orders, loyalty card", price: "from 15,000", period: "by scope", includes: ["Full design and development", "Admin dashboard", "App store publishing"] },
      { name: "Mid-size app", who: "Several roles and an admin side", price: "from 20,000", period: "by scope", includes: ["Accounts and users", "Payments and notifications", "Full dashboard"] },
      { name: "Large app", who: "A complete platform for your business", price: "from 40,000", period: "up to 150,000 by scale", includes: ["Web and mobile together", "Integrations", "Support after launch"] },
      { name: "Global-scale app", who: "A platform for millions of users", price: "Custom", period: "price agreed privately", includes: ["Full project study", "Dedicated team", "Launch and growth plan"] },
      { name: "Visual identity", who: "Logo, colours, templates", price: "from 800", period: "one-off", includes: ["Logo in three versions", "Colour and type guide", "Linked to your social pages"] },
      { name: "WhatsApp automation", who: "Replies, bookings, follow-up", price: "from 700", period: "one-off", includes: ["Auto-replies", "Confirmations and reminders", "Database integration"] },
      { name: "Integrations", who: "CRM, invoicing, delivery", price: "from 800", period: "one-off", includes: ["CRM and invoicing", "Delivery and payment", "WhatsApp integration"] },
      { name: "Product photography", who: "Restaurants, shops, artisans", price: "from 500", period: "per session", includes: ["Up to 20 products", "Retouching", "Store-ready"] },
      { name: "Ads management", who: "Facebook, Instagram, TikTok", price: "from 600", period: "per month + ad budget", includes: ["Setup and targeting", "Daily optimisation", "Monthly report"] },
      { name: "Social media management", who: "Instagram, Facebook, TikTok", price: "from 600", period: "per month", includes: ["12 posts per month", "Replying to messages", "Engagement report"] },
      { name: "SEO", who: "Be found on Google locally", price: "from 500", period: "per month", includes: ["Local keywords", "On-page optimisation", "Ranking report"] },
      { name: "Hosting & maintenance", who: "Any site or store", price: "150", period: "per month", includes: ["Domain and hosting", "Backups and updates", "Small monthly changes"] },
      { name: "Starter consultation", who: "Where do I begin?", price: "150", period: "45-min session", includes: ["Audit of your online presence", "3-step plan", "Credited against any later package"] },
    ],
    cta: "Request this package",
  },
  process: {
    heading: "How we work",
    steps: [
      { title: "Diagnostic call", text: "Your project, your audience, your goal, in 20 minutes. Free." },
      { title: "Script and creator", text: "We propose the idea and the right face; you approve before we shoot." },
      { title: "Shoot and edit", text: "One day at your place, video delivered within 48 hours." },
      { title: "Publish and advertise", text: "Posted through the network, campaign launched, monitored daily." },
      { title: "Report and improve", text: "Clear numbers: views, messages, visits. Then we repeat what worked." },
    ],
  },
  contact: {
    heading: "Let's talk about your project",
    intro: "Leave your details and we'll call you within 24 hours, or message us directly on WhatsApp.",
    whatsapp: "WhatsApp us",
    form: {
      name: "Name",
      phone: "Phone",
      business: "Project or shop name",
      need: "What do you need?",
      message: "Tell us more (optional)",
      needs: ["An ad video", "A monthly package", "A website or store", "An app or automation", "A creator", "Not sure yet"],
      submit: "Send request",
      sending: "Sending…",
      sent: "Got it. We'll call you within 24 hours.",
      error: "Couldn't send. Try WhatsApp instead.",
    },
    location: "Oujda, Oriental, Morocco",
  },
  footer: {
    tagline: "A production, digital marketing and tech agency born in the Oriental.",
    rights: "All rights reserved.",
  },
};

const dictionaries: Record<Locale, Dict> = { ar, ary, fr, en };

export function getDictionary(locale: Locale): Dict {
  return dictionaries[locale];
}
