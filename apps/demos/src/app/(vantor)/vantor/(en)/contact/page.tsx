import { PageHero } from "@/kit/chrome";
import { getI18n, pageMeta } from "@/kit/i18n/server";
import { ContactForm } from "../../ContactForm";
import { BASE, EMAIL, SHOWROOMS, W } from "../../data";
import { I18N } from "../../i18n";

const TITLE = { en: "Showrooms and contact", fr: "Showrooms et contact", ar: "صالات العرض والتواصل", da: "الصالات والتواصل" };
export const generateMetadata = () => pageMeta(I18N, "/contact", {
  title: TITLE,
  description: {
    en: "Vantor showrooms in Geneva, Munich and Milan, open until late. Addresses, hours, phone numbers and a form that reaches a product specialist.",
    fr: "Les showrooms Vantor de Genève, Munich et Milan, ouverts tard. Adresses, horaires, téléphones et un formulaire qui arrive à un spécialiste produit.",
    ar: "صالات عرض فانتور في جنيف وميونخ وميلانو، مفتوحة حتى وقت متأخر. العناوين والمواعيد وأرقام الهاتف واستمارة تصل إلى مختصّ.",
    da: "الصالات ديال Vantor ف جنيف، ميونيخ وميلانو، محلولين حتى للعشية. العناوين، الأوقات، التيليفونات وفورمولير كيوصل لواحد المختص.",
  },
});

export default async function Page() {
  const { t } = await getI18n(I18N);
  return (
    <div className="vm-plain">
      <PageHero
        crumbs={[{ href: BASE, label: t(W.home) }, { href: `${BASE}/contact`, label: t(TITLE) }]}
        title={t(TITLE)}
        intro={t({
          en: "Every showroom has black walls, a mirror floor and someone who has driven every car on it. Write, call or walk in.",
          fr: "Chaque showroom a des murs noirs, un sol miroir et quelqu’un qui a conduit chaque voiture exposée. Écrivez, appelez ou passez.",
          ar: "في كل صالة عرض جدران سوداء وأرضية مرآة وشخص قاد كل سيارة فيها. اكتب أو اتصل أو ادخل مباشرة.",
          da: "ف كل صالة حيوط كحلين، أرض مراية وشي واحد ساق كل طوموبيل فيها. كتب، عيّط ولا دخل نيشان.",
        })}
      />
      <div className="vm-contact">
        <ul className="vm-rooms-list">
          {SHOWROOMS.map((s) => (
            <li key={s.id} id={s.id}>
              <h2>{t(s.city)}</h2>
              <address>{s.lines.map((l) => <span key={l}><bdi>{l}</bdi></span>)}</address>
              <p>{t(s.hours)}</p>
              <p><a href={`tel:${s.phone.replace(/\s/g, "")}`} dir="ltr">{s.phone}</a></p>
            </li>
          ))}
          <li>
            <h2>{t({ en: "By email", fr: "Par e-mail", ar: "عبر البريد", da: "بالإيميل" })}</h2>
            <p><a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a></p>
            <p className="vm-muted">{t({ en: "Answered by the showroom nearest you.", fr: "Traité par le showroom le plus proche de vous.", ar: "تردّ عليه صالة العرض الأقرب إليك.", da: "كتجاوب عليه الصالة اللي قريبة ليك." })}</p>
          </li>
        </ul>
        <section className="vm-contact-form" aria-labelledby="vm-write">
          <h2 id="vm-write">{t({ en: "Write to a showroom", fr: "Écrire à un showroom", ar: "اكتب إلى صالة عرض", da: "كتب لشي صالة" })}</h2>
          <ContactForm />
        </section>
      </div>
    </div>
  );
}
