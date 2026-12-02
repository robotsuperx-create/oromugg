"use client";
import { useState } from "react";
import Link, { useI18n } from "@/kit/i18n/client";
import { BASE, PHONE, inArea } from "./data";

/** Tells a visitor straight away whether their address is one we can get a crew to. */
export function ZipCheck() {
  const { t } = useI18n();
  const [zip, setZip] = useState("");
  const [asked, setAsked] = useState<string | null>(null);
  const valid = asked !== null && /^\d{5}$/.test(asked);
  const z = <bdi dir="ltr">{asked}</bdi>;
  const tel = <a href="tel:+17205550117" dir="ltr">{PHONE}</a>;
  const start = <Link href={`${BASE}/estimate`}>{t({ en: "Start an estimate", fr: "Commencer une estimation", ar: "ابدأ تقديرًا", da: "بدا تقدير" })}</Link>;
  return (
    <form className="ks-zip" data-no-motion noValidate onSubmit={(e) => { e.preventDefault(); setAsked(zip.trim()); }}>
      <label htmlFor="ks-zip">{t({ en: "Is your address in the area?", fr: "Votre adresse est-elle dans le secteur ?", ar: "هل عنوانك ضمن نطاقنا؟", da: "واش العنوان ديالك ف المنطقة ديالنا؟" })}</label>
      <div>
        <input id="ks-zip" size={7} inputMode="numeric" autoComplete="postal-code" maxLength={5} placeholder={t({ en: "ZIP code", fr: "Code postal", ar: "الرمز البريدي", da: "الكود البريدي" })} value={zip} onChange={(e) => { setZip(e.target.value.replace(/\D/g, "")); setAsked(null); }} aria-describedby="ks-zip-out" />
        <button className="ks-btn ks-btn-ghost" type="submit">{t({ en: "Check", fr: "Vérifier", ar: "تحقّق", da: "شوف" })}</button>
      </div>
      <p id="ks-zip-out" role="status" data-state={asked === null ? undefined : !valid ? "bad" : inArea(asked) ? "in" : "out"}>
        {asked === null ? t({ en: "Five digits. Nothing is stored.", fr: "Cinq chiffres. Rien n’est enregistré.", ar: "خمسة أرقام. لا يُحفظ شيء.", da: "خمسة ديال الأرقام. والو ما كيتحفظ." })
          : !valid ? t({ en: "Enter a five-digit ZIP code.", fr: "Saisissez un code postal à cinq chiffres.", ar: "أدخل رمزًا بريديًا من خمسة أرقام.", da: "دخّل كود بريدي فيه خمسة ديال الأرقام." })
          : inArea(asked) ? t({ en: <>{z} is in the area. Site visits there are usually within a week. {start}</>, fr: <>{z} est dans le secteur. Les visites y ont lieu en général sous une semaine. {start}</>, ar: <>{z} ضمن نطاقنا. تتم الزيارات الميدانية هناك عادةً خلال أسبوع. {start}</>, da: <>{z} داخل ف المنطقة. الزيارات تما غالبا ف ظرف سيمانة. {start}</> })
          : t({ en: <>{z} is further than we can run a job well. Call {tel} and we will say who we would hire there.</>, fr: <>{z} est trop loin pour que nous y menions bien un chantier. Appelez le {tel} et nous vous dirons qui nous engagerions là-bas.</>, ar: <>{z} أبعد من أن ندير فيه عملًا كما يجب. اتصل على {tel} وسنخبرك بمن كنا سنستعين به هناك.</>, da: <>{z} بعيد بزاف باش نخدمو فيه مزيان. عيّط لـ{tel} ونقولو ليك شكون كنا غادي نخدمو تما.</> })}
      </p>
    </form>
  );
}
