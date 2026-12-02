"use client";
import { Button, Field, Section, Skeleton, useI18n, useToast } from "@orom/saas-kit";
import { useEffect, useState } from "react";
import { meterPos } from "@/lib/Confidence";
import { AUTH_COPY, C } from "@/lib/copy";
import { canManage, db, markDone, useWorkspace, type Workspace } from "@/lib/data";
import { IconFile } from "@/lib/icons";
import { ARTICLE_TITLES } from "@/app/landing/copy";

const COLORS = ["#5b5bf7", "#0b6e69", "#2b59c3", "#7a3db8", "#c2410c", "#1f2937"];
const S = {
  onlyAdmin: { en: "Only the owner or an admin can change these settings.", fr: "Seuls le propriétaire ou un admin peuvent modifier ces paramètres.", ar: "يمكن للمالك أو المسؤول فقط تغيير هذه الإعدادات.", da: "غير مول المساحة ولا الأدمين اللي يقدرو يبدّلو هاد الإعدادات." },
  identity: { en: "Identity", fr: "Identité", ar: "الهوية", da: "الهوية" },
  identityD: { en: "The names and colors customers see in the chat window.", fr: "Les noms et couleurs que vos clients voient dans la fenêtre de chat.", ar: "الأسماء والألوان التي يراها العملاء في نافذة الدردشة.", da: "السميات والألوان اللي كيشوفو الكليان فالفنيترة ديال الشات." },
  botName: { en: "Assistant name", fr: "Nom de l’assistant", ar: "اسم المساعد", da: "سمية المساعد" },
  greeting: { en: "Greeting", fr: "Message d’accueil", ar: "رسالة الترحيب", da: "الترحيب" },
  greetingH: { en: "The first message customers see when they open the chat.", fr: "Le premier message que voient vos clients en ouvrant le chat.", ar: "أول رسالة يراها العملاء عند فتح الدردشة.", da: "أول ميساج كيشوفوه الكليان ملي كيحلّو الشات." },
  color: { en: "Chat color", fr: "Couleur du chat", ar: "لون الدردشة", da: "اللون ديال الشات" },
  how: { en: "How it answers", fr: "Sa façon de répondre", ar: "طريقة الإجابة", da: "كيفاش كيجاوب" },
  howD: { en: "The assistant only answers from your help articles. These settings decide its voice and when it steps aside.", fr: "L’assistant ne répond qu’à partir de vos articles d’aide. Ces réglages définissent son ton et le moment où il passe la main.", ar: "لا يجيب المساعد إلا من مقالات المساعدة لديك. تحدد هذه الإعدادات أسلوبه ومتى يتنحّى.", da: "المساعد ما كيجاوب غير من المقالات ديال المساعدة ديالك. هاد الإعدادات كيحددو الطريقة ديال الهضرة ديالو وإمتى يبعّد." },
  tone: { en: "Tone", fr: "Ton", ar: "النبرة", da: "الطريقة ديال الهضرة" },
  friendly: { en: "Friendly", fr: "Chaleureux", ar: "ودود", da: "ضريف" },
  concise: { en: "Concise", fr: "Concis", ar: "موجز", da: "مختاصر" },
  formal: { en: "Formal", fr: "Formel", ar: "رسمي", da: "رسمي" },
  handoff: { en: "Hand off below {p} match", fr: "Passer la main sous {p} de correspondance", ar: "التحويل تحت تطابق {p}", da: "دوّز للفريق تحت {p} ديال التطابق" },
  handoffH: { en: "Higher means the assistant answers less often but is right more often. Between 78% and 84% works well for most stores.", fr: "Plus haut, l’assistant répond moins souvent mais se trompe moins. Entre 78 % et 84 %, cela convient à la plupart des boutiques.", ar: "كلما ارتفع، أجاب المساعد أقل لكنه يصيب أكثر. بين 78% و84% مناسب لمعظم المتاجر.", da: "كل ما طلع، المساعد كيجاوب قلّ ولكن كيصيب كثر. بين 78% و 84% مزيان لأغلب الحوانت." },
  more: { en: "Answers more", fr: "Répond plus", ar: "يجيب أكثر", da: "كيجاوب كثر" },
  less: { en: "Hands off more", fr: "Transmet plus", ar: "يحوّل أكثر", da: "كيدوّز كثر" },
  preview: { en: "Live preview", fr: "Aperçu en direct", ar: "معاينة مباشرة", da: "معاينة مباشرة" },
  previewNote: { en: "An example of the selected tone. Real answers come from your articles.", fr: "Un exemple du ton choisi. Les vraies réponses viennent de vos articles.", ar: "مثال على النبرة المختارة. الإجابات الحقيقية تأتي من مقالاتك.", da: "مثال على الطريقة اللي ختاريتي. الأجوبة الحقيقية كتجي من المقالات ديالك." },
  ask: { en: "Do you ship to Canada?", fr: "Livrez-vous au Canada ?", ar: "هل تشحنون إلى كندا؟", da: "واش كتوصّلو لكندا؟" },
  typeQ: { en: "Type your question", fr: "Écrivez votre question", ar: "اكتب سؤالك", da: "كتب السؤال ديالك" },
  discard: { en: "Discard changes", fr: "Annuler les modifications", ar: "تجاهل التغييرات", da: "لغي التبديلات" },
  save: { en: "Save settings", fr: "Enregistrer", ar: "حفظ الإعدادات", da: "سجّل الإعدادات" },
  saved: { en: "Settings saved", fr: "Paramètres enregistrés", ar: "تم حفظ الإعدادات", da: "الإعدادات تسجّلو" },
  failed: { en: "Settings were not saved. Try again.", fr: "Les paramètres n’ont pas été enregistrés. Réessayez.", ar: "لم تُحفظ الإعدادات. حاول مجددًا.", da: "الإعدادات ما تسجّلوش. عاود جرّب." },
};
const TONE_SAMPLE: Record<Workspace["tone"], { en: string; fr: string; ar: string; da: string }> = {
  friendly: { en: "Yes, we do! Delivery to Canada takes 3 to 6 business days, and shipping is free on every e-bike.", fr: "Oui, bien sûr ! La livraison au Canada prend 3 à 6 jours ouvrés, et elle est gratuite pour tous les vélos électriques.", ar: "نعم بالتأكيد! يستغرق التوصيل إلى كندا من 3 إلى 6 أيام عمل، والشحن مجاني لكل الدراجات الكهربائية.", da: "إيه أكيد! التوصيل لكندا كياخد من 3 حتى ل 6 أيام ديال الخدمة، وفابور على كاع البيكالات الكهربائية." },
  concise: { en: "Yes. Canada: 3 to 6 business days. Shipping is free on e-bikes.", fr: "Oui. Canada : 3 à 6 jours ouvrés. Livraison gratuite pour les vélos.", ar: "نعم. كندا: من 3 إلى 6 أيام عمل. الشحن مجاني للدراجات.", da: "إيه. كندا: من 3 ل 6 أيام. التوصيل فابور للبيكالات." },
  formal: { en: "Yes, we ship to Canada. Delivery takes 3 to 6 business days, and standard shipping is complimentary on all e-bikes.", fr: "Oui, nous livrons au Canada. La livraison prend 3 à 6 jours ouvrés et l’expédition standard est offerte pour tous les vélos électriques.", ar: "نعم، نشحن إلى كندا. يستغرق التوصيل من 3 إلى 6 أيام عمل، والشحن العادي مجاني لجميع الدراجات الكهربائية.", da: "إيه، كنوصّلو لكندا. التوصيل كياخد من 3 حتى ل 6 أيام ديال الخدمة، والتوصيل العادي بلا خلاص على كاع البيكالات الكهربائية." },
};

