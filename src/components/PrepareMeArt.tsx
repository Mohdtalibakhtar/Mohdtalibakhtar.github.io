const AGENTS = [
  { x: 260, y: 110, label: 'ROUTER',    sub: 'multi-agent',    color: '#ea5b1e' },
  { x: 100, y: 180, label: 'RESUME',    sub: 'analysis',       color: '#2b5bd0' },
  { x: 420, y: 180, label: 'JOB MATCH', sub: 'vector RAG',     color: '#3f6b4e' },
  { x: 100, y: 370, label: 'INTERVIEW', sub: 'simulator',      color: '#6b2e8a' },
  { x: 420, y: 370, label: 'FEEDBACK',  sub: 'adaptive loop',  color: '#b43b21' },
  { x: 260, y: 440, label: 'PLAN',      sub: 'personalised',   color: '#0f0d0a' },
];

// 9s loop. Router activates first, then specialists pulse in a rough fan,
// then PLAN. Messages travel outward along spokes.
const LOOP = 9;

export default function PrepareMeArt() {
  return (
    <svg
      viewBox="0 0 520 540"
      xmlns="http://www.w3.org/2000/svg"
      className="ed-art-placeholder pm-art"
      role="img"
      aria-label="PrepareMe — multi-agent career assistant orchestrating live"
    >
      <defs>
        <radialGradient id="pm-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#2b5bd0" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#2b5bd0" stopOpacity="0" />
        </radialGradient>
        <pattern id="pm-dots" x="0" y="0" width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="rgba(15,13,10,0.06)" />
        </pattern>
      </defs>

      <rect width="520" height="540" fill="url(#pm-dots)" />
      <circle cx="260" cy="270" r="220" fill="url(#pm-glow)" />

      {/* Header */}
      <g fontFamily="'JetBrains Mono', monospace" fill="#0f0d0a">
        <text x="32" y="38" fontSize="9" letterSpacing="2">FIG · 03 — AGENT TOPOLOGY</text>
        <text x="488" y="38" fontSize="9" letterSpacing="2" textAnchor="end">
          <tspan className="pm-status">routing…</tspan>
        </text>
      </g>

      {/* Static edges */}
      <g stroke="#0f0d0a" strokeWidth="1" fill="none" opacity="0.6">
        <line x1="260" y1="270" x2="260" y2="110" />
        <line x1="260" y1="270" x2="100" y2="180" />
        <line x1="260" y1="270" x2="420" y2="180" />
        <line x1="260" y1="270" x2="100" y2="370" />
        <line x1="260" y1="270" x2="420" y2="370" />
        <line x1="260" y1="270" x2="260" y2="440" />
      </g>

      {/* Message pulses — colored line segments traveling from YOU outward */}
      <g className="pm-flow" strokeWidth="1.8" strokeLinecap="round" fill="none">
        <line x1="260" y1="270" x2="260" y2="110" stroke="#ea5b1e" style={{ animationDelay: '0s' }} />
        <line x1="260" y1="270" x2="100" y2="180" stroke="#2b5bd0" style={{ animationDelay: '1.4s' }} />
        <line x1="260" y1="270" x2="420" y2="180" stroke="#3f6b4e" style={{ animationDelay: '2.8s' }} />
        <line x1="260" y1="270" x2="100" y2="370" stroke="#6b2e8a" style={{ animationDelay: '4.2s' }} />
        <line x1="260" y1="270" x2="420" y2="370" stroke="#b43b21" style={{ animationDelay: '5.6s' }} />
        <line x1="260" y1="270" x2="260" y2="440" stroke="#0f0d0a" style={{ animationDelay: '7s' }} />
      </g>

      {/* Agent nodes */}
      {AGENTS.map((n, i) => (
        <g key={n.label}>
          <circle cx={n.x} cy={n.y} r="34" fill="#f6f1e7" stroke="#0f0d0a" strokeWidth="1.2" />
          <circle
            className="pm-agent-dot"
            cx={n.x}
            cy={n.y}
            r="6"
            fill={n.color}
            style={{ animationDelay: `${i * 1.4}s` }}
          />
          <text
            x={n.x}
            y={n.y + 52}
            textAnchor="middle"
            fontFamily="'JetBrains Mono', monospace"
            fontSize="9"
            fill="#0f0d0a"
            letterSpacing="1.5"
            fontWeight="600"
          >
            {n.label}
          </text>
          <text
            x={n.x}
            y={n.y + 64}
            textAnchor="middle"
            fontFamily="'JetBrains Mono', monospace"
            fontSize="7"
            fill="#2b2822"
            letterSpacing="1"
          >
            {n.sub}
          </text>
        </g>
      ))}

      {/* Central candidate node */}
      <g>
        <circle cx="260" cy="270" r="48" fill="#0f0d0a" stroke="#ea5b1e" strokeWidth="1.5" />
        <circle className="pm-you-ring" cx="260" cy="270" r="48" fill="none" stroke="#ea5b1e" strokeWidth="1.5" />
        <text
          x="260"
          y="268"
          textAnchor="middle"
          fontFamily="'Fraunces', serif"
          fontStyle="italic"
          fontWeight="400"
          fontSize="18"
          fill="#f6f1e7"
        >
          YOU
        </text>
        <text
          x="260"
          y="286"
          textAnchor="middle"
          fontFamily="'JetBrains Mono', monospace"
          fontSize="7"
          fill="#f6f1e7"
          letterSpacing="2"
        >
          CANDIDATE
        </text>
      </g>

      {/* Caption */}
      <text
        x="32"
        y="516"
        fontFamily="'JetBrains Mono', monospace"
        fontSize="8"
        fill="#2b2822"
        letterSpacing="2"
      >
        6 AGENTS · ROUTER + 5 SPECIALISTS · GROUNDED IN PROFILE &amp; JOB DATA
      </text>

      <style>{`
        .pm-agent-dot {
          transform-box: fill-box;
          transform-origin: center;
          animation: pm-agent-pulse ${LOOP}s ease-in-out infinite;
        }
        @keyframes pm-agent-pulse {
          0%, 100% { transform: scale(1);   filter: brightness(1); }
          3%       { transform: scale(2.2); filter: brightness(1.5); }
          10%      { transform: scale(1);   filter: brightness(1); }
        }

        .pm-you-ring {
          transform-box: fill-box;
          transform-origin: center;
          animation: pm-you-ring 4s ease-in-out infinite;
          opacity: 0.6;
        }
        @keyframes pm-you-ring {
          0%, 100% { opacity: 0.6; stroke-width: 1.5; }
          50%      { opacity: 0.2; stroke-width: 3;   }
        }

        .pm-flow line {
          stroke-dasharray: 8 220;
          stroke-dashoffset: 0;
          opacity: 0;
          animation: pm-flow ${LOOP}s linear infinite;
        }
        @keyframes pm-flow {
          0%   { stroke-dashoffset: 230; opacity: 0; }
          2%   { opacity: 1; }
          12%  { stroke-dashoffset: 0;   opacity: 1; }
          16%  { opacity: 0; }
          100% { stroke-dashoffset: 0;   opacity: 0; }
        }

        .pm-status {
          animation: pm-status-blink 1.2s steps(2, end) infinite;
        }
        @keyframes pm-status-blink {
          0%, 50%   { opacity: 1; }
          51%, 100% { opacity: 0.35; }
        }

        @media (prefers-reduced-motion: reduce) {
          .pm-agent-dot { animation: none; }
          .pm-you-ring  { animation: none; }
          .pm-flow line { animation: none; opacity: 0; }
          .pm-status    { animation: none; opacity: 1; }
        }
      `}</style>
    </svg>
  );
}
