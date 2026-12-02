"use client";
import { Button, callFunction, Empty, kitText, Modal, PageHead, Skeleton, useHotkeys, useI18n, useToast } from "@orom/saas-kit";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { C, PL, TYPE } from "@/lib/copy";
import { canManage, db, markDone, useWorkspace, type Doc, type Message } from "@/lib/data";
import { IconCheck, IconFile, IconInfo, IconPen, IconPlus, IconSearch, IconTrash, IconAlert } from "@/lib/icons";
import { paragraphs } from "@/lib/insight";

const MAX = 12000;
const wordCount = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
type Draft = { id?: string; title: string; content: string; source_type: Doc["source_type"] };

const K = {
  subAdmin: { en: "The assistant only answers from these articles. Edit one and its answers change right away.", fr: "L’assistant répond uniquement à partir de ces articles. Modifiez-en un et ses réponses changent aussitôt.", ar: "لا يجيب المساعد إلا من هذه المقالات. عدّل أحدها وستتغير إجاباته فورًا.", da: "المساعد ما كيجاوب غير من هاد المقالات. بدّل شي واحد والأجوبة كيتبدّلو دغيا." },
  subAgent: { en: "The assistant only answers from these articles. Only the owner or an admin can edit them.", fr: "L’assistant répond uniquement à partir de ces articles. Seuls le propriétaire ou un admin peuvent les modifier.", ar: "لا يجيب المساعد إلا من هذه المقالات. يمكن للمالك أو المسؤول فقط تعديلها.", da: "المساعد ما كيجاوب غير من هاد المقالات. غير مول المساحة ولا الأدمين اللي يقدرو يبدّلوهم." },
  add: { en: "Add article", fr: "Ajouter un article", ar: "إضافة مقال", da: "زيد مقال" },
  addHk: { en: "Add an article", fr: "Ajouter un article", ar: "إضافة مقال", da: "زيد مقال" },
  filter: { en: "Filter articles", fr: "Filtrer les articles", ar: "تصفية المقالات", da: "فلتر المقالات" },
  typeLabel: { en: "Article type", fr: "Type d’article", ar: "نوع المقال", da: "النوع ديال المقال" },
  all: { en: "All", fr: "Tous", ar: "الكل", da: "كلشي" },
  list: { en: "Articles", fr: "Articles", ar: "المقالات", da: "المقالات" },
  none: { en: "No articles yet", fr: "Aucun article pour l’instant", ar: "لا مقالات بعد", da: "مازال حتى مقال" },
  noneAdmin: { en: "Add your shipping, returns and product policies so the assistant can answer.", fr: "Ajoutez vos conditions de livraison, de retour et vos fiches produits pour que l’assistant puisse répondre.", ar: "أضف سياسات الشحن والإرجاع والمنتجات ليتمكن المساعد من الإجابة.", da: "زيد الشروط ديال التوصيل والرجوع والمنتوجات باش يقدر المساعد يجاوب." },
  noneAgent: { en: "Once an admin adds articles, the assistant answers from them.", fr: "Dès qu’un admin ajoute des articles, l’assistant y puise ses réponses.", ar: "بمجرد أن يضيف المسؤول مقالات، سيجيب المساعد منها.", da: "غير يزيد الأدمين شي مقالات، المساعد غادي يجاوب منهم." },
  first: { en: "Add your first article", fr: "Ajouter votre premier article", ar: "أضف مقالك الأول", da: "زيد أول مقال ديالك" },
  noMatch: { en: "No matching articles", fr: "Aucun article correspondant", ar: "لا مقالات مطابقة", da: "حتى مقال ما كيتطابق" },
  noMatchB: { en: "Try another word, or add the article.", fr: "Essayez un autre mot, ou ajoutez l’article.", ar: "جرّب كلمة أخرى، أو أضف المقال.", da: "جرّب كلمة أخرى، ولا زيد المقال." },
  select: { en: "Select an article", fr: "Sélectionnez un article", ar: "اختر مقالًا", da: "ختار شي مقال" },
  selectAdmin: { en: "See exactly what the assistant can quote, and edit it.", fr: "Voyez exactement ce que l’assistant peut citer, et modifiez-le.", ar: "اطّلع على ما يمكن للمساعد اقتباسه بالضبط، وعدّله.", da: "شوف بالضبط شنو يقدر المساعد ينقل، وبدّلو." },
  selectAgent: { en: "See exactly what the assistant can quote.", fr: "Voyez exactement ce que l’assistant peut citer.", ar: "اطّلع على ما يمكن للمساعد اقتباسه بالضبط.", da: "شوف بالضبط شنو يقدر المساعد ينقل." },
  indexed: { en: "Indexed", fr: "Indexé", ar: "مفهرس", da: "مفهرس" },
  indexing: { en: "Indexing", fr: "Indexation", ar: "قيد الفهرسة", da: "كيتفهرس" },
  failed: { en: "Indexing failed", fr: "Échec de l’indexation", ar: "فشلت الفهرسة", da: "الفهرسة ما خدماتش" },
  added: { en: "added {ago}", fr: "ajouté {ago}", ar: "أُضيف {ago}", da: "تزاد {ago}" },
  edit: { en: "Edit", fr: "Modifier", ar: "تعديل", da: "بدّل" },
  del: { en: "Delete", fr: "Supprimer", ar: "حذف", da: "مسح" },
  passage: { en: "Passage {n}", fr: "Passage {n}", ar: "المقطع {n}", da: "المقطع {n}" },
  title: { en: "Title", fr: "Titre", ar: "العنوان", da: "العنوان" },
  titlePh: { en: "Returns and refunds", fr: "Retours et remboursements", ar: "الإرجاع والاسترداد", da: "الرجوع والتعويض" },
  type: { en: "Type", fr: "Type", ar: "النوع", da: "النوع" },
  faqOpt: { en: "FAQ (question, then answer)", fr: "FAQ (question, puis réponse)", ar: "أسئلة شائعة (السؤال ثم الإجابة)", da: "أسئلة متكررة (السؤال ومن بعد الجواب)" },
  content: { en: "Content", fr: "Contenu", ar: "المحتوى", da: "المحتوى" },
  contentPh: { en: "Write one topic per paragraph. Leave a blank line between topics: each paragraph becomes a passage the assistant can quote.", fr: "Un sujet par paragraphe. Laissez une ligne vide entre deux sujets : chaque paragraphe devient un passage que l’assistant peut citer.", ar: "اكتب موضوعًا واحدًا في كل فقرة، واترك سطرًا فارغًا بين المواضيع: تصبح كل فقرة مقطعًا يمكن للمساعد اقتباسه.", da: "كتب موضوع واحد فكل فقرة. خلّي سطر خاوي بين المواضيع: كل فقرة كتولّي مقطع يقدر المساعد ينقلو." },
  count: { en: "{c} of {max} characters", fr: "{c} sur {max} caractères", ar: "{c} من {max} حرف", da: "{c} من {max} حرف" },
  willSplit: { en: "Will be indexed as {passages}", fr: "Sera indexé en {passages}", ar: "ستتم فهرسته في {passages}", da: "غادي يتفهرس ف {passages}" },
  save: { en: "Save and re-index", fr: "Enregistrer et réindexer", ar: "حفظ وإعادة الفهرسة", da: "سجّل وعاود فهرس" },
  addIndex: { en: "Add and index", fr: "Ajouter et indexer", ar: "إضافة وفهرسة", da: "زيد وفهرس" },
  newArticle: { en: "New article", fr: "Nouvel article", ar: "مقال جديد", da: "مقال جديد" },
  editing: { en: "Editing", fr: "Modification", ar: "تعديل", da: "كتبدّل" },
  savedToast: { en: "Article saved and indexed as {passages}", fr: "Article enregistré et indexé en {passages}", ar: "حُفظ المقال وفُهرس في {passages}", da: "المقال تسجّل وتفهرس ف {passages}" },
  notSaved: { en: "The article was not saved. Try again.", fr: "L’article n’a pas été enregistré. Réessayez.", ar: "لم يُحفظ المقال. حاول مجددًا.", da: "المقال ما تسجّلش. عاود جرّب." },
  idxFail: { en: "Saved, but indexing failed. Open the article and save it again.", fr: "Enregistré, mais l’indexation a échoué. Ouvrez l’article et enregistrez-le à nouveau.", ar: "حُفظ المقال لكن فشلت فهرسته. افتحه واحفظه مرة أخرى.", da: "تسجّل، ولكن الفهرسة ما خدماتش. حلّ المقال وعاود سجّلو." },
  delFail: { en: "The article was not deleted. Try again.", fr: "L’article n’a pas été supprimé. Réessayez.", ar: "لم يُحذف المقال. حاول مجددًا.", da: "المقال ما تمسحش. عاود جرّب." },
  deleted: { en: "Article deleted", fr: "Article supprimé", ar: "تم حذف المقال", da: "المقال تمسح" },
  delTitle: { en: "Delete this article?", fr: "Supprimer cet article ?", ar: "حذف هذا المقال؟", da: "تمسح هاد المقال؟" },
  delBody: { en: "The assistant will stop using “{title}” in its answers. Past conversations keep their text.", fr: "L’assistant n’utilisera plus « {title} » dans ses réponses. Les conversations passées gardent leur texte.", ar: "سيتوقف المساعد عن استخدام «{title}» في إجاباته. تحتفظ المحادثات السابقة بنصها.", da: "المساعد غادي يحبس ما يستعملش «{title}» فالأجوبة ديالو. المحادثات اللي فاتو كيبقاو كيف ما هوما." },
  keep: { en: "Keep article", fr: "Garder l’article", ar: "الاحتفاظ بالمقال", da: "خلّي المقال" },
  delArticle: { en: "Delete article", fr: "Supprimer l’article", ar: "حذف المقال", da: "مسح المقال" },
  health: { en: "Article health", fr: "Santé de l’article", ar: "صحة المقال", da: "الصحة ديال المقال" },
  live: { en: "Live check", fr: "Vérification en direct", ar: "فحص مباشر", da: "فحص مباشر" },
  hGood: { en: "Ready to answer", fr: "Prêt à répondre", ar: "جاهز للإجابة", da: "واجد يجاوب" },
  hMid: { en: "Could be clearer", fr: "Peut être amélioré", ar: "يمكن تحسينه", da: "يقدر يتحسّن" },
  hLow: { en: "Needs work", fr: "À retravailler", ar: "يحتاج إلى عمل", da: "خاصو الخدمة" },
  cIdx: { en: "Indexed and searchable", fr: "Indexé et consultable", ar: "مفهرس وقابل للبحث", da: "مفهرس وكيبان فالبحث" },
  cIdxWait: { en: "Still indexing", fr: "Indexation en cours", ar: "ما زال قيد الفهرسة", da: "مازال كيتفهرس" },
  cIdxFail: { en: "Indexing failed: save it again", fr: "Échec de l’indexation : enregistrez-le à nouveau", ar: "فشلت الفهرسة: احفظه مرة أخرى", da: "الفهرسة ما خدماتش: عاود سجّلو" },
  cIdxNew: { en: "Indexed when you save", fr: "Indexé à l’enregistrement", ar: "تتم الفهرسة عند الحفظ", da: "كيتفهرس ملي تسجّل" },
  cLenOk: { en: "{words}, enough detail to quote", fr: "{words}, assez de détails à citer", ar: "{words}، تفاصيل كافية للاقتباس", da: "{words}، فيه تفاصيل كافية باش ينقل منو" },
  cLenShort: { en: "Only {words}: add the details customers ask about", fr: "Seulement {words} : ajoutez les détails que demandent les clients", ar: "{words} فقط: أضف التفاصيل التي يسأل عنها العملاء", da: "غير {words}: زيد التفاصيل اللي كيسوّلو عليها الكليان" },
  cSplit: { en: "Split into {passages}", fr: "Découpé en {passages}", ar: "مقسّم إلى {passages}", da: "مقسوم ل {passages}" },
  cOneBlock: { en: "One block of text: separate topics with a blank line", fr: "Un seul bloc : séparez les sujets par une ligne vide", ar: "كتلة نص واحدة: افصل المواضيع بسطر فارغ", da: "بلوك واحد ديال النص: فرّق المواضيع بسطر خاوي" },
  cShort: { en: "Passages are short enough to quote", fr: "Passages assez courts pour être cités", ar: "المقاطع قصيرة بما يكفي للاقتباس", da: "المقاطع قصار كفاية باش ينقل منهم" },
  cLong: { en: "Passage {n} is long ({words}): split it", fr: "Le passage {n} est long ({words}) : scindez-le", ar: "المقطع {n} طويل ({words}): قسّمه", da: "المقطع {n} طويل ({words}): قسمو" },
  cCited: { en: "{cited} in the last 30 days", fr: "{cited} ces 30 derniers jours", ar: "{cited} خلال آخر 30 يومًا", da: "{cited} فآخر 30 يوم" },
  cNotCited: { en: "Not cited in the last 30 days", fr: "Pas cité ces 30 derniers jours", ar: "لم يُستشهد به خلال آخر 30 يومًا", da: "ما تستعمل حتى مرة فآخر 30 يوم" },
  hNote: { en: "Worked out from the article itself and how often answers cite it.", fr: "Calculée à partir de l’article et de la fréquence de ses citations.", ar: "تُحسب من المقال نفسه ومن عدد مرات الاستشهاد به.", da: "كتتحسب من المقال براسو ومن شحال من مرة تستعمل فالأجوبة." },
};