export default function AssistantSettings() {
  const { ws, refreshWs, role } = useWorkspace();
  const { tx, num } = useI18n();
  const admin = canManage(role);
  const toast = useToast();
  const [form, setForm] = useState<Workspace | null>(null);
  const [saving, setSaving] = useState(false);
  useEffect(() => { if (ws) setForm(ws); }, [ws]);

  const dirty = admin && !!form && !!ws && JSON.stringify(form) !== JSON.stringify(ws);
  const set = <K extends keyof Workspace>(k: K, v: Workspace[K]) => setForm((f) => (f ? { ...f, [k]: v } : f));

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!form) return;
    setSaving(true);
    const { error } = await db().from("sp_workspaces").update({
      name: form.name.trim() || ws!.name, bot_name: form.bot_name.trim() || ws!.bot_name, greeting: form.greeting.trim(),
      tone: form.tone, brand_color: form.brand_color, handoff_threshold: form.handoff_threshold,
    }).eq("id", form.id);
    setSaving(false);
    if (error) return toast(S.failed, "bad");
    await refreshWs();
    markDone("settings");
    toast(S.saved, "good");
  }

  if (!form) return <Skeleton h={420} />;

  const pct = Math.round(form.handoff_threshold * 100);
  return (
    <form className="as" onSubmit={save}>
      <fieldset className="as-main" disabled={!admin}>
        {!admin && <p className="k-warn-line">{tx(S.onlyAdmin)}</p>}
        <Section title={S.identity} description={tx(S.identityD)}>
          <div className="settings-grid">
            <Field label={AUTH_COPY.workspaceLabel}><input className="k-input" value={form.name} maxLength={80} dir="auto" onChange={(e) => set("name", e.target.value)} /></Field>
            <Field label={S.botName}><input className="k-input" value={form.bot_name} maxLength={40} dir="auto" onChange={(e) => set("bot_name", e.target.value)} /></Field>
          </div>
          <Field label={S.greeting} hint={tx(S.greetingH)}>
            <textarea className="k-textarea" rows={2} style={{ minHeight: 64 }} value={form.greeting} maxLength={240} dir="auto" onChange={(e) => set("greeting", e.target.value)} />
          </Field>
          <fieldset className="swatches">
            <legend className="k-field-label">{tx(S.color)}</legend>
            {COLORS.map((c) => (
              <label key={c} className="swatch" style={{ background: c }}>
                <input type="radio" name="color" value={c} checked={form.brand_color === c} onChange={() => set("brand_color", c)} />
                <span className="sr-only">{c}</span>
              </label>
            ))}
          </fieldset>
        </Section>

        <Section title={S.how} description={tx(S.howD)}>
          <fieldset className="seg">
            <legend className="k-field-label">{tx(S.tone)}</legend>
            {(["friendly", "concise", "formal"] as const).map((t) => (
              <label key={t} className="seg-opt">
                <input type="radio" name="tone" checked={form.tone === t} onChange={() => set("tone", t)} />
                <span>{tx(S[t])}</span>
              </label>
            ))}
          </fieldset>
          <Field label={tx(S.handoff, { p: num(form.handoff_threshold, { style: "percent", maximumFractionDigits: 0 }) })} hint={tx(S.handoffH)}>
            <input type="range" className="range" min={0.7} max={0.92} step={0.01} value={form.handoff_threshold} onChange={(e) => set("handoff_threshold", Number(e.target.value))}
              style={{ ["--p" as string]: `${((form.handoff_threshold - 0.7) / 0.22) * 100}%` }} />
          </Field>
          <div className="range-scale" aria-hidden><span>{tx(S.more)}</span><span>{tx(S.less)}</span></div>
        </Section>
      </fieldset>

      <aside className="as-preview" aria-label={tx(S.preview)}>
        <p className="as-label">{tx(S.preview)}</p>
        <div className="pg-widget as-widget" style={{ ["--brand" as string]: form.brand_color }}>
          <header className="pg-widget-head">
            <span className="pg-logo" aria-hidden>{(form.name || "S").slice(0, 2).toUpperCase()}</span>
            <div>
              <strong>{form.bot_name || tx(C.assistantFallback)}</strong>
              <span>{tx(C.support, { name: form.name })}</span>
            </div>
          </header>
          <div className="pg-msgs">
            <div className="pg-bubble pg-bot" dir="auto">{form.greeting || tx(C.hiHelp)}</div>
            <div className="pg-bubble pg-me">{tx(S.ask)}</div>
            <div className="pg-bubble pg-bot">{tx(TONE_SAMPLE[form.tone])}<span className="pg-cite"><IconFile size={12} />{tx(ARTICLE_TITLES.ship)}<b dir="ltr">{num(91)}%</b></span></div>
          </div>
          <div className="pg-input as-input" aria-hidden><span>{tx(S.typeQ)}</span></div>
        </div>
        <div className="as-meter" aria-hidden>
          <span className="as-meter-track"><span style={{ insetInlineStart: `${meterPos(form.handoff_threshold)}%` }} /></span>
          <span className="as-meter-l"><span>{tx(C.handoffLevel)}</span><b dir="ltr">{num(pct)}%</b></span>
        </div>
        <p className="as-note">{tx(S.previewNote)}</p>
      </aside>

      {admin && <div className="settings-bar as-bar" data-dirty={dirty || undefined}>
        <Button type="button" variant="ghost" disabled={!dirty || saving} onClick={() => setForm(ws)}>{tx(S.discard)}</Button>
        <Button type="submit" variant="primary" busy={saving} disabled={!dirty}>{tx(S.save)}</Button>
      </div>}
    </form>
  );
}
