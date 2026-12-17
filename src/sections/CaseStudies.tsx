type CaseStudy = {
  id: string;
  number: string;
  title: string;
  role: string;
  context: string;
  challenge: string;
  approach: Array<[string, string]>;
  outcome: string;
  stack: string[];
  note?: string;
};

const cases: CaseStudy[] = [
  {
    id: 'bmtc',
    number: 'Case 01 / Enterprise AI',
    title: 'From lighting enquiries to quote-ready workflows.',
    role: 'Senior AI Engineer · Bahri & Mazroei (BMTC) · 2026 — present',
    context:
      'At Bahri & Mazroei I lead applied AI systems that help business teams move from unstructured client input to faster, more consistent operational decisions. One active workstream automates lighting estimation and quantity takeoff for the Technical Services division.',
    challenge:
      'A request can arrive as an email, a spec sheet or a drawing. The system has to interpret the requirement, understand product terminology and variants, use drawing legends where relevant, and map the result to the right catalogue items. Classification is the critical failure point — a broad label like "recessed light" is rarely a precise enough product match.',
    approach: [
      ['01 / Understand', 'Extract requirements and relevant entities from client communications and technical documents.'],
      ['02 / Ground', 'Use the product catalogue, terminology and drawing legends as the reference context for interpretation.'],
      ['03 / Resolve', 'Map descriptions to the right product categories and catalogue entries, making ambiguity explicit so humans can resolve it.'],
      ['04 / Prepare', 'Support quantity takeoff and quotation preparation with outputs the estimator can check and sign off.'],
    ],
    outcome:
      'A practical automation workflow built around the estimator’s existing process — not a standalone chatbot. The focus is reducing repetitive interpretation while keeping product selection and quotation decisions reviewable.',
    stack: ['Python', 'FastAPI', 'Azure', 'React', 'MCP', 'RAG', 'Document understanding'],
    note: 'Work in progress',
  },
  {
    id: 'zavmo',
    number: 'Case 02 / Multi-agent learning',
    title: 'A multi-agent learning platform built for real learners.',
    role: 'Founding Applied AI Engineer · Zavmo · 2025 — 2026',
    context:
      'At Zavmo I architected and built the Python backend behind a 4D learning platform supporting Discover, Discuss, Deliver and Demonstrate experiences for university partners and corporate L&D teams.',
    challenge:
      'Learning workflows need more than a single prompt. Different stages need different specialist behaviours, shared learner context, curriculum-grounded retrieval, reliable service integrations and a way to observe whether multi-step agent workflows are actually performing as intended.',
    approach: [
      ['01 / Orchestrate', 'Designed specialist agents for tutoring, assessment and evaluation, coordinated through backend services and a custom MCP server.'],
      ['02 / Ground', 'Built RAG pipelines over a Neo4j knowledge graph connecting curriculum, OFQUAL qualifications, NOS standards and job-role entities.'],
      ['03 / Stream', 'Connected speech-to-text, LLM inference and text-to-speech into a sub-second real-time voice experience.'],
      ['04 / Measure', 'Added xAPI learning-event capture, automated agent evaluations in CI and tracing with Logfire and OpenTelemetry.'],
    ],
    outcome:
      'A production backend serving 2,500+ learners, with a knowledge graph of 20,000+ connected entities and an event pipeline capturing 240+ learning events per day.',
    stack: ['Python', 'FastAPI', 'Django', 'Pydantic AI', 'MCP', 'Neo4j', 'Postgres', 'DynamoDB', 'OpenTelemetry', 'Logfire'],
    note: 'Production system',
  },
];

export default function CaseStudies() {
  return (
    <section id="case-studies" className="ed-section ed-case-section" aria-label="Case studies">
      <div className="ed-shell">
        <div className="ed-section-head">
          <div className="ed-section-chapterbar">
            <span className="ed-kicker">Chapter · 02</span>
            <div className="ed-chapter-no">II<sup>.</sup></div>
          </div>
          <div className="ed-section-head-right">
            <h2 className="ed-h2">
              Two systems, <em>problem to production</em>.
            </h2>
            <p className="ed-lede" style={{ maxWidth: 680 }}>
              Deep dives on the two roles where I owned the AI engineering end to end. The rest of the CV supports these.
            </p>
          </div>
        </div>

        <div className="ed-case-list">
          {cases.map((c) => (
            <article key={c.id} className="ed-case">
              <header className="ed-case-head">
                <span className="ed-case-number">{c.number}</span>
                {c.note && <span className="ed-case-note">{c.note}</span>}
              </header>
              <h3 className="ed-case-title">{c.title}</h3>
              <div className="ed-case-role">{c.role}</div>

              <div className="ed-case-body">
                <div>
                  <div className="ed-case-label">Context</div>
                  <p className="ed-body">{c.context}</p>
                </div>
                <div>
                  <div className="ed-case-label">Engineering challenge</div>
                  <p className="ed-body">{c.challenge}</p>
                </div>
              </div>

              <div className="ed-case-approach" aria-label="Approach">
                {c.approach.map(([step, text]) => (
                  <div key={step} className="ed-case-step">
                    <div className="ed-case-step-label">{step}</div>
                    <p className="ed-body-sm">{text}</p>
                  </div>
                ))}
              </div>

              <div className="ed-case-outcome">
                <div className="ed-case-label">Outcome</div>
                <p className="ed-body">{c.outcome}</p>
              </div>

              <div className="ed-case-stack" aria-label="Engineering stack">
                {c.stack.map((s) => (
                  <span key={s} className="ed-chip">{s}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
