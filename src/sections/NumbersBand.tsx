const items: Array<{ big: string; label: string }> = [
  { big: '2,500+', label: 'Learners served\\nin production at Zavmo' },
  { big: '20k+', label: 'Connected entities\\nin the Zavmo knowledge graph' },
  { big: '240+', label: 'Learning events captured\\nper day via xAPI' },
  { big: '6', label: 'Business divisions and\\nfunctions at BMTC' },
  { big: '4', label: 'Stages in the Zavmo\\n4D learning model' },
  { big: '1', label: 'Open-source agent\\nevaluation library' },
];

export default function NumbersBand() {
  return (
    <section className="ed-numbers" aria-label="Selected engineering metrics">
      <div className="ed-shell">
        <div className="lab-numbers-heading">
          <span className="ed-kicker">Selected engineering metrics</span>
          <span className="ed-mono-label">Production / product / open source</span>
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
