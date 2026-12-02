/**
 * Supportly's own words, in English, French, Arabic (Modern Standard) and Moroccan Darija.
 * Page-specific sentences live next to their page; what several pages share is here.
 */
import type { AuthCopy, Plan, PluralTx, TxObj } from "@orom/saas-kit";

type Full = { en: string; fr: string; ar: string; da: string };
const t = <T extends Record<string, Full>>(x: T) => x;

export const C = t({
  /* navigation */
  overview: { en: "Overview", fr: "Vue d’ensemble", ar: "نظرة عامة", da: "نظرة عامة" },
  inbox: { en: "Inbox", fr: "Boîte de réception", ar: "صندوق الوارد", da: "البواط" },
  knowledge: { en: "Knowledge", fr: "Base de connaissances", ar: "قاعدة المعرفة", da: "قاعدة المعرفة" },
  playground: { en: "Try the assistant", fr: "Tester l’assistant", ar: "جرّب المساعد", da: "جرّب المساعد" },
  settings: { en: "Settings", fr: "Paramètres", ar: "الإعدادات", da: "الإعدادات" },
  yourProfile: { en: "Your profile", fr: "Votre profil", ar: "ملفك الشخصي", da: "البروفايل ديالك" },
  team: { en: "Team", fr: "Équipe", ar: "الفريق", da: "الفريق" },
  planUsage: { en: "Plan and usage", fr: "Offre et utilisation", ar: "الخطة والاستخدام", da: "الباقة والاستعمال" },
  assistant: { en: "Assistant", fr: "Assistant", ar: "المساعد", da: "المساعد" },

  /* conversation status */
  st_bot: { en: "AI answering", fr: "L’IA répond", ar: "الذكاء الاصطناعي يجيب", da: "الذكاء الاصطناعي كيجاوب" },
  st_needs_human: { en: "Needs a teammate", fr: "À reprendre", ar: "بانتظار أحد الفريق", da: "كتسنى واحد من الفريق" },
  st_human: { en: "With a teammate", fr: "Prise en charge", ar: "مع أحد الفريق", da: "عند واحد من الفريق" },
  st_resolved: { en: "Resolved", fr: "Résolue", ar: "محلولة", da: "تحلّات" },
  byAi: { en: "Resolved by AI", fr: "Résolue par l’IA", ar: "حلّها الذكاء الاصطناعي", da: "حلّها الذكاء الاصطناعي" },
  byTeam: { en: "Resolved by a teammate", fr: "Résolue par l’équipe", ar: "حلّها أحد الفريق", da: "حلّها واحد من الفريق" },
  ai: { en: "AI", fr: "IA", ar: "ذكاء اصطناعي", da: "ذكاء اصطناعي" },

  /* channels */
  ch_widget: { en: "Website chat", fr: "Chat du site", ar: "دردشة الموقع", da: "الشات ديال السيت" },
  ch_email: { en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" },
  ch_playground: { en: "Test chat", fr: "Chat de test", ar: "محادثة اختبار", da: "شات ديال التجربة" },
  ch_whatsapp: { en: "WhatsApp", fr: "WhatsApp", ar: "واتساب", da: "واتساب" },

  /* article types */
  ty_text: { en: "Article", fr: "Article", ar: "مقال", da: "مقال" },
  ty_faq: { en: "FAQ", fr: "FAQ", ar: "أسئلة شائعة", da: "أسئلة متكررة" },
  ty_url: { en: "Web page", fr: "Page web", ar: "صفحة ويب", da: "صفحة ويب" },

  /* priority and sentiment (estimated from the conversation) */
  pr_urgent: { en: "Urgent", fr: "Urgent", ar: "عاجل", da: "مستعجل" },
  pr_high: { en: "High", fr: "Haute", ar: "مرتفعة", da: "طالعة" },
  pr_normal: { en: "Normal", fr: "Normale", ar: "عادية", da: "عادية" },
  pr_low: { en: "Low", fr: "Basse", ar: "منخفضة", da: "هابطة" },
  priority: { en: "Priority", fr: "Priorité", ar: "الأولوية", da: "الأولوية" },
  se_frustrated: { en: "Frustrated", fr: "Agacé", ar: "منزعج", da: "مقلّق" },
  se_neutral: { en: "Neutral", fr: "Neutre", ar: "محايد", da: "عادي" },
  se_happy: { en: "Happy", fr: "Satisfait", ar: "راضٍ", da: "فرحان" },
  estimated: { en: "Estimated from the customer’s words, the wait and the rating", fr: "Estimé d’après les mots du client, l’attente et la note", ar: "تقدير مبني على كلمات العميل ومدة الانتظار والتقييم", da: "تقدير على حساب الهضرة ديال الكليان، شحال تسنى، والتقييم" },

  /* roles */
  role_owner: { en: "Owner", fr: "Propriétaire", ar: "المالك", da: "مول المساحة" },
  role_admin: { en: "Admin", fr: "Admin", ar: "مسؤول", da: "أدمين" },
  role_agent: { en: "Teammate", fr: "Coéquipier", ar: "عضو فريق", da: "واحد من الفريق" },

  /* shared actions and toasts */
  exportCsv: { en: "Export conversations as CSV", fr: "Exporter les conversations en CSV", ar: "تصدير المحادثات بصيغة CSV", da: "صدّر المحادثات ف CSV" },
  export: { en: "Export", fr: "Exporter", ar: "تصدير", da: "صدّر" },
  exported: { en: "Conversations exported as CSV", fr: "Conversations exportées en CSV", ar: "تم تصدير المحادثات بصيغة CSV", da: "المحادثات تصدّرات ف CSV" },
  exportFailed: { en: "The export failed. Try again.", fr: "L’export a échoué. Réessayez.", ar: "فشل التصدير. حاول مجددًا.", da: "التصدير ما خدمش. عاود جرّب." },
  match: { en: "{p} match", fr: "{p} de correspondance", ar: "تطابق {p}", da: "تطابق {p}" },
  handoffLevel: { en: "Hand-off level", fr: "Seuil de relais", ar: "حدّ التحويل", da: "حدّ التحويل" },
  confidence: { en: "Confidence", fr: "Confiance", ar: "درجة الثقة", da: "الثقة" },
  confidenceHelp: { en: "How closely the question matched your help articles", fr: "À quel point la question correspond à vos articles d’aide", ar: "مدى تطابق السؤال مع مقالات المساعدة لديك", da: "شحال السؤال كيتطابق مع المقالات ديال المساعدة ديالك" },
  customer: { en: "Customer", fr: "Client", ar: "العميل", da: "الكليان" },
  you: { en: "You", fr: "Vous", ar: "أنت", da: "نتا" },
  system: { en: "System", fr: "Système", ar: "النظام", da: "السيستيم" },
  today: { en: "Today", fr: "Aujourd’hui", ar: "اليوم", da: "اليوم" },
  assistantFallback: { en: "Assistant", fr: "Assistant", ar: "المساعد", da: "المساعد" },
  hiHelp: { en: "Hi! How can I help?", fr: "Bonjour ! Comment puis-je vous aider ?", ar: "مرحبًا! كيف يمكنني مساعدتك؟", da: "السلام! كيفاش نقدر نعاونك؟" },
  support: { en: "{name} support", fr: "Support {name}", ar: "دعم {name}", da: "الدعم ديال {name}" },
  testChatName: { en: "You (test chat)", fr: "Vous (chat de test)", ar: "أنت (محادثة اختبار)", da: "نتا (شات ديال التجربة)" },

  /* palette */
  gActions: { en: "Actions", fr: "Actions", ar: "إجراءات", da: "الإجراءات" },
  gSettings: { en: "Settings", fr: "Paramètres", ar: "الإعدادات", da: "الإعدادات" },
  gCustomers: { en: "Customers", fr: "Clients", ar: "العملاء", da: "الكليان" },
  gInConversations: { en: "In conversations", fr: "Dans les conversations", ar: "داخل المحادثات", da: "فالمحادثات" },
  gArticles: { en: "Help articles", fr: "Articles d’aide", ar: "مقالات المساعدة", da: "المقالات ديال المساعدة" },
  conversation: { en: "Conversation", fr: "Conversation", ar: "محادثة", da: "محادثة" },
  aAddArticle: { en: "Add a help article", fr: "Ajouter un article d’aide", ar: "إضافة مقال مساعدة", da: "زيد مقال ديال المساعدة" },
  aTest: { en: "Ask the assistant a test question", fr: "Poser une question test à l’assistant", ar: "اطرح سؤال اختبار على المساعد", da: "سوّل المساعد سؤال ديال التجربة" },
  aWaiting: { en: "Show conversations waiting for a teammate", fr: "Afficher les conversations à reprendre", ar: "عرض المحادثات التي تنتظر أحد الفريق", da: "ورّيني المحادثات اللي كتسنى واحد من الفريق" },
  aInvite: { en: "Invite a teammate", fr: "Inviter un coéquipier", ar: "دعوة عضو إلى الفريق", da: "عيّط على واحد للفريق" },
  searchPlaceholder: { en: "Search customers, messages and articles…", fr: "Rechercher clients, messages et articles…", ar: "ابحث في العملاء والرسائل والمقالات…", da: "قلّب فالكليان والميساجات والمقالات…" },

  /* notices */
  nWaiting: { en: "{name} is waiting for a teammate", fr: "{name} attend un membre de l’équipe", ar: "{name} بانتظار أحد الفريق", da: "{name} كيتسنى واحد من الفريق" },
  nLowRating: { en: "{name} rated a conversation {n} out of 5", fr: "{name} a noté une conversation {n} sur 5", ar: "قيّم {name} محادثة بـ {n} من 5", da: "{name} عطى لمحادثة {n} من 5" },
  nLowRatingBody: { en: "Read it to see what went wrong.", fr: "Relisez-la pour comprendre ce qui n’a pas marché.", ar: "اقرأها لتعرف ما الذي حدث.", da: "قراها باش تعرف شنو اللي ما مشاش مزيان." },
  nTopRating: { en: "{name} rated the answer 5 out of 5", fr: "{name} a noté la réponse 5 sur 5", ar: "قيّم {name} الإجابة بـ 5 من 5", da: "{name} عطى للجواب 5 من 5" },
  nFailed: { en: "“{title}” could not be indexed", fr: "« {title} » n’a pas pu être indexé", ar: "تعذّرت فهرسة «{title}»", da: "«{title}» ما تفهرسش" },
  nFailedBody: { en: "Open the article and save it again.", fr: "Ouvrez l’article et enregistrez-le à nouveau.", ar: "افتح المقال واحفظه مرة أخرى.", da: "حلّ المقال وعاود سجّلو." },

  /* team */
  removeFromTeam: { en: "Remove from team", fr: "Retirer de l’équipe", ar: "إزالة من الفريق", da: "حيّد من الفريق" },
  removeNote: { en: "{name} loses access to the inbox and articles right away. Conversations they answered stay as they are.", fr: "{name} perd immédiatement l’accès à la boîte de réception et aux articles. Les conversations auxquelles il a répondu restent telles quelles.", ar: "سيفقد {name} الوصول إلى صندوق الوارد والمقالات فورًا. تبقى المحادثات التي أجاب عنها كما هي.", da: "{name} غادي يتحيّد ليه الدخول للبواط والمقالات دغيا. المحادثات اللي جاوب فيها كيبقاو كيف ما هوما." },
  errRevoke: { en: "The invitation was not revoked. Try again.", fr: "L’invitation n’a pas été annulée. Réessayez.", ar: "لم تُلغَ الدعوة. حاول مجددًا.", da: "الدعوة ما تلغاتش. عاود جرّب." },
  errRole: { en: "The role was not changed. Try again.", fr: "Le rôle n’a pas été modifié. Réessayez.", ar: "لم يتغيّر الدور. حاول مجددًا.", da: "الدور ما تبدّلش. عاود جرّب." },
  errRemove: { en: "This person was not removed. Try again.", fr: "Cette personne n’a pas été retirée. Réessayez.", ar: "لم تتم إزالة هذا الشخص. حاول مجددًا.", da: "هاد الشخص ما تحيّدش. عاود جرّب." },
  wsLoading: { en: "The workspace is still loading. Try again.", fr: "L’espace de travail se charge encore. Réessayez.", ar: "مساحة العمل ما زالت قيد التحميل. حاول مجددًا.", da: "المساحة مازال كتحمّل. عاود جرّب." },

  /* CSV headers */
  csvStarted: { en: "Started", fr: "Début", ar: "البداية", da: "البداية" },
  csvChannel: { en: "Channel", fr: "Canal", ar: "القناة", da: "القناة" },
  csvStatus: { en: "Status", fr: "Statut", ar: "الحالة", da: "الحالة" },
  csvResolvedBy: { en: "Resolved by", fr: "Résolue par", ar: "حُلّت بواسطة", da: "تحلّات من طرف" },
  csvAssistant: { en: "Assistant", fr: "Assistant", ar: "المساعد", da: "المساعد" },
  csvTeammate: { en: "Teammate", fr: "Coéquipier", ar: "عضو الفريق", da: "واحد من الفريق" },
  csvRating: { en: "Rating", fr: "Note", ar: "التقييم", da: "التقييم" },
  csvMessages: { en: "Messages", fr: "Messages", ar: "الرسائل", da: "الميساجات" },
  csvFirst: { en: "First question", fr: "Première question", ar: "السؤال الأول", da: "السؤال الأول" },
  csvCustomer: { en: "Customer", fr: "Client", ar: "العميل", da: "الكليان" },
  csvEmail: { en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" },
});

export const PL = {
  passages: { en: { one: "{n} passage", other: "{n} passages" }, fr: { one: "{n} passage", other: "{n} passages" }, ar: { zero: "لا مقاطع", one: "مقطع واحد", two: "مقطعان", few: "{n} مقاطع", many: "{n} مقطعًا", other: "{n} مقطع" }, da: { zero: "حتى مقطع", one: "مقطع واحد", two: "جوج مقاطع", few: "{n} مقاطع", many: "{n} مقطع", other: "{n} مقطع" } },
  conversations: { en: { one: "{n} conversation", other: "{n} conversations" }, fr: { one: "{n} conversation", other: "{n} conversations" }, ar: { zero: "لا محادثات", one: "محادثة واحدة", two: "محادثتان", few: "{n} محادثات", many: "{n} محادثة", other: "{n} محادثة" }, da: { zero: "حتى محادثة", one: "محادثة وحدة", two: "جوج محادثات", few: "{n} محادثات", many: "{n} محادثة", other: "{n} محادثة" } },
  ratings: { en: { one: "{n} rating", other: "{n} ratings" }, fr: { one: "{n} note", other: "{n} notes" }, ar: { one: "تقييم واحد", two: "تقييمان", few: "{n} تقييمات", many: "{n} تقييمًا", other: "{n} تقييم" }, da: { one: "تقييم واحد", two: "جوج تقييمات", few: "{n} تقييمات", many: "{n} تقييم", other: "{n} تقييم" } },
  words: { en: { one: "{n} word", other: "{n} words" }, fr: { one: "{n} mot", other: "{n} mots" }, ar: { one: "كلمة واحدة", two: "كلمتان", few: "{n} كلمات", many: "{n} كلمة", other: "{n} كلمة" }, da: { one: "كلمة وحدة", two: "جوج كلمات", few: "{n} كلمات", many: "{n} كلمة", other: "{n} كلمة" } },
  citations: { en: { zero: "not cited yet", one: "cited once", other: "cited {n} times" }, fr: { zero: "pas encore cité", one: "cité une fois", other: "cité {n} fois" }, ar: { zero: "لم يُستشهد به بعد", one: "استُشهد به مرة واحدة", two: "استُشهد به مرتين", few: "استُشهد به {n} مرات", many: "استُشهد به {n} مرة", other: "استُشهد به {n} مرة" }, da: { zero: "مازال ما تستعمل", one: "تستعمل مرة وحدة", two: "تستعمل جوج مرات", few: "تستعمل {n} مرات", many: "تستعمل {n} مرة", other: "تستعمل {n} مرة" } },
  citedRecent: { en: { one: "Cited once in the last 30 days", other: "Cited {n} times in the last 30 days" }, fr: { one: "Cité une fois ces 30 derniers jours", other: "Cité {n} fois ces 30 derniers jours" }, ar: { one: "استُشهد به مرة واحدة خلال آخر 30 يومًا", two: "استُشهد به مرتين خلال آخر 30 يومًا", few: "استُشهد به {n} مرات خلال آخر 30 يومًا", other: "استُشهد به {n} مرة خلال آخر 30 يومًا" }, da: { one: "تستعمل مرة وحدة فآخر 30 يوم", two: "تستعمل جوج مرات فآخر 30 يوم", few: "تستعمل {n} مرات فآخر 30 يوم", other: "تستعمل {n} مرة فآخر 30 يوم" } },
  days: { en: { one: "{n} day", other: "{n} days" }, fr: { one: "{n} jour", other: "{n} jours" }, ar: { one: "يوم واحد", two: "يومان", few: "{n} أيام", many: "{n} يومًا", other: "{n} يوم" }, da: { one: "نهار واحد", two: "يوماين", few: "{n} أيام", many: "{n} يوم", other: "{n} يوم" } },
} satisfies Record<string, PluralTx>;

export const STATUS = { bot: C.st_bot, needs_human: C.st_needs_human, human: C.st_human, resolved: C.st_resolved } as const;
export const CHANNEL = { widget: C.ch_widget, email: C.ch_email, playground: C.ch_playground } as const;
export const TYPE = { text: C.ty_text, faq: C.ty_faq, url: C.ty_url } as const;
export const ROLE = { owner: C.role_owner, admin: C.role_admin, agent: C.role_agent } as const;

/** Wording for the sign-up, sign-in and "no workspace" screens. */
export const AUTH_COPY: AuthCopy = {
  product: "Supportly",
  workspaceLabel: { en: "Store name", fr: "Nom de la boutique", ar: "اسم المتجر", da: "سمية الحانوت" },
  workspacePlaceholder: { en: "e.g. Northwind Outdoor", fr: "ex. Northwind Outdoor", ar: "مثال: Northwind Outdoor", da: "بحال Northwind Outdoor" },
  sampleLabel: {
    en: "Add a ready-made help center and customer conversations so I can explore first",
    fr: "Ajouter un centre d’aide et des conversations clients tout prêts pour explorer d’abord",
    ar: "أضف مركز مساعدة ومحادثات عملاء جاهزة لأستكشف أولًا",
    da: "زيد مركز مساعدة ومحادثات ديال الكليان واجدين باش نتفرّج الأول",
  },
  planNote: { en: "New workspaces start on the free Starter plan.", fr: "Les nouveaux espaces démarrent avec l’offre gratuite Starter.", ar: "تبدأ مساحات العمل الجديدة بخطة Starter المجانية.", da: "المساحات الجداد كيبداو بباقة Starter اللي فابور." },
};

/* ---------- plans ---------- */
const f = (en: string, fr: string, ar: string, da: string): TxObj => ({ en, fr, ar, da });
export const PLANS: Plan[] = [
  {
    id: "starter", name: "Starter", price: 0,
    blurb: f("Try it on a small store.", "Pour essayer sur une petite boutique.", "لتجربته على متجر صغير.", "باش تجرّبو على حانوت صغير."),
    features: [
      f("1 teammate", "1 coéquipier", "عضو فريق واحد", "واحد من الفريق"),
      f("100 AI answers a month", "100 réponses IA par mois", "100 إجابة بالذكاء الاصطناعي شهريًا", "100 جواب بالذكاء الاصطناعي فالشهر"),
      f("Up to 10 help articles", "Jusqu’à 10 articles d’aide", "حتى 10 مقالات مساعدة", "حتى ل 10 ديال المقالات"),
      f("Website chat", "Chat du site", "دردشة الموقع", "الشات ديال السيت"),
    ],
    limits: { seats: 1, answers: 100, articles: 10 },
  },
  {
    id: "growth", name: "Growth", price: 49, popular: true,
    blurb: f("For stores with a busy inbox.", "Pour les boutiques à la boîte de réception chargée.", "للمتاجر ذات صندوق الوارد المزدحم.", "للحوانت اللي البواط ديالهم عامر."),
    features: [
      f("Up to 5 teammates", "Jusqu’à 5 coéquipiers", "حتى 5 أعضاء في الفريق", "حتى ل 5 ديال الناس فالفريق"),
      f("2,000 AI answers a month", "2 000 réponses IA par mois", "2,000 إجابة بالذكاء الاصطناعي شهريًا", "2,000 جواب بالذكاء الاصطناعي فالشهر"),
      f("Up to 200 help articles", "Jusqu’à 200 articles d’aide", "حتى 200 مقال مساعدة", "حتى ل 200 مقال"),
      f("Website chat and email", "Chat du site et e-mail", "دردشة الموقع والبريد الإلكتروني", "الشات ديال السيت والإيميل"),
      f("Saved replies and CSV export", "Réponses enregistrées et export CSV", "ردود محفوظة وتصدير CSV", "أجوبة محفوظة وتصدير CSV"),
    ],
    limits: { seats: 5, answers: 2000, articles: 200 },
  },
  {
    id: "scale", name: "Scale", price: 149,
    blurb: f("For teams that answer around the clock.", "Pour les équipes qui répondent jour et nuit.", "للفرق التي تجيب على مدار الساعة.", "للفرق اللي كيجاوبو ليل ونهار."),
    features: [
      f("Unlimited teammates", "Coéquipiers illimités", "أعضاء فريق بلا حدود", "الفريق بلا حدود"),
      f("10,000 AI answers a month", "10 000 réponses IA par mois", "10,000 إجابة بالذكاء الاصطناعي شهريًا", "10,000 جواب بالذكاء الاصطناعي فالشهر"),
      f("Unlimited help articles", "Articles d’aide illimités", "مقالات مساعدة بلا حدود", "المقالات بلا حدود"),
      f("Everything in Growth", "Tout ce qu’offre Growth", "كل ما في خطة Growth", "كلشي اللي ف Growth"),
      f("Priority support", "Support prioritaire", "دعم ذو أولوية", "دعم بالأولوية"),
    ],
    limits: { seats: null, answers: 10000, articles: null },
  },
];
export const DEFAULT_PLAN = "growth";
