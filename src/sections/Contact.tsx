export default function Contact() {
  return (
    <section id="contact" className="ed-section" style={{ borderBottom: 0 }}>
      <div className="ed-shell">
        <div className="ed-contact-wrap">
          <div className="ed-contact-card">
            <span className="ed-contact-glow" />
            <span className="ed-contact-dot" />
            <div className="ed-contact-inner">
              <span className="ed-kicker ed-kicker-accent">Chapter · 05 — Say hello</span>
              <h2 className="ed-contact-head">
                Got an AI problem that feels <em>unsolvable</em>?
              </h2>
              <p className="ed-contact-tagline">
                I love talking about multi agent systems, MCP, agent evals, and what it actually
                takes to move a demo into production. Based in Dubai, open to collaborations
                anywhere in the world.
              </p>

              <div className="ed-contact-cta">
                <a className="ed-btn-dark-primary" href="mailto:mohdtalibakhtar147@gmail.com">
                  Email me <span aria-hidden>→</span>
                </a>
                <a className="ed-btn-dark-secondary" href="https://wa.me/971551421032" target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
                <a className="ed-btn-dark-secondary" href="https://linkedin.com/in/mohdtalibakhtar" target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </div>

              <div className="ed-contact-grid">
                <div>
                  <div className="ed-contact-key">// EMAIL</div>
                  <a className="ed-contact-val" href="mailto:mohdtalibakhtar147@gmail.com">
                    mohdtalibakhtar147@gmail.com
                  </a>
                </div>
                <div>
                  <div className="ed-contact-key">// PHONE</div>
                  <a className="ed-contact-val" href="tel:+971551421032">
                    +971 55 142 1032
                  </a>
                </div>
                <div>
                  <div className="ed-contact-key">// LINKEDIN</div>
                  <a className="ed-contact-val" href="https://linkedin.com/in/mohdtalibakhtar" target="_blank" rel="noopener noreferrer">
                    /in/mohdtalibakhtar
                  </a>
                </div>
                <div>
                  <div className="ed-contact-key">// GITHUB</div>
                  <a className="ed-contact-val" href="https://github.com/Mohdtalibakhtar" target="_blank" rel="noopener noreferrer">
                    @Mohdtalibakhtar
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
