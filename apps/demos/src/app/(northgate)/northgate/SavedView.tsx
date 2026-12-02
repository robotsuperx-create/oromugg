"use client";
import Link from "@/kit/i18n/client";
import { BASE, HOMES, dateIn } from "./data";
import { HomeCard, useNg, useSaved, useViewings } from "./ui";

export function SavedView() {
  const { t, lang, usd } = useNg();
  const { saved } = useSaved();
  const { viewings, setViewings } = useViewings();
  const homes = HOMES.filter((h) => saved.includes(h.id));
  const upcoming = [...viewings].sort((a, b) => (a.day + a.time).localeCompare(b.day + b.time));
  const total = usd(homes.filter((h) => h.deal === "buy").reduce((a, h) => a + h.price, 0));
  return (
    <section className="ng-block ng-saved-page">
      <div>
        <h2>{t({ en: "Viewings", fr: "Visites", ar: "الزيارات", da: "الزيارات" })} ({upcoming.length})</h2>
        {upcoming.length === 0 ? <p className="ng-muted">{t({ en: "No viewings yet. Open any listing and pick a time.", fr: "Aucune visite pour l’instant. Ouvrez une annonce et choisissez un horaire.", ar: "لا توجد زيارات بعد. افتح أي عرض واختر موعدًا.", da: "حتى زيارة باقي. حلّ شي إعلان وختار شي وقت." })}</p> : (
          <ul className="ng-viewings">
            {upcoming.map((v) => {
              const h = HOMES.find((x) => x.id === v.home)!;
              const d = new Date(v.day + "T12:00:00");
              const weekday = dateIn(d, lang, { weekday: "long" });
              return (
                <li key={v.id}>
                  <span className="ng-date"><b>{d.getDate()}</b><small>{dateIn(d, lang, { month: "short" })}</small></span>
                  <span><Link href={`${BASE}/homes/${h.slug}`}>{t(h.title)}</Link><small>{t({ en: `${weekday} at ${v.time}`, fr: `${weekday} à ${v.time}`, ar: `${weekday} على الساعة ${v.time}`, da: `${weekday} مع ${v.time}` })} · <bdi dir="ltr">{h.address}</bdi></small></span>
                  <button className="ng-link" onClick={() => setViewings((x) => x.filter((y) => y.id !== v.id))}>{t({ en: "Cancel", fr: "Annuler", ar: "إلغاء", da: "ألغي" })}</button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
      <div>
        <h2>{t({ en: "Saved homes", fr: "Biens enregistrés", ar: "المنازل المحفوظة", da: "الديور المحفوظين" })} ({homes.length})</h2>
        {homes.length === 0 ? <p className="ng-muted">{t({ en: "Tap the heart on any listing to keep it here.", fr: "Touchez le cœur d’une annonce pour la garder ici.", ar: "اضغط على القلب في أي عرض لتحتفظ به هنا.", da: "كليكي على القلب ف أي إعلان باش يبقى هنا." })} <Link href={`${BASE}/homes`}>{t({ en: "Browse homes", fr: "Parcourir les biens", ar: "تصفّح المنازل", da: "شوف الديور" })}</Link></p> : (
          <>
            <p className="ng-muted">{t({ en: `Total if you bought every saved home for sale: ${total}. We won't judge.`, fr: `Total si vous achetiez tous les biens à vendre enregistrés : ${total}. Nous ne jugerons pas.`, ar: `المجموع إن اشتريت كل المنازل المحفوظة المعروضة للبيع: ${total}. لن نحكم عليك.`, da: `المجموع إلا شريتي كاع الديور المحفوظين اللي للبيع: ${total}. ما غاديش نحكمو عليك.` })}</p>
            <ul className="ng-grid-cards">{homes.map((h) => <li key={h.id}><HomeCard h={h} /></li>)}</ul>
          </>
        )}
      </div>
    </section>
  );
}
