"use client";
import { useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import { BASE, img, srcSet } from "./data";

const MODES = [
  { id: "frost", name: { en: "7,000 K", fr: "7 000 K", ar: "7,000 كلفن", da: "7,000 كلفن" }, hint: { en: "Cold, for focus", fr: "Froid, pour la concentration", ar: "بارد، للتركيز", da: "بارد، للتركيز" } },
  { id: "split", name: { en: "Both", fr: "Les deux", ar: "الاثنان", da: "بجوج" }, hint: { en: "One bar each", fr: "Une barre chacune", ar: "عمود لكل لون", da: "بارة لكل لون" } },
  { id: "melt", name: { en: "2,200 K", fr: "2 200 K", ar: "2,200 كلفن", da: "2,200 كلفن" }, hint: { en: "Warm, for late nights", fr: "Chaud, pour les nuits tardives", ar: "دافئ، للسهر", da: "سخون، للسهرات" } },
] as const;

/** The desk at night. The Pulse bars switch temperature and the room in the photo follows. */
export function LightRoom() {
  const { t } = useI18n();
  const [mode, setMode] = useState<(typeof MODES)[number]["id"]>("split");
  return (
    <div className="hf-room" data-mode={mode}>
      <figure className="hf-room-fig">
        <img src={img("s07")} srcSet={srcSet("s07")} sizes="100vw" alt={t({ en: "A dark desk at night: a curved screen on the Reach arm, the Anvil 75 and a Monolith, with two Pulse bars lighting the wall", fr: "Un bureau la nuit : un écran incurvé sur le bras Reach, l’Anvil 75 et une Monolith, deux barres Pulse éclairant le mur", ar: "مكتب مظلم ليلًا: شاشة منحنية على ذراع Reach، ولوحة Anvil 75 وحاسوب Monolith، وعمودا Pulse يضيئان الجدار", da: "بيرو مضلم فالليل: شاشة معوّجة على الدراع Reach، الكلافيي Anvil 75 والبيسي Monolith، وجوج بارات Pulse كيضوّيو الحيط" })} width={2400} height={1340} loading="lazy" decoding="async" />
        <span className="hf-room-wash" aria-hidden="true" />
      </figure>
      <div className="hf-room-panel">
        <h2 id="room-title">{t({ en: "Set the room, not just the screen.", fr: "Réglez la pièce, pas seulement l’écran.", ar: "اضبط الغرفة، لا الشاشة وحدها.", da: "ضبط البيت كامل، ماشي غير الشاشة." })}</h2>
        <p>{t({ en: "Two Pulse bars behind the desk light the wall, so the screen is not the only bright thing in a dark room. Try the three settings people use most.", fr: "Deux barres Pulse derrière le bureau éclairent le mur : l’écran n’est plus la seule source de lumière dans une pièce sombre. Essayez les trois réglages les plus utilisés.", ar: "عمودا Pulse خلف المكتب يضيئان الجدار، فلا تبقى الشاشة الشيء المضيء الوحيد في غرفة مظلمة. جرّب الإعدادات الثلاثة الأكثر استعمالًا.", da: "جوج بارات Pulse مور البيرو كيضوّيو الحيط، باش ما تبقاش الشاشة هي الحاجة الوحيدة اللي شاعلة فبيت مضلم. جرّب التلاتة ديال الإعدادات اللي كيستعملو الناس بزاف." })}</p>
        <div className="hf-room-modes" role="group" aria-labelledby="room-title">
          {MODES.map((m) => (
            <button key={m.id} type="button" aria-pressed={mode === m.id} data-mode={m.id} onClick={() => setMode(m.id)}>
              <b>{t(m.name)}</b><span>{t(m.hint)}</span>
            </button>
          ))}
        </div>
        <Link className="hf-textlink" href={`${BASE}/gear/pulse`}>{t({ en: "Pulse light bars, the pair", fr: "Barres lumineuses Pulse, la paire", ar: "أعمدة الضوء Pulse، الزوج", da: "البارات Pulse، الجوج" })}</Link>
      </div>
    </div>
  );
}
