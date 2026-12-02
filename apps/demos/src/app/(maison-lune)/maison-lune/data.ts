import { ltr, type Lang, type Tx } from "@/kit/i18n/core";

export const BASE = "/maison-lune";

export type Category = "Shirts" | "Dresses" | "Trousers" | "Outerwear";
export type Product = {
  id: string; slug: string; name: Tx; cat: Category; price: number;
  /** Colour codes (English names, also stored in the bag) and their hex values; see COLOR for the names shown. */
  colors: [string, string][];
  blurb: Tx; fabric: Tx; fit: Tx; care: Tx; isNew?: boolean; soldOut?: string[];
  /** Pieces still on the shelf from this style's single run of RUN. */
  left: number;
  /** The day the run was cut. */
  cut: string;
  /** Short cloth line for lists, and the close-up the card moves to on hover. */
  cloth: Tx; detail: { at: string; note: Tx };
};

/** Every style is cut once, in one run of this many pieces. */
export const RUN = 200;

/** Colour names in every language. The English name is the code kept in the bag and in orders. */
export const COLOR: Record<string, Tx> = {
  Chalk: { en: "Chalk", fr: "Craie", ar: "طباشيري", da: "طباشيري" },
  Ink: { en: "Ink", fr: "Encre", ar: "حبري", da: "لون الحبر" },
  Sable: { en: "Sable", fr: "Sable", ar: "رملي", da: "رملي" },
  Night: { en: "Night", fr: "Nuit", ar: "ليلي", da: "لون الليل" },
  Charcoal: { en: "Charcoal", fr: "Anthracite", ar: "فحمي", da: "فحمي" },
  Oat: { en: "Oat", fr: "Avoine", ar: "شوفاني", da: "لون الخرطال" },
  Camel: { en: "Camel", fr: "Camel", ar: "جملي", da: "لون الجمل" },
  Black: { en: "Black", fr: "Noir", ar: "أسود", da: "كحل" },
  Moss: { en: "Moss", fr: "Mousse", ar: "طحلبي", da: "خضر الطحلب" },
  Rust: { en: "Rust", fr: "Rouille", ar: "صدئي", da: "لون الصدا" },
  Sand: { en: "Sand", fr: "Sable clair", ar: "رملي فاتح", da: "لون الرملة" },
  Olive: { en: "Olive", fr: "Olive", ar: "زيتوني", da: "زيتوني" },
};
export const colorName = (code: string): Tx => COLOR[code] ?? { en: code, fr: code, ar: code };

