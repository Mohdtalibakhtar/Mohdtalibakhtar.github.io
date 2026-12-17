import NeuralField from '../components/NeuralField';

export default function Hero() {
  return (
    <section id="top" className="ed-hero editorial-hero">
      <div className="ed-shell">
        <div className="editorial-masthead">
          <span>MOHD TALIB AKHTAR</span><span>APPLIED AI / ENGINEERING</span><span>DUBAI · UAE</span>
        </div>
        <div className="editorial-hero-grid">
          <div className="editorial-hero-copy">
            <span className="ed-kicker">Independent engineering practice · 2026</span>
            <h1 className="editorial-display">Building the<br/><em>intelligence</em><br/>behind useful AI.</h1>
            <p className="editorial-lede">I design and build applied AI systems — from agent orchestration and knowledge retrieval to evaluation infrastructure and operational automation.</p>
            <div className="editorial-hero-links">
              <a href="#projects" className="editorial-link-primary">Explore selected work <span>↗</span></a>
              <a href="mailto:mohdtalibakhtar147@gmail.com" className="editorial-link-secondary">Start a conversation</a>
            </div>
            <div className="editorial-role-line"><span>01 / SENIOR AI ENGINEER</span><span>02 / SYSTEMS THINKER</span><span>03 / BUILDER</span></div>
          </div>
          <div className="editorial-hero-art">
            <div className="hero-art-caption"><span>FIG. 01</span><span>NETWORK TOPOLOGY / GENERATIVE FIELD</span></div>
            <NeuralField />
            <div className="hero-art-annotation"><span>Nodes represent components</span><span>Edges represent relationships</span></div>
            <div className="hero-art-stamp">SYSTEMS<br/>IN MOTION<span>TA / 001</span></div>
          </div>
        </div>
        <div className="editorial-bottomline"><span>From model capability to production behaviour.</span><a href="#systems">Explore the systems ↓</a></div>
      </div>
    </section>
  );
}
