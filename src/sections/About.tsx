const facts: Array<[string, string]> = [
  ['Current role', 'Senior AI Engineer · BMTC'],
  ['Previous', 'Founding Applied AI Engineer · Zavmo'],
  ['Engineering', 'Agent orchestration · MCP · RAG · Evaluation'],
  ['Education', 'MSc Data Science, Merit · City, University of London'],
  ['Scholarship', 'Global STEM Leadership Scholarship'],
  ['Publication', 'Taylor & Francis / CRC Press · 2023'],
  ['Base', 'Dubai, UAE'],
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
            <h2 className="ed-h2">The gap between demos and production is <em>where I work</em>.</h2>
            <p className="ed-lede" style={{ maxWidth: 680 }}>
              Applied AI engineering, with an emphasis on dependable systems, measurable behaviour and real operational value.
            </p>
          </div>
        </div>

        <div className="ed-about-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <blockquote className="ed-pullquote">
              <em>“The hard part is not making an agent respond. It is making the whole system dependable.”</em>
            </blockquote>
            <div className="ed-facts" aria-label="Professional profile">
              {facts.map(([key, value]) => (
                <div className="ed-facts-row" key={key}>
                  <span className="ed-facts-key">{key}</span>
                  <span className="ed-facts-val">{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lab-about-copy">
            <p className="ed-body ed-dropcap">
              I am an <strong>applied AI engineer</strong> focused on the systems around language models:
              orchestration, retrieval, service design, evaluation, observability and the interfaces that
              make AI useful to people doing real work.
            </p>
            <p className="ed-body">
              At <strong>Bahri &amp; Mazroei</strong>, I build agentic tools for business workflows, including
              automation that helps estimators interpret lighting requirements, drawings and product
              information. The work is grounded in operational constraints: ambiguous inputs, catalogue
              terminology and decisions that need to be checked.
            </p>
            <p className="ed-body">
              Before that, I was a <strong>founding engineer at Zavmo</strong>, where I built the multi-agent
              backend for a 4D learning platform. That meant coordinating specialist agents, grounding
              responses in a knowledge graph, connecting services through MCP and instrumenting workflows
              so behaviour could be evaluated rather than assumed.
            </p>
            <p className="ed-body">
              My engineering bias is pragmatic: choose the simplest architecture that meets the reliability
              requirement, make failure visible, and measure whether the system is improving the workflow.
              I am particularly interested in staff-level applied AI engineering and system architecture.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
