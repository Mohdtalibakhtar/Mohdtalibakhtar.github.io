export default function HeroArt() {
  return (
    <svg
      viewBox="0 0 620 560"
      xmlns="http://www.w3.org/2000/svg"
      className="ed-art-placeholder lab-system-art"
      role="img"
      aria-label="System architecture diagram showing orchestration, specialist agents, retrieval, tools and evaluation"
    >
      <defs>
        <pattern id="lab-grid" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M28 0H0V28" fill="none" stroke="#27332e" strokeWidth="0.7" />
        </pattern>
        <linearGradient id="lab-core" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1d3028" />
          <stop offset="1" stopColor="#101714" />
        </linearGradient>
        <filter id="lab-glow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>

      <rect width="620" height="560" fill="#0d1411" />
      <rect width="620" height="560" fill="url(#lab-grid)" />
      <path d="M30 280H590M310 25V535" stroke="#293832" strokeWidth="1" strokeDasharray="2 7" />

      <g fill="#8c9d94" fontFamily="'JetBrains Mono', monospace" fontSize="9" letterSpacing="1.2">
        <text x="34" y="42">INPUT / CONTEXT</text>
        <text x="586" y="42" textAnchor="end">OUTPUT / ACTION</text>
        <text x="34" y="526">RETRIEVAL LAYER</text>
        <text x="586" y="526" textAnchor="end">QUALITY GATES</text>
      </g>

      <g stroke="#52645a" strokeWidth="1.2" fill="none">
        <path d="M310 280V125H155V95" />
        <path d="M310 280V125H465V95" />
        <path d="M310 280H105V280H72" />
        <path d="M310 280H515V280H548" />
        <path d="M310 280V430H155V465" />
        <path d="M310 280V430H465V465" />
        <path d="M155 95H465" strokeDasharray="3 6" opacity=".5" />
        <path d="M155 465H465" strokeDasharray="3 6" opacity=".5" />
      </g>

      <g stroke="#a3f36b" strokeWidth="1.5" fill="none" opacity=".8">
        <path d="M310 280V125H155V95" />
        <path d="M310 280H105V280H72" />
        <path d="M310 280V430H465V465" />
      </g>

      <g>
        <circle cx="310" cy="280" r="82" fill="#a3f36b" opacity=".08" filter="url(#lab-glow)" />
        <rect x="235" y="222" width="150" height="116" rx="8" fill="url(#lab-core)" stroke="#a3f36b" strokeWidth="1.4" />
        <rect x="246" y="233" width="128" height="94" rx="4" fill="none" stroke="#42554a" strokeWidth=".8" />
        <circle cx="260" cy="250" r="3" fill="#a3f36b" />
        <text x="310" y="278" fill="#eff7ef" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="15" fontWeight="600">ORCHESTRATOR</text>
        <text x="310" y="300" fill="#a3f36b" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="9" letterSpacing="1.5">ROUTE / PLAN / EXECUTE</text>
      </g>

      <g fontFamily="'JetBrains Mono', monospace">
        <g>
          <rect x="92" y="63" width="126" height="64" rx="5" fill="#141f19" stroke="#536b5a" />
          <text x="155" y="88" fill="#eff7ef" textAnchor="middle" fontSize="11">SPECIALISTS</text>
          <text x="155" y="106" fill="#8c9d94" textAnchor="middle" fontSize="8">RESEARCH · TASK</text>
        </g>
        <g>
          <rect x="402" y="63" width="126" height="64" rx="5" fill="#141f19" stroke="#536b5a" />
          <text x="465" y="88" fill="#eff7ef" textAnchor="middle" fontSize="11">TOOLING</text>
          <text x="465" y="106" fill="#8c9d94" textAnchor="middle" fontSize="8">MCP · API · DB</text>
        </g>
        <g>
          <rect x="22" y="248" width="100" height="64" rx="5" fill="#141f19" stroke="#536b5a" />
          <text x="72" y="273" fill="#eff7ef" textAnchor="middle" fontSize="11">RETRIEVE</text>
          <text x="72" y="291" fill="#8c9d94" textAnchor="middle" fontSize="8">RAG · GRAPH</text>
        </g>
        <g>
          <rect x="498" y="248" width="100" height="64" rx="5" fill="#141f19" stroke="#536b5a" />
          <text x="548" y="273" fill="#eff7ef" textAnchor="middle" fontSize="11">DELIVER</text>
          <text x="548" y="291" fill="#8c9d94" textAnchor="middle" fontSize="8">STREAM · API</text>
        </g>
        <g>
          <rect x="92" y="433" width="126" height="64" rx="5" fill="#141f19" stroke="#536b5a" />
          <text x="155" y="458" fill="#eff7ef" textAnchor="middle" fontSize="11">KNOWLEDGE</text>
          <text x="155" y="476" fill="#8c9d94" textAnchor="middle" fontSize="8">NEO4J · VECTOR</text>
        </g>
        <g>
          <rect x="402" y="433" width="126" height="64" rx="5" fill="#141f19" stroke="#a3f36b" />
          <text x="465" y="458" fill="#eff7ef" textAnchor="middle" fontSize="11">EVALUATE</text>
          <text x="465" y="476" fill="#a3f36b" textAnchor="middle" fontSize="8">TRACE · SCORE</text>
        </g>
      </g>

      <g fill="#a3f36b">
        <circle cx="155" cy="95" r="3" />
        <circle cx="465" cy="95" r="3" />
        <circle cx="72" cy="280" r="3" />
        <circle cx="548" cy="280" r="3" />
        <circle cx="155" cy="465" r="3" />
        <circle cx="465" cy="465" r="3" />
      </g>
      <g fill="#8c9d94" fontFamily="'JetBrains Mono', monospace" fontSize="8">
        <text x="310" y="370" textAnchor="middle">OBSERVABILITY / GUARDRAILS / HUMAN REVIEW</text>
        <text x="310" y="390" textAnchor="middle" fill="#a3f36b">DESIGNED FOR PRODUCTION</text>
      </g>
    </svg>
  );
}
