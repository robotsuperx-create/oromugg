// Product UI drawn in HTML and SVG: the pieces of Orbit shown on the home page and the product tour.
// Server components: none of these needs JavaScript in the browser. They read the page's language themselves.
import { ltr, type Lang, type Tx } from "@/kit/i18n/core";
import { getI18n } from "@/kit/i18n/server";
import { I18N } from "./i18n";
import { num } from "./data";
import { highlight } from "./parts";

const pc = (n: number | string, l: Lang) => (l === "fr" ? `${n} %` : l === "en" ? `${n}%` : ltr(`${n}%`));
const LOC: Record<Lang, string> = { en: "en-US", fr: "fr-FR", ar: "ar-u-nu-latn", da: "ar-MA-u-nu-latn" };
const day = (iso: string, l: Lang) => new Date(`${iso}T12:00:00Z`).toLocaleDateString(LOC[l], { month: "short", day: "numeric", timeZone: "UTC" });

function Spark({ data, band, className }: { data: number[]; band?: [number, number]; className?: string }) {
  const w = 240, h = 64, pad = 4;
  const lo = Math.min(...data, band?.[0] ?? Infinity) - 2, hi = Math.max(...data, band?.[1] ?? -Infinity) + 2;
  const x = (i: number) => pad + (i * (w - pad * 2)) / (data.length - 1);
  const y = (v: number) => pad + (1 - (v - lo) / (hi - lo)) * (h - pad * 2);
  const d = data.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const last = data.length - 1;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={`ob-spark ${className ?? ""}`} preserveAspectRatio="none" aria-hidden="true">
      {band && <rect x={pad} width={w - pad * 2} y={y(band[1])} height={y(band[0]) - y(band[1])} className="ob-spark-band" />}
      <path d={d} className="ob-spark-line" vectorEffect="non-scaling-stroke" />
      <circle cx={x(last)} cy={y(data[last])} r="3.5" className="ob-spark-dot" />
    </svg>
  );
}

const STEPS: [Tx, number][] = [
  [{ en: "Signed up", fr: "Inscription", ar: "التسجيل", da: "التسجيل" }, 4812],
  [{ en: "Created project", fr: "Projet créé", ar: "إنشاء مشروع", da: "دار مشروع" }, 3561],
  [{ en: "Invited teammate", fr: "Coéquipier invité", ar: "دعوة زميل", da: "عرض على زميل" }, 1973],
  [{ en: "First task", fr: "Première tâche", ar: "أول مهمة", da: "أول مهمة" }, 1588],
];