export const PRODUCTS: Product[] = [
  { id: "p1", slug: "atelier-linen-shirt", cat: "Shirts", price: 148, colors: [["Chalk", "#ece6da"], ["Ink", "#22252b"]], isNew: true,
    left: 64, cut: "2026-09-02", detail: { at: "66% 42%", note: { en: "Patch pocket, mother-of-pearl buttons", fr: "Poche plaquée, boutons de nacre", ar: "جيب مخيط من الخارج، وأزرار من الصدف", da: "جيب مخيط من برا، وسدادات ديال الصدف" } },
    name: { en: "Atelier linen shirt", fr: "Chemise Atelier en lin", ar: "قميص Atelier من الكتان", da: "قميجة Atelier ديال الكتان" },
    cloth: { en: "Washed linen, 165 g", fr: "Lin lavé, 165 g", ar: "كتان مغسول، 165 غ", da: "كتان مغسول، 165 غرام" },
    blurb: { en: "A relaxed shirt in washed European linen that softens with every wear. Mother-of-pearl buttons, a slightly dropped shoulder and a curved hem you can wear in or out.", fr: "Une chemise ample en lin européen lavé, qui s’assouplit à chaque port. Boutons de nacre, épaule légèrement tombante et bas arrondi, à porter rentré ou sorti.", ar: "قميص واسع من الكتان الأوروبي المغسول يزداد نعومة مع كل ارتداء. أزرار من الصدف، وكتف منسدل قليلًا، وطرف مقوّس يُلبس داخل السروال أو خارجه.", da: "قميجة واسعة ديال الكتان الأوروبي المغسول، كترطاب كل ما لبستيها. سدادات ديال الصدف، الكتف طايح شوية، والطرف مقوس، تلبسها داخل السروال ولا برا." },
    fabric: { en: "100% European linen, garment washed. 165 g/m².", fr: "100 % lin européen, lavé en pièce. 165 g/m².", ar: "‏100% كتان أوروبي، مغسول بعد الخياطة. 165 غ/م².", da: "‏100% كتان أوروبي، مغسول من بعد الخياطة. 165 غ/م²." },
    fit: { en: "Relaxed. Size down for a closer fit. Model is 178 cm and wears S.", fr: "Ample. Prenez une taille en dessous pour un tombé plus près du corps. Le mannequin mesure 178 cm et porte un S.", ar: "واسع. اختر مقاسًا أصغر لقَصّة أقرب إلى الجسم. طول العارضة 178 سم وترتدي المقاس S.", da: "واسعة. خود قياس صغير إلا بغيتيها لاصقة شوية. المانيكان طولها 178 سم ولابسة S." },
    care: { en: "Machine wash cold, line dry, warm iron while damp.", fr: "Lavage en machine à froid, séchage sur fil, repassage tiède sur tissu encore humide.", ar: "غسيل في الآلة بالماء البارد، وتجفيف على الحبل، وكيّ دافئ وهو رطب.", da: "صابون فالماشينة بالما البارد، نشرها فالحبل، وحدّدها بحديدة دافية وهي باقا فازكة." } },
  { id: "p2", slug: "lune-slip-dress", cat: "Dresses", price: 220, colors: [["Sable", "#a88a6a"], ["Night", "#1d2230"]], isNew: true,
    left: 38, cut: "2026-09-09", detail: { at: "50% 24%", note: { en: "Cowl neck cut on the bias", fr: "Col bénitier coupé dans le biais", ar: "ياقة منسدلة مقصوصة بالورب", da: "عنق مطوي مقصوص بالورب" } },
    name: { en: "Lune slip dress", fr: "Robe nuisette Lune", ar: "فستان Lune الانسيابي", da: "كسوة Lune الخفيفة" },
    cloth: { en: "Sandwashed viscose", fr: "Viscose sablée", ar: "فسكوز مغسول بالرمل", da: "فسكوز مغسول بالرملة" },
    blurb: { en: "Our signature bias-cut slip in heavy sandwashed silk-touch viscose. Adjustable straps and a mid-calf length that works with sandals or boots.", fr: "Notre nuisette signature coupée dans le biais, en viscose sablée épaisse au toucher de soie. Bretelles réglables et longueur mi-mollet, avec des sandales comme avec des bottes.", ar: "فستاننا المميز المقصوص بالورب من فسكوز ثقيل مغسول بالرمل بملمس الحرير. حمالات قابلة للتعديل وطول إلى منتصف الساق يناسب الصنادل أو الأحذية الطويلة.", da: "الكسوة اللي كتعرف بيها الدار، مقصوصة بالورب فالفسكوز التقيل المغسول بالرملة، كتحس بيه بحال الحرير. البريطيلات كيتعدلو، والطول حتى لنص الساق، كتمشي مع الصندالة ولا البوط." },
    fabric: { en: "100% LENZING™ ECOVERO™ viscose, sandwashed.", fr: "100 % viscose LENZING™ ECOVERO™, sablée.", ar: "‏100% فسكوز LENZING™ ECOVERO™، مغسول بالرمل.", da: "‏100% فسكوز LENZING™ ECOVERO™، مغسول بالرملة." },
    fit: { en: "True to size, cut on the bias for an easy drape.", fr: "Taille normalement, coupée dans le biais pour un tombé souple.", ar: "مقاس مطابق، مقصوص بالورب لانسدال سهل.", da: "القياس عادي، مقصوصة بالورب باش تطيح مزيان." },
    care: { en: "Hand wash or delicate cycle, dry flat.", fr: "Lavage à la main ou programme délicat, séchage à plat.", ar: "غسيل يدوي أو برنامج رقيق، وتجفيف مبسوط.", da: "صابون باليد ولا البرنامج الخفيف، ونشرها مبسوطة." } },
  { id: "p3", slug: "pleated-wool-trouser", cat: "Trousers", price: 196, colors: [["Charcoal", "#3a3a3c"], ["Oat", "#cdbf9f"]],
    left: 112, cut: "2026-09-16", detail: { at: "50% 22%", note: { en: "Single pleat, side adjusters", fr: "Pince simple, pattes de serrage", ar: "طية واحدة، وأبازيم جانبية للضبط", da: "طية وحدة، ومشدات من الجناب" } },
    name: { en: "Pleated wool trouser", fr: "Pantalon à pince en laine", ar: "سروال صوف بطيّة", da: "سروال الصوف بالطية" },
    cloth: { en: "Tropical wool, 230 g", fr: "Laine tropicale, 230 g", ar: "صوف استوائي، 230 غ", da: "صوف خفيف، 230 غرام" },
    blurb: { en: "A single-pleat trouser in Italian tropical wool, light enough for spring and warm enough for October. High rise, straight leg, side adjusters.", fr: "Un pantalon à pince simple en laine tropicale italienne, assez léger pour le printemps et assez chaud pour octobre. Taille haute, jambe droite, pattes de serrage.", ar: "سروال بطيّة واحدة من صوف استوائي إيطالي، خفيف بما يكفي للربيع ودافئ بما يكفي لأكتوبر. خصر عالٍ، وساق مستقيمة، وأبازيم جانبية.", da: "سروال بطية وحدة فالصوف الإيطالي الخفيف، خفيف للربيع وسخون كفاية لأكتوبر. الحزام لفوق، الرجل نيشان، ومشدات من الجناب." },
    fabric: { en: "100% virgin wool from Biella, Italy. 230 g/m².", fr: "100 % laine vierge de Biella, Italie. 230 g/m².", ar: "‏100% صوف بكر من بييلا، إيطاليا. 230 غ/م².", da: "‏100% صوف جديد من بييلا، إيطاليا. 230 غ/م²." },
    fit: { en: "High rise, straight leg, full length. Inseam 80 cm in size M.", fr: "Taille haute, jambe droite, pleine longueur. Entrejambe de 80 cm en taille M.", ar: "خصر عالٍ، وساق مستقيمة، وطول كامل. طول الساق الداخلي 80 سم في المقاس M.", da: "الحزام لفوق، الرجل نيشان، طويل كامل. من الداخل 80 سم فالقياس M." },
    care: { en: "Dry clean or hand wash cold.", fr: "Nettoyage à sec ou lavage à la main à froid.", ar: "تنظيف جاف أو غسيل يدوي بالماء البارد.", da: "بريسينغ ولا صابون باليد بالما البارد." } },
  { id: "p4", slug: "double-faced-coat", cat: "Outerwear", price: 480, colors: [["Camel", "#b98d5b"], ["Black", "#151515"]], soldOut: ["XS"],
    left: 17, cut: "2026-09-23", detail: { at: "52% 26%", note: { en: "Hand-finished double-faced edge", fr: "Bord double face fini à la main", ar: "حافة بوجهين مشطّبة يدويًا", da: "الطرف بجوج وجوه مكمّل باليد" } },
    name: { en: "Double-faced coat", fr: "Manteau double face", ar: "معطف بوجهين", da: "كبوط بجوج وجوه" },
    cloth: { en: "Wool and cashmere, 600 g", fr: "Laine et cachemire, 600 g", ar: "صوف وكشمير، 600 غ", da: "صوف وكشمير، 600 غرام" },
    blurb: { en: "Hand-finished double-faced wool and cashmere, with no lining and no bulk. Dropped shoulders, deep patch pockets and a collar that looks good up or down.", fr: "Laine et cachemire double face finis à la main, sans doublure et sans épaisseur. Épaules tombantes, grandes poches plaquées et un col qui se porte levé ou rabattu.", ar: "صوف وكشمير بوجهين مشطّبان يدويًا، دون بطانة ودون ثقل. أكتاف منسدلة، وجيوب عميقة مخيطة من الخارج، وياقة جميلة مرفوعة أو مطوية.", da: "صوف وكشمير بجوج وجوه مكمّلين باليد، بلا بطانة وبلا تقل. الكتاف طايحين، جيوب كبار مخيطين من برا، والقبة زوينة مرفوعة ولا مطوية." },
    fabric: { en: "90% wool, 10% cashmere, double-faced. 600 g/m².", fr: "90 % laine, 10 % cachemire, double face. 600 g/m².", ar: "‏90% صوف، و10% كشمير، بوجهين. 600 غ/م².", da: "‏90% صوف، 10% كشمير، بجوج وجوه. 600 غ/م²." },
    fit: { en: "Oversized. Take your usual size for room over knits.", fr: "Oversize. Prenez votre taille habituelle pour garder de l’aisance sur une maille.", ar: "واسع جدًا. اختر مقاسك المعتاد ليبقى مريحًا فوق الكنزات.", da: "واسع بزاف. خود القياس ديالك العادي باش يبقى مرتاح فوق التريكو." },
    care: { en: "Dry clean only. Brush after wear.", fr: "Nettoyage à sec uniquement. Brosser après le port.", ar: "تنظيف جاف فقط. يُنظَّف بالفرشاة بعد الارتداء.", da: "بريسينغ غير. شيتو بالشيتة من بعد ما تلبسو." } },
  { id: "p5", slug: "merino-tunic-dress", cat: "Dresses", price: 260, colors: [["Moss", "#5f6a4f"], ["Oat", "#cdbf9f"]],
    left: 91, cut: "2026-09-30", detail: { at: "50% 20%", note: { en: "Fully fashioned crew neck", fr: "Col rond entièrement diminué", ar: "ياقة دائرية محبوكة بالكامل", da: "عنق دايري محبوك كامل" } },
    name: { en: "Merino tunic dress", fr: "Robe tunique en mérinos", ar: "فستان تونيك من الميرينو", da: "كسوة تونيك ديال الميرينو" },
    cloth: { en: "Extra-fine merino", fr: "Mérinos extra-fin", ar: "ميرينو فائق النعومة", da: "ميرينو رقيق بزاف" },
    blurb: { en: "A fine-gauge merino dress knitted fully fashioned in Porto, with a crew neck and side slits. Breathes in summer, layers in winter.", fr: "Une robe en mérinos jauge fine, tricotée entièrement diminuée à Porto, col rond et fentes sur les côtés. Elle respire l’été, se superpose l’hiver.", ar: "فستان من الميرينو الرقيق محبوك بالكامل في بورتو، بياقة دائرية وشقوق جانبية. يتنفس في الصيف، ويُلبس طبقات في الشتاء.", da: "كسوة ديال الميرينو الرقيق، محبوكة كاملة فبورتو، بعنق دايري وفتحات من الجناب. كتخلي الجلد يتنفس فالصيف، وكتلبس تحتها ولا فوقها فالشتا." },
    fabric: { en: "100% extra-fine merino wool, 18.5 micron.", fr: "100 % laine mérinos extra-fine, 18,5 microns.", ar: "‏100% صوف ميرينو فائق النعومة، 18.5 ميكرون.", da: "‏100% صوف ميرينو رقيق بزاف، 18.5 ميكرون." },
    fit: { en: "Easy through the body. Midi length.", fr: "Aisance sur le corps. Longueur midi.", ar: "مريح على الجسم. طول متوسط.", da: "مرتاحة على الجسم. طول متوسط." },
    care: { en: "Hand wash cold, dry flat away from heat.", fr: "Lavage à la main à froid, séchage à plat loin de la chaleur.", ar: "غسيل يدوي بالماء البارد، وتجفيف مبسوط بعيدًا عن الحرارة.", da: "صابون باليد بالما البارد، ونشرها مبسوطة بعيد على السخانة." } },
  { id: "p6", slug: "camp-collar-shirt", cat: "Shirts", price: 132, colors: [["Rust", "#9c4f2e"], ["Chalk", "#ece6da"]],
    left: 143, cut: "2026-08-26", detail: { at: "58% 34%", note: { en: "Camp collar, coconut buttons", fr: "Col cubain, boutons en coco", ar: "ياقة مفتوحة، وأزرار من جوز الهند", da: "قبة مفتوحة، وسدادات ديال الكوكو" } },
    name: { en: "Camp-collar shirt", fr: "Chemise à col cubain", ar: "قميص بياقة مفتوحة", da: "قميجة بقبة مفتوحة" },
    cloth: { en: "Linen and organic cotton", fr: "Lin et coton biologique", ar: "كتان وقطن عضوي", da: "كتان وقطن بيو" },
    blurb: { en: "A boxy short-sleeve shirt with a camp collar in a slubby cotton-linen weave. Coconut buttons and a straight hem made to be worn untucked.", fr: "Une chemise carrée à manches courtes et col cubain, dans un tissage coton-lin flammé. Boutons en coco et bas droit, faite pour être portée sortie.", ar: "قميص مربع القَصّة بأكمام قصيرة وياقة مفتوحة، من نسيج قطن وكتان غير منتظم الخيوط. أزرار من جوز الهند وطرف مستقيم ليُلبس خارج السروال.", da: "قميجة مربعة بالكمام قصار وقبة مفتوحة، فثوب ديال القطن والكتان. سدادات ديال الكوكو وطرف نيشان، مصاوبة باش تلبسها برا السروال." },
    fabric: { en: "55% linen, 45% organic cotton.", fr: "55 % lin, 45 % coton biologique.", ar: "‏55% كتان، و45% قطن عضوي.", da: "‏55% كتان، 45% قطن بيو." },
    fit: { en: "Boxy and slightly cropped.", fr: "Coupe carrée, légèrement courte.", ar: "مربعة القَصّة وقصيرة قليلًا.", da: "مربعة وقصيرة شوية." },
    care: { en: "Machine wash cold, tumble dry low.", fr: "Lavage en machine à froid, séchage en tambour à basse température.", ar: "غسيل في الآلة بالماء البارد، وتجفيف في المجفف على حرارة منخفضة.", da: "صابون فالماشينة بالما البارد، ونشف فالسيشوار على سخانة خفيفة." } },
  { id: "p7", slug: "wide-linen-trouser", cat: "Trousers", price: 168, colors: [["Sand", "#d9c8a8"], ["Ink", "#22252b"]], isNew: true,
    left: 52, cut: "2026-09-02", detail: { at: "50% 18%", note: { en: "Flat front, hidden drawcord", fr: "Devant plat, cordon caché", ar: "واجهة مسطحة، وحبل شدّ مخفي", da: "القدام مسطح، والخيط مخبي" } },
    name: { en: "Wide linen trouser", fr: "Pantalon large en lin", ar: "سروال واسع من الكتان", da: "سروال واسع ديال الكتان" },
    cloth: { en: "Heavy linen, 240 g", fr: "Lin épais, 240 g", ar: "كتان سميك، 240 غ", da: "كتان تقيل، 240 غرام" },
    blurb: { en: "A wide, pull-on trouser in heavy linen with a flat front, a hidden drawcord and deep pockets. The trouser we wear all summer.", fr: "Un pantalon large à enfiler, en lin épais, devant plat, cordon caché et poches profondes. Celui que nous portons tout l’été.", ar: "سروال واسع يُلبس دون أزرار، من كتان سميك بواجهة مسطحة وحبل شدّ مخفي وجيوب عميقة. السروال الذي نرتديه طوال الصيف.", da: "سروال واسع كتلبسو بلا سدادات، فالكتان التقيل، القدام مسطح، الخيط مخبي والجيوب غارقين. السروال اللي كنلبسو الصيف كامل." },
    fabric: { en: "100% heavyweight linen, 240 g/m².", fr: "100 % lin épais, 240 g/m².", ar: "‏100% كتان سميك، 240 غ/م².", da: "‏100% كتان تقيل، 240 غ/م²." },
    fit: { en: "Mid rise, wide leg. Elasticated back waist.", fr: "Taille mi-haute, jambe large. Dos de ceinture élastiqué.", ar: "خصر متوسط، وساق واسعة. حزام مطاطي من الخلف.", da: "الحزام فالوسط، الرجل واسعة. والحزام من اللور فيه لاستيك." },
    care: { en: "Machine wash cold, line dry.", fr: "Lavage en machine à froid, séchage sur fil.", ar: "غسيل في الآلة بالماء البارد، وتجفيف على الحبل.", da: "صابون فالماشينة بالما البارد، ونشرو فالحبل." } },
  { id: "p8", slug: "quilted-liner-jacket", cat: "Outerwear", price: 310, colors: [["Olive", "#545a3c"], ["Night", "#1d2230"]],
    left: 76, cut: "2026-10-07", detail: { at: "46% 62%", note: { en: "Onion quilting, patch pockets", fr: "Matelassage en oignon, poches plaquées", ar: "تبطين مُضرَّب بنقش البصل، وجيوب مخيطة من الخارج", da: "مضرّبة بشكل البصلة، وجيوب مخيطين من برا" } },
    name: { en: "Quilted liner jacket", fr: "Veste doublure matelassée", ar: "سترة مبطّنة مُضرَّبة", da: "جاكيطة مضرّبة خفيفة" },
    cloth: { en: "Recycled nylon, quilted", fr: "Nylon recyclé, matelassé", ar: "نايلون معاد تدويره، مُضرَّب", da: "نايلون مرسكلي، مضرّب" },
    blurb: { en: "A light onion-quilted jacket filled with recycled insulation. Wear it alone in autumn or under the coat when it gets cold.", fr: "Une veste légère matelassée en oignon, garnie d’un isolant recyclé. Seule à l’automne, ou sous le manteau quand le froid arrive.", ar: "سترة خفيفة مُضرَّبة بنقش البصل، محشوة بعازل معاد تدويره. ارتدِها وحدها في الخريف أو تحت المعطف حين يشتد البرد.", da: "جاكيطة خفيفة مضرّبة بشكل البصلة، عامرة بحشوة مرسكلية. لبسها بوحدها فالخريف، ولا تحت الكبوط ملي يدخل البرد." },
    fabric: { en: "Shell 100% recycled nylon. Fill 100% recycled polyester.", fr: "Extérieur 100 % nylon recyclé. Garnissage 100 % polyester recyclé.", ar: "الخارج 100% نايلون معاد تدويره. الحشوة 100% بوليستر معاد تدويره.", da: "من برا 100% نايلون مرسكلي. الحشوة 100% بوليستر مرسكلي." },
    fit: { en: "Regular, hip length.", fr: "Coupe droite, longueur hanches.", ar: "قَصّة عادية، بطول الورك.", da: "عادية، الطول حتى للورك." },
    care: { en: "Machine wash cold, tumble dry low.", fr: "Lavage en machine à froid, séchage en tambour à basse température.", ar: "غسيل في الآلة بالماء البارد، وتجفيف في المجفف على حرارة منخفضة.", da: "صابون فالماشينة بالما البارد، ونشف فالسيشوار على سخانة خفيفة." } },
];

