type Bullet = string | { strong: string; rest: string };

type Role = {
  date: string;
  role: string;
  company: string;
  summary: string;
  stack: string[];
  bullets: Bullet[];
  caseHref?: string;
};

const roles: Role[] = [
  {
    date: 'Oct 2026 — Present · Dubai, UAE',
    role: 'Senior AI Engineer',
    company: 'Bahri & Mazroei (BMTC) · Group AI',
    summary:
      'Leading applied AI across the group — a shared agentic platform rolling out to business divisions (Trading, Technical Services, Special Services) and group functions (Legal, Finance, HR).',
    stack: ['Python', 'FastAPI', 'React', 'Azure', 'MCP', 'RAG'],
    bullets: [
      { strong: 'Own the full cycle', rest: ' for each workstream — scoping with division leads, designing the agent architecture, shipping to production on Azure with evals wired in from day one.' },
    ],
    caseHref: '#case-studies',
  },
  {
    date: 'Feb 2025 — Oct 2026 · London, UK (Remote)',
    role: 'Applied AI Engineer · Founding Eng.',
    company: 'Zavmo · Multi Agent Backend',
    summary:
      'Founding engineer on the Python multi-agent backend serving 2,500+ learners across university deployments.',
    stack: ['FastAPI', 'Django', 'Pydantic AI', 'MCP', 'Neo4j', 'Postgres', 'DynamoDB', 'OpenTelemetry', 'Logfire'],
    bullets: [
      { strong: 'Architected the multi-agent backend', rest: ' — specialist agents for tutoring, assessment and evaluation, orchestrated through a custom MCP server and grounded in a 20k-entity Neo4j knowledge graph, with real-time voice, xAPI event capture and automated agent evals in CI.' },
    ],
    caseHref: '#case-studies',
  },
  {
    date: 'Feb 2024 — Dec 2024 · Manchester, UK',
    role: 'Data Analyst',
    company: 'Divas World Ltd',
    summary:
      'Led data analytics initiatives for a global e-commerce company, driving business growth through data-driven insights.',
    stack: ['Python', 'SQL', 'A/B Testing', 'Power BI'],
    bullets: [
      { strong: 'Analysed customer data', rest: ' using Python and SQL, driving a 15% increase in conversion rates and a 20% reduction in churn through data driven insights.' },
      { strong: 'Designed and executed A/B testing frameworks', rest: ' and statistical experiments to validate product and marketing strategies.' },
      { strong: 'Automated ETL workflows', rest: ' and data pipelines, reducing manual processing time by 40% and improving data availability for reporting.' },
    ],
  },
  {
    date: 'Jul 2022 — Aug 2023 · Delhi, India',
    role: 'Program Analyst',
    company: 'WNS Global Services Pvt Ltd',
    summary:
      'Built scalable data infrastructure and validation systems for enterprise clients.',
    stack: ['Databricks', 'PySpark', 'SQL', 'Python'],
    bullets: [
      { strong: 'Developed and maintained scalable data pipelines', rest: ' using Databricks, PySpark, and SQL for large scale data processing and downstream analytics.' },
      { strong: 'Built automated data validation and anomaly detection systems', rest: ', improving data reliability by 10% across multiple sources.' },
    ],
  },
];

export default function Experience() {
  return (
    <section id="work" className="ed-section">
      <div className="ed-shell">
        <div className="ed-section-head">
          <div className="ed-section-chapterbar">
            <span className="ed-kicker">Chapter · 03</span>
            <div className="ed-chapter-no">III<sup>.</sup></div>
          </div>
          <div className="ed-section-head-right">
            <h2 className="ed-h2">
              The work, in <em>reverse chronological</em> order.
            </h2>
            <p className="ed-lede" style={{ maxWidth: 680 }}>
              Four years, three cities, one consistent thread: take messy real-world problems and
              turn them into systems people trust.
            </p>
          </div>
        </div>

        <div>
          {roles.map((r, i) => (
            <article key={r.company + r.date} className="ed-exp">
              <div>
                <div className="ed-exp-date">{r.date}</div>
                <div style={{ marginTop: 10, fontFamily: 'var(--font-serif)', color: 'var(--ink-soft)', fontSize: '0.9rem', fontStyle: 'italic' }}>
                  No. {String(i + 1).padStart(2, '0')}
                </div>
              </div>
              <div>
                <h3 className="ed-exp-role">{r.role}</h3>
                <div className="ed-exp-company">{r.company}</div>
                <p className="ed-body" style={{ marginTop: 14 }}>{r.summary}</p>
                <div className="ed-stack-row">
                  {r.stack.map((s) => (
                    <span key={s} className="ed-chip">{s}</span>
                  ))}
                </div>
                <ul className="ed-bullets">
                  {r.bullets.map((b, bi) => (
                    <li key={bi}>
                      <span>
                        {typeof b === 'string' ? b : (<><strong>{b.strong}</strong>{b.rest}</>)}
                      </span>
                    </li>
                  ))}
                </ul>
                {r.caseHref && (
                  <a href={r.caseHref} className="ed-inline-link ed-exp-case-link">
                    Full write-up in Case studies ↑
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
