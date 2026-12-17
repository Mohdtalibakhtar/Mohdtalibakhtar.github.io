import TracecheckArt from '../components/TracecheckArt';
import PrepareMeArt from '../components/PrepareMeArt';
import { useState } from 'react';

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
};

const caseStudies = [
  {
    id: 'bmtc',
    number: 'CASE 01 / ENTERPRISE AI',
    title: 'From lighting enquiries to quote-ready workflows.',
    context: 'At Bahri & Mazroei, I work on applied AI systems that help business teams move from unstructured client requirements to faster, more consistent operational decisions. One active workstream focuses on lighting estimation and quantity takeoff.',
    challenge: 'A request can arrive as an email, specification or drawing. The system needs to interpret the requirement, understand product terminology and variants, use drawing legends where relevant, and map the result to the right catalogue items. Classification is a critical failure point: a broad label such as “recessed light” is not necessarily a sufficiently precise product match.',
    approach: [
      ['01 / Understand', 'Extract requirements and relevant entities from client communications and technical documents.'],
      ['02 / Ground', 'Use the product catalogue, terminology and drawing legends as the reference context for interpretation.'],
      ['03 / Resolve', 'Map descriptions to the most appropriate product categories and catalogue entries, making ambiguity explicit.'],
      ['04 / Prepare', 'Support quantity takeoff and quotation preparation with outputs that can be checked by the estimator.'],
    ],
    engineering: 'Python · FastAPI · Azure · React · MCP · RAG · Document understanding',
    outcome: 'A practical automation workflow designed around the estimator’s existing process—not a standalone chatbot. The focus is reducing repetitive interpretation while keeping product selection and quotation decisions reviewable.',
    note: 'Work in progress',
  },
  {
    id: 'zavmo',
    number: 'CASE 02 / MULTI-AGENT LEARNING',
    title: 'A multi-agent learning platform built for real learners.',
    context: 'As a founding engineer at Zavmo, I architected and built the Python backend behind a 4D learning platform, supporting Discover, Discuss, Deliver and Demonstrate experiences.',
    challenge: 'Learning workflows require more than a single prompt. Different stages need different specialist behaviours, shared learner context, curriculum-grounded retrieval, reliable service integrations and a way to observe whether multi-step agent workflows are performing as intended.',
    approach: [
      ['01 / Orchestrate', 'Designed specialised agents for tutoring, assessment and evaluation, coordinated through backend services and a custom MCP server.'],
      ['02 / Ground', 'Built RAG pipelines over a Neo4j knowledge graph connecting curriculum, qualifications, occupational standards and job-role entities.'],
      ['03 / Stream', 'Connected speech-to-text, LLM inference and text-to-speech in a real-time voice experience.'],
      ['04 / Measure', 'Added xAPI learning-event capture, automated agent evaluations and tracing with Logfire and OpenTelemetry.'],
    ],
    engineering: 'Python · FastAPI · Django · Pydantic AI · MCP · Neo4j · PostgreSQL · DynamoDB · OpenTelemetry',
    outcome: 'A production backend serving 2,500+ learners, with a knowledge graph of 20,000+ connected entities and an event pipeline capturing 240+ learning events per day.',
    note: 'Production system',
  },
];

