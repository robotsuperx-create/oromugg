"use client";
import { useState } from "react";
import { useI18n } from "@/kit/i18n/client";
import { KINDS, KIND_LIST, PROJECTS, type Kind } from "./data";
import { ProjectCard } from "./ui";

export function ProjectFilter() {
  const { t } = useI18n();
  const [k, setK] = useState<Kind | "all">("all");
  const list = PROJECTS.filter((p) => k === "all" || p.kind === k);
  return (
    <>
      <div className="ks-filters" role="group" aria-label={t({ en: "Project type", fr: "Type de projet", ar: "نوع المشروع", da: "النوع ديال المشروع" })}>
        <button aria-pressed={k === "all"} onClick={() => setK("all")}>{t({ en: "All", fr: "Tous", ar: "الكل", da: "كلشي" })} <span className="ks-mono">{PROJECTS.length}</span></button>
        {KIND_LIST.map((x) => <button key={x} aria-pressed={k === x} onClick={() => setK(x)}>{t(KINDS[x].name)} <span className="ks-mono">{PROJECTS.filter((p) => p.kind === x).length}</span></button>)}
      </div>
      <div className="ks-proj-grid">{list.map((p) => <ProjectCard key={p.slug} p={p} />)}</div>
    </>
  );
}
