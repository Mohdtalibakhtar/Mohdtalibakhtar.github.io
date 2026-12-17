import { useState } from 'react';

const stages = [
  { name: 'Planner', role: 'Decomposes the request', detail: 'Identifies the goal, constraints and sequence of work.', output: 'Task graph created', color: 'planner' },
  { name: 'Retriever', role: 'Grounds the context', detail: 'Retrieves relevant knowledge and checks source coverage.', output: 'Evidence assembled', color: 'retriever' },
  { name: 'Specialist', role: 'Executes domain work', detail: 'Uses tools and structured outputs to complete its assigned task.', output: 'Structured result', color: 'specialist' },
  { name: 'Evaluator', role: 'Checks the result', detail: 'Evaluates completeness, consistency and policy constraints.', output: 'Quality gate passed', color: 'evaluator' },
];

export default function AgentPlayground() {
  const [active, setActive] = useState(0);
  const stage = stages[active];
  return (
    <div className="agent-playground">
      <div className="playground-head">
        <span className="eyebrow">INTERACTIVE MODEL / 01</span>
        <span className="playground-state"><i /> SIMULATED EXECUTION</span>
      </div>
      <div className="agent-flow" role="tablist" aria-label="Agent execution stages">
        {stages.map((item, i) => (
          <button type="button" key={item.name} role="tab" aria-selected={active === i} className={`agent-node ${active === i ? 'is-active' : ''}`} onClick={() => setActive(i)}>
            <span className="agent-node-index">0{i + 1}</span>
            <span className="agent-node-name">{item.name}</span>
            <span className="agent-node-dot" />
          </button>
        ))}
      </div>
      <div className="agent-detail" role="tabpanel">
        <div>
          <span className="eyebrow">CURRENT AGENT / 0{active + 1}</span>
          <h3>{stage.name}<em>.</em></h3>
          <p className="agent-role">{stage.role}</p>
          <p>{stage.detail}</p>
        </div>
        <div className="agent-output">
          <span className="eyebrow">OUTPUT</span>
          <strong>{stage.output}</strong>
          <span className="output-check">✓</span>
        </div>
      </div>
      <div className="playground-controls">
        <span>Step {active + 1} of {stages.length}</span>
        <div className="playground-actions">
          <button type="button" onClick={() => setActive((active + stages.length - 1) % stages.length)}>← Previous</button>
          <button type="button" onClick={() => setActive((active + 1) % stages.length)}>Next stage ↗</button>
        </div>
      </div>
      <p className="simulation-note">Conceptual workflow illustration — not a live production trace.</p>
    </div>
  );
}
