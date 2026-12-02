/** A lime strip that keeps moving, naming what the agency does. */
export function Band({ words }: { words: string[] }) {
  const row = [...words, ...words];
  return (
    <div className="band" dir="ltr" aria-label={words.join(", ")}>
      <div className="band-track">
        {[0, 1].map((k) => (
          <div key={k} className="band-run" aria-hidden={k === 1}>
            {row.map((w, i) => (
              <span key={i} className="band-item">
                <span dir="auto">{w}</span>
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 2l2.6 6.4L21 11l-6.4 2.6L12 20l-2.6-6.4L3 11l6.4-2.6z" fill="currentColor" /></svg>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
