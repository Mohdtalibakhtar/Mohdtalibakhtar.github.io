export default function HeroArt() {
  return (
    <svg
      viewBox="0 0 520 540"
      xmlns="http://www.w3.org/2000/svg"
      className="ed-art-placeholder"
      role="img"
      aria-label="Abstract multi-agent orchestration network"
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
      <circle cx="260" cy="270" r="220" fill="url(#glow)" />

      {/* Outer ring node labels — placed outside the node, away from the caption band */}
      <g fontFamily="'JetBrains Mono', monospace" fontSize="9" fill="#0f0d0a" letterSpacing="1">
        <text x="260" y="40"  textAnchor="middle">AGENT · RESEARCH</text>
        <text x="482" y="196" textAnchor="middle">AGENT · TUTOR</text>
        <text x="460" y="408" textAnchor="middle">AGENT · EVAL</text>
        <text x="260" y="462" textAnchor="middle">AGENT · VOICE</text>
        <text x="60"  y="408" textAnchor="middle">TOOL · NEO4J</text>
        <text x="38"  y="196" textAnchor="middle">TOOL · MCP</text>
      </g>

      {/* Edges */}
      <g stroke="#0f0d0a" strokeWidth="1" fill="none" opacity="0.55">
        <line x1="260" y1="270" x2="260" y2="70" />
        <line x1="260" y1="270" x2="440" y2="170" />
        <line x1="260" y1="270" x2="420" y2="380" />
        <line x1="260" y1="270" x2="260" y2="485" />
        <line x1="260" y1="270" x2="100" y2="380" />
        <line x1="260" y1="270" x2="80" y2="170" />
        {/* Cross links */}
        <line x1="260" y1="70" x2="440" y2="170" strokeDasharray="3 4" opacity="0.4" />
        <line x1="440" y1="170" x2="420" y2="380" strokeDasharray="3 4" opacity="0.4" />
        <line x1="420" y1="380" x2="260" y2="485" strokeDasharray="3 4" opacity="0.4" />
        <line x1="260" y1="485" x2="100" y2="380" strokeDasharray="3 4" opacity="0.4" />
        <line x1="100" y1="380" x2="80" y2="170" strokeDasharray="3 4" opacity="0.4" />
        <line x1="80" y1="170" x2="260" y2="70" strokeDasharray="3 4" opacity="0.4" />
      </g>

      {/* Flowing energy along the spokes, hub -> node */}
      <g className="ed-art-flow" stroke="#ea5b1e" strokeWidth="1.5" strokeLinecap="round" fill="none">
        <line x1="260" y1="270" x2="260" y2="70"  style={{ animationDelay: '0s' }} />
        <line x1="260" y1="270" x2="440" y2="170" style={{ animationDelay: '0.8s' }} />
        <line x1="260" y1="270" x2="420" y2="380" style={{ animationDelay: '1.6s' }} />
        <line x1="260" y1="270" x2="260" y2="485" style={{ animationDelay: '2.4s' }} />
        <line x1="260" y1="270" x2="100" y2="380" style={{ animationDelay: '3.2s' }} />
        <line x1="260" y1="270" x2="80"  y2="170" style={{ animationDelay: '4s' }} />
      </g>

      {/* Outer nodes */}
      <g>
        <circle cx="260" cy="70" r="14" fill="#f6f1e7" stroke="#0f0d0a" strokeWidth="1.2" />
        <circle cx="440" cy="170" r="14" fill="#f6f1e7" stroke="#0f0d0a" strokeWidth="1.2" />
        <circle cx="420" cy="380" r="14" fill="#f6f1e7" stroke="#0f0d0a" strokeWidth="1.2" />
        <circle cx="260" cy="485" r="14" fill="#f6f1e7" stroke="#0f0d0a" strokeWidth="1.2" />
        <circle cx="100" cy="380" r="14" fill="#f6f1e7" stroke="#0f0d0a" strokeWidth="1.2" />
        <circle cx="80" cy="170" r="14" fill="#f6f1e7" stroke="#0f0d0a" strokeWidth="1.2" />
        {/* small inner dots — pulse on staggered beat */}
        <circle className="ed-art-pulse" cx="260" cy="70"  r="3" fill="#ea5b1e" style={{ animationDelay: '0s' }} />
        <circle className="ed-art-pulse" cx="440" cy="170" r="3" fill="#2b5bd0" style={{ animationDelay: '0.8s' }} />
        <circle className="ed-art-pulse" cx="420" cy="380" r="3" fill="#3f6b4e" style={{ animationDelay: '1.6s' }} />
        <circle className="ed-art-pulse" cx="260" cy="485" r="3" fill="#6b2e8a" style={{ animationDelay: '2.4s' }} />
        <circle className="ed-art-pulse" cx="100" cy="380" r="3" fill="#ea5b1e" style={{ animationDelay: '3.2s' }} />
        <circle className="ed-art-pulse" cx="80"  cy="170" r="3" fill="#2b5bd0" style={{ animationDelay: '4s' }} />
      </g>

      {/* Central hub */}
      <g filter="url(#soft)">
        <circle cx="260" cy="270" r="54" fill="url(#hubFill)" />
        <circle className="ed-art-ring" cx="260" cy="270" r="54" fill="none" stroke="#ea5b1e" strokeWidth="1.2" />
      </g>
      <text
        x="260"
        y="268"
        textAnchor="middle"
        fontFamily="'Fraunces', serif"
        fontStyle="italic"
        fontWeight="400"
        fontSize="22"
        fill="#f6f1e7"
      >
        MCP
      </text>
      <text
        x="260"
        y="286"
        textAnchor="middle"
        fontFamily="'JetBrains Mono', monospace"
        fontSize="8"
        fill="#f6f1e7"
        letterSpacing="2"
      >
        ORCHESTRATOR
      </text>

      {/* Little badge counters near edges */}
      <g fontFamily="'JetBrains Mono', monospace" fontSize="8" fill="#0f0d0a">
        <text x="480" y="30"  textAnchor="end" letterSpacing="2">FIG · 01</text>
        <text x="40"  y="30"  letterSpacing="2">N = 6 AGENTS · 240 EVENTS/DAY</text>
      </g>
    </svg>
  );
}
