export default function PrepareMeArt() {
  // Career-assistant topology: candidate at center, agents around (resume, interview, feedback), jobs below
  return (
    <svg
      viewBox="0 0 520 540"
      xmlns="http://www.w3.org/2000/svg"
      className="ed-art-placeholder"
      role="img"
      aria-label="PrepareMe — multi-agent career assistant topology"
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
        <text x="488" y="38" fontSize="9" letterSpacing="2" textAnchor="end">PREPAREME</text>
      </g>

      {/* Edges from candidate to each agent */}
      <g stroke="#0f0d0a" strokeWidth="1" fill="none" opacity="0.6">
        <line x1="260" y1="270" x2="260" y2="110" />
        <line x1="260" y1="270" x2="100" y2="180" />
        <line x1="260" y1="270" x2="420" y2="180" />
        <line x1="260" y1="270" x2="100" y2="370" />
        <line x1="260" y1="270" x2="420" y2="370" />
        <line x1="260" y1="270" x2="260" y2="440" />
      </g>

      {/* Agent nodes (circles + labels) */}
      {[
        { x: 260, y: 110, label: 'ROUTER', sub: 'multi-agent', color: '#ea5b1e' },
        { x: 100, y: 180, label: 'RESUME', sub: 'analysis', color: '#2b5bd0' },
        { x: 420, y: 180, label: 'JOB MATCH', sub: 'vector RAG', color: '#3f6b4e' },
        { x: 100, y: 370, label: 'INTERVIEW', sub: 'simulator', color: '#6b2e8a' },
        { x: 420, y: 370, label: 'FEEDBACK', sub: 'adaptive loop', color: '#b43b21' },
        { x: 260, y: 440, label: 'PLAN', sub: 'personalised', color: '#0f0d0a' },
      ].map((n, i) => (
        <g key={i}>
          <circle cx={n.x} cy={n.y} r="34" fill="#f6f1e7" stroke="#0f0d0a" strokeWidth="1.2" />
          <circle cx={n.x} cy={n.y} r="6" fill={n.color} />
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
        6 AGENTS · ROUTER + 5 SPECIALISTS · GROUNDED IN PROFILE & JOB DATA
      </text>
    </svg>
  );
}