export const CAT_LABEL: Record<Category, Tx> = {
  Shirts: { en: "Shirts", fr: "Chemises", ar: "القمصان", da: "القمايج" },
  Dresses: { en: "Dresses", fr: "Robes", ar: "الفساتين", da: "الكساوي" },
  Trousers: { en: "Trousers", fr: "Pantalons", ar: "السراويل", da: "السراول" },
  Outerwear: { en: "Outerwear", fr: "Manteaux", ar: "المعاطف", da: "الكبابط" },
};
export const CATEGORIES: { cat: Category; slug: string; line: Tx }[] = [
  { cat: "Shirts", slug: "shirts", line: { en: "Linen and cotton, cut to be lived in.", fr: "Lin et coton, coupés pour être vécus.", ar: "كتان وقطن، مقصوصان للحياة اليومية.", da: "كتان وقطن، مقصوصين باش يتعاشو." } },
  { cat: "Dresses", slug: "dresses", line: { en: "Bias slips and knitted midis.", fr: "Nuisettes dans le biais et robes midi en maille.", ar: "فساتين مقصوصة بالورب وفساتين محبوكة متوسطة الطول.", da: "كساوي مقصوصين بالورب وكساوي ديال التريكو متوسطين." } },
  { cat: "Trousers", slug: "trousers", line: { en: "Wool for the city, linen for summer.", fr: "La laine pour la ville, le lin pour l’été.", ar: "الصوف للمدينة، والكتان للصيف.", da: "الصوف للمدينة، والكتان للصيف." } },
  { cat: "Outerwear", slug: "outerwear", line: { en: "Coats finished by hand.", fr: "Des manteaux finis à la main.", ar: "معاطف مشطّبة يدويًا.", da: "كبابط مكمّلين باليد." } },
];

