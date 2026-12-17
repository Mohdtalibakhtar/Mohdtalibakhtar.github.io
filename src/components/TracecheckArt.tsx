export default function TracecheckArt() {
  // 5 trace steps, with pass/fail markers per eval criterion
  return (
    <svg
      viewBox="0 0 520 540"
      xmlns="http://www.w3.org/2000/svg"
      className="ed-art-placeholder"
      role="img"
      aria-label="Tracecheck — multi-step agent trace evaluation illustration"
    >
      <defs>
        <pattern id="tc-dots" x="0" y="0" width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="rgba(15,13,10,0.06)" />
        </pattern>
      </defs>

      <rect width="520" height="540" fill="url(#tc-dots)" />

      {/* Title row */}
      <g fontFamily="'JetBrains Mono', monospace" fill="#0f0d0a">
        <text x="32" y="38" fontSize="9" letterSpacing="2">FIG · 02 — TRACE ANATOMY</text>
        <text x="488" y="38" fontSize="9" letterSpacing="2" textAnchor="end">support_002_fail</text>
      </g>

      {/* Timeline bar */}
      <line x1="60" y1="92" x2="460" y2="92" stroke="#0f0d0a" strokeWidth="1" />

      {/* 6 steps along the timeline */}
      {[
        { x: 60, label: 'start', type: 'start' },
        { x: 140, label: 'tool', type: 'ok' },
        { x: 212, label: 'tool', type: 'dup' },
        { x: 284, label: 'tool', type: 'dup' },
        { x: 356, label: 'retry', type: 'fail' },
        { x: 428, label: 'llm', type: 'end' },
      ].map((s, i) => {
        const fill =
          s.type === 'ok' ? '#3f6b4e' :
          s.type === 'dup' ? '#ea5b1e' :
          s.type === 'fail' ? '#b43b21' :
          '#0f0d0a';
        return (
          <g key={i}>
            <circle cx={s.x} cy={92} r="7" fill={fill} stroke="#0f0d0a" strokeWidth="1" />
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

      {/* Eval rows */}
      {[
        { label: 'tool_accuracy', result: 'FAIL', note: 'expected 3 calls · got 4 w/ dup' },
        { label: 'step_efficiency', result: 'FAIL', note: '2 consecutive dup calls' },
        { label: 'failure_modes', result: 'FAIL', note: 'infinite_loop · ctx_overflow' },
        { label: 'context_drift', result: 'PASS', note: 'stayed on topic' },
        { label: 'output_quality', result: 'SKIP', note: 'skipped — upstream fail' },
      ].map((e, i) => {
        const y = 204 + i * 42;
        const badgeFill =
          e.result === 'PASS' ? '#3f6b4e' :
          e.result === 'SKIP' ? '#8a8575' :
          '#b43b21';
        return (
          <g key={e.label}>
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

      {/* Footer aggregate */}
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
    </svg>
  );
}