/** A funnel with the drop between every pair of steps, and the worst one called out. */
export async function FunnelUI() {
  const { t, lang } = await getI18n(I18N);
  const drops = STEPS.map(([, v], i) => (i ? Math.round((1 - v / STEPS[i - 1][1]) * 100) : 0));
  const worst = drops.indexOf(Math.max(...drops));
  return (
    <div className="ob-ui ob-ui-funnel">
      <p className="ob-ui-title"><span className="ob-mono">{t({ en: "FUNNEL", fr: "ENTONNOIR", ar: "مسار التحويل", da: "المسار" })}</span>{t({ en: "Onboarding, 7-day window", fr: "Accueil, fenêtre de 7 jours", ar: "الإعداد الأولي، نافذة 7 أيام", da: "البداية، فترة 7 أيام" })}</p>
      <ol>
        {STEPS.map(([label, v], i) => (
          <li key={label.en} data-worst={i === worst || undefined}>
            {i > 0 && <p className="ob-drop"><span aria-hidden="true">↓</span> {t({ en: `${drops[i]}% stop here`, fr: `${drops[i]} % s’arrêtent ici`, ar: `${pc(drops[i], lang)} يتوقفون هنا`, da: `${pc(drops[i], lang)} كيحبسو هنا` })}<em>{t({ en: `${num(STEPS[i - 1][1] - v)} people`, fr: `${num(STEPS[i - 1][1] - v, "fr")} personnes`, ar: `${num(STEPS[i - 1][1] - v, "ar")} شخصًا`, da: `${num(STEPS[i - 1][1] - v, "da")} واحد` })}</em></p>}
            <div className="ob-step">
              <span className="ob-step-l">{t(label)}</span>
              <span className="ob-track" aria-hidden="true"><i style={{ width: `${(v / STEPS[0][1]) * 100}%` }} /></span>
              <b className="ob-mono">{pc(Math.round((v / STEPS[0][1]) * 100), lang)}</b>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** An alert as it lands in a team chat: the number, its usual band, and the segment that moved most. */
export async function AlertUI() {
  const { t, lang } = await getI18n(I18N);
  return (
    <div className="ob-ui ob-ui-alert">
      <p className="ob-chat-ch" dir="ltr"><span aria-hidden="true">#</span> growth</p>
      <div className="ob-chat-msg">
        <span className="ob-chat-av" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18"><circle cx="12" cy="12" r="4" fill="#1a0f04" /><ellipse cx="12" cy="12" rx="10" ry="4.2" fill="none" stroke="#1a0f04" strokeWidth="1.8" transform="rotate(-25 12 12)" /></svg></span>
        <div>
          <p className="ob-chat-from"><b>Orbit</b><span className="ob-chat-app">{t({ en: "APP", fr: "APP", ar: "تطبيق", da: "تطبيق" })}</span><time className="ob-mono">{t({ en: "Mon 09:02", fr: "lun. 09:02", ar: `الاثنين ${ltr("09:02")}`, da: `الاثنين ${ltr("09:02")}` })}</time></p>
          <p>{t({ en: <><b>Activation fell to 31%</b> this week, below its usual band of 36 to 40%.</>, fr: <><b>L’activation est tombée à 31 %</b> cette semaine, sous sa plage habituelle de 36 à 40 %.</>, ar: <><b>انخفض التفعيل إلى {pc(31, lang)}</b> هذا الأسبوع، تحت نطاقه المعتاد من 36 إلى {pc(40, lang)}.</>, da: <><b>التفعيل طاح ل {pc(31, lang)}</b> هاد السيمانة، تحت النطاق العادي ديالو من 36 حتى ل {pc(40, lang)}.</> })}</p>
          <div className="ob-chat-card">
            <Spark data={[38, 37, 39, 38, 36, 37, 38, 31]} band={[36, 40]} />
            <dl>
              <div><dt>{t({ en: "Moved most", fr: "A le plus bougé", ar: "الأكثر تحركًا", da: "اللي تحرك كثر" })}</dt><dd>{t({ en: "Paid search signups, −9 pts", fr: "Inscrits par recherche payante, −9 pts", ar: `تسجيلات البحث المدفوع، ${ltr("−9")} نقاط`, da: `التسجيلات من البحث المخلّص، ${ltr("−9")} نقط` })}</dd></div>
              <div><dt>{t({ en: "Unchanged", fr: "Inchangé", ar: "دون تغيير", da: "ما تبدلش" })}</dt><dd>{t({ en: "Mobile signups, referral", fr: "Inscrits sur mobile, recommandation", ar: "تسجيلات الجوال، والإحالة", da: "التسجيلات من التيليفون، والتوصية" })}</dd></div>
            </dl>
          </div>
          <p className="ob-chat-acts" aria-hidden="true"><span>{t({ en: "Open chart", fr: "Ouvrir le graphique", ar: "افتح الرسم البياني", da: "حلّ المبيان" })}</span><span>{t({ en: "Snooze 1 day", fr: "Reporter d’un jour", ar: "أجّل يومًا", da: "أجّل نهار" })}</span><span>{t({ en: "Mute", fr: "Sourdine", ar: "كتم", da: "سكّت" })}</span></p>
        </div>
      </div>
    </div>
  );
}

/** The metrics layer: one definition, an owner, a version, and everything that depends on it. */
export async function MetricUI() {
  const { t, lang } = await getI18n(I18N);
  return (
    <div className="ob-ui ob-ui-metric">
      <p className="ob-ui-title"><span className="ob-mono">{t({ en: "METRIC", fr: "MÉTRIQUE", ar: "مقياس", da: "مقياس" })}</span>activation<em className="ob-saved"><i aria-hidden="true" />{t({ en: "Saved · v3", fr: "Enregistré · v3", ar: "محفوظ · v3", da: "محفوظ · v3" })}</em></p>
      <dl className="ob-fields">
        <div><dt>{t({ en: "Description", fr: "Description", ar: "الوصف", da: "الوصف" })}</dt><dd>{t({ en: "Created a project and invited a teammate within 7 days of signing up.", fr: "A créé un projet et invité un coéquipier dans les 7 jours suivant l’inscription.", ar: "أنشأ مشروعًا ودعا زميلًا خلال 7 أيام من التسجيل.", da: "دار مشروع وعرض على زميل ف 7 أيام من التسجيل." })}</dd></div>
        <div>
          <dt>{t({ en: "Definition", fr: "Définition", ar: "التعريف", da: "التعريف" })}</dt>
          <dd><pre className="ob-expr" dir="ltr"><code><span className="ob-p">steps</span>: [signed_up, created_project, invited_teammate]{"\n"}<span className="ob-p">window</span>: <span className="ob-n">7</span>d{"\n"}<span className="ob-p">count</span>: <span className="ob-k">distinct</span> user_id</code></pre></dd>
        </div>
        <div className="ob-fields-2">
          <div><dt>{t({ en: "Owner", fr: "Responsable", ar: "المسؤول", da: "المسؤول" })}</dt><dd>{t({ en: "Growth team", fr: "Équipe croissance", ar: "فريق النمو", da: "فريق النمو" })}</dd></div>
          <div><dt>{t({ en: "Last edit", fr: "Dernière modification", ar: "آخر تعديل", da: "آخر تعديل" })}</dt><dd>{t({ en: "Oct 14, by Priya N.", fr: `${day("2026-10-14", lang)}, par Priya N.`, ar: `${day("2026-10-14", lang)}، بواسطة Priya N.`, da: `${day("2026-10-14", lang)}، دارو Priya N.` })}</dd></div>
        </div>
      </dl>
      <p className="ob-used">{t({ en: <><b>Used in 14 charts</b> and 3 alerts. All of them moved to v3 when it was saved.</>, fr: <><b>Utilisée dans 14 graphiques</b> et 3 alertes. Tous sont passés à la v3 à l’enregistrement.</>, ar: <><b>مستعمل في 14 رسمًا بيانيًا</b> و3 تنبيهات. انتقلت كلها إلى v3 حين حُفظ.</>, da: <><b>مستعمل ف 14 مبيان</b> و3 تنبيهات. كاملين دازو ل v3 ملي تحفظ.</> })}</p>
    </div>
  );
}

const TILES: [Tx, string, string, number[], boolean][] = [
  [{ en: "Weekly signups", fr: "Inscriptions hebdo", ar: "التسجيلات الأسبوعية", da: "التسجيلات ديال السيمانة" }, "1,284", "+12%", [1040, 1102, 1087, 1160, 1148, 1212, 1146, 1284], true],
  [{ en: "Activation", fr: "Activation", ar: "التفعيل", da: "التفعيل" }, "38%", "+2 pts", [35, 36, 34, 36, 37, 36, 36, 38], true],
  [{ en: "Week-4 retention", fr: "Rétention semaine 4", ar: "الاحتفاظ في الأسبوع 4", da: "الاحتفاظ فالسيمانة 4" }, "37%", "−1 pt", [36, 37, 38, 38, 37, 39, 38, 37], false],
];

/** A board: live tiles, each one a saved question. */
export async function BoardUI() {
  const { t, lang } = await getI18n(I18N);
  const fr = (s: string) => (lang === "fr" ? s.replace(/(\d),(\d)/, "$1 $2").replace(/(\d)%/, "$1 %") : s);
  return (
    <div className="ob-ui ob-ui-board">
      <p className="ob-ui-title"><span className="ob-mono">{t({ en: "BOARD", fr: "TABLEAU", ar: "لوحة", da: "لوحة" })}</span>{t({ en: "Growth, weekly", fr: "Croissance, hebdo", ar: "النمو، أسبوعيًا", da: "النمو، كل سيمانة" })}<em className="ob-live"><i aria-hidden="true" />{t({ en: "Live", fr: "En direct", ar: "مباشر", da: "مباشر" })}</em></p>
      <ul>
        {TILES.map(([label, value, delta, data, up]) => (
          <li key={label.en}>
            <p className="ob-tile-l">{t(label)}</p>
            <p className="ob-tile-v" dir="ltr"><b>{fr(value)}</b><small data-up={up || undefined}>{fr(delta)}</small></p>
            <Spark data={data} />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The Monday digest, as it arrives in an inbox. */
export async function DigestUI() {
  const { t, lang } = await getI18n(I18N);
  return (
    <div className="ob-ui ob-ui-mail">
      <div className="ob-mail-head">
        <p><span>{t({ en: "From", fr: "De", ar: "من", da: "من" })}</span>{t({ en: "Orbit digests", fr: "Résumés Orbit", ar: "ملخصات Orbit", da: "الملخصات ديال Orbit" })}</p>
        <p><span>{t({ en: "To", fr: "À", ar: "إلى", da: "ل" })}</span><bdi dir="ltr">growth@tandem.example</bdi></p>
        <p className="ob-mail-subj">{t({ en: "Your Monday digest: three things moved", fr: "Votre résumé du lundi : trois choses ont bougé", ar: "ملخص الاثنين: ثلاثة أشياء تحركت", da: "الملخص ديال الاثنين: تلاتة د الحوايج تحركو" })}</p>
      </div>
      <ol>
        <li><b data-up>▲</b><span>{t({ en: <><strong>Signups up 12%</strong> on last week, led by referral.</>, fr: <><strong>Inscriptions en hausse de 12 %</strong> sur la semaine dernière, portées par la recommandation.</>, ar: <><strong>ارتفعت التسجيلات {pc(12, lang)}</strong> مقارنة بالأسبوع الماضي، بقيادة الإحالة.</>, da: <><strong>التسجيلات طلعو ب {pc(12, lang)}</strong> على السيمانة اللي فاتت، والتوصية هي اللي جرّات.</> })}</span></li>
        <li><b>▼</b><span>{t({ en: <><strong>Activation at 31%</strong>, under its usual band. Paid search explains most of it.</>, fr: <><strong>Activation à 31 %</strong>, sous sa plage habituelle. La recherche payante explique l’essentiel.</>, ar: <><strong>التفعيل عند {pc(31, lang)}</strong>، تحت نطاقه المعتاد. ويفسّر البحث المدفوع معظم ذلك.</>, da: <><strong>التفعيل ف {pc(31, lang)}</strong>، تحت النطاق العادي ديالو. والبحث المخلّص هو اللي كيفسر أغلب هادشي.</> })}</span></li>
        <li><b data-up>▲</b><span>{t({ en: <><strong>Team plan upgrades: 92</strong>, the best week since launch.</>, fr: <><strong>Passages à Team : 92</strong>, la meilleure semaine depuis le lancement.</>, ar: <><strong>الترقيات إلى خطة Team: 92</strong>، أفضل أسبوع منذ الإطلاق.</>, da: <><strong>الترقيات ل Team: 92</strong>، أحسن سيمانة من نهار الانطلاقة.</> })}</span></li>
      </ol>
      <p className="ob-mail-foot">{t({ en: "Sent Mondays at 08:00 to 6 people. Every number opens its chart.", fr: "Envoyé le lundi à 08:00 à 6 personnes. Chaque chiffre ouvre son graphique.", ar: `يُرسَل كل اثنين على الساعة ${ltr("08:00")} إلى 6 أشخاص. كل رقم يفتح رسمه البياني.`, da: `كيتصيفط كل اثنين مع ${ltr("08:00")} ل 6 د الناس. كل رقم كيحل المبيان ديالو.` })}</p>
    </div>
  );
}

/* ---- smaller fragments for "how it works" ---- */

export async function ConnectUI() {
  const { t } = await getI18n(I18N);
  const rows: [string, Tx, Tx][] = [
    ["JavaScript snippet", { en: "Receiving", fr: "Réception", ar: "يستقبل", da: "كيستقبل" }, { en: "412 events a minute", fr: "412 événements par minute", ar: "412 حدثًا في الدقيقة", da: "412 حدث فالدقيقة" }],
    ["Segment", { en: "Connected", fr: "Connecté", ar: "متصل", da: "مربوط" }, { en: "last event 3 s ago", fr: "dernier événement il y a 3 s", ar: "آخر حدث قبل 3 ث", da: "آخر حدث هادي 3 ث" }],
    ["Snowflake", { en: "Read-only role", fr: "Rôle en lecture seule", ar: "دور قراءة فقط", da: "دور القراءة فقط" }, { en: "synced 09:15", fr: "synchronisé à 09:15", ar: `مُزامَن ${ltr("09:15")}`, da: `تزامن مع ${ltr("09:15")}` }],
  ];
  return (
    <div className="ob-ui ob-ui-conn">
      <ul>
        {rows.map(([name, state, detail]) => (
          <li key={name}><i aria-hidden="true" /><span><b>{name}</b><small>{t(detail)}</small></span><em>{t(state)}</em></li>
        ))}
        <li className="ob-conn-add" aria-hidden="true"><i />{t({ en: "Add a source", fr: "Ajouter une source", ar: "أضف مصدرًا", da: "زيد مصدر" })}</li>
      </ul>
    </div>
  );
}

export async function DefineUI() {
  const { t } = await getI18n(I18N);
  return (
    <div className="ob-ui ob-ui-def">
      <ul>
        <li data-open>
          <p><code>activation</code><em>v3</em></p>
          <small>{t({ en: "Project and teammate within 7 days of signup", fr: "Projet et coéquipier dans les 7 jours suivant l’inscription", ar: "مشروع وزميل خلال 7 أيام من التسجيل", da: "مشروع وزميل ف 7 أيام من التسجيل" })}</small>
        </li>
        <li><p><code>week_4_retention</code><em>v1</em></p></li>
        <li><p><code>net_revenue_retention</code><em>v2</em></p></li>
      </ul>
    </div>
  );
}

export async function AskUI() {
  const { t } = await getI18n(I18N);
  return (
    <div className="ob-ui ob-ui-askmini">
      <p className="ob-askbar"><span className="ob-mono">{t({ en: "ASK", fr: "DEMANDER", ar: "اسأل", da: "سوّل" })}</span>{t({ en: "Why did activation drop last week?", fr: "Pourquoi l’activation a-t-elle baissé la semaine dernière ?", ar: "لماذا انخفض التفعيل الأسبوع الماضي؟", da: "علاش التفعيل نزل السيمانة اللي فاتت؟" })}</p>
      <p className="ob-askans">{t({ en: "Activation fell 7 points. Paid search signups explain most of it.", fr: "L’activation a perdu 7 points. Les inscrits par recherche payante expliquent l’essentiel.", ar: "انخفض التفعيل 7 نقاط. وتفسّر تسجيلات البحث المدفوع معظم ذلك.", da: "التفعيل نزل ب 7 نقط. والتسجيلات من البحث المخلّص هوما اللي كيفسرو أغلب هادشي." })}</p>
      <Spark data={[38, 37, 39, 38, 36, 37, 38, 31]} />
    </div>
  );
}

/* ---- product tour ---- */

/** A question that could mean two things: Orbit asks once, then remembers the answer. */
export async function ClarifyUI() {
  const { t, lang } = await getI18n(I18N);
  return (
    <div className="ob-ui ob-ui-clar">
      <p className="ob-askbar"><span className="ob-mono">{t({ en: "ASK", fr: "DEMANDER", ar: "اسأل", da: "سوّل" })}</span>{t({ en: "How many active users did we have last week?", fr: "Combien d’utilisateurs actifs avions-nous la semaine dernière ?", ar: "كم كان عدد المستخدمين النشطين الأسبوع الماضي؟", da: "شحال كان عندنا من مستعمل نشيط السيمانة اللي فاتت؟" })}</p>
      <div className="ob-clar-q">
        <p>{t({ en: <><b>Active has two meanings in this workspace.</b> Which one do you mean?</>, fr: <><b>« Actif » a deux sens dans cet espace.</b> Lequel voulez-vous dire ?</>, ar: <><b>لكلمة «نشط» معنيان في مساحة العمل هذه.</b> أيّهما تقصد؟</>, da: <><b>«نشيط» عندها جوج معاني فهاد المساحة.</b> شمن وحدة كتقصد؟</> })}</p>
        <ul>
          <li data-on><span><b dir="ltr">weekly_active</b><small>{t({ en: "Your metric: created or completed a task", fr: "Votre métrique : a créé ou terminé une tâche", ar: "مقياسك: أنشأ مهمة أو أتمّها", da: "المقياس ديالك: دار مهمة ولا كمّلها" })}</small></span><em>{t({ en: "chosen", fr: "choisi", ar: "مختار", da: "مختار" })}</em></li>
          <li><span><b>{t({ en: "Any event", fr: "N’importe quel événement", ar: "أي حدث", da: "أي حدث" })}</b><small>{t({ en: "Signed in, opened a page, anything at all", fr: "S’est connecté, a ouvert une page, n’importe quoi", ar: "سجّل الدخول، فتح صفحة، أي شيء على الإطلاق", da: "دخل، حلّ صفحة، أي حاجة" })}</small></span></li>
        </ul>
      </div>
      <p className="ob-askans">{t({ en: <><b>2,846 people</b> were active last week by your <code>weekly_active</code> metric, 4% more than the week before.</>, fr: <><b>2 846 personnes</b> étaient actives la semaine dernière selon votre métrique <code>weekly_active</code>, 4 % de plus que la semaine précédente.</>, ar: <><b>2,846 شخصًا</b> كانوا نشطين الأسبوع الماضي وفق مقياسك <code>weekly_active</code>، أي أكثر بـ{pc(4, lang)} من الأسبوع الذي قبله.</>, da: <><b>2,846 واحد</b> كانو نشيطين السيمانة اللي فاتت على حساب المقياس ديالك <code>weekly_active</code>، يعني {pc(4, lang)} كثر من السيمانة اللي قبلها.</> })}</p>
      <p className="ob-clar-foot ob-mono">{t({ en: "Asked once · remembered for this workspace", fr: "Demandé une fois · retenu pour cet espace", ar: "سُئل مرة واحدة · محفوظ لمساحة العمل هذه", da: "تسوّل مرة وحدة · محفوظ لهاد المساحة" })}</p>
    </div>
  );
}

const DIFF: [" " | "-" | "+", string][] = [
  [" ", "WITH firsts AS ("],
  [" ", "  SELECT user_id, min(timestamp) AS t0"],
  [" ", "  FROM events WHERE event = 'signed_up'"],
  [" ", "  GROUP BY user_id"],
  [" ", ")"],
  [" ", "SELECT count(*) FILTER ("],
  ["-", "  WHERE invited_at < t0 + interval '7 days'"],
  ["+", "  WHERE invited_at < t0 + interval '14 days'"],
  [" ", ") AS invited_teammate"],
  [" ", "FROM firsts JOIN invites USING (user_id);"],
];

/** What changed in the query when someone edited a chart. */
export async function DiffUI() {
  const { t, lang } = await getI18n(I18N);
  return (
    <figure className="ob-ui ob-ui-diff">
      <figcaption className="ob-ui-title"><span className="ob-mono">{t({ en: "EDITED", fr: "MODIFIÉ", ar: "عُدّل", da: "تبدّل" })}</span>{t({ en: "Onboarding funnel", fr: "Entonnoir d’accueil", ar: "مسار الإعداد الأولي", da: "مسار البداية" })}<em>{day("2026-10-14", lang)} · Priya N.</em></figcaption>
      <p className="ob-diff-sum">{t({ en: <>Window changed from <s>7 days</s> to <b>14 days</b>. Invited teammate moves from 41% to 47%.</>, fr: <>Fenêtre passée de <s>7 jours</s> à <b>14 jours</b>. « Coéquipier invité » passe de 41 % à 47 %.</>, ar: <>تغيّرت النافذة من <s>7 أيام</s> إلى <b>14 يومًا</b>. وتنتقل «دعوة زميل» من {pc(41, lang)} إلى {pc(47, lang)}.</>, da: <>الفترة تبدلات من <s>7 أيام</s> ل <b>14 يوم</b>. و«عرض على زميل» طلع من {pc(41, lang)} ل {pc(47, lang)}.</> })}</p>
      <pre className="ob-diff" dir="ltr"><code>{DIFF.map(([m, x], i) => <span key={i} data-m={m === " " ? undefined : m}><i>{m}</i>{highlight(x, "sql")}{"\n"}</span>)}</code></pre>
      <p className="ob-diff-acts" aria-hidden="true"><span data-on>SQL</span><span>{t({ en: "dbt model", fr: "modèle dbt", ar: "نموذج dbt", da: "موديل dbt" })}</span><span>{t({ en: "Copy", fr: "Copier", ar: "نسخ", da: "كوبي" })}</span></p>
    </figure>
  );
}

const BILL: [Tx, Tx, number][] = [
  [{ en: "Team plan", fr: "Offre Team", ar: "خطة Team", da: "باقة Team" }, { en: "2M events and 10 seats included", fr: "2M d’événements et 10 utilisateurs inclus", ar: "2M حدث و10 مقاعد مشمولة", da: "2M حدث و10 مقاعد داخلين" }, 49],
  [{ en: "Extra events", fr: "Événements supplémentaires", ar: "أحداث إضافية", da: "أحداث زايدين" }, { en: "6M at $15 per million", fr: "6M à 15 $ le million", ar: `6M بسعر ${ltr("$15")} لكل مليون`, da: `6M ب ${ltr("$15")} على كل مليون` }, 90],
  [{ en: "Warehouse rows read", fr: "Lignes lues dans l’entrepôt", ar: "صفوف مقروءة من المستودع", da: "السطور المقروءة من المستودع" }, { en: "41.2M rows, never billed", fr: "41,2M de lignes, jamais facturées", ar: "41.2M صف، لا تُفوتر أبدًا", da: "41.2M سطر، عمرهم ما كيتخلصو" }, 0],
];

/** One month's bill, line by line: the plan, the extra events, and what is never charged. */
export async function InvoiceUI() {
  const { t, lang } = await getI18n(I18N);
  const $ = (n: number) => (lang === "fr" ? `${n.toFixed(2).replace(".", ",")} $` : lang === "en" ? `$${n.toFixed(2)}` : ltr(`$${n.toFixed(2)}`));
  return (
    <div className="ob-ui ob-ui-inv">
      <p className="ob-ui-title"><span className="ob-mono">{t({ en: "INVOICE", fr: "FACTURE", ar: "فاتورة", da: "فاكتورة" })}</span>{t({ en: "October, Team plan", fr: "Octobre, offre Team", ar: "أكتوبر، خطة Team", da: "أكتوبر، باقة Team" })}<em>{t({ en: "8M events sent", fr: "8M d’événements envoyés", ar: "8M حدث مُرسَل", da: "8M حدث تصيفطو" })}</em></p>
      <div className="ob-inv-meter" aria-hidden="true"><i /><i /></div>
      <p className="ob-inv-key"><span><i />{t({ en: "2M included", fr: "2M inclus", ar: "2M مشمولة", da: "2M داخلين" })}</span><span><i data-x />{t({ en: "6M extra", fr: "6M en plus", ar: "6M إضافية", da: "6M زايدين" })}</span></p>
      <table className="ob-inv">
        <caption className="ob-sr">{t({ en: "Invoice lines", fr: "Lignes de facture", ar: "بنود الفاتورة", da: "السطور ديال الفاكتورة" })}</caption>
        <tbody>
          {BILL.map(([k, d, v]) => <tr key={k.en}><th scope="row">{t(k)}<small>{t(d)}</small></th><td>{$(v)}</td></tr>)}
        </tbody>
        <tfoot><tr><th scope="row">{t({ en: "Due November 1", fr: "À régler le 1er novembre", ar: "تُستحق في 1 نوفمبر", da: "خاصها تتخلص ف 1 نونبر" })}</th><td>{$(139)}</td></tr></tfoot>
      </table>
      <p className="ob-inv-foot">{t({ en: "Billed yearly, the same month comes to $111.20.", fr: `Facturé à l’année, le même mois revient à ${$(111.2)}.`, ar: `بالفوترة السنوية، يبلغ الشهر نفسه ${$(111.2)}.`, da: `إلا خلّصتي بالعام، نفس الشهر كيجي ب ${$(111.2)}.` })}</p>
    </div>
  );
}

const DROPPED: [string, Tx, Tx, string][] = [
  ["user_8347", { en: "Paid search", fr: "Recherche payante", ar: "البحث المدفوع", da: "البحث المخلّص" }, { en: "Free", fr: "Gratuit", ar: "مجاني", da: "فابور" }, "2026-10-16"],
  ["user_8291", { en: "Paid search", fr: "Recherche payante", ar: "البحث المدفوع", da: "البحث المخلّص" }, { en: "Free", fr: "Gratuit", ar: "مجاني", da: "فابور" }, "2026-10-15"],
  ["user_8124", { en: "Referral", fr: "Recommandation", ar: "الإحالة", da: "التوصية" }, { en: "Team trial", fr: "Essai Team", ar: "تجربة Team", da: "تجربة Team" }, "2026-10-14"],
  ["user_8077", { en: "Organic search", fr: "Recherche naturelle", ar: "البحث الطبيعي", da: "البحث الطبيعي" }, { en: "Free", fr: "Gratuit", ar: "مجاني", da: "فابور" }, "2026-10-14"],
];

/** The people behind one funnel step: who created a project and never invited anyone. */
export async function DropListUI() {
  const { t, lang } = await getI18n(I18N);
  return (
    <div className="ob-ui ob-ui-drop">
      <p className="ob-ui-title"><span className="ob-mono">{t({ en: "STEP 2 TO 3", fr: "ÉTAPE 2 À 3", ar: "من الخطوة 2 إلى 3", da: "من الخطوة 2 ل 3" })}</span>{t({ en: "Created a project, invited nobody", fr: "A créé un projet, n’a invité personne", ar: "أنشأ مشروعًا، ولم يدعُ أحدًا", da: "دار مشروع، وما عرض على حتى واحد" })}<em>{t({ en: "1,588 people", fr: "1 588 personnes", ar: "1,588 شخصًا", da: "1,588 واحد" })}</em></p>
      <table className="ob-droplist">
        <thead><tr><th scope="col">{t({ en: "User", fr: "Utilisateur", ar: "المستخدم", da: "المستعمل" })}</th><th scope="col">{t({ en: "Source", fr: "Source", ar: "المصدر", da: "المصدر" })}</th><th scope="col">{t({ en: "Plan", fr: "Offre", ar: "الخطة", da: "الباقة" })}</th><th scope="col">{t({ en: "Signed up", fr: "Inscription", ar: "التسجيل", da: "التسجيل" })}</th></tr></thead>
        <tbody>{DROPPED.map(([u, src, plan, d]) => <tr key={u}><th scope="row" dir="ltr">{u}</th><td>{t(src)}</td><td>{t(plan)}</td><td>{day(d, lang)}</td></tr>)}</tbody>
      </table>
      <p className="ob-drop-foot" aria-hidden="true"><span>{t({ en: "Export CSV", fr: "Exporter en CSV", ar: "تصدير CSV", da: "صدّر CSV" })}</span><span>{t({ en: "Save as segment", fr: "Enregistrer comme segment", ar: "احفظ كشريحة", da: "حفظ كشريحة" })}</span><em>{t({ en: "4 of 1,588", fr: "4 sur 1 588", ar: "4 من 1,588", da: "4 من 1,588" })}</em></p>
    </div>
  );
}

