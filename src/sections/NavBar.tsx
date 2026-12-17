export default function NavBar() {
  return (
    <header className="ed-nav editorial-nav">
      <div className="ed-nav-inner">
        <a href="#top" className="editorial-wordmark" aria-label="Talib, back to top">TA<span>.</span></a>
        <nav className="editorial-nav-links" aria-label="Main navigation">
          <a href="#systems">Systems</a>
          <a href="#projects">Case studies</a>
          <a href="#agent-model">Agent model</a>
          <a href="#observability">Observability</a>
          <a href="#work">Experience</a>
          <a href="#contact" className="editorial-nav-contact">Contact ↗</a>
        </nav>
      </div>
    </header>
  );
}
