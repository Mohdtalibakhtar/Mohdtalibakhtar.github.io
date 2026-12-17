const STEPS = [
  { x: 60, label: 'start', type: 'start' },
  { x: 140, label: 'tool', type: 'ok' },
  { x: 212, label: 'tool', type: 'dup' },
  { x: 284, label: 'tool', type: 'dup' },
  { x: 356, label: 'retry', type: 'fail' },
  { x: 428, label: 'llm', type: 'end' },
];

const EVALS = [
  { label: 'tool_accuracy', result: 'FAIL', note: 'expected 3 calls · got 4 w/ dup' },
  { label: 'step_efficiency', result: 'FAIL', note: '2 consecutive dup calls' },
  { label: 'failure_modes', result: 'FAIL', note: 'infinite_loop · ctx_overflow' },
  { label: 'context_drift', result: 'PASS', note: 'stayed on topic' },
  { label: 'output_quality', result: 'SKIP', note: 'skipped — upstream fail' },
];

// Loop: 8s. Scanner runs 0–3s, each step pulses as scanner arrives,
// evals reveal 3.5–6s staggered, aggregate 6–7s, hold to 8s, loop.
const LOOP = 8;

function stepColor(t: string) {
  if (t === 'ok') return '#3f6b4e';
  if (t === 'dup') return '#ea5b1e';
  if (t === 'fail') return '#b43b21';
  return '#0f0d0a';
}

function evalColor(r: string) {
  if (r === 'PASS') return '#3f6b4e';
  if (r === 'SKIP') return '#8a8575';
  return '#b43b21';
}

