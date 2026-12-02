"use client";
import { useState } from "react";
import { ltr, type Tx } from "@/kit/i18n/core";
import { useDemoStore, uid } from "@/kit/useDemoStore";
import { ROOMS } from "./data";
import { useFmt, useToday } from "./ui";

type Gift = { id: string; amount: number; label: string; design: string; to: string; toEmail: string; from: string; fromEmail: string; message: string; send: string };
const AMOUNTS = [150, 300, 500];
const DESIGNS: { id: string; name: Tx }[] = [
  { id: "forest", name: { en: "Forest", fr: "Forêt", ar: "الغابة", da: "الغابة" } },
  { id: "linen", name: { en: "Linen", fr: "Lin", ar: "الكتان", da: "الكتان" } },
  { id: "ember", name: { en: "Ember", fr: "Braise", ar: "الجمر", da: "الجمر" } },
];
const NIGHTS = ROOMS.filter((r) => r.id !== "porch").map((r) => ({ id: r.id, label: { en: `A night in ${r.name} for two`, fr: `Une nuit en ${r.name} pour deux`, ar: `ليلة في ${r.name} لشخصين`, da: `ليلة ف ${r.name} لجوج` } as Tx, amount: r.rate }));

const ERR = {
  amount: { en: "Choose an amount between $50 and $2,000.", fr: "Choisissez un montant entre 50 $ et 2 000 $.", ar: `اختر مبلغًا بين ${ltr("$50")} و${ltr("$2,000")}.`, da: `ختار مبلغ بين ${ltr("$50")} و${ltr("$2,000")}.` },
  to: { en: "Who is it for?", fr: "Pour qui est-ce ?", ar: "لمن الهدية؟", da: "لمن الكادو؟" },
  toEmail: { en: "Enter their email, like name@example.com.", fr: "Saisissez son e-mail, par exemple nom@exemple.com.", ar: `أدخل بريده الإلكتروني، مثل ${ltr("name@example.com")}.`, da: `دخّل الإيميل ديالو، بحال ${ltr("name@example.com")}.` },
  from: { en: "Add your name.", fr: "Indiquez votre nom.", ar: "أضف اسمك.", da: "زيد السمية ديالك." },
  fromEmail: { en: "Enter your email for the receipt.", fr: "Saisissez votre e-mail pour le reçu.", ar: "أدخل بريدك الإلكتروني لإرسال الإيصال.", da: "دخّل الإيميل ديالك باش يوصلك التوصيل." },
} satisfies Record<string, Tx>;
type ErrKey = keyof typeof ERR;

