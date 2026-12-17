const systems = [
  { n: '01', name: 'Agentic systems', desc: 'Orchestration, tool use, state and multi-step execution.', concepts: 'MCP · Pydantic AI · LangGraph', icon: '↗' },
  { n: '02', name: 'Knowledge systems', desc: 'Grounding model behaviour in structured and unstructured context.', concepts: 'RAG · Neo4j · Retrieval', icon: '⌘' },
  { n: '03', name: 'AI reliability', desc: 'Making behaviour observable, testable and continuously improvable.', concepts: 'Evals · Tracing · Guardrails', icon: '⌁' },
  { n: '04', name: 'Intelligent automation', desc: 'Connecting AI capabilities to high-friction operational workflows.', concepts: 'Vision · Extraction · Human review', icon: '◌' },
];

export default function SystemsAtlas() {
  return (
    <section id="systems" className="atlas-section">
      <div className="ed-shell">
        <div className="atlas-intro">
          <div><span className="ed-kicker">Field notes / 01</span><div className="atlas-index">01<span>/</span>04</div></div>
          <div>
            <h2 className="atlas-title">I work across the <em>whole system.</em></h2>
            <p className="atlas-lede">The model is one component. The engineering is everything required to make it useful, reliable and accountable.</p>
          </div>
        </div>
        <div className="atlas-grid">
          {systems.map((item) => (
            <article className="atlas-item" key={item.n}>
              <div className="atlas-item-top"><span>{item.n} / SYSTEM DOMAIN</span><span className="atlas-arrow">{item.icon}</span></div>
              <h3>{item.name}</h3>
              <p>{item.desc}</p>
              <div className="atlas-concepts">{item.concepts}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
