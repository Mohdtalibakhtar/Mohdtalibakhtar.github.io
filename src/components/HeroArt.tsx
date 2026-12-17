import { useState } from 'react';

type Mode = 'mcp' | 'rag' | 'evals';

type ModeDef = {
  id: Mode;
  label: string;
  fig: string;
  topLeft: string;
  topRight: string;
  footer: string;
};

const MODES: ModeDef[] = [
  {
    id: 'mcp',
    label: 'MCP',
    fig: 'Fig. 01',
    topLeft: 'N = 6 AGENTS · 240 EVENTS/DAY',
    topRight: 'FIG · 01',
    footer: 'Agent · MCP · Orchestration topology',
  },
  {
    id: 'rag',
    label: 'RAG',
    fig: 'Fig. 02',
    topLeft: 'N = 20,047 NODES · 68,213 EDGES',
    topRight: 'FIG · 02',
    footer: 'Knowledge graph · Neo4j · Retrieval traversal',
  },
  {
    id: 'evals',
    label: 'EVALS',
    fig: 'Fig. 03',
    topLeft: 'TRACE · 5 STEPS · 847 MS',
    topRight: 'FIG · 03',
    footer: 'Trace evaluation · LLM judge · Pass/fail',
  },
];

export default function HeroArt() {
  const [mode, setMode] = useState<Mode>('mcp');
  const active = MODES.find((m) => m.id === mode)!;

  return (
    <div className="ed-art-wrap">
      {/* Mode tabs */}
      <div className="ed-art-tabs" role="tablist" aria-label="System view">
        <span className="ed-art-tabs-label">VIEW</span>
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            role="tab"
            aria-selected={mode === m.id}
            className={`ed-art-tab ${mode === m.id ? 'is-active' : ''}`}
            onClick={() => setMode(m.id)}
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* SVG stage — `key` restarts animations on mode change */}
      <svg
        key={mode}
        viewBox="0 0 520 540"
        xmlns="http://www.w3.org/2000/svg"
        className="ed-art-placeholder"
        role="img"
        aria-label={`${active.label} view: ${active.footer.toLowerCase()}`}
      >
        <defs>
          <radialGradient id="glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ea5b1e" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#ea5b1e" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="hubFill" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#0f0d0a" />
            <stop offset="100%" stopColor="#3a2f22" />
          </linearGradient>
          <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="0.6" />
          </filter>
          <pattern id="dots" x="0" y="0" width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="rgba(15,13,10,0.06)" />
          </pattern>
        </defs>

        <rect width="520" height="540" fill="url(#dots)" />

        {/* Top-edge captions — mode-aware */}
        <g fontFamily="'JetBrains Mono', monospace" fontSize="8" fill="#0f0d0a">
          <text x="480" y="30" textAnchor="end" letterSpacing="2">
            {active.topRight}
          </text>
          <text x="40" y="30" letterSpacing="2">
            {active.topLeft}
          </text>
        </g>

        {mode === 'mcp' && <McpView />}
        {mode === 'rag' && <RagView />}
        {mode === 'evals' && <EvalsView />}
      </svg>

      {/* Mode-aware figure footer */}
      <div className="ed-art-footer">
        <span>
          {active.fig} — {active.footer}
        </span>
        <span>Observed in prod</span>
      </div>
    </div>
  );
}

/* ================================================================
 * MCP view — agent orchestration hub (current animation)
 * ============================================================== */
