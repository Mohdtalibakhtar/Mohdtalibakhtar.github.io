import HeroArt from '../components/HeroArt';

export default function Hero() {
  return (
    <section id="top" className="ed-hero lab-hero">
      <div className="ed-shell">
        <div className="ed-dateline">
          <span>Independent engineering practice / 001</span>
          <span>Dubai, UAE · 25.2048° N / 55.2708° E</span>
          <span>Portfolio / 2026</span>
        </div>

        <div className="ed-hero-grid lab-hero-grid">
          <div className="ed-hero-left lab-hero-left">
            <div className="lab-status-line">
              <span className="lab-status-dot" />
              <span>Senior AI Engineer</span>
              <span className="lab-status-divider">/</span>
              <span>Applied AI · Systems</span>
            </div>

            <h1 className="ed-display lab-display">
              I build AI<br />
              systems for<br />
              <em>the real world.</em>
            </h1>

            <p className="ed-lede lab-hero-lede">
              From multi-agent orchestration to production-grade evaluation —
              I turn emerging AI capabilities into dependable software.
            </p>

            <div className="lab-hero-proof">
              <span>01 / Agentic systems</span>
              <span>02 / Retrieval & knowledge graphs</span>
              <span>03 / Evaluation & observability</span>
            </div>

            <div className="ed-cta-row lab-cta-row">
              <a href="#projects" className="ed-btn ed-btn-primary lab-btn-primary">
                Explore selected work <span aria-hidden>↗</span>
              </a>
              <a href="mailto:mohdtalibakhtar147@gmail.com" className="ed-btn ed-btn-secondary lab-btn-secondary">
                Get in touch
              </a>
              <a href="https://github.com/Mohdtalibakhtar" target="_blank" rel="noopener noreferrer" className="ed-btn ed-btn-ghost lab-btn-ghost">
                GitHub ↗
              </a>
            </div>

            <div className="lab-hero-footnote">
              <span>Currently engineering at BMTC</span>
              <span>MSc Data Science · City, University of London</span>
            </div>
          </div>

          <div className="ed-hero-right lab-hero-right">
            <div className="lab-visual-topline">
              <span>FIG 01. / SYSTEM MAP</span>
              <span className="lab-live-indicator">● LIVE SYSTEMS</span>
            </div>
            <HeroArt />
            <div className="ed-hero-art-footer lab-hero-art-footer">
              <span>Orchestration / retrieval / evaluation</span>
              <span>Architecture study — 001</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