export default function TracecheckArt() {
  return (
    <svg
      viewBox="0 0 520 540"
      xmlns="http://www.w3.org/2000/svg"
      className="ed-art-placeholder tc-art"
      role="img"
      aria-label="Tracecheck — live evaluation of a multi-step agent trace"
    >
      <defs>
        <pattern id="tc-dots" x="0" y="0" width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="rgba(15,13,10,0.06)" />
        </pattern>
        <radialGradient id="tc-scanner-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ea5b1e" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#ea5b1e" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="520" height="540" fill="url(#tc-dots)" />

      {/* Title row */}
      <g fontFamily="'JetBrains Mono', monospace" fill="#0f0d0a">
        <text x="32" y="38" fontSize="9" letterSpacing="2">FIG · 02 — TRACE ANATOMY</text>
        <text x="488" y="38" fontSize="9" letterSpacing="2" textAnchor="end">
          <tspan className="tc-status">evaluating…</tspan>
        </text>
      </g>

      {/* Timeline bar */}
      <line x1="60" y1="92" x2="460" y2="92" stroke="#0f0d0a" strokeWidth="1" />

      {/* Scanner — glowing cursor that sweeps the timeline */}
      <g className="tc-scanner">
        <circle cx="60" cy="92" r="26" fill="url(#tc-scanner-glow)" />
        <line x1="60" y1="70" x2="60" y2="114" stroke="#ea5b1e" strokeWidth="1.5" opacity="0.8" />
        <circle cx="60" cy="92" r="4" fill="#ea5b1e" />
      </g>

      {/* 6 steps along the timeline */}
      {STEPS.map((s, i) => {
        const fill = stepColor(s.type);
        const delay = (i / (STEPS.length - 1)) * 3; // step pulse keyed to scanner arrival
        return (
          <g key={i}>
            <circle
              className="tc-step-dot"
              cx={s.x}
              cy={92}
              r="7"
              fill={fill}
              stroke="#0f0d0a"
              strokeWidth="1"
              style={{ animationDelay: `${delay}s` }}
            />
            <text
              x={s.x}
              y={76}
              textAnchor="middle"
              fontFamily="'JetBrains Mono', monospace"
              fontSize="8"
              fill="#0f0d0a"
              letterSpacing="1"
            >
              {s.label}
            </text>
            <text
              x={s.x}
              y={112}
              textAnchor="middle"
              fontFamily="'JetBrains Mono', monospace"
              fontSize="7"
              fill="#2b2822"
            >
              step {String(i + 1).padStart(2, '0')}
            </text>
          </g>
        );
      })}

      {/* Section label */}
      <text
        x="32"
        y="168"
        fontFamily="'JetBrains Mono', monospace"
        fontSize="9"
        letterSpacing="2"
        fill="#0f0d0a"
      >
        EVALUATORS
      </text>
      <line x1="32" y1="178" x2="488" y2="178" stroke="#0f0d0a" strokeWidth="0.5" opacity="0.4" />

      {/* Eval rows — all reveal together once the scan completes */}
      {EVALS.map((e, i) => {
        const y = 204 + i * 42;
        const badgeFill = evalColor(e.result);
        return (
          <g key={e.label} className="tc-eval" style={{ ['--i' as string]: i }}>
            <text
              x="32"
              y={y}
              fontFamily="'JetBrains Mono', monospace"
              fontSize="11"
              fill="#0f0d0a"
              fontWeight="500"
            >
              [{String(i + 1).padStart(2, '0')}] {e.label}
            </text>
            {/* Result badge */}
            <rect x="32" y={y + 10} width="52" height="16" rx="3" fill={badgeFill} />
            <text
              x="58"
              y={y + 21}
              textAnchor="middle"
              fontFamily="'JetBrains Mono', monospace"
              fontSize="9"
              fill="#f6f1e7"
              letterSpacing="1.5"
              fontWeight="700"
            >
              {e.result}
            </text>
            <text
              x="94"
              y={y + 22}
              fontFamily="'JetBrains Mono', monospace"
              fontSize="9"
              fill="#2b2822"
            >
              {e.note}
            </text>
            {i < 4 && (
              <line
                x1="32"
                y1={y + 32}
                x2="488"
                y2={y + 32}
                stroke="#0f0d0a"
                strokeWidth="0.5"
                strokeDasharray="2 3"
                opacity="0.3"
              />
            )}
          </g>
        );
      })}

      {/* Footer aggregate — reveals last */}
      <g className="tc-aggregate">
        <rect x="32" y="460" width="456" height="46" fill="#0f0d0a" />
        <text
          x="48"
          y="488"
          fontFamily="'JetBrains Mono', monospace"
          fontSize="11"
          fill="#f6f1e7"
          letterSpacing="1"
        >
          → FAIL
        </text>
        <text
          x="472"
          y="488"
          textAnchor="end"
          fontFamily="'JetBrains Mono', monospace"
          fontSize="10"
          fill="#ea5b1e"
          letterSpacing="2"
        >
          AGGREGATE · 1 / 2 TRACES PASSED
        </text>
      </g>

      {/* Caption */}
      <text
        x="32"
        y="528"
        fontFamily="'JetBrains Mono', monospace"
        fontSize="8"
        fill="#2b2822"
        letterSpacing="2"
      >
        5 EVALUATORS · DETERMINISTIC · OPTIONAL LLM-AS-JUDGE
      </text>

      <style>{`
        .tc-scanner {
          animation: tc-scan ${LOOP}s ease-in-out infinite;
        }
        @keyframes tc-scan {
          0%        { transform: translateX(0);    opacity: 0; }
          3%        { opacity: 1; }
          37%       { transform: translateX(368px); opacity: 1; }
          45%       { opacity: 0; }
          100%      { transform: translateX(368px); opacity: 0; }
        }

        .tc-step-dot {
          transform-box: fill-box;
          transform-origin: center;
          animation: tc-step-pulse ${LOOP}s ease-in-out infinite;
        }
        @keyframes tc-step-pulse {
          0%, 100% { transform: scale(1);   filter: brightness(1); }
          3%       { transform: scale(1.6); filter: brightness(1.4); }
          8%       { transform: scale(1);   filter: brightness(1); }
        }

        .tc-eval {
          opacity: 0;
          transform-box: fill-box;
          animation: tc-reveal ${LOOP}s ease-out infinite;
          animation-delay: calc(var(--i, 0) * 0.12s);
        }
        @keyframes tc-reveal {
          0%, 42% { opacity: 0; transform: translateY(4px); }
          50%     { opacity: 1; transform: translateY(0); }
          88%     { opacity: 1; transform: translateY(0); }
          100%    { opacity: 0; }
        }

        .tc-aggregate {
          opacity: 0;
          animation: tc-aggregate ${LOOP}s ease-out infinite;
        }
        @keyframes tc-aggregate {
          0%, 75% { opacity: 0; }
          80%     { opacity: 1; }
          95%     { opacity: 1; }
          100%    { opacity: 0; }
        }

        .tc-status {
          animation: tc-status-blink 1.2s steps(2, end) infinite;
        }
        @keyframes tc-status-blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0.35; }
        }

        @media (prefers-reduced-motion: reduce) {
          .tc-scanner    { animation: none; opacity: 0; }
          .tc-step-dot   { animation: none; }
          .tc-eval       { animation: none; opacity: 1; }
          .tc-aggregate  { animation: none; opacity: 1; }
          .tc-status     { animation: none; opacity: 1; }
        }
      `}</style>
    </svg>
  );
}
