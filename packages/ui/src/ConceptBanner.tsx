type Props = {
  /** Where "Build something like this" points — the case-study page on the personal site. */
  contactHref: string;
  label?: string;
};

/** Shown on every example build: who made it and how to get one like it. */
export function ConceptBanner({ contactHref, label = "Example project by OROM UGG" }: Props) {
  return (
    <div
      role="note"
      style={{
        background: "var(--banner-bg)",
        color: "var(--banner-ink)",
        fontSize: 13,
        lineHeight: "20px",
        padding: "8px 16px",
        display: "flex",
        gap: 12,
        alignItems: "center",
        justifyContent: "center",
        flexWrap: "wrap",
      }}
    >
      <span>{label}</span>
      <a href={contactHref} style={{ color: "inherit", fontWeight: 600, textUnderlineOffset: 3 }}>
        Build something like this →
      </a>
    </div>
  );
}
