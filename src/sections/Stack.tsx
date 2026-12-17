type Logo = { name: string; slug: string; color?: string };

const logos: Logo[] = [
  { name: 'Python', slug: 'python', color: 'FFD43B' },
  { name: 'FastAPI', slug: 'fastapi', color: '009688' },
  { name: 'Django', slug: 'django', color: '0C4B33' },
  { name: 'Pydantic', slug: 'pydantic', color: 'E92063' },
  { name: 'LangChain', slug: 'langchain', color: '1C3C3C' },
  { name: 'OpenAI', slug: 'openai', color: 'FFFFFF' },
  { name: 'Anthropic', slug: 'anthropic', color: 'D97757' },
  { name: 'Neo4j', slug: 'neo4j', color: '4581C3' },
  { name: 'PostgreSQL', slug: 'postgresql', color: '4169E1' },
  { name: 'Redis', slug: 'redis', color: 'FF4438' },
  { name: 'React', slug: 'react', color: '58C4DC' },
  { name: 'TypeScript', slug: 'typescript', color: '3178C6' },
  { name: 'Node.js', slug: 'nodedotjs', color: '5FA04E' },
  { name: 'Vite', slug: 'vite', color: '646CFF' },
  { name: 'Azure', slug: 'microsoftazure', color: '0078D4' },
  { name: 'AWS', slug: 'amazonwebservices', color: 'FF9900' },
  { name: 'Google Cloud', slug: 'googlecloud', color: '4285F4' },
  { name: 'Docker', slug: 'docker', color: '2496ED' },
  { name: 'Git', slug: 'git', color: 'F05032' },
  { name: 'GitHub', slug: 'github', color: 'FFFFFF' },
  { name: 'OpenTelemetry', slug: 'opentelemetry', color: 'F5A800' },
  { name: 'PyTorch', slug: 'pytorch', color: 'EE4C2C' },
  { name: 'TensorFlow', slug: 'tensorflow', color: 'FF6F00' },
  { name: 'Databricks', slug: 'databricks', color: 'FF3621' },
];

export default function StackSection() {
  return (
    <section id="stack" className="ed-section ed-stack-section">
      <div className="ed-shell">
        <div className="ed-section-head">
          <div className="ed-section-chapterbar" style={{ borderTopColor: 'var(--paper)' }}>
            <span className="ed-kicker ed-kicker-accent">Chapter · 04</span>
            <div className="ed-chapter-no">IV<sup>.</sup></div>
          </div>
          <div className="ed-section-head-right">
            <h2 className="ed-h2">
              The tools I reach for <em>every day</em>.
            </h2>
            <p className="ed-lede" style={{ maxWidth: 680 }}>
              A pragmatic stack. Python-first on the backend, React on the frontend, Postgres and
              Neo4j in the data layer, Logfire and OpenTelemetry watching everything, and
              Tracecheck gating each deploy.
            </p>
          </div>
        </div>

        <div className="ed-logos-grid">
          {logos.map((l) => (
            <div className="ed-logo-cell" key={l.name} title={l.name}>
              <img
                src={`https://cdn.simpleicons.org/${l.slug}/${l.color ?? 'FFFFFF'}`}
                alt={l.name}
                width={34}
                height={34}
                loading="lazy"
              />
              <div className="ed-logo-label">{l.name}</div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 32, display: 'flex', flexWrap: 'wrap', gap: 10, color: 'rgba(246,241,231,0.78)' }}>
          <span className="ed-mono-label" style={{ color: 'rgba(246,241,231,0.6)' }}>Also fluent in →</span>
          {['Multi Agent Systems', 'MCP', 'Pydantic AI', 'LangGraph', 'RAG', 'Prompt Eng', 'Celery', 'WebSockets', 'asyncio', 'DynamoDB', 'PySpark', 'Scikit-learn', 'NLP', 'A/B Testing', 'Power BI', 'Tableau', 'CI/CD'].map((t) => (
            <span key={t} className="ed-chip" style={{ borderColor: 'rgba(246,241,231,0.25)', color: 'rgba(246,241,231,0.85)' }}>{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