function McpView() {
  return (
    <>
      <circle cx="260" cy="270" r="220" fill="url(#glow)" />

      {/* Outer ring node labels */}
      <g fontFamily="'JetBrains Mono', monospace" fontSize="9" fill="#0f0d0a" letterSpacing="1">
        <text x="260" y="40"  textAnchor="middle">AGENT · RESEARCH</text>
        <text x="482" y="196" textAnchor="middle">AGENT · TUTOR</text>
        <text x="460" y="408" textAnchor="middle">AGENT · EVAL</text>
        <text x="260" y="462" textAnchor="middle">AGENT · VOICE</text>
        <text x="60"  y="408" textAnchor="middle">TOOL · NEO4J</text>
        <text x="38"  y="196" textAnchor="middle">TOOL · MCP</text>
      </g>

      {/* Static edges */}
      <g stroke="#0f0d0a" strokeWidth="1" fill="none" opacity="0.55">
        <line x1="260" y1="270" x2="260" y2="70" />
        <line x1="260" y1="270" x2="440" y2="170" />
        <line x1="260" y1="270" x2="420" y2="380" />
        <line x1="260" y1="270" x2="260" y2="485" />
        <line x1="260" y1="270" x2="100" y2="380" />
        <line x1="260" y1="270" x2="80"  y2="170" />
        <line x1="260" y1="70"  x2="440" y2="170" strokeDasharray="3 4" opacity="0.4" />
        <line x1="440" y1="170" x2="420" y2="380" strokeDasharray="3 4" opacity="0.4" />
        <line x1="420" y1="380" x2="260" y2="485" strokeDasharray="3 4" opacity="0.4" />
        <line x1="260" y1="485" x2="100" y2="380" strokeDasharray="3 4" opacity="0.4" />
        <line x1="100" y1="380" x2="80"  y2="170" strokeDasharray="3 4" opacity="0.4" />
        <line x1="80"  y1="170" x2="260" y2="70"  strokeDasharray="3 4" opacity="0.4" />
      </g>

      {/* Flowing energy on spokes */}
      <g className="ed-art-flow" stroke="#ea5b1e" strokeWidth="1.5" strokeLinecap="round" fill="none">
        <line x1="260" y1="270" x2="260" y2="70"  style={{ animationDelay: '0s' }} />
        <line x1="260" y1="270" x2="440" y2="170" style={{ animationDelay: '0.8s' }} />
        <line x1="260" y1="270" x2="420" y2="380" style={{ animationDelay: '1.6s' }} />
        <line x1="260" y1="270" x2="260" y2="485" style={{ animationDelay: '2.4s' }} />
        <line x1="260" y1="270" x2="100" y2="380" style={{ animationDelay: '3.2s' }} />
        <line x1="260" y1="270" x2="80"  y2="170" style={{ animationDelay: '4s'  }} />
      </g>

      {/* Outer nodes */}
      <g>
        <circle cx="260" cy="70"  r="14" fill="#f6f1e7" stroke="#0f0d0a" strokeWidth="1.2" />
        <circle cx="440" cy="170" r="14" fill="#f6f1e7" stroke="#0f0d0a" strokeWidth="1.2" />
        <circle cx="420" cy="380" r="14" fill="#f6f1e7" stroke="#0f0d0a" strokeWidth="1.2" />
        <circle cx="260" cy="485" r="14" fill="#f6f1e7" stroke="#0f0d0a" strokeWidth="1.2" />
        <circle cx="100" cy="380" r="14" fill="#f6f1e7" stroke="#0f0d0a" strokeWidth="1.2" />
        <circle cx="80"  cy="170" r="14" fill="#f6f1e7" stroke="#0f0d0a" strokeWidth="1.2" />
        <circle className="ed-art-pulse" cx="260" cy="70"  r="3" fill="#ea5b1e" style={{ animationDelay: '0s'   }} />
        <circle className="ed-art-pulse" cx="440" cy="170" r="3" fill="#2b5bd0" style={{ animationDelay: '0.8s' }} />
        <circle className="ed-art-pulse" cx="420" cy="380" r="3" fill="#3f6b4e" style={{ animationDelay: '1.6s' }} />
        <circle className="ed-art-pulse" cx="260" cy="485" r="3" fill="#6b2e8a" style={{ animationDelay: '2.4s' }} />
        <circle className="ed-art-pulse" cx="100" cy="380" r="3" fill="#ea5b1e" style={{ animationDelay: '3.2s' }} />
        <circle className="ed-art-pulse" cx="80"  cy="170" r="3" fill="#2b5bd0" style={{ animationDelay: '4s'   }} />
      </g>

      {/* Central hub */}
      <g filter="url(#soft)">
        <circle cx="260" cy="270" r="54" fill="url(#hubFill)" />
        <circle className="ed-art-ring" cx="260" cy="270" r="54" fill="none" stroke="#ea5b1e" strokeWidth="1.2" />
      </g>
      <text x="260" y="268" textAnchor="middle" fontFamily="'Fraunces', serif" fontStyle="italic" fontWeight="400" fontSize="22" fill="#f6f1e7">MCP</text>
      <text x="260" y="286" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="8" fill="#f6f1e7" letterSpacing="2">ORCHESTRATOR</text>
    </>
  );
}

