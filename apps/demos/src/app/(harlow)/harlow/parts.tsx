"use client";
// Shared blocks of Harlow & Price. Client components so that both server pages and client views can use them
// and read the page's language with useI18n().
import Link, { useI18n } from "@/kit/i18n/client";
import { L, admittedIn, extLine, priceParts, rateLine, writeTo } from "./copy";
import { AREAS, BASE, EMAIL, OFFICE, PHONE, PHOTOS, PHOTO_ALT, lawyerById, type Area, type Lawyer, type PhotoKey, type Price as PriceT } from "./data";
import { Monogram } from "./ui";

/* ------------------------------------------------------------------ portraits */

/** Engraved bookplate that stands in for a portrait until the photograph exists. */
export function Plate({ l }: { l: Lawyer }) {
  const { t } = useI18n();
  const id = `hp-hatch-${l.id}`;
  return (
    <svg className="hp-plate" viewBox="0 0 400 500" role="img" aria-label={t({ en: `${l.name}, ${l.role.en}. Monogram plate.`, fr: `${l.name}, ${l.role.fr}. Ex-libris monogrammé.`, ar: `${l.name}، ${l.role.ar}. لوحة بالأحرف الأولى.`, da: `${l.name}، ${l.role.da ?? l.role.ar}. لوحة بالحروف اللولين.` })} preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id={id} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 0V5" stroke="#13213a" strokeWidth=".7" opacity=".5" /></pattern>
      </defs>
      <rect width="400" height="500" fill="#f2ebda" />
      <rect x="14" y="14" width="372" height="472" fill="none" stroke="#13213a" strokeWidth="1.6" />
      <rect x="21" y="21" width="358" height="458" fill="none" stroke="#b08d4a" strokeWidth=".8" />
      {[[21, 21, 0], [379, 21, 90], [379, 479, 180], [21, 479, 270]].map(([x, y, r]) => (
        <g key={r} transform={`translate(${x} ${y}) rotate(${r})`} fill="none" stroke="#13213a" strokeWidth="1">
          <path d="M0 34 Q0 0 34 0" /><path d="M0 22 Q0 0 22 0" stroke="#b08d4a" /><circle cx="9" cy="9" r="2.2" fill="#b08d4a" stroke="none" />
        </g>
      ))}
      <g fill="none" stroke="#b08d4a" strokeWidth=".55" opacity=".85">
        {Array.from({ length: 30 }, (_, i) => <ellipse key={i} cx="200" cy="222" rx="152" ry="58" transform={`rotate(${i * 6} 200 222)`} />)}
      </g>
      <g fill="none" stroke="#13213a" strokeWidth=".45" opacity=".4">
        {Array.from({ length: 18 }, (_, i) => <ellipse key={i} cx="200" cy="222" rx="118" ry="96" transform={`rotate(${i * 10} 200 222)`} />)}
      </g>
      <circle cx="200" cy="222" r="84" fill="#f2ebda" stroke="#13213a" strokeWidth="1.6" />
      <circle cx="200" cy="222" r="77" fill={`url(#${id})`} stroke="#b08d4a" strokeWidth=".9" />
      <circle cx="200" cy="222" r="60" fill="#f2ebda" stroke="#13213a" strokeWidth=".8" />
      <text className="hp-plate-init" x="200" y="246" textAnchor="middle" fontSize="66" fill="#13213a" letterSpacing="2">{l.initials}</text>
      <text className="hp-plate-caps" x="200" y="58" textAnchor="middle" fontSize="10.5" fill="#13213a" letterSpacing="4.2">HARLOW &amp; PRICE · COUNSEL</text>
      <path d="M92 396h216" stroke="#13213a" strokeWidth="1" /><path d="M92 400h216" stroke="#b08d4a" strokeWidth=".7" />
      <text className="hp-plate-name" x="200" y="430" textAnchor="middle" fontSize="23" fill="#13213a">{l.name}</text>
      <text className="hp-plate-caps" x="200" y="454" textAnchor="middle" fontSize="9.5" fill="#6d5524" letterSpacing="3.4">{t({ en: `ADMITTED IN MASSACHUSETTS · ${l.admitted}`, fr: `INSCRIT AU BARREAU DU MASSACHUSETTS · ${l.admitted}`, ar: `مقيّد في نقابة ماساتشوستس · ${l.admitted}`, da: `مسجّل ف هيئة ماساتشوستس · ${l.admitted}` })}</text>
    </svg>
  );
}

/** A lawyer's portrait, or the plate while the photograph is not in yet. */
export function Portrait({ l, eager }: { l: Lawyer; eager?: boolean }) {
  const { t } = useI18n();
  const key = l.id as PhotoKey;
  return (
    <span className="hp-portrait">
      {PHOTOS[key]
        ? <img src={`/img/harlow/${l.id}.webp`} alt={t(PHOTO_ALT[key])} width={928} height={1152} loading={eager ? "eager" : "lazy"} decoding="async" />
        : <Plate l={l} />}
    </span>
  );
}

/* ------------------------------------------------------------------ fees */

