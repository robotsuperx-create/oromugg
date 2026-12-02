"use client";
import { translate, type Lang, type Tx } from "./i18n-core";

/** A CSV column. `label` (the header) can be a `{ en, fr, ar, da }` object; pass the language to toCsv/downloadCsv. */
export type CsvColumn<T> = { label: Tx; value: (row: T) => string | number | boolean | null | undefined };

/**
 * RFC 4180 CSV with a BOM so spreadsheet apps open accented and Arabic text correctly. Headers are
 * written in `lang`; values are written as given (keep numbers as numbers so spreadsheets can sum them).
 */
export function toCsv<T>(rows: T[], columns: CsvColumn<T>[], lang: Lang = "en") {
  const cell = (v: unknown) => {
    if (v == null) return "";
    let s = String(v);
    // keep spreadsheet formulas from running when the file is opened
    if (/^[=+\-@\t\r]/.test(s) && !/^-?\d+(\.\d+)?$/.test(s)) s = `'${s}`;
    return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const lines = [columns.map((c) => cell(translate(c.label, lang))).join(","), ...rows.map((r) => columns.map((c) => cell(c.value(r))).join(","))];
  return "﻿" + lines.join("\r\n") + "\r\n";
}

/** Downloads rows as a CSV file. Pass `lang` from `useI18n()` to get translated headers. */
export function downloadCsv<T>(filename: string, rows: T[], columns: CsvColumn<T>[], lang: Lang = "en") {
  const blob = new Blob([toCsv(rows, columns, lang)], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename.endsWith(".csv") ? filename : `${filename}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** "supportly-conversations-2026-10-23.csv" (file names stay ASCII in every language). */
export const csvName = (app: string, what: string) => {
  const d = new Date();
  return `${app}-${what}-${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}.csv`;
};
