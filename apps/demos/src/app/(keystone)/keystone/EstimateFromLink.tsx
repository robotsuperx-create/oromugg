"use client";
import { useSearchParams } from "next/navigation";
import { KINDS, type Kind } from "./data";
import { Estimator } from "./ui";

export function EstimateFromLink() {
  const t = useSearchParams().get("type");
  const kind = t && t in KINDS ? (t as Kind) : undefined;
  return <Estimator key={kind ?? "none"} initialKind={kind} />;
}