export type Photo = { src: string; alt: Tx; width: number; height: number };
const photo = (name: string, alt: Tx, width: number, height: number): Photo => ({ src: `/img/maison-lune/${name}.webp`, alt, width, height });

/** Photographs taken for Collection 04, in the street outside the atelier and at the bench. */
export const PHOTOS = {
  look1: photo("look1", { en: "A woman seen from behind in the ecru linen shirt and wide linen trousers, one hand on a sunlit wall in a Lisbon lane", fr: "Une femme vue de dos en chemise de lin écru et pantalon large en lin, une main sur un mur ensoleillé dans une ruelle de Lisbonne", ar: "امرأة من الخلف بقميص كتان عاجي وسروال كتان واسع، تضع يدها على جدار مشمس في زقاق بلشبونة", da: "مرا من اللور لابسة قميجة كتان بيضا مصفرة وسروال كتان واسع، حاطة يدها على حيط فيه الشمس فزنقة فلشبونة" }, 928, 1152),
  look2: photo("look2", { en: "The rust slip dress under the camel double-faced coat, coming down stone steps in Lisbon", fr: "La robe nuisette rouille sous le manteau double face camel, en descendant des marches de pierre à Lisbonne", ar: "الفستان الانسيابي بلون الصدأ تحت المعطف الجملي ذي الوجهين، أثناء النزول على درج حجري في لشبونة", da: "الكسوة الخفيفة بلون الصدا تحت الكبوط ديال جوج وجوه بلون الجمل، وهي هابطة فدروج ديال الحجر فلشبونة" }, 928, 1152),
  cuff: photo("look3", { en: "Hands fastening a horn button on the cuff of a linen shirt", fr: "Des mains boutonnant un bouton de corne au poignet d’une chemise en lin", ar: "يدان تزرّران زرًا من القرن في كُمّ قميص من الكتان", da: "يدين كيسدّو سدادة ديال القرن فالكم ديال قميجة كتان" }, 1264, 848),
  atelier: photo("atelier", { en: "Hands guiding ecru linen under the needle of an old sewing machine, rolls of cloth on the shelf behind", fr: "Des mains guidant du lin écru sous l’aiguille d’une vieille machine à coudre, des rouleaux de tissu sur l’étagère derrière", ar: "يدان توجّهان كتانًا عاجيًا تحت إبرة آلة خياطة قديمة، ولفائف القماش على الرف خلفهما", da: "يدين كيدوزو الكتان تحت الإبرة ديال ماشينة ديال الخياطة قديمة، والثوب ملفوف فالرف من اللور" }, 1264, 848),
  cloth: photo("cloth", { en: "Folded rust merino, charcoal wool and two weights of ecru linen on a wooden shelf by the window", fr: "Mérinos rouille, laine anthracite et deux grammages de lin écru pliés sur une étagère en bois près de la fenêtre", ar: "ميرينو بلون الصدأ، وصوف فحمي، ووزنان من الكتان العاجي مطويّة على رف خشبي قرب النافذة", da: "ميرينو بلون الصدا، صوف فحمي، وجوج أوزان ديال الكتان مطويين فوق رف ديال الخشب حدا السرجم" }, 1264, 848),
  knit: photo("knit", { en: "An oatmeal merino crew-neck sweater held flat against a limewashed wall", fr: "Un pull col rond en mérinos avoine tenu à plat contre un mur chaulé", ar: "كنزة ميرينو بياقة دائرية بلون الشوفان، مبسوطة على جدار مطلي بالجير", da: "تريكو ميرينو بعنق دايري بلون الخرطال، مبسوط على حيط مصبوغ بالجير" }, 928, 1152),
};

