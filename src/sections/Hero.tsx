import HeroArt from '../components/HeroArt';

export default function Hero() {
  return (
    <section id="top" className="ed-hero">
      <div className="ed-shell">
        <div className="ed-hero-grid">
          <div className="ed-hero-left">
            <span className="ed-kicker ed-kicker-accent">Senior AI Engineer · Open to work</span>

            <h1 className="ed-display">
              Building <em>multi-agent</em> AI<br />
              that survives <span className="ed-mark">production</span>.
            </h1>

            <p className="ed-lede" style={{ maxWidth: 560 }}>
              I design and ship agentic systems for the Bahri &amp; Mazroei group in Dubai —
              FastAPI services, MCP servers, RAG on knowledge graphs, and evals that catch
              regressions before users do.
            </p>

            <div className="ed-meta-row">
              <span className="ed-pill-live"><span className="ed-pill-dot" /> Available for collaborations</span>
              <span className="ed-chip">Dubai, UAE</span>
              <span className="ed-chip">4 yrs engineering</span>
              <span className="ed-chip">2 yrs on LLM systems in prod</span>
              <span className="ed-chip ed-chip-accent">MSc, City University of London</span>
            </div>

            <div className="ed-cta-row">
              <a href="#projects" className="ed-btn ed-btn-primary">
                See the work <span aria-hidden>→</span>
              </a>
              <a
                href="./Mohd-Talib-Akhtar-Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="ed-btn ed-btn-secondary"
              >
                Resume <span aria-hidden>↓</span>
              </a>
              <a href="mailto:mohdtalibakhtar147@gmail.com" className="ed-btn ed-btn-ghost">
                Say hello
              </a>
              <a
                href="https://github.com/Mohdtalibakhtar"
                target="_blank"
                rel="noopener noreferrer"
                className="ed-btn ed-btn-ghost"
              >
                GitHub ↗
              </a>
            </div>
          </div>

          <div className="ed-hero-right">
            <HeroArt />
            <div className="ed-hero-art-footer">
              <span>Fig. 01 — Agent · MCP · Graph topology</span>
              <span>Observed in prod</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