/* ================================================================
 * RAG view — knowledge graph with animated query traversal
 * ============================================================== */
function RagView() {
  // 12 graph nodes arranged in a loose, non-geometric cluster
  const nodes: Array<[number, number, number]> = [
    [120, 160, 6],  // n1
    [185, 110, 5],  // n2
    [255, 155, 7],  // n3  (traversal path)
    [325, 120, 5],  // n4
    [395, 175, 6],  // n5
    [430, 265, 8],  // n6  (traversal path)
    [395, 355, 6],  // n7
    [325, 400, 5],  // n8
    [255, 380, 6],  // n9
    [180, 390, 5],  // n10
    [110, 330, 6],  // n11
    [85,  240, 5],  // n12
  ];

  // Sparse edges to feel like a real graph, not a wheel
  const edges: Array<[number, number]> = [
    [0,1], [1,2], [2,3], [3,4], [4,5], [5,6], [6,7], [7,8], [8,9], [9,10], [10,11], [11,0],
    [0,2], [2,5], [5,8], [8,11], [1,3], [3,5], [4,6], [7,9], [10,0], [11,9],
  ];

  // Traversal highlight path: QUERY → n3 → n6 → ANSWER (center)
  const queryPt: [number, number] = [45, 85];
  const n3 = nodes[2];
  const n6 = nodes[5];
  const answerPt: [number, number] = [260, 270];
  const tracePath = `M ${queryPt[0]} ${queryPt[1]} L ${n3[0]} ${n3[1]} L ${n6[0]} ${n6[1]} L ${answerPt[0]} ${answerPt[1]}`;

  return (
    <>
      <circle cx="260" cy="270" r="210" fill="url(#glow)" />

      {/* Static graph edges */}
      <g stroke="#0f0d0a" strokeWidth="1" opacity="0.4">
        {edges.map(([a, b], i) => (
          <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} strokeDasharray="2 3" />
        ))}
      </g>

      {/* Graph nodes */}
      <g>
        {nodes.map(([x, y, r], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={r}
            fill="#f6f1e7"
            stroke="#0f0d0a"
            strokeWidth="1"
            className="ed-art-rag-node"
            style={{ animationDelay: `${(i % 6) * 0.3}s` }}
          />
        ))}
        {/* Small inner dots for weight variation */}
        {nodes.map(([x, y], i) => (
          <circle key={`d${i}`} cx={x} cy={y} r="1.5" fill="#0f0d0a" opacity="0.5" />
        ))}
      </g>

      {/* Query origin pin */}
      <g>
        <circle cx={queryPt[0]} cy={queryPt[1]} r="6" fill="#ea5b1e" />
        <circle cx={queryPt[0]} cy={queryPt[1]} r="10" fill="none" stroke="#ea5b1e" strokeWidth="1" opacity="0.4" />
        <text x={queryPt[0] + 16} y={queryPt[1] + 3} fontFamily="'JetBrains Mono', monospace" fontSize="8" fill="#0f0d0a" letterSpacing="1.4">QUERY</text>
      </g>

      {/* Traversal path — animated orange pulse along the route */}
      <g fill="none">
        {/* Ghost line */}
        <path d={tracePath} stroke="#ea5b1e" strokeWidth="1.5" opacity="0.2" />
        {/* Moving pulse */}
        <path d={tracePath} stroke="#ea5b1e" strokeWidth="2.2" strokeLinecap="round" className="ed-art-rag-trace" />
      </g>

      {/* Answer / center node */}
      <g filter="url(#soft)">
        <circle cx="260" cy="270" r="44" fill="url(#hubFill)" />
        <circle className="ed-art-ring" cx="260" cy="270" r="44" fill="none" stroke="#ea5b1e" strokeWidth="1.2" />
      </g>
      <text x="260" y="268" textAnchor="middle" fontFamily="'Fraunces', serif" fontStyle="italic" fontSize="18" fill="#f6f1e7">RAG</text>
      <text x="260" y="283" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="7" fill="#f6f1e7" letterSpacing="2">GROUNDED ANSWER</text>

      {/* Small corner badge: hops counter */}
      <g fontFamily="'JetBrains Mono', monospace" fontSize="8" fill="#0f0d0a">
        <text x="40" y="505" letterSpacing="1.4">HOPS = 3 · k = 8 · 42 MS</text>
      </g>
    </>
  );
}