/** Collection 04 as three pairings. Each look is two pieces from the run; the first two were photographed worn. */
export const LOOKS: { n: string; title: Tx; note: Tx; main: string; second: string; photo?: Photo; place?: Tx }[] = [
  { n: "01", main: "p1", second: "p7", photo: PHOTOS.look1,
    title: { en: "Linen on linen", fr: "Lin sur lin", ar: "كتان على كتان", da: "كتان فوق كتان" },
    note: { en: "The atelier shirt worn open over the wide trouser. They are cut from the same flax and soften at the same pace.", fr: "La chemise Atelier portée ouverte sur le pantalon large. Coupés dans le même lin, ils s’assouplissent au même rythme.", ar: "قميص Atelier مفتوحًا فوق السروال الواسع. مقصوصان من الكتان نفسه، ويلينان بالوتيرة نفسها.", da: "قميجة Atelier محلولة فوق السروال الواسع. مقصوصين من نفس الكتان، وكيرطابو بنفس الوتيرة." },
    place: { en: "Travessa da Cara, nine in the morning", fr: "Travessa da Cara, neuf heures du matin", ar: "Travessa da Cara، التاسعة صباحًا", da: "Travessa da Cara، التسعود الصباح" } },
  { n: "02", main: "p2", second: "p4", photo: PHOTOS.look2,
    title: { en: "Evening, undone", fr: "Le soir, sans façon", ar: "مساء، على سجيته", da: "العشية، بلا تكلاف" },
    note: { en: "The bias slip under the double-faced coat, worn open. Nothing between them but the weight of the cloth.", fr: "La nuisette dans le biais sous le manteau double face, porté ouvert. Rien entre eux que le poids du tissu.", ar: "الفستان المقصوص بالورب تحت المعطف ذي الوجهين، مفتوحًا. لا شيء بينهما سوى ثقل القماش.", da: "الكسوة المقصوصة بالورب تحت الكبوط ديال جوج وجوه، محلول. ما بيناتهم والو غير التقل ديال الثوب." },
    place: { en: "Calçada do Duque, an hour before dark", fr: "Calçada do Duque, une heure avant la nuit", ar: "Calçada do Duque، قبل حلول الظلام بساعة", da: "Calçada do Duque، ساعة قبل ما يطيح الليل" } },
  { n: "03", main: "p5", second: "p8",
    title: { en: "First cold morning", fr: "Premier matin froid", ar: "أول صباح بارد", da: "أول صباح بارد" },
    note: { en: "Fine merino next to the skin and the quilted liner over it. Warm at eight, still right at noon.", fr: "Le mérinos fin contre la peau et la veste matelassée par-dessus. Chaud à huit heures, toujours juste à midi.", ar: "ميرينو رقيق على البشرة والسترة المُضرَّبة فوقه. دافئ في الثامنة، ومناسب حتى الظهر.", da: "الميرينو الرقيق على الجلد والجاكيطة المضرّبة فوقو. سخون مع التمنية، ومازال مناسب مع الطناش." } },
];

