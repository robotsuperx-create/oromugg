"use client";
import { useState } from "react";
import { SmartForm } from "@/kit/forms";
import Link, { useI18n } from "@/kit/i18n/client";
import { ltr } from "@/kit/i18n/core";
import { useToast } from "@/kit/Toast";
import { useBag, useFit } from "./store";
import { BASE, EU_SIZES, LAYERS, modelById } from "./data";
import { Photo } from "./media";
import { useStep } from "./Motion";

/** Buying the Pulse: one colour, so only a size to choose. Opens on the size finder's answer if there is one. */
export function PulseBuy() {
  const { t, money } = useI18n();
  const { add } = useBag();
  const [fit] = useFit();
  const [size, setSize] = useState("");
  const [err, setErr] = useState(false);
  const { show, node } = useToast();
  const pulse = modelById("pulse")!;
  const chosen = size || fit?.sizes.pulse || "";
  const buy = () => {
    if (!chosen) { setErr(true); document.getElementById("pulse-size")?.focus(); return; }
    add({ model: "pulse", size: chosen, price: pulse.price });
    show(t({ en: `Pulse, EU ${chosen}, added to your bag`, fr: `Pulse, EU ${chosen}, ajoutée au panier`, ar: `أُضيف Pulse بمقاس EU ${chosen} إلى حقيبتك`, da: `تزاد Pulse، القياس EU ${chosen}، للصاك ديالك` }));
  };
  return (
    <div className="ns-buy">
      <div className="ns-buy-row">
        <label htmlFor="pulse-size">{t({ en: "EU size", fr: "Taille EU", ar: "المقاس الأوروبي", da: "القياس الأوروبي" })}</label>
        <select id="pulse-size" value={chosen} aria-invalid={err || undefined} aria-describedby={err ? "pulse-size-err" : undefined} onChange={(e) => { setSize(e.target.value); setErr(false); }}>
          <option value="">—</option>
          {EU_SIZES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <button type="button" className="ns-btn ns-btn-hot" onClick={buy}>{t({ en: "Add to bag", fr: "Ajouter au panier", ar: "أضف إلى الحقيبة", da: "زيد للصاك" })} <span dir="ltr">{money(pulse.price, "USD", { maximumFractionDigits: 0 })}</span></button>
      </div>
      {err && <p className="ns-err" id="pulse-size-err">{t({ en: "Choose a size first, or find yours in a minute.", fr: "Choisissez d’abord une taille, ou trouvez la vôtre en une minute.", ar: "اختر مقاسًا أولًا، أو اعثر على مقاسك في دقيقة.", da: "ختار القياس اللول، ولا لقا ديالك ف دقيقة." })} <Link href={`${BASE}/fit`}>{t({ en: "Size finder", fr: "Trouver sa taille", ar: "اعثر على مقاسك", da: "لقا القياس ديالك" })}</Link></p>}
      {fit?.sizes.pulse && !size && <p className="ns-note">{t({ en: `Your size finder answer: EU ${fit.sizes.pulse}.`, fr: `Votre taille trouvée : EU ${fit.sizes.pulse}.`, ar: `مقاسك حسب أداة المقاس: EU ${fit.sizes.pulse}.`, da: `القياس اللي لقيتي: EU ${fit.sizes.pulse}.` })}</p>}
      {node}
    </div>
  );
}

/**
 * Inside the Halo: the exploded photograph stays on screen while the five layers scroll past.
 * Beside it, a stack drawn to scale (millimetres at the heel) lights the layer you are reading.
 */
export function Anatomy() {
  const { t, num } = useI18n();
  const { ref, step } = useStep(LAYERS.length);
  const total = LAYERS.reduce((s, l) => s + l.mm, 0);
  return (
    <section ref={ref} className="cn-story ns-anatomy" id="anatomy" aria-labelledby="anatomy-title">
      <div className="cn-story-stage ns-anatomy-stage">
        <Photo id="s06" alt={t({ en: "The Halo taken apart into its five layers, floating one above the other", fr: "La Halo démontée en cinq couches, suspendues l’une au-dessus de l’autre", ar: "حذاء Halo مفكّكًا إلى طبقاته الخمس، معلّقة واحدة فوق الأخرى", da: "Halo مفكّكة لخمسة د الطبقات، معلّقين وحدة فوق وحدة" })} sizes="100vw" />
        <div className="ns-stack" aria-hidden="true">
          {LAYERS.map((l, i) => (
            <span key={l.name.en} data-on={i === step || undefined} style={{ flexGrow: l.mm, ["--c" as string]: l.color }}>
              <b dir="ltr">{num(l.mm)} mm</b>
            </span>
          ))}
          <i dir="ltr">{num(total)} mm</i>
        </div>
      </div>
      <div className="cn-story-steps ns-anatomy-steps">
        <header className="ns-anatomy-head">
          <h2 id="anatomy-title">{t({ en: "Five layers. Thirty-nine millimetres.", fr: "Cinq couches. Trente-neuf millimètres.", ar: "خمس طبقات. تسعة وثلاثون ملّيمترًا.", da: "خمسة د الطبقات. تسعة وتلاتين مليمتر." })}</h2>
          <p>{t({ en: "Everything between your heel and the road, from the top down.", fr: "Tout ce qui sépare votre talon de la route, de haut en bas.", ar: "كل ما بين كعبك والطريق، من الأعلى إلى الأسفل.", da: "كلشي اللي بين الكعب ديالك والطريق، من الفوق للتحت." })}</p>
        </header>
        <ol className="ns-layers">
          {LAYERS.map((l, i) => (
            <li key={l.name.en} className="cn-story-step" data-i={i}>
              <div className="ns-layer" data-now={i === step || undefined}>
                <p className="ns-layer-n"><span dir="ltr">{num(i + 1)}/{num(LAYERS.length)}</span><span dir="ltr">{num(l.mm)} mm</span></p>
                <h3>{t(l.name)}</h3>
                <p>{t(l.text)}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Writing to the hall: a question about sizing, an order, a return or a repair. */
export function HelpForm() {
  const { t } = useI18n();
  const topics = [
    t({ en: "Sizing", fr: "Taille", ar: "المقاس", da: "القياس" }),
    t({ en: "An order", fr: "Une commande", ar: "طلب", da: "كوموند" }),
    t({ en: "A return", fr: "Un retour", ar: "إرجاع", da: "ترجيع" }),
    t({ en: "A resole or repair", fr: "Un ressemelage ou une réparation", ar: "تغيير نعل أو إصلاح", da: "تبديل السميلة ولا إصلاح" }),
    t({ en: "Something else", fr: "Autre chose", ar: "شيء آخر", da: "حاجة أخرى" }),
  ];
  return (
    <SmartForm
      site="novastep-help"
      submitLabel={t({ en: "Send to the hall", fr: "Envoyer à l’atelier", ar: "أرسل إلى القاعة", da: "صيفط للهال" })}
      fields={[
        { name: "name", label: t({ en: "Your name", fr: "Votre nom", ar: "اسمك", da: "السمية ديالك" }), required: true, autoComplete: "name", half: true },
        { name: "email", label: t({ en: "Email", fr: "E-mail", ar: "البريد الإلكتروني", da: "الإيميل" }), type: "email", required: true, autoComplete: "email", half: true },
        { name: "topic", label: t({ en: "About", fr: "Sujet", ar: "الموضوع", da: "على شنو" }), type: "select", required: true, options: topics },
        { name: "order", label: t({ en: "Order reference, if you have one", fr: "Référence de commande, si vous en avez une", ar: "مرجع الطلب إن وُجد", da: "المرجع ديال الكوموند إلا كان" }) },
        { name: "message", label: t({ en: "Message", fr: "Message", ar: "الرسالة", da: "الرسالة" }), type: "textarea", required: true },
      ]}
      success={(_, v) => (
        <>
          <h3>{t({ en: "Sent. A person in the hall reads it.", fr: "Envoyé. Une personne de l’atelier le lit.", ar: "أُرسلت. سيقرؤها شخص في القاعة.", da: "تصيفطات. شي واحد فالهال غادي يقراها." })}</h3>
          <p>{t({ en: `We answer ${v.email} within one working day.`, fr: `Nous répondons à ${v.email} sous un jour ouvré.`, ar: `نردّ على ${ltr(v.email)} خلال يوم عمل واحد.`, da: `كنجاوبو على ${ltr(v.email)} ف نهار ديال الخدمة.` })}</p>
        </>
      )}
    />
  );
}