/* ================================================================
 * EVALS view — trace timeline with scanning LLM judge
 * ============================================================== */
function EvalsView() {
  const steps = [
    { idx: '01', name: 'route',    detail: 'intent → agent' },
    { idx: '02', name: 'retrieve', detail: 'graph · k=8' },
    { idx: '03', name: 'compose',  detail: 'draft response' },
    { idx: '04', name: 'verify',   detail: 'cite · consistency' },
    { idx: '05', name: 'respond',  detail: 'stream · log' },
  ];
  const rowH = 58;
  const topY = 90;

  return (
    <>
      <circle cx="260" cy="270" r="210" fill="url(#glow)" opacity="0.4" />

      {/* Column header */}
      <g fontFamily="'JetBrains Mono', monospace" fontSize="8" fill="#0f0d0a" opacity="0.7">
        <text x="48"  y="72" letterSpacing="1.4">STEP</text>
        <text x="140" y="72" letterSpacing="1.4">NAME</text>
        <text x="282" y="72" letterSpacing="1.4">DETAIL</text>
        <text x="440" y="72" letterSpacing="1.4" textAnchor="end">JUDGE</text>
      </g>
      <line x1="40" y1="82" x2="480" y2="82" stroke="#0f0d0a" strokeWidth="1" opacity="0.6" />

      {/* Rows */}
      <g>
        {steps.map((s, i) => {
          const y = topY + i * rowH;
          return (
            <g key={s.idx} className="ed-art-eval-row" style={{ ['--i' as string]: i }}>
              <rect x="40" y={y - 10} width="440" height={rowH - 8} fill="transparent" />
              {/* Index */}
              <text x="48" y={y + 14} fontFamily="'JetBrains Mono', monospace" fontSize="10" fill="#ea5b1e" letterSpacing="1">{s.idx}</text>
              {/* Name */}
              <text x="140" y={y + 14} fontFamily="'Fraunces', serif" fontSize="15" fill="#0f0d0a">{s.name}</text>
              {/* Detail */}
              <text x="282" y={y + 14} fontFamily="'JetBrains Mono', monospace" fontSize="9" fill="#0f0d0a" opacity="0.65">{s.detail}</text>
              {/* Status chip — PASS */}
              <g className="ed-art-eval-status">
                <rect x="408" y={y + 2} width="64" height="22" rx="11" fill="none" stroke="#3f6b4e" strokeWidth="1" />
                <circle cx="420" cy={y + 13} r="3" fill="#3f6b4e" />
                <text x="432" y={y + 16} fontFamily="'JetBrains Mono', monospace" fontSize="8.5" fill="#3f6b4e" letterSpacing="1.2">PASS</text>
              </g>
              <line x1="40" y1={y + rowH - 18} x2="480" y2={y + rowH - 18} stroke="#0f0d0a" strokeWidth="0.5" strokeDasharray="2 3" opacity="0.3" />
            </g>
          );
        })}
      </g>

      {/* Scanner line */}
      <line x1="40" x2="480" y1={topY - 4} y2={topY - 4} stroke="#ea5b1e" strokeWidth="1.5" className="ed-art-eval-scanner" />

      {/* Aggregate footer */}
      <g className="ed-art-eval-aggregate">
        <rect x="40" y="440" width="440" height="52" rx="2" fill="none" stroke="#0f0d0a" strokeWidth="1" opacity="0.6" />
        <text x="56" y="462" fontFamily="'JetBrains Mono', monospace" fontSize="8" fill="#0f0d0a" letterSpacing="1.4" opacity="0.7">VERDICT</text>
        <text x="56" y="482" fontFamily="'Fraunces', serif" fontStyle="italic" fontSize="17" fill="#0f0d0a">all pass · 847 ms · judge gpt-eval-v2</text>
        <circle cx="462" cy="466" r="7" fill="#3f6b4e" />
        <text x="462" y="469" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="8" fill="#f6f1e7" fontWeight="600">✓</text>
      </g>
    </>
  );
}