/** What the clothes are made of: fibre, weight and where it comes from. */
export const CLOTH: { fibre: Tx; weight: Tx; from: Tx; in: Tx }[] = [
  { fibre: { en: "Linen", fr: "Lin", ar: "الكتان", da: "الكتان" }, weight: { en: "165 g/m² shirting · 240 g/m² trousering", fr: "165 g/m² pour les chemises · 240 g/m² pour les pantalons", ar: "‏165 غ/م² للقمصان · 240 غ/م² للسراويل", da: "‏165 غ/م² للقمايج · 240 غ/م² للسراول" }, from: { en: "Flax grown in Flanders, woven by Tecelagem São Torcato in Guimarães", fr: "Lin cultivé en Flandre, tissé par Tecelagem São Torcato à Guimarães", ar: "كتان مزروع في فلاندرز، تنسجه Tecelagem São Torcato في غيماريش", da: "كتان مزروع ففلاندرز، كينسجو Tecelagem São Torcato فغيماريش" }, in: { en: "Atelier shirt, wide trouser, camp collar", fr: "Chemise Atelier, pantalon large, col cubain", ar: "قميص Atelier، والسروال الواسع، والقميص بياقة مفتوحة", da: "قميجة Atelier، السروال الواسع، القميجة بقبة مفتوحة" } },
  { fibre: { en: "Merino", fr: "Mérinos", ar: "الميرينو", da: "الميرينو" }, weight: { en: "18.5 micron · 12 gauge · 280 g/m²", fr: "18,5 microns · jauge 12 · 280 g/m²", ar: "‏18.5 ميكرون · مقياس 12 · 280 غ/م²", da: "‏18.5 ميكرون · مقياس 12 · 280 غ/م²" }, from: { en: "Spun and knitted fully fashioned in Porto", fr: "Filé et tricoté entièrement diminué à Porto", ar: "مغزول ومحبوك بالكامل في بورتو", da: "مغزول ومحبوك كامل فبورتو" }, in: { en: "Tunic dress", fr: "Robe tunique", ar: "فستان التونيك", da: "كسوة التونيك" } },
  { fibre: { en: "Wool", fr: "Laine", ar: "الصوف", da: "الصوف" }, weight: { en: "230 g/m² tropical · 600 g/m² double-faced", fr: "230 g/m² tropicale · 600 g/m² double face", ar: "‏230 غ/م² استوائي · 600 غ/م² بوجهين", da: "‏230 غ/م² خفيف · 600 غ/م² بجوج وجوه" }, from: { en: "Woven in Biella, Italy; the coat cloth carries 10% cashmere", fr: "Tissée à Biella, en Italie ; le drap du manteau contient 10 % de cachemire", ar: "منسوج في بييلا بإيطاليا؛ وقماش المعطف يحتوي على 10% من الكشمير", da: "منسوج فبييلا فإيطاليا؛ والثوب ديال الكبوط فيه 10% ديال الكشمير" }, in: { en: "Pleated trouser, coat", fr: "Pantalon à pince, manteau", ar: "السروال ذو الطيّة، والمعطف", da: "سروال الطية، والكبوط" } },
  { fibre: { en: "Viscose", fr: "Viscose", ar: "الفسكوز", da: "الفسكوز" }, weight: { en: "Sandwashed twill · 180 g/m²", fr: "Sergé sablé · 180 g/m²", ar: "نسيج مائل مغسول بالرمل · 180 غ/م²", da: "ثوب مائل مغسول بالرملة · 180 غ/م²" }, from: { en: "Wood pulp fibre, woven and washed in Barcelos", fr: "Fibre de pâte de bois, tissée et lavée à Barcelos", ar: "ألياف من لب الخشب، منسوجة ومغسولة في بارسيلوش", da: "خيط من عجينة الخشب، منسوج ومغسول فبارسيلوش" }, in: { en: "Slip dress", fr: "Robe nuisette", ar: "الفستان الانسيابي", da: "الكسوة الخفيفة" } },
  { fibre: { en: "Trims", fr: "Finitions", ar: "الإكسسوارات", da: "الفينيسيون" }, weight: { en: "Mother-of-pearl, horn, coconut", fr: "Nacre, corne, coco", ar: "صدف، وقرن، وجوز الهند", da: "الصدف، القرن، الكوكو" }, from: { en: "Buttons turned in Porto; cotton-wrapped thread, five stitches to the centimetre", fr: "Boutons tournés à Porto ; fil guipé coton, cinq points au centimètre", ar: "أزرار مخروطة في بورتو؛ وخيط ملفوف بالقطن، خمس غرز في السنتيمتر", da: "السدادات مخروطين فبورتو؛ والخيط ملفوف بالقطن، خمسة د الغرزات فالسنتيم" }, in: { en: "Every piece", fr: "Chaque pièce", ar: "كل قطعة", da: "كل حويجة" } },
];

