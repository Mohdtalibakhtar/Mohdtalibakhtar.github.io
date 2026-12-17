import { useState } from 'react';

const spans = [
  { name: 'request.parse', time: '12 ms', status: 'OK', note: 'Input normalised and intent extracted.' },
  { name: 'knowledge.retrieve', time: '184 ms', status: 'OK', note: 'Relevant context retrieved from the knowledge layer.' },
  { name: 'agent.tool_call', time: '326 ms', status: 'OK', note: 'Specialist agent invoked a domain tool.' },
  { name: 'response.evaluate', time: '91 ms', status: 'PASS', note: 'Output checked against the expected criteria.' },
];

export default function TraceConcept() {
  const [selected, setSelected] = useState(1);
  const span = spans[selected];
  return (
    <div className="trace-panel">
      <div className="trace-top"><span className="eyebrow">EXECUTION TRACE / CONCEPT</span><span className="trace-id">trace_7f2a · illustrative</span></div>
      <div className="trace-body">
        <div className="trace-list" role="tablist" aria-label="Trace spans">
          {spans.map((item, i) => (
            <button key={item.name} type="button" role="tab" aria-selected={selected === i} className={`trace-span ${selected === i ? 'selected' : ''}`} onClick={() => setSelected(i)}>
              <span className="trace-span-marker">{i === 3 ? '✓' : '●'}</span>
              <span className="trace-span-name">{item.name}</span>
              <span className="trace-span-time">{item.time}</span>
            </button>
          ))}
        </div>
        <div className="trace-detail" role="tabpanel">
          <span className="eyebrow">SELECTED SPAN</span>
          <h3>{span.name}</h3>
          <div className="trace-status">{span.status}</div>
          <p>{span.note}</p>
          <div className="trace-metric"><span>Duration</span><strong>{span.time}</strong></div>
        </div>
      </div>
      <div className="trace-footer"><span>4 spans captured</span><span>Click a span to inspect its purpose</span></div>
    </div>
  );
}
