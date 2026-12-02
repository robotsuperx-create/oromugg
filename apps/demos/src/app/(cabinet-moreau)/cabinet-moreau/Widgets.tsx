"use client";
import Link from "@/kit/i18n/client";
import { SmartForm } from "@/kit/forms";
import { BASE, DEFAULT_PROFILE, TAG_LABEL, addDays, daysUntil, deadlines } from "./data";
import { useFx, useToday } from "./ui";

/** Les prochaines échéances communes à la plupart des sociétés (accueil). */
export function NextDeadlines({ n = 4 }: { n?: number }) {
  const today = useToday();
  const { l, t, mon, fmt, relDays } = useFx();
  if (!today) return <ul className="cm-nd" aria-busy="true">{Array.from({ length: n }, (_, i) => <li key={i} className="cm-nd-skel" />)}</ul>;
  const list = deadlines({ ...DEFAULT_PROFILE, tvaDay: 15 }, today, addDays(today, 150), l).filter((x) => x.tag !== "Réforme").slice(0, n);
  return (
    <ul className="cm-nd">
      {list.map((x) => (
        <li key={x.key} data-tag={x.tag}>
          <span className="cm-date" data-range={x.tag === "TVA" || undefined}><b dir="ltr">{x.tag === "TVA" ? "15–24" : Number(x.date.slice(8, 10))}</b>{mon(x.date)}</span>
          <span><span className="cm-tag">{t(TAG_LABEL[x.tag])}</span>{x.label}<small>{x.tag === "TVA" ? t({ fr: `selon votre entreprise, du 15 au 24 ${fmt(x.date, { month: "long" })}`, en: `depending on your company, 15–24 ${fmt(x.date, { month: "long" })}`, ar: `حسب مقاولتك، من 15 إلى 24 ${fmt(x.date, { month: "long" })}`, da: `على حساب الشركة ديالك، من 15 حتى ل 24 ${fmt(x.date, { month: "long" })}` }) : relDays(daysUntil(today, x.date))}</small></span>
        </li>
      ))}
    </ul>
  );
}

export function ContactForm() {
  const { t } = useFx();
  return (
    <SmartForm
      site="cm"
      fields={[
        { name: "name", label: t({ fr: "Nom et prénom", en: "Full name", ar: "الاسم الكامل", da: "السمية والكنية" }), required: true, autoComplete: "name", half: true },
        { name: "email", label: t({ fr: "E-mail", en: "Email", ar: "البريد الإلكتروني", da: "الإيميل" }), type: "email", required: true, autoComplete: "email", half: true },
        { name: "phone", label: t({ fr: "Téléphone", en: "Phone", ar: "الهاتف", da: "التيليفون" }), type: "tel", autoComplete: "tel", half: true },
        { name: "company", label: t({ fr: "Entreprise", en: "Company", ar: "المقاولة", da: "الشركة" }), autoComplete: "organization", half: true },
        { name: "topic", label: t({ fr: "Objet", en: "Subject", ar: "الموضوع", da: "على شنو" }), type: "select", required: true, options: [
          t({ fr: "Devenir client", en: "Becoming a client", ar: "أن أصبح عميلًا", da: "نولي كليان" }),
          t({ fr: "Création d’entreprise", en: "Starting a business", ar: "تأسيس مقاولة", da: "تأسيس شركة" }),
          t({ fr: "Changer d’expert-comptable", en: "Changing accountant", ar: "تغيير الخبير المحاسب", da: "نبدل المحاسب" }),
          t({ fr: "Question sur une offre", en: "A question about a package", ar: "سؤال حول عرض", da: "سؤال على شي عرض" }),
          t({ fr: "Autre demande", en: "Something else", ar: "طلب آخر", da: "شي حاجة أخرى" }),
        ] },
        { name: "message", label: t({ fr: "Votre message", en: "Your message", ar: "رسالتك", da: "الميساج ديالك" }), type: "textarea", required: true },
      ]}
      submitLabel={t({ fr: "Envoyer le message", en: "Send message", ar: "إرسال الرسالة", da: "صيفط الميساج" })}
      success={(_, v) => {
        const first = v.name?.split(" ")[0];
        const email = <bdi dir="ltr">{v.email}</bdi>;
        const slot = <Link href={`${BASE}/rendez-vous`}>{t({ fr: "réserver un créneau", en: "book a slot", ar: "حجز موعد", da: "تحجز موعد" })}</Link>;
        return (
          <>
            <p className="cm-eyebrow">{t({ fr: "Message envoyé", en: "Message sent", ar: "تم إرسال الرسالة", da: "الميساج تصيفط" })}</p>
            <h3>{t({ fr: `Merci ${first}, nous vous répondons sous 24 heures ouvrées.`, en: `Thank you, ${first}. We’ll reply within one working day.`, ar: `شكرًا ${first}، سنرد عليك خلال 24 ساعة عمل.`, da: `شكرا ${first}، غادي نجاوبوك ف 24 ساعة ديال الخدمة.` })}</h3>
            <p>{t({
              fr: <>Une réponse partira à {email}. Pour un premier échange plus rapide, vous pouvez aussi {slot} directement.</>,
              en: <>We’ll reply to {email}. For a quicker first conversation, you can also {slot} directly.</>,
              ar: <>سيصلك الرد على {email}. ولتسريع اللقاء الأول، يمكنك أيضًا {slot} مباشرة.</>,
              da: <>الجواب غادي يوصلك ف {email}. وإلا بغيتي أول لقاء يكون دغيا، تقدر حتى {slot} نيشان.</>,
            })}</p>
          </>
        );
      }}
    />
  );
}
