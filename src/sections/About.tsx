const facts: Array<[string, string, boolean?]> = [
  ['Role', 'Senior AI Engineer', true],
  ['Employer', 'Bahri & Mazroei (BMTC) · Group AI', true],
  ['Prior', 'Zavmo — Founding Engineer, Multi Agent Backend'],
  ['Focus', 'Agents · MCP · RAG on graphs · Evals'],
  ['Education', 'MSc Data Science, Merit · City, University of London'],
  ['Honours', 'Global STEM Leadership Scholarship'],
  ['Publications', 'Taylor & Francis / CRC Press, 2023'],
  ['Languages', 'English · Hindi · Urdu · Arabic (beginner)'],
];

export default function About() {
  return (
    <section id="about" className="ed-section">
      <div className="ed-shell">
        <div className="ed-section-head">
          <div className="ed-section-chapterbar">
            <span className="ed-kicker">Chapter · 01</span>
            <div className="ed-chapter-no">I<sup>.</sup></div>
          </div>
          <div className="ed-section-head-right">
            <h2 className="ed-h2">
              The gap between demos and production is <em>where I live</em>.
            </h2>
            <p className="ed-lede" style={{ maxWidth: 680 }}>
              A short, honest introduction — written in the same tone I use in standups.
            </p>
          </div>
        </div>

        <div className="ed-about-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <blockquote className="ed-pullquote">
              <em>“The best technology is invisible.<br />It just works.”</em>
            </blockquote>

            <div className="ed-facts">
              {facts.map(([k, v]) => (
                <div className="ed-facts-row" key={k}>
                  <span className="ed-facts-key">{k}</span>
                  <span className="ed-facts-val">{v}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <p className="ed-body ed-dropcap">
              I am a <strong>senior AI engineer</strong> with four years of experience, the last
              two shipping LLM applications and multi agent systems to production. I live in the
              layer where most AI projects stall: FastAPI services, MCP servers, RAG on knowledge
              graphs, Pydantic validated workflows, and evaluations that catch regressions before
              users do.
            </p>
            <p className="ed-body">
              I was the <strong>founding engineer</strong> on the multi agent backend at Zavmo,
              where I built a production system orchestrating AI agents, internal services and
              external APIs through a custom MCP server. Now I am building agentic tools across
              the <strong>Bahri &amp; Mazroei</strong> group in Dubai, serving trading, legal,
              finance and HR teams.
            </p>
            <p className="ed-body">
              I care about the practical side of this wave — not demos, not hype. The tooling,
              evals and plumbing that let a non technical team use an agent every day without it
              quietly breaking on them. That is where the interesting engineering lives.
            </p>
            <p className="ed-body" style={{ borderTop: '1px dashed rgba(15,13,10,0.2)', paddingTop: 16 }}>
              <em>Outside work:</em> chess, open source, long walks, and currently drafting
              <strong> Mirror</strong> — a lifelong AI reflection companion (see Projects).
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
