"use client";
import { useEffect, useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import { useToast } from "@/kit/Toast";
import { PhoneBack } from "./Art";
import { BASE, COPY, LAYOUT_NAME, MAKERS, MODELS, PRODUCTS, fit, modelById, priceOf } from "./data";
import { useBag, usePhone } from "./store";

/**
 * Find by phone: pick the maker, then the model (drawn by its camera), and every product says
 * whether it fits, fits with a Halo case or a Ring, or does not fit, and why. The choice is
 * remembered, so the shop, product pages and bundles speak about the same phone.
 */
export function FitFinder() {
  const { t, money } = useI18n();
  const { phone, setPhone } = usePhone();
  const { add } = useBag();
  const toast = useToast();
  const m = modelById(phone);
  const [maker, setMaker] = useState<string>(m?.maker ?? MAKERS[0]);
  useEffect(() => { if (m) setMaker(m.maker); }, [m]);
  const models = MODELS.filter((x) => x.maker === maker);

  return (
    <div className="ox-fit">
      <div className="ox-fit-pick">
        <fieldset className="ox-makers">
          <legend>{t({ en: "Who made it?", fr: "Quelle marque ?", ar: "من صنعه؟", da: "شكون صاوبو؟" })}</legend>
          {MAKERS.map((mk) => (
            <label key={mk} className="ox-seg">
              <input type="radio" name="ox-maker" value={mk} checked={maker === mk} onChange={() => setMaker(mk)} />
              <span>{mk}</span>
            </label>
          ))}
        </fieldset>
        <fieldset className="ox-models">
          <legend>{t({ en: "Which one?", fr: "Quel modèle ?", ar: "أيّ طراز؟", da: "أشمن موديل؟" })}</legend>
          <div className="ox-models-row">
            {models.map((x) => (
              <label key={x.id} className="ox-model" data-on={phone === x.id || undefined}>
                <input type="radio" name="ox-model" value={x.id} checked={phone === x.id} onChange={() => setPhone(x.id)} />
                <PhoneBack layout={x.layout} />
                <span className="ox-model-name"><bdi>{x.name}</bdi></span>
                <span className="ox-model-meta"><bdi dir="ltr">{x.screen}″</bdi>{t({ en: ", ", fr: ", ", ar: "، ", da: "، " })}{t(LAYOUT_NAME[x.layout])}</span>
                <span className="ox-model-meta">{x.magnets ? t({ en: "Magnets built in", fr: "Aimants intégrés", ar: "مغناطيس مدمج", da: "فيه المغناطيس" }) : t({ en: "No magnets", fr: "Sans aimants", ar: "بلا مغناطيس", da: "ما فيهش المغناطيس" })}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <p className="ox-fit-other">{t({
          en: <>Phone not here? Pebble, Cord and the Ring work with any phone. For a case, <Link href={`${BASE}/contact`}>tell us the model</Link>.</>,
          fr: <>Votre téléphone n’est pas là ? Pebble, Cord et le Ring vont avec tous les téléphones. Pour une coque, <Link href={`${BASE}/contact`}>indiquez-nous le modèle</Link>.</>,
          ar: <>هاتفك غير موجود؟ Pebble وCord وRing تعمل مع أي هاتف. ولغطاء، <Link href={`${BASE}/contact`}>أخبرنا بالطراز</Link>.</>,
          da: <>التيليفون ديالك ما كاينش؟ Pebble وCord وRing كيخدمو مع أي تيليفون. وللكوك، <Link href={`${BASE}/contact`}>قول لينا الموديل</Link>.</>,
        })}</p>
      </div>

      <div className="ox-fit-out" aria-live="polite">
        {!m ? (
          <div className="ox-fit-empty">
            <PhoneBack layout="disc" className="ox-ghostphone" />
            <p>{t({ en: "Pick your phone and the whole range will tell you whether it fits.", fr: "Choisissez votre téléphone : toute la gamme vous dira si elle lui va.", ar: "اختر هاتفك وستخبرك المجموعة كلها إن كانت تناسبه.", da: "ختار التيليفون ديالك والحوايج كاملين غادي يقولو ليك واش كيجيو معاه." })}</p>
          </div>
        ) : (
          <>
            <h3 className="ox-fit-title">{t({ en: <>What fits the <bdi>{m.name}</bdi></>, fr: <>Ce qui va au <bdi>{m.name}</bdi></>, ar: <>ما يناسب <bdi>{m.name}</bdi></>, da: <>شنو كيجي مع <bdi>{m.name}</bdi></> })}</h3>
            <ul className="ox-fitlist">
              {PRODUCTS.map((p) => {
                const f = fit(p, m);
                const opt = p.options?.list[0]?.id;
                return (
                  <li key={p.slug} data-ok={f.ok}>
                    <span className="ox-fit-mark" aria-hidden="true" />
                    <div className="ox-fit-copy">
                      <Link href={`${BASE}/shop/${p.slug}`} className="ox-fit-name">{p.name}</Link>
                      <span className="ox-fit-state">{t(f.ok === "yes" ? COPY.fits : f.ok === "with" ? COPY.with : COPY.no)}</span>
                      <span className="ox-fit-note">{t(f.note)}</span>
                    </div>
                    <span className="ox-fit-price">{money(priceOf(p, opt), "EUR")}</span>
                    {f.ok !== "no"
                      ? <button type="button" className="ox-add" data-magnetic onClick={() => { add(p.slug, opt, p.rule === "model" ? m.id : undefined); toast.show(`${t(COPY.added)}: ${p.name}`); }}>
                          <span aria-hidden="true">+</span><span className="ox-sr">{t(COPY.add)}: {p.name}</span>
                        </button>
                      : <span className="ox-add ox-add-off" aria-hidden="true">–</span>}
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </div>
      {toast.node}
    </div>
  );
}