export function GiftCardBuilder() {
  const { t, usd, d: fd } = useFmt();
  const today = useToday();
  const [, setGifts] = useDemoStore<Gift[]>("ah-gifts", []);
  const [kind, setKind] = useState<"amount" | "night">("amount");
  const [amount, setAmount] = useState(300);
  const [custom, setCustom] = useState("");
  const [night, setNight] = useState(NIGHTS[0].id);
  const [design, setDesign] = useState("forest");
  const [f, setF] = useState({ to: "", toEmail: "", from: "", fromEmail: "", message: "", send: "" });
  const [errs, setErrs] = useState<Partial<Record<ErrKey, boolean>>>({});
  const [done, setDone] = useState<Gift | null>(null);

  const n = NIGHTS.find((x) => x.id === night)!;
  const value = kind === "night" ? n.amount : custom ? Number(custom) : amount;
  const label = kind === "night" ? t(n.label) : t({ en: `${usd(value || 0)} to spend at the house`, fr: `${usd(value || 0)} à dépenser à la maison`, ar: `${usd(value || 0)} للإنفاق في البيت`, da: `${usd(value || 0)} تصرفهم ف الدار` });
  const send = f.send || today || "";

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const x: Partial<Record<ErrKey, boolean>> = {};
    if (kind === "amount" && (!value || value < 50 || value > 2000)) x.amount = true;
    if (!f.to.trim()) x.to = true;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.toEmail)) x.toEmail = true;
    if (!f.from.trim()) x.from = true;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.fromEmail)) x.fromEmail = true;
    setErrs(x);
    if (Object.keys(x).length) { document.getElementById(`gc-${Object.keys(x)[0]}`)?.focus(); return; }
    const g: Gift = { id: uid().toUpperCase(), amount: value, label, design, ...f, send };
    setGifts((l) => [g, ...l]);
    setDone(g);
  }

  const card = (
    <div className="ah-gift" data-design={design} aria-hidden="true">
      <span className="ah-gift-logo" dir="ltr">The Alder House</span>
      <span className="ah-gift-value">{kind === "night" ? t(n.label) : usd(value || 0)}</span>
      <span className="ah-gift-to">{t({ en: "For", fr: "Pour", ar: "إلى", da: "ل" })} {f.to || t({ en: "someone lovely", fr: "quelqu’un de cher", ar: "شخص عزيز", da: "شي حد عزيز" })}{f.from ? t({ en: `, from ${f.from}`, fr: `, de la part de ${f.from}`, ar: `، من ${f.from}`, da: `، من عند ${f.from}` }) : ""}</span>
      {f.message && <span className="ah-gift-msg">“{f.message}”</span>}
    </div>
  );

  if (done) {
    const sendOn = done.send ? fd(done.send, { weekday: "long", month: "long", day: "numeric" }) : t({ en: "the day you chose", fr: "le jour choisi", ar: "اليوم الذي اخترته", da: "النهار اللي ختاريتي" });
    const mail = <bdi dir="ltr">{done.fromEmail}</bdi>;
    return (
      <section className="ah-section ah-gift-done" role="status">
        {card}
        <div>
          <p className="ah-eyebrow">{t({ en: "Request", fr: "Demande", ar: "الطلب", da: "الطلب" })} <bdi dir="ltr">{done.id}</bdi></p>
          <h2 className="ah-h2">{t({ en: `Almost done, ${done.from.split(" ")[0]}.`, fr: `C’est presque fini, ${done.from.split(" ")[0]}.`, ar: `أوشكنا على الانتهاء يا ${done.from.split(" ")[0]}.`, da: `قربنا نساليو، ${done.from.split(" ")[0]}.` })}</h2>
          <p>{t({
            en: <>We&apos;ve emailed {mail} a secure link to pay {usd(done.amount)} by card. As soon as it&apos;s paid, the gift card goes to {done.to} on {sendOn}.</>,
            fr: <>Nous avons envoyé à {mail} un lien sécurisé pour payer {usd(done.amount)} par carte. Dès le paiement reçu, la carte cadeau part vers {done.to} le {sendOn}.</>,
            ar: <>أرسلنا إلى {mail} رابطًا آمنًا لدفع {usd(done.amount)} بالبطاقة. وبمجرد الدفع، تُرسل بطاقة الهدية إلى {done.to} يوم {sendOn}.</>,
            da: <>صيفطنا ل {mail} رابط آمن باش تخلص {usd(done.amount)} بالكارط. غير تخلص، الكارط ديال الكادو غادي تمشي ل {done.to} نهار {sendOn}.</>,
          })}</p>
          <button type="button" className="ah-btn ah-btn-ghost" onClick={() => { setDone(null); setF({ to: "", toEmail: "", from: "", fromEmail: "", message: "", send: "" }); }}>{t({ en: "Create another gift card", fr: "Créer une autre carte cadeau", ar: "أنشئ بطاقة هدية أخرى", da: "دير كارط كادو أخرى" })}</button>
        </div>
      </section>
    );
  }

  const fields: [ErrKey, Tx, "text" | "email", string][] = [
    ["to", { en: "Their name", fr: "Son nom", ar: "اسمه", da: "السمية ديالو" }, "text", "off"],
    ["toEmail", { en: "Their email", fr: "Son e-mail", ar: "بريده الإلكتروني", da: "الإيميل ديالو" }, "email", "off"],
    ["from", { en: "Your name", fr: "Votre nom", ar: "اسمك", da: "السمية ديالك" }, "text", "name"],
    ["fromEmail", { en: "Your email", fr: "Votre e-mail", ar: "بريدك الإلكتروني", da: "الإيميل ديالك" }, "email", "email"],
  ];

  return (
    <section className="ah-section ah-giftbuilder">
      <form onSubmit={submit} noValidate>
        <fieldset>
          <legend>{t({ en: "1. Choose the gift", fr: "1. Choisissez le cadeau", ar: "1. اختر الهدية", da: "1. ختار الكادو" })}</legend>
          <div className="ah-chips" role="radiogroup" aria-label={t({ en: "Gift type", fr: "Type de cadeau", ar: "نوع الهدية", da: "نوع الكادو" })}>
            <button type="button" role="radio" aria-checked={kind === "amount"} onClick={() => setKind("amount")}>{t({ en: "An amount", fr: "Un montant", ar: "مبلغ", da: "مبلغ" })}</button>
            <button type="button" role="radio" aria-checked={kind === "night"} onClick={() => setKind("night")}>{t({ en: "A night in a room", fr: "Une nuit dans une chambre", ar: "ليلة في غرفة", da: "ليلة ف بيت" })}</button>
          </div>
          {kind === "amount" ? (
            <>
              <div className="ah-chips" role="radiogroup" aria-label={t({ en: "Amount", fr: "Montant", ar: "المبلغ", da: "المبلغ" })}>
                {AMOUNTS.map((a) => <button type="button" role="radio" key={a} aria-checked={!custom && amount === a} onClick={() => { setAmount(a); setCustom(""); }}>{usd(a)}</button>)}
              </div>
              <div className="ah-field"><label htmlFor="gc-amount">{t({ en: "Or another amount", fr: "Ou un autre montant", ar: "أو مبلغ آخر", da: "ولا شي مبلغ آخر" })}</label><input id="gc-amount" dir="ltr" inputMode="numeric" value={custom} onChange={(e) => setCustom(e.target.value.replace(/\D/g, "").slice(0, 4))} placeholder="$50 – $2,000" aria-invalid={!!errs.amount} /></div>
              {errs.amount && <p className="ah-err">{t(ERR.amount)}</p>}
            </>
          ) : (
            <div className="ah-chips ah-chips-col" role="radiogroup" aria-label={t({ en: "Room", fr: "Chambre", ar: "الغرفة", da: "البيت" })}>
              {NIGHTS.map((x) => <button type="button" role="radio" key={x.id} aria-checked={night === x.id} onClick={() => setNight(x.id)}>{t(x.label)}<small>{t({ en: `${usd(x.amount)}, breakfast included`, fr: `${usd(x.amount)}, petit-déjeuner compris`, ar: `${usd(x.amount)}، مع الفطور`, da: `${usd(x.amount)}، والفطور داخل` })}</small></button>)}
            </div>
          )}
        </fieldset>
        <fieldset>
          <legend>{t({ en: "2. Pick a design", fr: "2. Choisissez un motif", ar: "2. اختر تصميمًا", da: "2. ختار التصميم" })}</legend>
          <div className="ah-chips" role="radiogroup" aria-label={t({ en: "Design", fr: "Motif", ar: "التصميم", da: "التصميم" })}>{DESIGNS.map((d) => <button type="button" role="radio" key={d.id} aria-checked={design === d.id} onClick={() => setDesign(d.id)}><i className="ah-swatch" data-design={d.id} />{t(d.name)}</button>)}</div>
        </fieldset>
        <fieldset>
          <legend>{t({ en: "3. Who's it for?", fr: "3. Pour qui ?", ar: "3. لمن الهدية؟", da: "3. لمن الكادو؟" })}</legend>
          <div className="ah-form-grid">
            {fields.map(([k, l, type, ac]) => (
              <div className="ah-field" key={k}>
                <label htmlFor={`gc-${k}`}>{t(l)}</label>
                <input id={`gc-${k}`} type={type} autoComplete={ac} value={f[k as keyof typeof f]} onChange={(e) => setF({ ...f, [k]: e.target.value })} aria-invalid={!!errs[k]} aria-describedby={errs[k] ? `gc-${k}-err` : undefined} />
                {errs[k] && <p className="ah-err" id={`gc-${k}-err`}>{t(ERR[k])}</p>}
              </div>
            ))}
            <div className="ah-field" data-wide>
              <label htmlFor="gc-message">{t({ en: "Message", fr: "Message", ar: "الرسالة", da: "الميساج" })} <small>({t({ en: `${200 - f.message.length} characters left`, fr: `${200 - f.message.length} caractères restants`, ar: `بقي ${200 - f.message.length} حرفًا`, da: `باقي ${200 - f.message.length} حرف` })})</small></label>
              <textarea id="gc-message" rows={3} maxLength={200} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} placeholder={t({ en: "Happy birthday! Go and sit by a fire for a while.", fr: "Joyeux anniversaire ! Va t’asseoir un moment au coin du feu.", ar: "عيد ميلاد سعيد! اذهب واجلس قرب النار قليلًا.", da: "عيد ميلاد سعيد! سير جلس شوية حدا العافية." })} />
            </div>
            <div className="ah-field">
              <label htmlFor="gc-send">{t({ en: "Send it on", fr: "L’envoyer le", ar: "أرسلها يوم", da: "صيفطها نهار" })}</label>
              <input id="gc-send" type="date" min={today ?? undefined} value={send} onChange={(e) => setF({ ...f, send: e.target.value })} />
            </div>
          </div>
        </fieldset>
        <button className="ah-btn ah-btn-lg" type="submit">{t({ en: "Continue to payment", fr: "Continuer vers le paiement", ar: "تابع إلى الدفع", da: "كمّل للخلاص" })} · {usd(value || 0)}</button>
        <p className="ah-muted ah-small">{t({ en: "We email you a secure payment link. Gift cards are valid for three years and can be used for anything at the house.", fr: "Nous vous envoyons un lien de paiement sécurisé. Les cartes cadeaux sont valables trois ans et utilisables pour tout à la maison.", ar: "نرسل إليك رابط دفع آمنًا بالبريد الإلكتروني. بطاقات الهدايا صالحة ثلاث سنوات ويمكن استخدامها لأي شيء في البيت.", da: "كنصيفطو ليك رابط آمن للخلاص ف الإيميل. الكارطات ديال الكادو صالحين تلت سنين وتقدر تخدم بيهم ف أي حاجة ف الدار." })}</p>
      </form>
      <aside className="ah-gift-preview">
        <p className="ah-label">{t({ en: "Preview", fr: "Aperçu", ar: "معاينة", da: "معاينة" })}</p>
        {card}
        <p className="ah-muted ah-small">{label}. {send ? t({ en: `Arrives by email on ${fd(send)}.`, fr: `Arrive par e-mail le ${fd(send)}.`, ar: `تصل بالبريد الإلكتروني يوم ${fd(send)}.`, da: `كتوصل ف الإيميل نهار ${fd(send)}.` }) : t({ en: "Arrives by email.", fr: "Arrive par e-mail.", ar: "تصل بالبريد الإلكتروني.", da: "كتوصل ف الإيميل." })}</p>
      </aside>
    </section>
  );
}
