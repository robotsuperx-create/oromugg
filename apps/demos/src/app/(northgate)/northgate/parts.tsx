import { pick, type Lang, type Tx } from "@/kit/i18n/core";
import { FIRM, SALES, dateIn, money, pct } from "./data";

const closed = (ago: number, l: Lang) => dateIn(new Date(Date.now() - ago * 86_400_000), l, { month: "short", day: "numeric" });

/** The fee, drawn to scale against a typical commission on one worked sale. */
export function FeeCase({ price = 760_000, where = "Elm Park", lang }: { price?: number; where?: string; lang: Lang }) {
  const t = <T,>(x: Tx<T>) => pick(lang, x);
  const usd = (n: number) => money(n, undefined, lang);
  const ours = (price * FIRM.fee) / 100;
  const theirs = FIRM.typicalFee.map((p) => (price * p) / 100);
  const [lo, hi] = FIRM.typicalFee;
  const fee = pct(FIRM.fee, lang);
  return (
    <>
      <p className="ng-label">{t({ en: `Worked example · a ${usd(price)} sale in ${where}`, fr: `Exemple chiffré · une vente à ${usd(price)} à ${where}`, ar: `مثال محسوب · بيع بقيمة ${usd(price)} في ${where}`, da: `مثال بالحساب · بيعة ب ${usd(price)} ف ${where}` })}</p>
      <ul className="ng-bars">
        <li>
          <span className="ng-bars-k">{t({ en: `Typical commission, ${lo} to ${hi}%`, fr: `Commission habituelle, de ${lo} à ${hi} %`, ar: `العمولة المعتادة، من ${lo} إلى ${hi}%`, da: `العمولة اللي معتادة، من ${lo} حتى ل ${hi}%` })}</span>
          <span className="ng-bars-v">{t({ en: `${usd(theirs[0])} to ${usd(theirs[1])}`, fr: `${usd(theirs[0])} à ${usd(theirs[1])}`, ar: `من ${usd(theirs[0])} إلى ${usd(theirs[1])}`, da: `من ${usd(theirs[0])} حتى ل ${usd(theirs[1])}` })}</span>
          <i className="ng-bar-typ" style={{ ["--a" as string]: `${(lo / hi) * 100}%` }} aria-hidden="true" />
        </li>
        <li>
          <span className="ng-bars-k">{t({ en: `Northgate, ${fee} fixed`, fr: `Northgate, ${fee} fixe`, ar: `Northgate، ${fee} ثابتة`, da: `Northgate، ${fee} ثابتة` })}</span>
          <span className="ng-bars-v">{usd(ours)}</span>
          <i className="ng-bar-us" style={{ ["--a" as string]: `${(FIRM.fee / hi) * 100}%` }} aria-hidden="true" />
        </li>
      </ul>
      <p className="ng-sell-keep">{t({
        en: <>You keep <b>{usd(theirs[0] - ours)} to {usd(theirs[1] - ours)}</b> more of your own sale.</>,
        fr: <>Vous gardez <b>{usd(theirs[0] - ours)} à {usd(theirs[1] - ours)}</b> de plus sur votre propre vente.</>,
        ar: <>تحتفظ بمبلغ إضافي <b>من {usd(theirs[0] - ours)} إلى {usd(theirs[1] - ours)}</b> من ثمن بيعك.</>,
        da: <>كيبقاو ليك <b>من {usd(theirs[0] - ours)} حتى ل {usd(theirs[1] - ours)}</b> زايدين من البيعة ديالك.</>,
      })}</p>
    </>
  );
}

/** The register of recent closings: every number the firm quotes can be checked against it. */
export function Ledger({ as: Tag = "h3", lang }: { as?: "h2" | "h3"; lang: Lang }) {
  const t = <T,>(x: Tx<T>) => pick(lang, x);
  const usd = (n: number) => money(n, undefined, lang);
  return (
    <div className="ng-ledger">
      <div className="ng-ledger-head">
        <Tag>{t({ en: "The last six closings", fr: "Les six dernières ventes", ar: "آخر ست صفقات مُبرمة", da: "آخر ستة د البيعات" })}</Tag>
        <p>{t({ en: "Street, asking price, sale price and days on the market. One of them sold under asking, and it is on the list too.", fr: "Rue, prix demandé, prix de vente et jours sur le marché. L’une d’elles s’est vendue sous le prix demandé, et elle figure aussi dans la liste.", ar: "الشارع، والسعر المطلوب، وسعر البيع، والأيام في السوق. إحداها بيعت بأقل من السعر المطلوب، وهي في القائمة أيضًا.", da: "الزنقة، الثمن المطلوب، ثمن البيع وشحال من نهار بقات فالسوق. وحدة فيهم تباعت بأقل من الثمن المطلوب، وحتى هي كاينة فاللائحة." })}</p>
      </div>
      <div className="ng-table-wrap">
        <table className="ng-ledger-table">
          <thead><tr>
            <th scope="col">{t({ en: "Closed", fr: "Vendue le", ar: "تاريخ البيع", da: "تاريخ البيع" })}</th>
            <th scope="col">{t({ en: "Street", fr: "Rue", ar: "الشارع", da: "الزنقة" })}</th>
            <th scope="col" className="ng-hide-s">{t({ en: "Quarter", fr: "Quartier", ar: "الحي", da: "الحومة" })}</th>
            <th scope="col" className="ng-num ng-hide-s">{t({ en: "Asked", fr: "Demandé", ar: "المطلوب", da: "المطلوب" })}</th>
            <th scope="col" className="ng-num">{t({ en: "Sold", fr: "Vendu", ar: "سعر البيع", da: "تباعت ب" })}</th>
            <th scope="col" className="ng-num">{t({ en: "Vs. ask", fr: "/ demandé", ar: "مقابل المطلوب", da: "مقارنة بالمطلوب" })}</th>
            <th scope="col" className="ng-num">{t({ en: "Days", fr: "Jours", ar: "الأيام", da: "الأيام" })}</th>
          </tr></thead>
          <tbody>
            {SALES.map((s) => {
              const ratio = (s.sold / s.asked) * 100;
              return (
                <tr key={s.street}>
                  <td>{closed(s.ago, lang)}</td>
                  <th scope="row">{s.street}</th>
                  <td className="ng-hide-s">{s.area}</td>
                  <td className="ng-num ng-hide-s">{usd(s.asked)}</td>
                  <td className="ng-num">{usd(s.sold)}</td>
                  <td className="ng-num" data-under={ratio < 100 || undefined}>{pct(ratio, lang)}</td>
                  <td className="ng-num">{s.days}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
