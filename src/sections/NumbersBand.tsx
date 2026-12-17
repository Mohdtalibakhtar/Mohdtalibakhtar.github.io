const items: Array<{ big: string; label: string }> = [
  { big: '2,500+', label: 'Learners served\nin production' },
  { big: '20k+', label: 'Entities in the\nZavmo knowledge graph' },
  { big: '240+', label: 'xAPI events captured\nper day' },
  { big: '6', label: 'Business divisions\nI build AI for at BMTC' },
  { big: '3', label: 'Products shipped\nend-to-end, solo' },
  { big: '1', label: 'OSS library published\non PyPI' },
];

export default function NumbersBand() {
  return (
    <section className="ed-numbers">
      <div className="ed-shell">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 20 }}>
          <span className="ed-kicker">By the numbers</span>
          <span className="ed-mono-label">Updated Dec 2026</span>
        </div>
        <div className="ed-numbers-grid">
          {items.map((it) => (
            <div key={it.label} className="ed-num">
              <div className="ed-num-big">{it.big}</div>
              <div className="ed-num-label" style={{ whiteSpace: 'pre-line' }}>{it.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
