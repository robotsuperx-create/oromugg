"use client";
import { useState } from "react";
import { useI18n } from "@/kit/i18n/client";
import type { Tx } from "@/kit/i18n/core";
import { img, srcSet } from "./data";

/** The Anvil 75 taken apart, top layer first. `y` is where the layer sits in the photo, from the top. */
const LAYERS: { y: number; name: Tx; text: Tx }[] = [
  { y: 22, name: { en: "Keycaps", fr: "Touches", ar: "الأزرار", da: "البوطونات" }, text: { en: "Double-shot smoked PBT, 1.5 mm walls. No legends to wear off.", fr: "PBT fumé double injection, parois de 1,5 mm. Aucune légende à effacer.", ar: "PBT مدخّن بحقن مزدوج، بجدران 1.5 مم. لا حروف تُمحى مع الوقت.", da: "PBT مدخّن، الحيوط ديالو 1.5 ملّي. ما فيهم حتى حرف يتمسح." } },
  { y: 37, name: { en: "Brass plate and switches", fr: "Plaque laiton et switchs", ar: "اللوحة النحاسية والمفاتيح", da: "بلاكة النحاس والسويتشات" }, text: { en: "A 1.5 mm brass plate on silicone gaskets. Switches pull out and push in, no solder.", fr: "Une plaque en laiton de 1,5 mm sur joints silicone. Les switchs se retirent et se remettent sans soudure.", ar: "لوحة نحاسية 1.5 مم على حشوات سيليكون. المفاتيح تُنزع وتُركّب دون لحام.", da: "بلاكة نحاس 1.5 ملّي على جوانات ديال السيليكون. السويتشات كيتحيدو وكيترجعو بلا لحام." } },
  { y: 48, name: { en: "Circuit board", fr: "Circuit imprimé", ar: "لوحة الدارة", da: "لاكارط الإلكترونية" }, text: { en: "8,000 Hz wired, tri-mode radio, firmware you can remap in the browser.", fr: "8 000 Hz en filaire, radio tri-mode, firmware reprogrammable dans le navigateur.", ar: "8,000 هرتز سلكيًا، راديو ثلاثي الأوضاع، وبرنامج ثابت تعيد برمجته من المتصفح.", da: "8,000 هرتز بالخيط، راديو بتلاتة ديال الطرق، والفيرموير كتبدّلو من البراوزر." } },
  { y: 58, name: { en: "Foam", fr: "Mousse", ar: "الإسفنج", da: "الإسفنج" }, text: { en: "Two layers of poron take out the hollow ring an aluminium case would have.", fr: "Deux couches de poron suppriment la résonance creuse d’un boîtier en aluminium.", ar: "طبقتان من البورون تزيلان الرنين الأجوف الذي يصدره هيكل الألمنيوم.", da: "جوج طبقات ديال البورون كيحيدو داك الصوت الخاوي ديال البواطة ديال الألومينيوم." } },
  { y: 69, name: { en: "Milled case", fr: "Boîtier fraisé", ar: "الهيكل المخروط", da: "البواطة المخروطة" }, text: { en: "One block of 6063 aluminium, 41 minutes on the mill, chamfer polished by hand.", fr: "Un bloc d’aluminium 6063, 41 minutes sur la fraiseuse, chanfrein poli à la main.", ar: "كتلة واحدة من ألمنيوم 6063، 41 دقيقة على آلة التفريز، والحافة مصقولة يدويًا.", da: "بلوك واحد ديال الألومينيوم 6063، 41 دقيقة فالماكينة، والحاشية مصقولة باليد." } },
];

export function Exploded() {
  const { t } = useI18n();
  const [on, setOn] = useState(1);
  return (
    <div className="hf-exp">
      <figure className="hf-exp-fig" style={{ ["--y" as string]: `${LAYERS[on].y}%` }}>
        <img src={img("s05")} srcSet={srcSet("s05")} sizes="(max-width: 860px) 100vw, 56vw" alt={t({ en: "The Anvil 75 keyboard separated into its five layers", fr: "Le clavier Anvil 75 séparé en ses cinq couches", ar: "لوحة مفاتيح Anvil 75 مفصولة إلى طبقاتها الخمس", da: "الكلافيي Anvil 75 مفرّق على الخمسة ديال الطبقات ديالو" })} width={2048} height={2048} loading="lazy" decoding="async" />
        <span className="hf-exp-scan" aria-hidden="true" />
      </figure>
      <ol className="hf-exp-list">
        {LAYERS.map((l, i) => (
          <li key={l.name.en}>
            <button type="button" aria-pressed={on === i} onClick={() => setOn(i)} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)}>
              <span className="hf-exp-n" aria-hidden="true">{LAYERS.length - i}</span>
              <span className="hf-exp-name">{t(l.name)}</span>
            </button>
            <p hidden={on !== i}>{t(l.text)}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