/** Short practical notes from the atelier, shown on the home page. */
export const NOTES: { n: string; title: Tx; body: Tx; href: string; more: Tx }[] = [
  { n: "14", href: "/help#care",
    title: { en: "How to wash linen, and why we never tumble it", fr: "Comment laver le lin, et pourquoi nous ne le passons jamais au sèche-linge", ar: "كيف تغسل الكتان، ولماذا لا نجففه في المجفف أبدًا", da: "كيفاش تصبن الكتان، وعلاش عمرنا ما كنشففوه فالسيشوار" },
    body: { en: "Cold water, half a dose of soap, and out of the drum while it is still heavy. Shake it hard, hang it by the hem and iron while damp. Heat is what breaks flax, not wear.", fr: "Eau froide, demi-dose de lessive, et hors du tambour tant qu’il est encore lourd. Secouez-le fort, suspendez-le par l’ourlet et repassez-le humide. C’est la chaleur qui casse le lin, pas l’usure.", ar: "ماء بارد، ونصف كمية من الصابون، وأخرجه من الآلة وهو ما زال ثقيلًا. انفضه جيدًا، وعلّقه من طرفه، واكوِه وهو رطب. الحرارة هي ما يكسر الكتان، لا الاستعمال.", da: "ما بارد، نص ديال الصابون، وخرجو من الماشينة وهو باقي تقيل. نفضو مزيان، علقو من الطرف وحدّدو وهو فازك. السخانة هي اللي كتهرس الكتان، ماشي اللبس." },
    more: { en: "Care and repairs", fr: "Entretien et réparations", ar: "العناية والإصلاح", da: "العناية والترقاع" } },
  { n: "13", href: "/help#care",
    title: { en: "Putting wool away for the summer", fr: "Ranger la laine pour l’été", ar: "تخزين الصوف خلال الصيف", da: "كيفاش تخبي الصوف فالصيف" },
    body: { en: "Brush it, air it for a day and fold it with cedar, never on a hanger. Moths go for what was worn and not cleaned, so wash knits before they sleep.", fr: "Brossez-la, aérez-la une journée et pliez-la avec du cèdre, jamais sur un cintre. Les mites s’attaquent à ce qui a été porté sans être lavé : lavez les mailles avant de les ranger.", ar: "نظّفه بالفرشاة، وهوِّه يومًا، واطوه مع خشب الأرز، لا على علّاقة أبدًا. العثّ يقصد ما لُبس ولم يُنظَّف، فاغسل الكنزات قبل تخزينها.", da: "شيتو، خليه يتهوى نهار، وطويه مع خشب الأرز، عمرك ما تعلقو فالسينتر. السوسة كتمشي للي تلبس وما تصبنش، إذن صبن التريكو قبل ما تخبيه." },
    more: { en: "Looking after knits", fr: "Prendre soin des mailles", ar: "العناية بالكنزات", da: "العناية بالتريكو" } },
  { n: "12", href: "/help#sizing",
    title: { en: "Between two sizes", fr: "Entre deux tailles", ar: "بين مقاسين", da: "بين جوج قياسات" },
    body: { en: "Take the larger in shirts and coats, which are cut to hang away from the body, and the smaller in knitwear, which relaxes a full centimetre in its first month.", fr: "Prenez la plus grande pour les chemises et les manteaux, coupés pour tomber loin du corps, et la plus petite pour les mailles, qui se détendent d’un bon centimètre le premier mois.", ar: "اختر الأكبر في القمصان والمعاطف، المقصوصة لتنسدل بعيدًا عن الجسم، والأصغر في الكنزات التي تتمدد سنتيمترًا كاملًا في شهرها الأول.", da: "خود الكبير فالقمايج والكبابط، حيت مقصوصين باش يطيحو بعيد على الجسم، والصغير فالتريكو، حيت كيتمد سنتيم كامل فالشهر اللول." },
    more: { en: "Size guide", fr: "Guide des tailles", ar: "دليل المقاسات", da: "دليل القياسات" } },
];

