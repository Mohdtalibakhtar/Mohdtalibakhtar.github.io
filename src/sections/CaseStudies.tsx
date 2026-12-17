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
    number: 'Case 01 / Group-wide AI platform',
    title: 'A 3-day workflow, now 2 hours — across the group.',
    role: 'Senior AI Engineer · Bahri & Mazroei (BMTC) · 2026 — present',
    context:
      'At Bahri & Mazroei I lead the group’s applied AI function, building a shared agentic platform that is being rolled out across business divisions (Trading, Technical Services, Special Services) and group functions (Legal, Finance, HR). Rather than one team’s chatbot, the goal is a reusable architecture that compresses specialist, judgement-heavy workflows from days to hours.',
    challenge:
      'Each division brings different document formats, product catalogues, terminology and approval processes — drawings and spec sheets in Technical Services, contracts and policies in Legal, invoices and ledgers in Finance. A single workflow is interesting; a platform that handles all of them, without being rebuilt each time, is the real engineering problem. Ambiguous classification, human review and auditability are non-negotiable.',
    approach: [
      ['01 / Scope', 'Embed with division leads to map the actual bottleneck workflow — not the hypothetical one — and agree on the output format a human will sign off.'],
      ['02 / Ground', 'Give each division its own domain context (catalogues, templates, drawing legends, policies) while keeping the orchestration, retrieval and evaluation layers shared.'],
      ['03 / Orchestrate', 'Compose retrieval, extraction, classification and tool-use through an MCP-based agent architecture, with explicit hand-off points so reviewers always see what the model decided and why.'],
      ['04 / Ship', 'Deploy on Azure with evals and OpenTelemetry tracing wired in from day one, so each new division inherits observability instead of re-earning trust.'],
    ],
    outcome:
      'The first productised workstream — lighting estimation and quantity takeoff for Technical Services — turned a 3-day estimator task into roughly 2 hours of reviewed work. The same platform is now being extended across Trading, Special Services, Legal, Finance and HR, with new divisions onboarded by swapping domain context rather than rewriting the system.',
    stack: ['Python', 'FastAPI', 'Azure', 'React', 'MCP', 'RAG', 'Document understanding', 'OpenTelemetry'],
    note: 'Rolling out across divisions',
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