export function Price({ price }: { price: PriceT }) {
  const i = useI18n();
  const p = priceParts(i, price);
  return <span className="hp-price">{p.pre && <small>{p.pre} </small>}<b>{p.amount}</b>{p.post && <small> {p.post}</small>}</span>;
}

/** The published schedule: one ruled table, grouped by practice area. */
export function FeeSchedule({ ids, links = true, compact }: { ids?: Area["id"][]; links?: boolean; compact?: boolean }) {
  const { t } = useI18n();
  const areas = ids ? AREAS.filter((a) => ids.includes(a.id)) : AREAS;
  return (
    <div className="hp-sched" data-compact={compact ? "" : undefined}>
      <table>
        <caption className="hp-sr">{t({ en: "Schedule of fixed fees by practice area", fr: "Barème des forfaits par domaine", ar: "جدول الأتعاب الثابتة حسب مجال الممارسة", da: "جدول الأتعاب الثابتة على حساب المجال" })}</caption>
        <thead>
          <tr>
            <th scope="col">{t({ en: "Matter", fr: "Dossier", ar: "القضية", da: "الملف" })}</th>
            <th scope="col">{t({ en: "What is included", fr: "Ce qui est inclus", ar: "ما يشمله", da: "شنو داخل فيه" })}</th>
            <th scope="col">{t({ en: "Fee", fr: "Honoraires", ar: "الأتعاب", da: "الأتعاب" })}</th>
            <th scope="col">{t({ en: "Typical time", fr: "Durée habituelle", ar: "المدة المعتادة", da: "المدة العادية" })}</th>
          </tr>
        </thead>
        {areas.map((a) => (
          <tbody key={a.id} id={`fees-${a.id}`}>
            <tr className="hp-sched-group">
              <th colSpan={4} scope="colgroup">
                <span className="hp-sched-ghead">
                  <span><span className="hp-sched-num">{a.numeral}</span><span className="hp-sched-area">{t(a.name)}</span></span>
                  {links && <Link className="hp-sched-more" href={`${BASE}/practice/${a.slug}`} aria-label={t({ en: `About ${a.name.en.toLowerCase()} law`, fr: `À propos : ${a.law.fr.toLowerCase()}`, ar: `عن ${a.law.ar}`, da: `على ${a.law.da ?? a.law.ar}` })}>{t({ en: "About this area", fr: "À propos de ce domaine", ar: "عن هذا المجال", da: "على هاد المجال" })}</Link>}
                </span>
              </th>
            </tr>
            {a.fees.map((f) => (
              <tr key={f.name.en}>
                <th scope="row">{t(f.name)}</th>
                <td className="hp-sched-inc">{t(f.includes)}</td>
                <td className="hp-sched-fee"><Price price={f.price} /></td>
                <td className="hp-sched-time">{t(f.time)}</td>
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}

/** One page of the engagement letter, drawn as the document a client signs. */
export function EngagementLetter() {
  const { t, money } = useI18n();
  const m = (n: number) => money(n, "USD", { maximumFractionDigits: 0 });
  return (
    <figure className="hp-letter">
      <div className="hp-letter-sheet">
        <span className="hp-letter-stamp" aria-hidden="true">{t({ en: "Specimen", fr: "Spécimen", ar: "نموذج", da: "نموذج" })}</span>
        <div className="hp-letter-head">
          <p className="hp-letter-firm" dir="ltr">Harlow <i>&amp;</i> Price <small>LLP</small></p>
          <p className="hp-letter-addr" dir="ltr">{OFFICE.street}<br />{OFFICE.city}<br />{PHONE}</p>
        </div>
        <p className="hp-letter-re"><span>{t({ en: "Engagement letter", fr: "Lettre de mission", ar: "خطاب التكليف", da: "رسالة التكليف" })}</span><span>{t({ en: "Matter", fr: "Dossier", ar: "القضية", da: "الملف" })} <bdi>HP-4K7Q2M</bdi></span><span>{t({ en: "Page 1 of 2", fr: "Page 1 sur 2", ar: "الصفحة 1 من 2", da: "الصفحة 1 من 2" })}</span></p>
        <p className="hp-letter-title">{t({ en: "Re: Return of your security deposit", fr: "Objet : restitution de votre dépôt de garantie", ar: "الموضوع: استرداد مبلغ التأمين", da: "الموضوع: الرجوع ديال لاكوسيون ديالك" })}</p>
        <ol>
          <li>{t({
            en: <><b>What we will do.</b> Read your lease, receipts and move-out photographs, work out what the landlord owes under the deposit law, send a demand letter on our letterhead and handle the reply for 30 days.</>,
            fr: <><b>Ce que nous ferons.</b> Lire votre bail, vos reçus et vos photos de sortie, calculer ce que vous doit le propriétaire au titre de la loi sur les dépôts, envoyer une mise en demeure sur notre papier à en-tête et gérer la réponse pendant 30 jours.</>,
            ar: <><b>ما سنقوم به.</b> قراءة عقد الإيجار والإيصالات وصور المغادرة، وحساب ما يدين به المالك بموجب قانون مبالغ التأمين، وإرسال خطاب إنذار على ورق مكتبنا الرسمي، ومتابعة الرد لمدة 30 يومًا.</>,
            da: <><b>شنو غادي نديرو.</b> نقراو عقد الكرا، التواصل والتصاور ديال الخروج، نحسبو شحال كيتسالك مول الدار على حساب القانون ديال لاكوسيون، نصيفطو رسالة إنذار على الورق الرسمي ديالنا، ونتبعو الجواب 30 يوم.</>,
          })}</li>
          <li>{t({
            en: <><b>The fee.</b> {m(350)}, fixed. {m(175)} when you sign this letter and {m(175)} when the demand letter goes out. No hourly charges.</>,
            fr: <><b>Les honoraires.</b> {m(350)}, forfaitaires. {m(175)} à la signature de cette lettre et {m(175)} à l’envoi de la mise en demeure. Aucune facturation horaire.</>,
            ar: <><b>الأتعاب.</b> {m(350)} ثابتة. {m(175)} عند توقيع هذا الخطاب و{m(175)} عند إرسال خطاب الإنذار. لا رسوم بالساعة.</>,
            da: <><b>الأتعاب.</b> {m(350)} ثابتة. {m(175)} ملي تسيني هاد الرسالة و{m(175)} ملي تمشي رسالة الإنذار. ما كاين حتى خلاص بالساعة.</>,
          })}</li>
          <li>{t({
            en: <><b>What is not included.</b> Filing or appearing in court. If it comes to that, we quote a separate fixed fee and you decide. Court fees are passed on at cost.</>,
            fr: <><b>Ce qui n’est pas inclus.</b> Saisir le tribunal ou y comparaître. Si on en arrive là, nous établissons un forfait distinct et vous décidez. Les frais de justice sont refacturés à prix coûtant.</>,
            ar: <><b>ما لا يشمله.</b> رفع دعوى أو المثول أمام المحكمة. وإن وصل الأمر إلى ذلك، نحدد أتعابًا ثابتة منفصلة وأنت تقرر. وتُحمَّل رسوم المحكمة بتكلفتها الفعلية.</>,
            da: <><b>شنو ما داخلش.</b> نرفعو دعوى ولا نحضرو ف المحكمة. إلا وصلات لتما، كنعطيوك ثمن ثابت بوحدو ونتا اللي كتقرر. ورسوم المحكمة كتخلصهم بالثمن ديالهم.</>,
          })}</li>
          <li>{t({
            en: <><b>Ending it.</b> You may end this engagement at any time and pay only for the stage already completed.</>,
            fr: <><b>Y mettre fin.</b> Vous pouvez mettre fin à cette mission à tout moment et ne payer que l’étape déjà accomplie.</>,
            ar: <><b>إنهاء التكليف.</b> يمكنك إنهاء هذا التكليف في أي وقت ودفع ثمن المرحلة المنجزة فقط.</>,
            da: <><b>الفسخ.</b> تقدر توقف هاد التكليف فوقما بغيتي وتخلص غير المرحلة اللي تسالات.</>,
          })}</li>
        </ol>
        <div className="hp-letter-sign">
          <p>
            <svg viewBox="0 0 180 54" aria-hidden="true"><path d="M8 40c8-18 16-32 22-32 7 0 2 30-6 36-6 4-9-6 2-12 14-8 30-10 34-4 3 5-8 12-10 8-2-5 12-12 18-10 5 2 0 10 4 10 6 0 10-16 16-16 4 0 0 14 4 14 5 0 9-12 14-12 4 0 2 10 6 10 6 0 14-8 24-8 12 0 20 6 36 4" fill="none" stroke="#1c2f57" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /><path d="M20 48c40-3 96-4 150-2" fill="none" stroke="#1c2f57" strokeWidth=".9" strokeLinecap="round" opacity=".6" /></svg>
            <small>{t({ en: "Daniel Price, Partner", fr: "Daniel Price, associé", ar: "دانيال برايس، شريك", da: "دانيال برايس، شريك" })}</small>
          </p>
          <p><span className="hp-letter-line" /><small>{t({ en: "Client signature and date", fr: "Signature du client et date", ar: "توقيع الموكّل والتاريخ", da: "توقيع الكليان والتاريخ" })}</small></p>
        </div>
      </div>
      <figcaption>{t({ en: "The letter you sign before any work starts. Two pages, no small print.", fr: "La lettre que vous signez avant tout travail. Deux pages, sans petits caractères.", ar: "الخطاب الذي توقّعه قبل بدء أي عمل. صفحتان، بلا شروط مخفية بخط صغير.", da: "الرسالة اللي كتسيني قبل ما تبدا أي خدمة. جوج صفحات، بلا حروف صغار مخبيين." })}</figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ the papers you receive */

export type PaperKind = "receipt" | "proposal" | "plan" | "update" | "closing";

export function Paper({ kind }: { kind: PaperKind }) {
  const { t, money } = useI18n();
  const m = (n: number) => money(n, "USD", { maximumFractionDigits: 0 });
  if (kind === "receipt") return (
    <div className="hp-paper hp-paper-slip" data-kind={kind}>
      <p className="hp-paper-h"><span>{t({ en: "Request received", fr: "Demande reçue", ar: "تم استلام الطلب", da: "الطلب وصل" })}</span><span dir="ltr">HP-4K7Q2M</span></p>
      <dl>
        <div><dt>{t({ en: "Conflict check", fr: "Vérification des conflits", ar: "فحص تعارض المصالح", da: "التحقق من التعارض" })}</dt><dd><i className="hp-tick" aria-hidden="true" /> {t({ en: "Clear", fr: "Aucun conflit", ar: "لا تعارض", da: "ما كاين تعارض" })}</dd></div>
        <div><dt>{t({ en: "Read by", fr: "Lu par", ar: "قرأه", da: "قراه" })}</dt><dd>Daniel Price</dd></div>
        <div><dt>{t({ en: "Reply due", fr: "Réponse attendue", ar: "موعد الرد", da: "الجواب" })}</dt><dd>{t({ en: "Next working day", fr: "Jour ouvré suivant", ar: "يوم العمل التالي", da: "نهار الخدمة الجاي" })}</dd></div>
      </dl>
    </div>
  );
  if (kind === "proposal") return (
    <div className="hp-paper" data-kind={kind}>
      <p className="hp-paper-h"><span>{t({ en: "Fee proposal", fr: "Proposition d’honoraires", ar: "عرض الأتعاب", da: "اقتراح الأتعاب" })}</span><span>{t({ en: "Valid 14 days", fr: "Valable 14 jours", ar: "صالح 14 يومًا", da: "صالح 14 يوم" })}</span></p>
      <p className="hp-paper-t">{t(AREAS[1].fees[0].name)}</p>
      <p className="hp-paper-big">{m(350)} <small>{t({ en: "fixed", fr: "forfait", ar: "ثابتة", da: "ثابتة" })}</small></p>
      <p className="hp-paper-row"><span>{t({ en: "On signing", fr: "À la signature", ar: "عند التوقيع", da: "ملي تسيني" })}</span><span>{m(175)}</span></p>
      <p className="hp-paper-row"><span>{t({ en: "When the letter goes out", fr: "À l’envoi de la lettre", ar: "عند إرسال الرسالة", da: "ملي تمشي الرسالة" })}</span><span>{m(175)}</span></p>
      <p className="hp-paper-note">{t({ en: "Not included: court. Quoted separately, and only if you ask.", fr: "Non inclus : le tribunal. Chiffré à part, et seulement si vous le demandez.", ar: "غير مشمول: المحكمة. تُسعَّر على حدة، وفقط إن طلبت.", da: "ما داخلاش: المحكمة. كنعطيو عليها ثمن بوحدها، غير إلا طلبتي." })}</p>
    </div>
  );
  if (kind === "plan") return (
    <div className="hp-paper" data-kind={kind}>
      <p className="hp-paper-h"><span>{t({ en: "The plan", fr: "Le plan", ar: "الخطة", da: "الخطة" })}</span><span>{t({ en: "One page", fr: "Une page", ar: "صفحة واحدة", da: "صفحة وحدة" })}</span></p>
      <ol className="hp-paper-plan">
        <li data-done><b>{t({ en: "Day 3", fr: "Jour 3", ar: "اليوم 3", da: "النهار 3" })}</b><span>{t({ en: "Demand letter sent, with the statute and your figures", fr: "Mise en demeure envoyée, avec le texte de loi et vos chiffres", ar: "أُرسل خطاب الإنذار، مع نص القانون وأرقامك", da: "تصيفطات رسالة الإنذار، فيها القانون والأرقام ديالك" })}</span></li>
        <li><b>{t({ en: "Day 33", fr: "Jour 33", ar: "اليوم 33", da: "النهار 33" })}</b><span>{t({ en: "Landlord's deadline to pay or itemise", fr: "Date limite pour que le propriétaire paie ou détaille", ar: "آخر أجل للمالك ليدفع أو يقدّم قائمة مفصّلة", da: "آخر أجل لمول الدار باش يخلص ولا يعطي اللائحة المفصّلة" })}</span></li>
        <li><b>{t({ en: "If silent", fr: "Sans réponse", ar: "إن لم يرد", da: "إلا سكت" })}</b><span>{t({ en: "Small claims file prepared. Your decision.", fr: "Dossier pour les petits litiges préparé. À vous de décider.", ar: "نجهّز ملفًا لمحكمة الدعاوى الصغيرة. والقرار لك.", da: "كنوجدو ملف لمحكمة القضايا الصغيرة. والقرار ديالك." })}</span></li>
      </ol>
    </div>
  );
  if (kind === "update") return (
    <div className="hp-paper hp-paper-mail" data-kind={kind}>
      <p className="hp-paper-h"><span>{t({ en: "Friday update · week 2", fr: "Point du vendredi · semaine 2", ar: "تحديث الجمعة · الأسبوع 2", da: "خبار الجمعة · السيمانة 2" })}</span><span>{t({ en: "4:10 pm", fr: "16:10", ar: "4:10 م", da: "4:10 د العشية" })}</span></p>
      <p className="hp-paper-kv"><b>{t({ en: "Done", fr: "Fait", ar: "أُنجز", da: "تدار" })}</b> {t({ en: "Letter delivered and signed for on Tuesday.", fr: "Lettre remise contre signature mardi.", ar: "سُلّمت الرسالة ووُقّع على استلامها يوم الثلاثاء.", da: "الرسالة وصلات وتسينا على الاستلام نهار التلات." })}</p>
      <p className="hp-paper-kv"><b>{t({ en: "Next", fr: "Ensuite", ar: "التالي", da: "من بعد" })}</b> {t({ en: "Their reply is due by day 33.", fr: "Leur réponse est attendue au plus tard le jour 33.", ar: "ردّهم مستحق بحلول اليوم 33.", da: "الجواب ديالهم خاصو يجي قبل النهار 33." })}</p>
      <p className="hp-paper-kv"><b>{t({ en: "From you", fr: "De votre part", ar: "المطلوب منك", da: "منك نتا" })}</b> {t({ en: "Nothing this week.", fr: "Rien cette semaine.", ar: "لا شيء هذا الأسبوع.", da: "والو هاد السيمانة." })}</p>
      <p className="hp-paper-kv"><b>{t({ en: "Fees", fr: "Honoraires", ar: "الأتعاب", da: "الأتعاب" })}</b> {t({ en: <>{m(350)} of {m(350)}. No change.</>, fr: <>{m(350)} sur {m(350)}. Aucun changement.</>, ar: <>{m(350)} من {m(350)}. لا تغيير.</>, da: <>{m(350)} من {m(350)}. ما تبدل والو.</> })}</p>
    </div>
  );
  return (
    <div className="hp-paper" data-kind={kind}>
      <p className="hp-paper-h"><span>{t({ en: "Closing letter", fr: "Lettre de clôture", ar: "خطاب الإغلاق", da: "رسالة السدّان" })}</span><span>{t({ en: "File closed", fr: "Dossier clos", ar: "أُغلق الملف", da: "الملف تسدّ" })}</span></p>
      <p className="hp-paper-kv"><b>{t({ en: "What we did", fr: "Ce que nous avons fait", ar: "ما فعلناه", da: "شنو درنا" })}</b> {t({ en: "One demand letter, two follow-up calls.", fr: "Une mise en demeure, deux appels de relance.", ar: "خطاب إنذار واحد، ومكالمتا متابعة.", da: "رسالة إنذار وحدة، وجوج مكالمات ديال المتابعة." })}</p>
      <p className="hp-paper-kv"><b>{t({ en: "How it ended", fr: "Comment cela s’est terminé", ar: "كيف انتهى", da: "كيفاش سالات" })}</b> {t({ en: "Deposit and interest returned on day 24.", fr: "Dépôt et intérêts restitués le jour 24.", ar: "أُعيد مبلغ التأمين مع الفوائد في اليوم 24.", da: "لاكوسيون والفوايد رجعو ف النهار 24." })}</p>
      <p className="hp-paper-kv"><b>{t({ en: "Keep", fr: "À garder", ar: "احتفظ بـ", da: "خلّي عندك" })}</b> {t({ en: "This letter, the cheque stub, your lease.", fr: "Cette lettre, le talon du chèque, votre bail.", ar: "هذا الخطاب، وكعب الشيك، وعقد الإيجار.", da: "هاد الرسالة، الكعب ديال الشيك، وعقد الكرا." })}</p>
      <p className="hp-paper-note">{t({ en: "Your file is kept for six years, then destroyed securely.", fr: "Votre dossier est conservé six ans, puis détruit de façon sécurisée.", ar: "يُحفظ ملفك ست سنوات، ثم يُتلف بطريقة آمنة.", da: "الملف ديالك كيتحفظ ست سنين، ومن بعد كيتقطّع بطريقة آمنة." })}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ the office */

/** Drawn street map: South Station to the office door. Streets are simplified, not to survey. Street names stay as signed. */
export function StreetMap() {
  const { t } = useI18n();
  const street = { fill: "none", stroke: "#fbf8f1", strokeLinecap: "square" as const };
  const casing = { fill: "none", stroke: "#cdc2a9", strokeLinecap: "square" as const };
  const roads: [string, number][] = [
    ["M-200 110H900", 13], ["M-200 252H900", 17], ["M-200 372H470", 11],
    ["M150 -200V700", 13], ["M400 -200V700", 17], ["M330 -200V700", 11], ["M40 -200V700", 9], ["M250 110V252", 9], ["M590 -200V700", 11],
  ];
  return (
    <svg className="hp-map" viewBox="0 0 640 430" role="img" aria-label={t({ en: "Street map. The office at 17 Harbor Lane is a four-minute walk from South Station: along Summer Street, then right into Harbor Lane.", fr: "Plan des rues. Le bureau, au 17 Harbor Lane, est à quatre minutes à pied de South Station : par Summer Street, puis à droite dans Harbor Lane.", ar: "خريطة الشوارع. المكتب في 17 Harbor Lane على بُعد أربع دقائق سيرًا من محطة South Station: على طول شارع Summer Street، ثم يمينًا إلى Harbor Lane.", da: "خريطة الزناقي. المكتب ف 17 Harbor Lane بعيد ب ربعة د الدقايق على رجليك من محطة South Station: تبع شارع Summer Street، ومن بعد دور على اليمين ف Harbor Lane." })}>
      <rect width="640" height="430" fill="#ece4d2" />
      <defs>
        <pattern id="hp-map-water" width="14" height="7" patternUnits="userSpaceOnUse"><path d="M0 4q3.5-3 7 0t7 0" fill="none" stroke="#13213a" strokeWidth=".6" opacity=".35" /></pattern>
        <pattern id="hp-map-park" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r="1.1" fill="#7c8f6b" opacity=".55" /><circle cx="7" cy="7" r="1.1" fill="#7c8f6b" opacity=".4" /></pattern>
        <pattern id="hp-map-stn" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V6" stroke="#13213a" strokeWidth=".8" opacity=".45" /></pattern>
      </defs>
      <g transform="rotate(-19 320 215)">
        {/* city blocks */}
        <g fill="#e2d8c2">
          {[[52, 122, 88, 118], [162, 122, 78, 118], [262, 122, 58, 118], [52, 266, 88, 96], [162, 266, 158, 96], [52, -40, 88, 140], [162, -40, 158, 140], [52, 384, 400, 200], [-140, 122, 170, 118], [-140, 266, 170, 300], [-140, -60, 170, 160], [604, -200, 300, 440], [604, 266, 300, 400]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} />)}
        </g>
        {/* the Greenway and the channel */}
        <rect x="342" y="-200" width="46" height="900" fill="#dfe0c6" /><rect x="342" y="-200" width="46" height="900" fill="url(#hp-map-park)" />
        <rect x="474" y="-200" width="104" height="900" fill="#cfd6dc" /><rect x="474" y="-200" width="104" height="900" fill="url(#hp-map-water)" />
        {roads.map(([d, w]) => <path key={`c${d}`} d={d} {...casing} strokeWidth={w + 2} />)}
        {roads.map(([d, w]) => <path key={d} d={d} {...street} strokeWidth={w} />)}
        {/* South Station */}
        <path d="M414 266h52v170h-52z" fill="#f4eede" stroke="#13213a" strokeWidth="1.2" /><path d="M414 266h52v170h-52z" fill="url(#hp-map-stn)" />
        {/* street names */}
        <g className="hp-map-st" fill="#5a5f6c" fontSize="8.6" letterSpacing="1.8">
          <text x="64" y="113">HIGH ST</text>
          <text x="58" y="255.4">SUMMER ST</text>
          <text x="62" y="375">ESSEX ST</text>
          <text transform="translate(153 60) rotate(90)">FEDERAL ST</text>
          <text transform="translate(264 172) rotate(90)" fill="#6d5524">HARBOR LANE</text>
          <text transform="translate(333 40) rotate(90)">PURCHASE ST</text>
          <text transform="translate(403 20) rotate(90)">ATLANTIC AVE</text>
          <text transform="translate(593 168) rotate(90)">SLEEPER ST</text>
          <text x="52" y="214" fill="#8a7f66" letterSpacing="5.2" opacity=".8">{t({ en: "FINANCIAL DISTRICT", fr: "QUARTIER DES AFFAIRES", ar: "الحي المالي", da: "الحي المالي" })}</text>
          <text transform="translate(640 300) rotate(90)" fill="#8a7f66" letterSpacing="5.2" opacity=".8">FORT POINT</text>
        </g>
        <text className="hp-map-st" transform="translate(369 140) rotate(90)" fill="#55683f" fontSize="8.4" letterSpacing="2.4">THE GREENWAY</text>
        <text className="hp-map-water" transform="translate(531 96) rotate(90)" fill="#33456a" fontSize="12" letterSpacing="2">Fort Point Channel</text>
        <text className="hp-map-st" transform="translate(444 300) rotate(90)" fill="#13213a" fontSize="8.8" letterSpacing="2.2">SOUTH STATION</text>
        {/* the walk */}
        <path d="M398 252H250V168" fill="none" stroke="#8c6d33" strokeWidth="2.4" strokeDasharray="1 7" strokeLinecap="round" />
        <g transform="translate(400 252)"><circle r="12" fill="#fbf8f1" stroke="#13213a" strokeWidth="2.2" /><path d="M-5.5-4.5h11M0-4.5v10" stroke="#13213a" strokeWidth="2.6" fill="none" /></g>
        {/* the door */}
        <g transform="translate(250 160)">
          <path d="M0 0l-11-17a13 13 0 1 1 22 0z" fill="#13213a" stroke="#fbf8f1" strokeWidth="1.5" />
          <circle cy="-24" r="5" fill="#c9a96a" />
        </g>
      </g>
      {/* labels drawn upright */}
      <g className="hp-map-lab">
        <path d="M222 141h12l-6 8z" fill="#13213a" />
        <rect x="144" y="96" width="168" height="46" fill="#13213a" />
        <text x="228" y="116" textAnchor="middle" fill="#f1ece2" fontSize="13.5">Harlow &amp; Price</text>
        <text className="hp-map-st" x="228" y="132" textAnchor="middle" fill="#c9a96a" fontSize="8" letterSpacing="1.5">{t({ en: "17 HARBOR LANE · 4TH FLOOR", fr: "17 HARBOR LANE · 4E ÉTAGE", ar: "17 HARBOR LANE · الطابق الرابع", da: "17 HARBOR LANE · الطابق الرابع" })}</text>
        <rect x="282" y="264" width="108" height="23" rx="11.5" fill="#fbf8f1" stroke="#8c6d33" strokeWidth="1" />
        <text className="hp-map-st" x="336" y="279.4" textAnchor="middle" fill="#6d5524" fontSize="8.8" letterSpacing="1.4">{t({ en: "4 MIN ON FOOT", fr: "4 MIN À PIED", ar: "4 دقائق سيرًا", da: "4 دقايق على رجليك" })}</text>
      </g>
      {/* compass and scale */}
      <g transform="translate(596 44)" fill="none" stroke="#13213a" strokeWidth="1">
        <circle r="17" opacity=".5" /><path d="M0 13V-13M-4-6l4-8 4 8" /><text className="hp-map-st" y="-22" textAnchor="middle" fill="#13213a" stroke="none" fontSize="9" letterSpacing="1">N</text>
      </g>
      <g transform="translate(24 404)" stroke="#13213a" strokeWidth="1" fill="none">
        <path d="M0 0h80M0-4v8M40-3v6M80-4v8" /><text className="hp-map-st" x="90" y="3.5" fill="#5a5f6c" stroke="none" fontSize="8.4" letterSpacing="1.4">{t({ en: "500 FT", fr: "150 M", ar: "500 قدم", da: "500 قدم" })}</text>
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ practice index */

/** A table of contents: each area with its three most common matters and what they cost. */
export function PracticeIndex() {
  const { t } = useI18n();
  return (
    <ol className="hp-index">
      {AREAS.map((a) => {
        const lead = lawyerById(a.lead)!;
        return (
          <li key={a.id}>
            <span className="hp-index-num" aria-hidden="true">{a.numeral}</span>
            <div className="hp-index-main">
              <h3><Link href={`${BASE}/practice/${a.slug}`}>{t(a.name)}</Link></h3>
              <p>{t(a.short)}</p>
              <p className="hp-index-lead"><Monogram l={lead} size={34} />{t({ en: `Led by ${lead.name}`, fr: `Sous la direction de ${lead.name}`, ar: `بإشراف ${lead.name}`, da: `كيسيّرو ${lead.name}` })}</p>
            </div>
            <ul className="hp-leaders">
              {a.common.map((i) => a.fees[i]).map((f) => (
                <li key={f.name.en}><span>{t(f.name).replace(/\s*:.*$/, "")}</span><i aria-hidden="true" /><Price price={f.price} /></li>
              ))}
            </ul>
            <Link className="hp-index-go" href={`${BASE}/practice/${a.slug}`} aria-label={t(a.law)}><span aria-hidden="true">→</span></Link>
          </li>
        );
      })}
    </ol>
  );
}

/** T roundel used beside the station name. */
export function TMark() {
  return <svg className="hp-tmark" viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="12" fill="none" stroke="currentColor" strokeWidth="2.4" /><path d="M8 9.5h12M14 9.5v10.5" stroke="currentColor" strokeWidth="3" fill="none" /></svg>;
}

/* ------------------------------------------------------------------ the lawyers */

/** Editorial profile: portrait, the facts a client asks for, a line in the lawyer's own voice and a way to write. */
export function LawyerProfile({ l, lead, full, heading = "h3" }: { l: Lawyer; lead?: boolean; full?: boolean; heading?: "h2" | "h3" }) {
  const i = useI18n();
  const { t } = i;
  const H = heading;
  const areas = AREAS.filter((a) => l.areas.includes(a.id));
  return (
    <div className="hp-prof" data-lead={lead ? "" : undefined}>
      <Link className="hp-prof-pic" href={`${BASE}/attorneys/${l.slug}`} aria-label={t({ en: `${l.name}, profile`, fr: `${l.name}, profil`, ar: `${l.name}، الملف الشخصي`, da: `${l.name}، البروفايل` })}><Portrait l={l} /></Link>
      <div className="hp-prof-body">
        <p className="hp-prof-role">{t(l.role)}</p>
        <H><Link href={`${BASE}/attorneys/${l.slug}`}>{l.name}</Link></H>
        <blockquote><p>{t(l.voice)}</p></blockquote>
        {full && <p className="hp-prof-bio">{t(l.bio)}</p>}
        <dl className="hp-facts">
          <div><dt>{t(L.practiceLbl)}</dt><dd>{areas.map((a) => t(a.name)).join(t({ en: ", ", fr: ", ", ar: "، ", da: "، " }))}</dd></div>
          <div><dt>{t(L.admitted)}</dt><dd>{t(admittedIn(l.admitted))}</dd></div>
          <div><dt>{t(L.speaks)}</dt><dd>{l.languages.map((x) => t(x)).join(t({ en: ", ", fr: ", ", ar: "، ", da: "، " }))}</dd></div>
          <div><dt>{t(L.hourly)}</dt><dd>{rateLine(i, l.rate)}</dd></div>
          {full && <div><dt>{t(L.focus)}</dt><dd>{l.focus.map((x) => t(x)).join(t({ en: ", ", fr: ", ", ar: "، ", da: "، " }))}</dd></div>}
        </dl>
        <p className="hp-prof-links">
          <Link className="hp-link" href={`${BASE}/start?to=${l.id}&area=${areas[0].id}`}>{t(writeTo(l.first))}</Link>
          {full && <Link className="hp-link" href={`${BASE}/attorneys/${l.slug}`}>{t({ en: "Full profile →", fr: "Profil complet →", ar: "الملف الكامل ←", da: "البروفايل كامل ←" })}</Link>}
          <a href="tel:+16175550136">{t(extLine(PHONE, l.ext))}</a>
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ shared blocks */

/** Hours, the nearest stop, how to arrive and how to reach us. */
export function OfficeFacts() {
  const { t } = useI18n();
  return (
    <dl className="hp-office-facts">
      <div><dt>{t({ en: "Hours", fr: "Horaires", ar: "المواعيد", da: "الأوقات" })}</dt><dd>{OFFICE.hours.map(([d, h]) => <span key={d.en}><b>{t(d)}</b> {t(h)}</span>)}</dd></div>
      <div><dt>{t({ en: "Nearest stop", fr: "Arrêt le plus proche", ar: "أقرب محطة", da: "أقرب محطة" })}</dt><dd><span className="hp-office-t"><TMark /><b>{OFFICE.stop}</b></span><span>{t(OFFICE.lines)}. {t({ en: `${OFFICE.walk} minutes on foot.`, fr: `${OFFICE.walk} minutes à pied.`, ar: `${OFFICE.walk} دقائق سيرًا على الأقدام.`, da: `${OFFICE.walk} دقايق على رجليك.` })}</span></dd></div>
      <div><dt>{t({ en: "Arriving", fr: "Sur place", ar: "عند الوصول", da: "ملي توصل" })}</dt><dd><span>{t(OFFICE.floor)}</span><span>{t(OFFICE.parking)}</span></dd></div>
      <div><dt>{t({ en: "Reach us", fr: "Nous joindre", ar: "تواصل معنا", da: "تواصل معانا" })}</dt><dd><span><a href="tel:+16175550136" dir="ltr">{PHONE}</a></span><span><a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a></span></dd></div>
    </dl>
  );
}

/** The quiet closing band. On the home page it jumps to the triage; elsewhere it links back to it. */
export function CloseBand({ home }: { home?: boolean }) {
  const { t } = useI18n();
  return (
    <section className="hp-close" aria-labelledby="close-h">
      <p className="hp-close-mark" aria-hidden="true">§</p>
      <h2 id="close-h">{t({
        en: <>Not sure you need a lawyer?<br /><span>Ask. Sometimes the answer is no.</span></>,
        fr: <>Pas sûr d’avoir besoin d’un avocat ?<br /><span>Demandez. Parfois, la réponse est non.</span></>,
        ar: <>لست متأكدًا من حاجتك إلى محامٍ؟<br /><span>اسأل. أحيانًا يكون الجواب لا.</span></>,
        da: <>ما متأكدش واش محتاج محامي؟<br /><span>سول. شي مرات الجواب كيكون لا.</span></>,
      })}</h2>
      <p>{t({
        en: "Pick your situation and read our plain answer, or describe it in your own words. If you do not need us we say so, and often point you to someone who can help.",
        fr: "Choisissez votre situation et lisez notre réponse franche, ou décrivez-la avec vos mots. Si vous n’avez pas besoin de nous, nous vous le disons, et vous orientons souvent vers quelqu’un qui peut vous aider.",
        ar: "اختر وضعك واقرأ جوابنا الصريح، أو صِفه بكلماتك. وإن لم تكن بحاجة إلينا قلنا لك ذلك، وغالبًا ما نرشدك إلى من يستطيع المساعدة.",
        da: "ختار الحالة ديالك وقرا الجواب ديالنا بالواضح، ولا شرحها بالكلام ديالك. إلا ما محتاجناش كنقولوها ليك، وبزاف ديال المرات كنوجهوك لشي حد يقدر يعاونك.",
      })}</p>
      <div className="hp-cta">
        {home ? <a className="hp-btn hp-btn-lg" href="#triage">{t(L.needLawyer)}</a> : <Link className="hp-btn hp-btn-lg" href={`${BASE}/#triage`}>{t(L.needLawyer)}</Link>}
        <Link className="hp-btn hp-btn-lg hp-btn-ghost" href={`${BASE}/start`}>{t(L.describe)}</Link>
      </div>
    </section>
  );
}
