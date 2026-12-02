import type { I18n } from "@/kit/i18n/core";
import { getI18n } from "@/kit/i18n/server";
import { ALTITUDE, GATE_ALTITUDE, JOURNEY } from "./data";
import { I18N } from "./i18n";

/**
 * The way up, drawn to scale on the vertical axis: three and a half hours of valley floor, then
 * 1,758 metres straight up a cable in eleven minutes. Two drawings share one recipe: a wide one
 * for desktops and a tall one for phones, where the labels would otherwise shrink to nothing.
 * Right to left, the drawing is mirrored so the way up reads from the right, like the list under it.
 */
function Profile({ w, h, xs, className, i }: { w: number; h: number; xs: number[]; className: string; i: I18n }) {
  const { t, num, rtl } = i;
  const m = (a: number) => t({ en: `${num(a)} m`, fr: `${num(a)} m`, ar: `${num(a)} م`, da: `${num(a)} م` });
  const floor = h - 46;
  const top = 34;
  const y = (alt: number) => floor - (alt / ALTITUDE) * (floor - top);
  const pts = JOURNEY.map((l, i) => [xs[i], y(l.alt)] as const);
  const [gate, summit] = [pts[2], pts[3]];
  // the valley floor undulates a little between the stations; the cable does not
  const valley = `M0 ${y(0) - 1}C${pts[0][0] * 0.5} ${y(0) - 1} ${pts[0][0] * 0.8} ${pts[0][1]} ${pts[0][0]} ${pts[0][1]}`
    + `C${pts[0][0] + (pts[1][0] - pts[0][0]) * 0.35} ${pts[0][1] - 10} ${pts[0][0] + (pts[1][0] - pts[0][0]) * 0.7} ${pts[1][1] + 12} ${pts[1][0]} ${pts[1][1]}`
    + `S${pts[1][0] + (gate[0] - pts[1][0]) * 0.6} ${gate[1] + 6} ${gate[0]} ${gate[1]}`;
  // the mountain the cable climbs: a flank behind the line, with the lake shelf at the top
  const flank = `M${gate[0] - 30} ${floor}L${gate[0] - 6} ${gate[1] + 4}C${gate[0] + (summit[0] - gate[0]) * 0.3} ${gate[1] - (gate[1] - summit[1]) * 0.18} ${gate[0] + (summit[0] - gate[0]) * 0.55} ${summit[1] + (gate[1] - summit[1]) * 0.42} ${summit[0] - 26} ${summit[1] + 12}`
    + `L${summit[0] + 34} ${summit[1] + 12}L${Math.min(w, summit[0] + 70)} ${summit[1] - 34}L${w} ${summit[1] - 6}V${floor}Z`;
  return (
    <svg className={`hd-profile ${className}`} viewBox={`0 0 ${w} ${h}`} role="img" direction="ltr" aria-label={t({
      en: `Altitude profile of the journey: ${JOURNEY.map((l) => `${t(l.place)} at ${num(l.alt)} metres`).join(", ")}.`,
      fr: `Profil d’altitude du trajet : ${JOURNEY.map((l) => `${t(l.place)} à ${num(l.alt)} mètres`).join(", ")}.`,
      ar: `المقطع الارتفاعي للرحلة: ${JOURNEY.map((l) => `${t(l.place)} على ارتفاع ${num(l.alt)} متر`).join("، ")}.`,
      da: `العلو ديال الطريق: ${JOURNEY.map((l) => `${t(l.place)} على ${num(l.alt)} متر`).join("، ")}.`,
    })}>
      <defs>
        <linearGradient id={`${className}-flank`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fb8c9" stopOpacity=".5" /><stop offset="1" stopColor="#8fb8c9" stopOpacity=".06" /></linearGradient>
        <linearGradient id={`${className}-floor`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#102019" stopOpacity=".1" /><stop offset="1" stopColor="#102019" stopOpacity="0" /></linearGradient>
      </defs>
      {/* altitude rules every 500 m */}
      <g className="hd-profile-rules">
        {[0, 500, 1000, 1500, 2000].map((a) => (
          <g key={a}>
            <path d={`M0 ${y(a)}H${w}`} />
            <text x={rtl ? w : 0} y={y(a) - 6} textAnchor={rtl ? "end" : "start"}>{m(a)}</text>
          </g>
        ))}
      </g>
      <g transform={rtl ? `matrix(-1 0 0 1 ${w} 0)` : undefined}>
      <path d={flank} fill={`url(#${className}-flank)`} />
      <path d={`${valley}V${floor}H0Z`} fill={`url(#${className}-floor)`} />
      <path className="hd-profile-line" d={valley} pathLength="1" />
      {/* the cable, three pylons and the cabin riding it */}
      <path className="hd-profile-cable" d={`M${gate[0]} ${gate[1]}L${summit[0]} ${summit[1]}`} pathLength="1" />
      {[0.25, 0.5, 0.75].map((t) => {
        const px = gate[0] + (summit[0] - gate[0]) * t;
        const py = gate[1] + (summit[1] - gate[1]) * t;
        return <path key={t} className="hd-profile-pylon" d={`M${px} ${py}v${14 + t * 10}`} />;
      })}
      <g className="hd-gondola" style={{ ["--dx" as string]: `${summit[0] - gate[0]}px`, ["--dy" as string]: `${summit[1] - gate[1]}px` }}>
        <path d={`M${gate[0]} ${gate[1]}v7`} stroke="#102019" strokeWidth="1.4" />
        <rect x={gate[0] - 8} y={gate[1] + 7} width="16" height="12" rx="3" fill="#b98a5a" />
      </g>
      {pts.map(([px, py], i) => (
        <g key={i} className="hd-profile-stop" data-top={i === 3 || undefined}>
          <path d={`M${px} ${py}V${floor}`} />
          <circle cx={px} cy={py} r={i === 3 ? 7 : 5} />
          {i === 3 && <circle className="hd-profile-ring" cx={px} cy={py} r="15" />}
        </g>
      ))}
      <path className="hd-profile-base" d={`M0 ${floor}H${w}`} />
      </g>
    </svg>
  );
}

export async function Journey() {
  const i = await getI18n(I18N);
  const { t, num } = i;
  return (
    <div className="hd-journey">
      <Profile className="hd-profile-wide" w={1200} h={420} xs={[70, 600, 820, 1090]} i={i} />
      <Profile className="hd-profile-tall" w={390} h={360} xs={[26, 150, 232, 344]} i={i} />
      <ol className="hd-legs">
        {JOURNEY.map((l, k) => (
          <li key={l.time} data-top={k === JOURNEY.length - 1 || undefined}>
            <p className="hd-mono hd-leg-time"><time>{l.time}</time><span>{t({ en: `${num(l.alt)} m`, fr: `${num(l.alt)} m`, ar: `${num(l.alt)} م`, da: `${num(l.alt)} م` })}</span></p>
            <h3>{t(l.place)}</h3>
            <p className="hd-leg-note">{t(l.note)}</p>
            <p className="hd-mono hd-leg-how">{k < JOURNEY.length - 1 ? t({ en: "Then", fr: "Ensuite", ar: "ثم", da: "من بعد" }) : t({ en: "From here", fr: "À partir d’ici", ar: "من هنا", da: "من هنا" })} · {t(l.how)}</p>
          </li>
        ))}
      </ol>
      <p className="hd-journey-foot">
        {t({
          en: <>Driving instead: Oslo to Lom is four and a half hours on the E6 and the 15. The covered lot at the gate has charging for electric cars. The lift climbs the last {num(ALTITUDE - GATE_ALTITUDE)} metres on the hour, 08:00 to 22:00, and on request after that.</>,
          fr: <>En voiture : d’Oslo à Lom, comptez quatre heures et demie par la E6 et la 15. Le parking couvert à la porte a des bornes de recharge pour voitures électriques. Le téléphérique gravit les {num(ALTITUDE - GATE_ALTITUDE)} derniers mètres à chaque heure, de 08:00 à 22:00, et sur demande ensuite.</>,
          ar: <>بالسيارة: من أوسلو إلى Lom أربع ساعات ونصف عبر الطريق <bdi dir="ltr">E6</bdi> ثم الطريق 15. وفي الموقف المغطّى عند البوابة شواحن للسيارات الكهربائية. يصعد المصعد آخر {num(ALTITUDE - GATE_ALTITUDE)} مترًا كل ساعة، من 08:00 إلى 22:00، وبعد ذلك عند الطلب.</>,
          da: <>إلا جيتي بالطوموبيل: من أوسلو حتى ل Lom ربعة السوايع ونص ف الطريق <bdi dir="ltr">E6</bdi> والطريق 15. الباركينگ المغطي حدا الباب فيه الشارجورات ديال الطوموبيلات الكهربائية. التيليفيريك كيطلع آخر {num(ALTITUDE - GATE_ALTITUDE)} متر كل ساعة، من 08:00 حتى ل 22:00، ومن بعد على حساب الطلب.</>,
        })}
      </p>
    </div>
  );
}
