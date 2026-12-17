type Stat = { big: string; small?: string; label: string };

type CaseStudy = {
  id: string;
  number: string;
  title: string;
  role: string;
  stats: Stat[];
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
    stats: [
      { big: '3d', label: 'Before — per task' },
      { big: '2h', label: 'After — per reviewed task' },
      { big: '6+', label: 'Divisions &\nfunctions in rollout' },
    ],
    context:
      'I lead the group’s applied AI function: a shared agentic platform rolling out across Trading, Technical Services, Special Services and group functions (Legal, Finance, HR).',
    challenge:
      'Each division brings different formats and terminology. The real engineering problem is a reusable architecture that handles all of them without being rebuilt each time, with auditability and human review non-negotiable.',
    approach: [
      ['01 / Scope',       'Embed with division leads to map the real bottleneck, not the hypothetical one.'],
      ['02 / Ground',      'Give each division its own domain context while sharing the orchestration core.'],
      ['03 / Orchestrate', 'MCP-based agents compose retrieval, extraction and tool-use, handing off to humans for review.'],
      ['04 / Ship',        'Ship on Azure with evals and OpenTelemetry tracing wired in from day one.'],
    ],
    outcome:
      'First productised workstream (lighting estimation for Technical Services) compressed from 3 days to 2 hours. New divisions now onboard by swapping domain context, not rewriting the system.',
    stack: ['Python', 'FastAPI', 'Azure', 'React', 'MCP', 'RAG', 'OpenTelemetry'],
    note: 'Rolling out',
  },
  {
    id: 'zavmo',
    number: 'Case 02 / Multi-agent learning',
    title: 'A multi-agent learning platform for real learners.',
    role: 'Founding Applied AI Engineer · Zavmo · 2025 — 2026',
    stats: [
      { big: '2,500+', label: 'Learners served\nin production' },
      { big: '20k+',   label: 'Entities in the\nNeo4j knowledge graph' },
      { big: '240+',   label: 'xAPI events\ncaptured per day' },
    ],
    context:
      'I architected the Python backend behind a 4D learning platform — Discover, Discuss, Deliver, Demonstrate — serving university partners and corporate L&D teams.',
    challenge:
      'Learning workflows need more than a single prompt: different specialist behaviours per stage, shared learner context, curriculum-grounded retrieval, and observability on whether the multi-step workflows actually work.',
    approach: [
      ['01 / Orchestrate', 'Specialist agents for tutoring, assessment and evaluation, coordinated through a custom MCP server.'],
      ['02 / Ground',      'RAG on a Neo4j graph connecting curriculum, OFQUAL qualifications, NOS standards and job-roles.'],
      ['03 / Stream',      'Sub-second real-time voice pipeline: speech-to-text, LLM inference, text-to-speech.'],
      ['04 / Measure',     'xAPI event capture, automated agent evals in CI, tracing with Logfire and OpenTelemetry.'],
    ],
    outcome:
      'Production backend serving 2,500+ learners across university deployments, with a 20k-entity knowledge graph and a 240/day event pipeline.',
    stack: ['Python', 'FastAPI', 'Django', 'Pydantic AI', 'MCP', 'Neo4j', 'Postgres', 'OpenTelemetry'],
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
              Deep dives on the two roles where I owned the AI engineering end to end.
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

              <div className="ed-case-title-row">
                <h3 className="ed-case-title">{c.title}</h3>
                <div className="ed-case-role">{c.role}</div>
              </div>

              {/* Big stat callouts */}
              <div className="ed-case-stats" aria-label="Key metrics">
                {c.stats.map((s, i) => (
                  <div key={i} className="ed-case-stat">
                    <div className="ed-case-stat-big">{s.big}</div>
                    <div className="ed-case-stat-label" style={{ whiteSpace: 'pre-line' }}>{s.label}</div>
                  </div>
                ))}
              </div>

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
