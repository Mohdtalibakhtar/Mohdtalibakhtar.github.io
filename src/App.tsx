import NavBar from './sections/NavBar';
import Hero from './sections/Hero';
import NumbersBand from './sections/NumbersBand';
import SystemsAtlas from './components/SystemsAtlas';
import MCPFlow from './components/MCPFlow';
import RAGJourney from './components/RAGJourney';
import AgentHandoff from './components/AgentHandoff';
import EvaluationLoop from './components/EvaluationLoop';
import Projects from './sections/Projects';
import AgentPlayground from './components/AgentPlayground';
import TraceConcept from './components/TraceConcept';
import Experience from './sections/Experience';
import StackSection from './sections/Stack';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

export default function App() {
  return (
    <>
      <NavBar />
      <main id="main-content">
        <Hero />
        <NumbersBand />
        <SystemsAtlas />
        <MCPFlow />
        <RAGJourney />
        <AgentHandoff />
        <EvaluationLoop />
        <Projects />
        <section id="agent-model" className="demo-section">
          <div className="ed-shell demo-grid">
            <div className="demo-copy">
              <span className="ed-kicker">Field notes / 02</span>
              <div className="atlas-index">02<span>/</span>04</div>
              <h2 className="atlas-title">An agent is a <em>system,</em> not a prompt.</h2>
              <p className="atlas-lede">A useful multi-agent workflow coordinates specialised responsibilities, shared context and explicit quality gates. Explore a simplified execution model.</p>
              <p className="demo-caption">The architecture shown is conceptual. Actual implementations vary by product and workflow.</p>
            </div>
            <AgentPlayground />
          </div>
        </section>
        <section id="observability" className="trace-section">
          <div className="ed-shell demo-grid">
            <div className="demo-copy">
              <span className="ed-kicker">Field notes / 03</span>
              <div className="atlas-index">03<span>/</span>04</div>
              <h2 className="atlas-title">If you cannot inspect it, <em>you cannot improve it.</em></h2>
              <p className="atlas-lede">Production AI needs visibility into each step: retrieval, model calls, tools, latency, failures and evaluation outcomes.</p>
              <p className="demo-caption">This interactive trace is illustrative, inspired by the observability patterns behind TraceCheck.</p>
            </div>
            <TraceConcept />
          </div>
        </section>
        <Experience />
        <StackSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
