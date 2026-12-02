"use client";
import { useI18n } from "@/kit/i18n/client";
import { piece, type PieceCode } from "./data";
import { Acquire } from "./ui";

/**
 * The museum wall label, used as the product card: title and year, what it is, what it is made of,
 * its size, and the price where a gallery would print the lender. The button is the one thing a
 * museum label never has. A piece sold two ways (a slice or whole) gets one button for each.
 */
export function Cartel({ code, also, className = "" }: { code: PieceCode; also?: PieceCode; className?: string }) {
  const { t } = useI18n();
  const p = piece(code);
  const q = also ? piece(also) : null;
  return (
    <div className={`sr-cartel ${className}`}>
      <p className="sr-cartel-title"><cite lang="fr">{p.title}</cite>, <span dir="ltr">{p.year}</span></p>
      <p className="sr-cartel-kind">{t(q ? p.family ?? p.kind : p.kind)}</p>
      <p className="sr-cartel-medium">{t(p.medium)}</p>
      <p className="sr-cartel-size">{t(p.size)}</p>
      {q ? (
        <div className="sr-acquire-pair">
          <Acquire code={code} label={t(p.variant ?? p.kind)} />
          <Acquire code={also!} label={t(q.variant ?? q.kind)} />
        </div>
      ) : <Acquire code={code} />}
    </div>
  );
}
