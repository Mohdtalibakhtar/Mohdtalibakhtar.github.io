import TracecheckArt from '../components/TracecheckArt';
import PrepareMeArt from '../components/PrepareMeArt';

type Tag = 'oss' | 'live' | 'pub';

type Project = {
  num: string;
  title: React.ReactNode;
  status: string;
  tag: Tag;
  date?: string;
  desc: string;
  stack: string[];
  href?: string;
  linkLabel?: string;
  image?: string;
  imageFit?: 'cover' | 'contain';
  imageBg?: string;
  art?: 'tracecheck' | 'preparme' | 'book';
  featured?: boolean;
  wide?: boolean;
};

const projects: Project[] = [
  {
    num: '01',
    title: <>Mirror · <em>Life Canvas</em></>,
    status: 'Building',
    tag: 'oss',
    date: 'Personal project · 2026',
    desc:
      'A reflection companion built around a painted Life Tree — memory extraction and pattern detection, never advice.',
    stack: ['React Native', 'Expo', 'TypeScript', 'LLMs', 'Memory Graph', 'Pydantic AI'],
    linkLabel: 'Case study coming soon',
    image: '/projects/mirror-tree.png',
    imageFit: 'contain',
    imageBg: '#f1ead6',
    featured: true,
  },
  {
    num: '02',
    title: <>Tracecheck</>,
    status: 'Open source · PyPI',
    tag: 'oss',
    date: 'Apr 2026 — Present',
    desc:
      'Python library for scoring multi-step agent traces in CI — deterministic evaluators plus an optional LLM-as-Judge layer, with Pydantic AI, LangGraph and OpenTelemetry adapters.',
    stack: ['Python', 'Pydantic AI', 'LangGraph', 'OpenTelemetry', 'LLM as Judge'],
    href: 'https://github.com/Mohdtalibakhtar/tracecheck',
    linkLabel: 'GitHub & PyPI',
    art: 'tracecheck',
    wide: true,
  },
  {
    num: '03',
    title: <>Feedpulse</>,
    status: 'Live product',
    tag: 'live',
    date: 'Apr 2026 · Live',
    desc:
      'Product feedback intelligence: six sources funnelled into one dashboard with LLM-classified themes, tone and urgency, shipped as weekly digests.',
    stack: ['Python', 'LLMs', 'TypeScript'],
    href: 'https://feedpulse-three.vercel.app/login',
    linkLabel: 'Open the app',
    image: '/projects/feedpulse.jpg',
  },
  {
    num: '04',
    title: <>Feedhire</>,
    status: 'Live product',
    tag: 'live',
    date: 'Live',
    desc:
      'A hidden-jobs engine: scrapes founder posts, startup pages and niche boards, then matches surfaced roles to candidate profiles with multi-agent classification.',
    stack: ['Python', 'Scrapers', 'Multi Agent', 'Next.js'],
    href: 'https://feedhire.me',
    linkLabel: 'Open the site',
    image: '/projects/feedhire.jpg',
  },
  {
    num: '05',
    title: <>PrepareMe · <em>AI Career Assistant</em></>,
    status: 'Open source',
    tag: 'oss',
    date: 'Sep 2025 — Mar 2026',
    desc:
      'A router agent plus five specialists (resume, job match, interview, feedback, plan) around a candidate profile — grounded in job data with vector retrieval and evaluation loops.',
    stack: ['Python', 'LLMs', 'RAG', 'Multi Agent', 'Vector DBs'],
    href: 'https://github.com/Mohdtalibakhtar/PrepareMe',
    linkLabel: 'View on GitHub',
    art: 'preparme',
  },
  {
    num: '06',
    title: <>AI + Blockchain in Healthcare</>,
    status: 'Published chapter',
    tag: 'pub',
    date: 'CRC Press / Taylor & Francis, 2023',
    desc:
      'Peer-reviewed book chapter comparing Logistic Regression, SVM, KNN, Random Forest and XGBoost on heart-attack prediction.',
    stack: ['Research', 'ML', 'Healthcare'],
    href: 'https://www.taylorfrancis.com/chapters/edit/10.1201/9781003190301-7',
    linkLabel: 'Read on Taylor & Francis',
    art: 'book',
  },
];

