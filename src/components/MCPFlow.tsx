import { useState } from 'react';

const nodes = [
 { id:'agent', label:'AI Agent', sub:'Requests a capability', detail:'The agent asks for a capability through a standard interface. It does not need to know the internal implementation of every connected service.' },
 { id:'server', label:'MCP Server', sub:'Discovers and routes tools', detail:'The MCP server exposes tools and resources with schemas, manages the protocol boundary and routes each call to the appropriate connector.' },
 { id:'tools', label:'Connected tools', sub:'CRM · Files · Database', detail:'External systems expose bounded capabilities. The agent receives structured results without becoming tightly coupled to each vendor API.' }
];
export default function MCPFlow(){
 const [active,setActive]=useState(1);
 return <section className="mcp-exhibit" id="mcp-connector"><div className="ed-shell"><div className="mcp-heading"><span className="mcp-kicker">Protocol in practice / 01</span><h2>MCP is the <em>connection layer.</em></h2><p>Explore how an agent discovers a capability, routes a request through an MCP server and receives a structured result from an external system.</p></div><div className="mcp-stage"><div className="mcp-flow">{nodes.map((node,i)=><div className="mcp-node-wrap" key={node.id}><button className={'mcp-node '+(active===i?'active':'')} onClick={()=>setActive(i)} aria-pressed={active===i}><span className="mcp-node-icon">{i===0?'◉':i===1?'⌘':'▦'}</span><strong>{node.label}</strong><small>{node.sub}</small></button>{i<2&&<div className="mcp-wire"><span className="mcp-packet"/><span className="mcp-wire-label">{i===0?'tool call':'API / resource'}</span></div>}</div>)}</div><div className="mcp-inspector"><span>COMPONENT INSPECTOR / 0{active+1}</span><h3>{nodes[active].label}</h3><p>{nodes[active].detail}</p><div className="mcp-inspector-foot"><span>SELECT A NODE TO INSPECT</span><span>MODEL CONTEXT PROTOCOL</span></div></div></div></div></section>;
}