export const SIZES = ["XS", "S", "M", "L", "XL"];
export const FREE_SHIPPING = 200;
export const PROMOS: Record<string, number> = { WELCOME10: 0.1 };

export const bySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
export const byId = (id: string) => PRODUCTS.find((p) => p.id === id)!;
/** Euros: « €148 », « 148 € », kept left to right inside Arabic text. */
export const eur = (n: number, l: Lang = "en") => {
  const opts = { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 };
  if (l === "fr") return `${n.toLocaleString("fr-FR", opts)} €`;
  const s = `€${n.toLocaleString("en-IE", opts)}`;
  return l === "en" ? s : ltr(s);
};

export type Line = { key: string; id: string; color: string; size: string; qty: number };
export type Order = {
  id: string; lines: Line[]; subtotal: number; discount: number; shipping: number; total: number;
  email: string; name: string; address: string; city: string; country: string;
  /** Shipping method id ("standard"); orders placed before the store spoke four languages kept the English label. */
  method: string;
  /** Payment code: "Card", "Apple Pay" or "PayPal". */
  payment: string;
  at: string; status: "Paid" | "Packed" | "Shipped";
};

export const SHIPPING_METHODS: { id: string; label: Tx; detail: Tx; price: number }[] = [
  { id: "standard", price: 9, label: { en: "Standard", fr: "Standard", ar: "عادي", da: "عادي" }, detail: { en: "3 to 5 working days", fr: "3 à 5 jours ouvrés", ar: "من 3 إلى 5 أيام عمل", da: "من 3 حتى ل 5 أيام ديال الخدمة" } },
  { id: "express", price: 18, label: { en: "Express", fr: "Express", ar: "سريع", da: "سريع" }, detail: { en: "Next working day if ordered by 2 pm", fr: "Le jour ouvré suivant pour toute commande avant 14 h", ar: "يوم العمل الموالي إذا طلبت قبل الساعة 14:00", da: "النهار ديال الخدمة اللي من بعد إلا طلبتي قبل 14:00" } },
  { id: "pickup", price: 0, label: { en: "Collect from the Lisbon atelier", fr: "Retrait à l’atelier de Lisbonne", ar: "الاستلام من المشغل في لشبونة", da: "تجي تاخدها من الأتولي فلشبونة" }, detail: { en: "Ready in 2 hours", fr: "Prêt en 2 heures", ar: "جاهز خلال ساعتين", da: "واجدة ف جوج سوايع" } },
];
/** The shipping method of an order, by id or (older orders) by its English label. */
export const shippingMethod = (m: string) => SHIPPING_METHODS.find((x) => x.id === m || x.label.en === m) ?? SHIPPING_METHODS[0];
export const PAYMENTS: [string, Tx, Tx][] = [
  ["Card", { en: "Card", fr: "Carte", ar: "بطاقة بنكية", da: "لاكارط" }, { en: "Visa, Mastercard, Amex", fr: "Visa, Mastercard, Amex", ar: "Visa وMastercard وAmex", da: "Visa، Mastercard، Amex" }],
  ["Apple Pay", { en: "Apple Pay", fr: "Apple Pay", ar: "Apple Pay", da: "Apple Pay" }, { en: "Pay with Face ID or Touch ID", fr: "Payez avec Face ID ou Touch ID", ar: "ادفع باستخدام Face ID أو Touch ID", da: "خلّص ب Face ID ولا Touch ID" }],
  ["PayPal", { en: "PayPal", fr: "PayPal", ar: "PayPal", da: "PayPal" }, { en: "Pay with your PayPal balance or card", fr: "Payez avec votre solde ou votre carte PayPal", ar: "ادفع برصيدك أو بطاقتك على PayPal", da: "خلّص بالصولد ولا لاكارط ديال PayPal" }],
];
export const paymentName = (code: string): Tx => PAYMENTS.find((p) => p[0] === code)?.[1] ?? { en: code, fr: code, ar: code };
export const COUNTRIES: [string, Tx][] = [
  ["Portugal", { en: "Portugal", fr: "Portugal", ar: "البرتغال", da: "البرتغال" }],
  ["France", { en: "France", fr: "France", ar: "فرنسا", da: "فرانسا" }],
  ["Germany", { en: "Germany", fr: "Allemagne", ar: "ألمانيا", da: "ألمانيا" }],
  ["Spain", { en: "Spain", fr: "Espagne", ar: "إسبانيا", da: "صبانيا" }],
  ["Italy", { en: "Italy", fr: "Italie", ar: "إيطاليا", da: "الطاليان" }],
  ["Netherlands", { en: "Netherlands", fr: "Pays-Bas", ar: "هولندا", da: "هولندا" }],
  ["Belgium", { en: "Belgium", fr: "Belgique", ar: "بلجيكا", da: "بلجيكا" }],
  ["Ireland", { en: "Ireland", fr: "Irlande", ar: "أيرلندا", da: "إيرلندا" }],
  ["United Kingdom", { en: "United Kingdom", fr: "Royaume-Uni", ar: "المملكة المتحدة", da: "النجليز" }],
];
export const countryName = (code: string): Tx => COUNTRIES.find((c) => c[0] === code)?.[1] ?? { en: code, fr: code, ar: code };
export const STATUS_LABEL: Record<Order["status"], Tx> = {
  Paid: { en: "Paid", fr: "Payée", ar: "مدفوع", da: "تخلصات" },
  Packed: { en: "Packed", fr: "Emballée", ar: "مُغلَّف", da: "تغلفات" },
  Shipped: { en: "Shipped", fr: "Expédiée", ar: "مُرسَل", da: "تصيفطات" },
};