const tagClass: Record<Tag, string> = {
  oss: 'ed-tag-oss',
  live: 'ed-tag-live',
  pub: 'ed-tag-pub',
};

function PlaceholderArt({ kind }: { kind: 'tracecheck' | 'preparme' | 'book' }) {
  if (kind === 'tracecheck') return <TracecheckArt />;
  if (kind === 'preparme') return <PrepareMeArt />;
  if (kind === 'book') {
    return (
      <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" className="ed-art-placeholder">
        <rect width="400" height="260" fill="#1a1611" />
        <rect x="130" y="40" width="140" height="180" fill="#f6f1e7" stroke="#ea5b1e" strokeWidth="2" />
        <text x="200" y="100" textAnchor="middle" fontFamily="'Fraunces', serif" fontStyle="italic" fontSize="14" fill="#0f0d0a">An Approach</text>
        <text x="200" y="118" textAnchor="middle" fontFamily="'Fraunces', serif" fontStyle="italic" fontSize="14" fill="#0f0d0a">Towards</text>
        <text x="200" y="146" textAnchor="middle" fontFamily="'Fraunces', serif" fontWeight="600" fontSize="20" fill="#0f0d0a">Healthcare</text>
        <text x="200" y="170" textAnchor="middle" fontFamily="'Fraunces', serif" fontSize="14" fill="#0f0d0a">in Blockchain</text>
        <text x="200" y="200" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="7" fill="#ea5b1e" letterSpacing="2">CRC PRESS · 2023</text>
        <text x="200" y="245" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="8" fill="#f6f1e7" letterSpacing="2">PEER-REVIEWED CHAPTER</text>
      </svg>
    );
  }
  return null;
}

export default function Projects() {
  return (
    <section id="projects" className="ed-section">
      <div className="ed-shell">
        <div className="ed-section-head">
          <div className="ed-section-chapterbar">
            <span className="ed-kicker">Chapter · 04</span>
            <div className="ed-chapter-no">IV<sup>.</sup></div>
          </div>
          <div className="ed-section-head-right">
            <h2 className="ed-h2">
              Selected work — <em>shipped, open sourced, published</em>.
            </h2>
            <p className="ed-lede" style={{ maxWidth: 680 }}>
              Six projects that each solve something small and specific, and together say more
              about how I work than any resume line could.
            </p>
          </div>
        </div>

        <div className="ed-projects-grid">
          {projects.map((p) => (
            <article
              key={p.num}
              className={[
                'ed-proj',
                p.featured ? 'ed-proj-featured' : '',
                p.wide ? 'ed-proj-wide' : '',
                !p.featured && !p.wide ? 'ed-proj-half' : '',
              ].join(' ')}
            >
              <div
                className="ed-proj-media"
                style={{
                  background: p.imageBg,
                }}
              >
                {p.image ? (
                  <img
                    src={p.image}
                    alt=""
                    loading="lazy"
                    style={{
                      objectFit: p.imageFit ?? 'cover',
                      objectPosition: p.imageFit === 'contain' ? 'center center' : 'top left',
                    }}
                  />
                ) : p.art ? (
                  <PlaceholderArt kind={p.art} />
                ) : null}
              </div>
              <div className="ed-proj-body">
                <div className="ed-proj-top">
                  <span className="ed-proj-num">№ {p.num}</span>
                  <span className={`ed-proj-tag ${tagClass[p.tag]}`}>{p.status}</span>
                </div>
                <h3 className="ed-proj-title">{p.title}</h3>
                {p.date && (
                  <div className="ed-mono-label">{p.date}</div>
                )}
                <p className="ed-proj-desc">{p.desc}</p>
                <div className="ed-stack-row">
                  {p.stack.map((s) => (<span key={s} className="ed-chip">{s}</span>))}
                </div>
                {p.href ? (
                  <a className="ed-proj-link" href={p.href} target="_blank" rel="noopener noreferrer">
                    {p.linkLabel ?? 'Open'} ↗
                  </a>
                ) : (
                  <span className="ed-proj-link" style={{ borderStyle: 'dashed' }}>
                    {p.linkLabel}
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