const projects: Project[] = [
  {
    num: '01',
    title: <>Tracecheck</>,
    status: 'Open source · PyPI',
    tag: 'oss',
    date: 'Apr 2026 — Present',
    desc: 'A Python library for evaluating multi-step agent traces in CI. Scores tool accuracy, step efficiency, failure modes, context drift and output quality, with Pydantic AI and LangGraph adapters, OpenTelemetry ingest and an optional LLM-as-Judge layer.',
    stack: ['Python', 'Pydantic AI', 'LangGraph', 'OpenTelemetry', 'LLM as Judge'],
    href: 'https://github.com/Mohdtalibakhtar/tracecheck',
    linkLabel: 'GitHub & PyPI',
    art: 'tracecheck',
  },
  {
    num: '02',
    title: <>Mirror · <em>Life Canvas</em></>,
    status: 'Building',
    tag: 'oss',
    date: 'Personal project · 2026',
    desc: 'An AI reflection companion designed around a persistent life model. It explores memory extraction and pattern recognition to help people reflect on identity, values, goals, relationships and personal rhythms.',
    stack: ['React Native', 'Expo', 'TypeScript', 'LLMs', 'Memory Graph', 'Pydantic AI'],
    linkLabel: 'Case study in progress',
    image: '/projects/mirror-tree.png',
    imageFit: 'contain',
    imageBg: '#f1ead6',
  },
  {
    num: '03',
    title: <>FeedPulse</>,
    status: 'Live product',
    tag: 'live',
    date: '2026',
    desc: 'Product feedback intelligence that brings feedback from multiple sources into one dashboard, using language models to classify themes, sentiment and urgency and prepare product-team digests.',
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
    date: '2026',
    desc: 'A hidden-jobs platform focused on surfacing opportunities from founder posts, startup hiring pages and niche boards, then matching roles to candidate profiles.',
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
    desc: 'A multi-agent career assistant coordinating resume analysis, job matching, interview simulation, feedback and adaptive preparation planning around a candidate profile.',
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
    date: 'CRC Press / Taylor & Francis · 2023',
    desc: 'Peer-reviewed book chapter, “An Approach Towards Healthcare in Blockchain”, in Artificial Intelligence and Blockchain in Cyber Physical Systems. The research compares machine-learning approaches for heart-attack prediction.',
    stack: ['Research', 'Machine Learning', 'Healthcare'],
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

const projectGuides: Record<string,string> = { '01':'I inspect agent traces, score tool use and surface failure patterns: the quality-control layer for multi-step AI.','02':'I explore persistent memory as a graph, linking experiences into context that can support reflection over time.','03':'I connect feedback sources, classify themes and urgency, then turn noisy signals into product-team insight.','04':'I aggregate distributed hiring signals and surface opportunities that are easy to miss.','05':'I coordinate resume analysis, role matching, interview practice and feedback as a connected agent workflow.','06':'This published work explores machine-learning approaches in healthcare and blockchain-enabled systems.' };

function PlaceholderArt({ kind }: { kind: 'tracecheck' | 'preparme' | 'book' }) {
  if (kind === 'tracecheck') return <TracecheckArt />;
  if (kind === 'preparme') return <PrepareMeArt />;
  return (
    <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" className="ed-art-placeholder" role="img" aria-label="Published healthcare and blockchain research chapter cover illustration">
      <rect width="400" height="260" fill="#111a15" />
      <rect x="130" y="40" width="140" height="180" fill="#e7eee7" stroke="#a3f36b" strokeWidth="2" />
      <text x="200" y="100" textAnchor="middle" fontFamily="monospace" fontSize="13" fill="#101710">AN APPROACH</text>
      <text x="200" y="120" textAnchor="middle" fontFamily="monospace" fontSize="13" fill="#101710">TOWARDS</text>
      <text x="200" y="148" textAnchor="middle" fontFamily="monospace" fontWeight="700" fontSize="16" fill="#101710">HEALTHCARE</text>
      <text x="200" y="169" textAnchor="middle" fontFamily="monospace" fontSize="12" fill="#101710">IN BLOCKCHAIN</text>
      <text x="200" y="198" textAnchor="middle" fontFamily="monospace" fontSize="8" fill="#42633c">CRC PRESS · 2023</text>
    </svg>
  );
}

export default function Projects() {
  const [guide,setGuide] = useState<string | null>(null);
  return (
    <section id="projects" className="ed-section">
      <div className="ed-shell">
        <div className="ed-section-head">
          <div className="ed-section-chapterbar">
            <span className="ed-kicker">Chapter · 03</span>
            <div className="ed-chapter-no">III<sup>.</sup></div>
          </div>
          <div className="ed-section-head-right">
            <h2 className="ed-h2">Selected systems, <em>from problem to production</em>.</h2>
            <p className="ed-lede" style={{ maxWidth: 680 }}>
              The engineering decisions matter as much as the interface. These case studies show the problem,
              the system boundaries and the trade-offs behind the work.
            </p>
          </div>
        </div>

        <div className="lab-case-studies">
          {caseStudies.map((study) => (
            <article className="lab-case-study" key={study.id}>
              <div className="lab-case-heading">
                <span className="lab-case-index">{study.number}</span>
                <span className="lab-case-status">{study.note}</span>
              </div>
              <h3 className="lab-case-title">{study.title}</h3>
              <div className="lab-case-context-grid">
                <div>
                  <span className="lab-case-label">Context</span>
                  <p>{study.context}</p>
                </div>
                <div>
                  <span className="lab-case-label">Engineering challenge</span>
                  <p>{study.challenge}</p>
                </div>
              </div>
              <div className="lab-case-flow">
                {study.approach.map(([step, detail]) => (
                  <div className="lab-case-step" key={step}>
                    <span>{step}</span>
                    <p>{detail}</p>
                  </div>
                ))}
              </div>
              <div className="lab-case-footer">
                <div>
                  <span className="lab-case-label">Technology / system components</span>
                  <p>{study.engineering}</p>
                </div>
                <div>
                  <span className="lab-case-label">Outcome / current state</span>
                  <p>{study.outcome}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="lab-projects-subhead">
          <span className="ed-kicker">Additional work</span>
          <span className="ed-mono-label">Open source / products / research</span>
        </div>
        <div className="ed-projects-grid">
          {projects.map((p) => (
            <article key={p.num} className={"ed-proj ed-proj-half project-orbit " + (guide === p.num ? "guide-open" : "")} onMouseEnter={() => setGuide(p.num)} onMouseLeave={() => setGuide(null)} onFocus={() => setGuide(p.num)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setGuide(null); }}>
              <div className="ed-proj-media" style={{ background: p.imageBg }}>
                {p.image ? (
                  <img
                    src={p.image}
                    alt={`Project ${p.num} preview`}
                    loading="lazy"
                    style={{ objectFit: p.imageFit ?? 'cover', objectPosition: p.imageFit === 'contain' ? 'center center' : 'top left' }}
                  />
                ) : p.art ? <PlaceholderArt kind={p.art} /> : null}
              </div>
              <div className="ed-proj-body">
                <div className="project-guide" aria-live="polite"><span className="guide-bot">✳</span><span className="guide-copy"><strong>AI field guide</strong>{projectGuides[p.num]}</span></div><div className="ed-proj-top">
                  <span className="ed-proj-num">№ {p.num}</span>
                  <span className={`ed-proj-tag ${tagClass[p.tag]}`}>{p.status}</span>
                </div>
                <h3 className="ed-proj-title">{p.title}</h3>
                {p.date && <div className="ed-mono-label">{p.date}</div>}
                <p className="ed-proj-desc">{p.desc}</p>
                <div className="ed-stack-row">
                  {p.stack.map((item) => <span key={item} className="ed-chip">{item}</span>)}
                </div>
                {p.href ? (
                  <a className="ed-proj-link" href={p.href} target="_blank" rel="noopener noreferrer">
                    {p.linkLabel ?? 'Open'} ↗
                  </a>
                ) : (
                  <span className="ed-proj-link lab-link-muted">{p.linkLabel}</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