export default function KnowledgePage() {
  return <Suspense fallback={null}><Knowledge /></Suspense>;
}

function Knowledge() {
  const { ws, role } = useWorkspace();
  const admin = canManage(role);
  const toast = useToast();
  const router = useRouter();
  const params = useSearchParams();
  const { tx, plural, ago, num } = useI18n();
  const selected = params.get("d");
  const [docs, setDocs] = useState<Doc[] | null>(null);
  const [cites, setCites] = useState<Map<string, number>>(new Map());
  const [editing, setEditing] = useState<Draft | null>(null);
  const [saving, setSaving] = useState(false);
  const [confirmDel, setConfirmDel] = useState<Doc | null>(null);
  const [q, setQ] = useState("");
  const [type, setType] = useState<"all" | Doc["source_type"]>("all");
  const searchRef = useRef<HTMLInputElement>(null);
  const fresh = (title = ""): Draft => ({ source_type: "text", title, content: "" });

  // "Add a help article" from the command palette or the overview opens the editor, optionally with a title.
  useEffect(() => {
    if (params.get("new") !== "1" || !role) return;
    if (admin) setEditing(fresh(params.get("title") ?? ""));
    router.replace(selected ? `/knowledge?d=${selected}` : "/knowledge");
  }, [params, router, selected, admin, role]);
  useHotkeys([
    ...(admin ? [{ keys: "c", label: K.addHk, group: C.knowledge, run: () => setEditing(fresh()) }] : []),
    { keys: "f", label: K.filter, group: C.knowledge, run: () => searchRef.current?.focus() },
  ]);

  const load = useCallback(async () => {
    const { data } = await db().from("sp_documents").select("*").order("created_at", { ascending: false });
    setDocs((data as Doc[]) ?? []);
  }, []);
  useEffect(() => {
    load();
    const since = new Date(Date.now() - 30 * 86_400_000).toISOString();
    db().from("sp_messages").select("sources").eq("role", "bot").gte("created_at", since).then(({ data }) => {
      const m = new Map<string, number>();
      for (const x of (data as Pick<Message, "sources">[]) ?? []) for (const s of x.sources ?? []) m.set(s.document_id, (m.get(s.document_id) ?? 0) + 1);
      setCites(m);
    });
  }, [load]);

  const current = docs?.find((d) => d.id === selected) ?? null;
  const visible = useMemo(() => {
    const s = q.trim().toLowerCase();
    return (docs ?? []).filter((d) => (type === "all" || d.source_type === type) && (!s || `${d.title} ${d.content}`.toLowerCase().includes(s)));
  }, [docs, q, type]);
  // On wide screens show the first article instead of an empty pane.
  useEffect(() => {
    if (!docs?.length || selected || params.get("new") === "1") return;
    if (matchMedia("(min-width: 1100px)").matches) router.replace(`/knowledge?d=${docs[0].id}`);
  }, [docs, selected, params, router]);

  async function save() {
    if (!editing?.title.trim() || !editing.content.trim() || !ws) return;
    setSaving(true);
    const payload = { title: editing.title.trim(), content: editing.content.trim(), source_type: editing.source_type, status: "processing" as const };
    const res = editing.id
      ? await db().from("sp_documents").update(payload).eq("id", editing.id).select("id").single()
      : await db().from("sp_documents").insert({ ...payload, workspace_id: ws.id }).select("id").single();
    if (res.error || !res.data) {
      setSaving(false);
      return toast(res.error?.code === "P0001" ? res.error.message : K.notSaved, "bad");
    }
    const id = res.data.id as string;
    markDone("article");
    setEditing(null);
    await load();
    router.push(`/knowledge?d=${id}`);
    try {
      let from = 0, total = 0;
      for (let round = 0; round < 6; round++) {
        const out = await callFunction<{ chunks: number; next: number; done: boolean }>("sp-ingest", { document_id: id, from });
        total = out.chunks; from = out.next;
        if (out.done) break;
      }
      toast(tx(K.savedToast, { passages: plural(total, PL.passages) }), "good");
    } catch {
      toast(K.idxFail, "bad");
    }
    setSaving(false);
    load();
  }

  async function remove(d: Doc) {
    const { error } = await db().from("sp_documents").delete().eq("id", d.id);
    setConfirmDel(null);
    if (error) return toast(K.delFail, "bad");
    toast(K.deleted, "good");
    router.push("/knowledge");
    load();
  }

  const status = (d: Doc) => (d.status === "ready" ? tx(K.indexed) : d.status === "processing" ? tx(K.indexing) : tx(K.failed));

  return (
    <>
      <PageHead
        title={C.knowledge}
        sub={tx(admin ? K.subAdmin : K.subAgent)}
        actions={admin ? <Button variant="primary" onClick={() => setEditing(fresh())}><IconPlus size={16} />{tx(K.add)}</Button> : undefined}
      />
      <div className="kb" data-editing={editing ? "" : undefined} data-open={selected || editing ? "" : undefined}>
        <section className="k-panel kb-list" aria-label={tx(K.list)}>
          <div className="kb-tools">
            <label className="ib-search">
              <IconSearch size={15} />
              <span className="sr-only">{tx(K.filter)}</span>
              <input ref={searchRef} value={q} onChange={(e) => setQ(e.target.value)} placeholder={tx(K.filter)} onKeyDown={(e) => { if (e.key === "Escape") { setQ(""); e.currentTarget.blur(); } }} />
              <kbd aria-hidden>F</kbd>
            </label>
            <div className="seg-mini seg-xs" role="radiogroup" aria-label={tx(K.typeLabel)}>
              {(["all", "text", "faq"] as const).map((t) => <button key={t} type="button" role="radio" aria-checked={type === t} onClick={() => setType(t)}>{t === "all" ? tx(K.all) : tx(TYPE[t])}</button>)}
            </div>
          </div>
          {!docs ? (
            <div className="pad stack"><Skeleton h={48} /><Skeleton h={48} /><Skeleton h={48} /></div>
          ) : docs.length === 0 ? (
            <Empty title={K.none} body={tx(admin ? K.noneAdmin : K.noneAgent)} action={admin ? <Button variant="primary" onClick={() => setEditing(fresh())}><IconPlus size={16} />{tx(K.first)}</Button> : undefined} />
          ) : visible.length === 0 ? (
            <Empty title={K.noMatch} body={tx(K.noMatchB)} />
          ) : (
            <ul className="kb-items">
              {visible.map((d) => {
                const h = healthOf(d.content, d.status, cites.get(d.id) ?? 0);
                return (
                  <li key={d.id}>
                    <Link href={`/knowledge?d=${d.id}`} className="kb-item" aria-current={d.id === selected && !editing ? "true" : undefined} onClick={() => setEditing(null)}>
                      <span className="kb-ring" style={{ ["--p" as string]: h.score }} data-tone={h.tone} aria-hidden><span>{num(h.score)}</span></span>
                      <span className="kb-item-main">
                        <strong>{d.title}</strong>
                        <span className="kb-meta">
                          <span>{tx(TYPE[d.source_type])}</span>
                          <span>{d.status === "ready" ? plural(d.chunk_count, PL.passages) : status(d)}</span>
                          {(cites.get(d.id) ?? 0) > 0 && <span className="kb-cites">{plural(cites.get(d.id)!, PL.citations)}</span>}
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {editing ? (
          <Editor draft={editing} setDraft={setEditing} saving={saving} onSave={save} onCancel={() => setEditing(null)} />
        ) : (
          <section className="k-panel kb-doc" aria-label={current?.title ?? tx(K.select)}>
            {!current ? (
              <Empty title={K.select} body={tx(admin ? K.selectAdmin : K.selectAgent)} />
            ) : (
              <article>
                <header className="kb-doc-head">
                  <nav className="kb-crumb" aria-label={tx(C.knowledge)}><Link href="/knowledge">{tx(C.knowledge)}</Link><span aria-hidden>/</span><span>{tx(TYPE[current.source_type])}</span></nav>
                  <div className="kb-doc-title">
                    <h2>{current.title}</h2>
                    {admin && (
                      <div className="k-page-actions">
                        <Button size="sm" onClick={() => setEditing({ id: current.id, title: current.title, content: current.content, source_type: current.source_type })}><IconPen size={14} />{tx(K.edit)}</Button>
                        <Button size="sm" variant="danger" onClick={() => setConfirmDel(current)}><IconTrash size={14} />{tx(K.del)}</Button>
                      </div>
                    )}
                  </div>
                  <p className="kb-doc-meta">
                    <span className={`kb-status kb-status-${current.status}`}>{status(current)}</span>
                    <span>{plural(wordCount(current.content), PL.words)}</span>
                    <span>{tx(K.added, { ago: ago(current.created_at) })}</span>
                  </p>
                </header>
                <div className="kb-passages">
                  {paragraphs(current.content).map((p, i) => (
                    <div key={i} className="kb-passage">
                      <span className="kb-pn" aria-label={tx(K.passage, { n: i + 1 })}>{num(i + 1)}</span>
                      <p dir="auto">{p}</p>
                    </div>
                  ))}
                </div>
              </article>
            )}
          </section>
        )}

        <Health content={editing ? editing.content : current?.content ?? null} status={editing ? null : current?.status ?? null} cites={editing ? (editing.id ? cites.get(editing.id) ?? 0 : 0) : current ? cites.get(current.id) ?? 0 : 0} live={!!editing} />
      </div>

      <Modal
        open={!!confirmDel}
        onClose={() => setConfirmDel(null)}
        title={K.delTitle}
        footer={
          <>
            <Button variant="ghost" onClick={() => setConfirmDel(null)}>{tx(K.keep)}</Button>
            <Button variant="danger" onClick={() => confirmDel && remove(confirmDel)}>{tx(K.delArticle)}</Button>
          </>
        }
      >
        <p>{tx(K.delBody, { title: confirmDel?.title ?? "" })}</p>
      </Modal>
    </>
  );
}

/* ------------------------------------------------------------------ inline editor */
function Editor({ draft, setDraft, saving, onSave, onCancel }: { draft: Draft; setDraft: (d: Draft | null) => void; saving: boolean; onSave: () => void; onCancel: () => void }) {
  const { tx, num, plural } = useI18n();
  const title = useRef<HTMLInputElement>(null);
  const area = useRef<HTMLTextAreaElement>(null);
  // start on the first field to fill
  useEffect(() => {
    (draft.title ? area : title).current?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    const el = area.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.max(320, el.scrollHeight + 2)}px`;
  }, [draft.content]);
  const passages = paragraphs(draft.content).length;
  const ok = !!draft.title.trim() && !!draft.content.trim();
  return (
    <section className="k-panel kb-doc kb-editor" aria-label={tx(draft.id ? K.editing : K.newArticle)}>
      <form onSubmit={(e) => { e.preventDefault(); if (ok) onSave(); }} onKeyDown={(e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey) && ok) { e.preventDefault(); onSave(); } if (e.key === "Escape" && !saving) onCancel(); }}>
        <header className="kb-doc-head">
          <nav className="kb-crumb" aria-label={tx(C.knowledge)}><span>{tx(C.knowledge)}</span><span aria-hidden>/</span><span>{tx(draft.id ? K.editing : K.newArticle)}</span></nav>
          <label className="sr-only" htmlFor="kb-title">{tx(K.title)}</label>
          <input id="kb-title" ref={title} className="kb-title-input" value={draft.title} maxLength={200} dir="auto" placeholder={tx(K.titlePh)} onChange={(e) => setDraft({ ...draft, title: e.target.value })} />
          <div className="kb-type">
            <label htmlFor="kb-type">{tx(K.type)}</label>
            <select id="kb-type" className="k-select" value={draft.source_type} onChange={(e) => setDraft({ ...draft, source_type: e.target.value as Doc["source_type"] })}>
              <option value="text">{tx(C.ty_text)}</option>
              <option value="faq">{tx(K.faqOpt)}</option>
            </select>
          </div>
        </header>
        <label className="sr-only" htmlFor="kb-body">{tx(K.content)}</label>
        <textarea id="kb-body" ref={area} className="kb-body-input" value={draft.content} maxLength={MAX} dir="auto" placeholder={tx(K.contentPh)} onChange={(e) => setDraft({ ...draft, content: e.target.value })} />
        <footer className="kb-editor-bar">
          <span className="kb-editor-count">{tx(K.count, { c: num(draft.content.length), max: num(MAX) })}</span>
          <span className="kb-editor-split">{passages > 0 && tx(K.willSplit, { passages: plural(passages, PL.passages) })}</span>
          <Button type="button" variant="ghost" onClick={onCancel} disabled={saving}>{tx(kitText.cancel)}</Button>
          <Button type="submit" variant="primary" busy={saving} disabled={!ok}>{tx(draft.id ? K.save : K.addIndex)}</Button>
        </footer>
      </form>
    </section>
  );
}

/* ------------------------------------------------------------------ health */
type HealthItem = { ok: boolean | null; text: string };
function healthOf(content: string, status: Doc["status"] | null, cited: number) {
  const paras = paragraphs(content);
  const words = wordCount(content);
  const longest = paras.reduce((m, p, i) => { const w = wordCount(p); return w > m.w ? { w, i } : m; }, { w: 0, i: 0 });
  let score = 0;
  score += status === "ready" ? 40 : status === "processing" ? 25 : status === null ? 30 : 0;
  score += words >= 60 ? 15 : Math.round((words / 60) * 15);
  score += paras.length >= 2 ? 15 : paras.length === 1 ? 5 : 0;
  score += longest.w <= 120 ? 15 : longest.w <= 200 ? 8 : 0;
  score += cited > 0 ? 15 : 5;
  score = Math.max(0, Math.min(100, score));
  return { score, tone: score >= 80 ? "good" : score >= 55 ? "mid" : "low", words, paras, longest };
}

function Health({ content, status, cites, live }: { content: string | null; status: Doc["status"] | null; cites: number; live: boolean }) {
  const { tx, plural, num } = useI18n();
  if (content == null) return <aside className="k-panel kb-health kb-health-empty" aria-hidden />;
  const h = healthOf(content, status, cites);
  const items: HealthItem[] = [
    status === null ? { ok: null, text: tx(K.cIdxNew) } : status === "ready" ? { ok: true, text: tx(K.cIdx) } : status === "processing" ? { ok: null, text: tx(K.cIdxWait) } : { ok: false, text: tx(K.cIdxFail) },
    h.words >= 60 ? { ok: true, text: tx(K.cLenOk, { words: plural(h.words, PL.words) }) } : { ok: false, text: tx(K.cLenShort, { words: plural(h.words, PL.words) }) },
    h.paras.length >= 2 ? { ok: true, text: tx(K.cSplit, { passages: plural(h.paras.length, PL.passages) }) } : { ok: false, text: tx(K.cOneBlock) },
    h.longest.w <= 120 ? { ok: true, text: tx(K.cShort) } : { ok: false, text: tx(K.cLong, { n: h.longest.i + 1, words: plural(h.longest.w, PL.words) }) },
    cites > 0 ? { ok: true, text: plural(cites, PL.citedRecent) } : { ok: null, text: tx(K.cNotCited) },
  ];
  return (
    <aside className="k-panel kb-health" aria-label={tx(K.health)}>
      <header>
        <h3>{tx(live ? K.live : K.health)}</h3>
        <div className="kb-score" data-tone={h.tone}>
          <span className="kb-ring kb-ring-lg" style={{ ["--p" as string]: h.score }} data-tone={h.tone} aria-hidden><span>{num(h.score)}</span></span>
          <span><b>{tx(h.tone === "good" ? K.hGood : h.tone === "mid" ? K.hMid : K.hLow)}</b><small dir="ltr">{num(h.score)}/100</small></span>
        </div>
      </header>
      <ul className="kb-checks">
        {items.map((i, k) => (
          <li key={k} data-ok={i.ok === true ? "" : undefined} data-bad={i.ok === false ? "" : undefined}>
            <span className="kb-check-ic" aria-hidden>{i.ok === true ? <IconCheck size={13} /> : i.ok === false ? <IconAlert size={13} /> : <IconInfo size={13} />}</span>
            <span>{i.text}</span>
          </li>
        ))}
      </ul>
      <p className="kb-health-note"><IconFile size={13} />{tx(K.hNote)}</p>
    </aside>
  );
}
