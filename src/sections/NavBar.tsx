export default function NavBar() {
  return (
    <header className="ed-nav">
      <div className="ed-nav-inner">
        <div className="ed-nav-left">
          <a href="#top" className="ed-nav-mast">
            Talib<em>.</em>
          </a>
          <span className="ed-nav-issue">ISSUE N°01 · DEC 2026</span>
        </div>
        <nav className="ed-nav-links" aria-label="Main navigation">
          <a href="#about" className="ed-nav-link">About</a>
          <a href="#case-studies" className="ed-nav-link">Case studies</a>
          <a href="#work" className="ed-nav-link">Experience</a>
          <a href="#projects" className="ed-nav-link">Projects</a>
          <a href="#stack" className="ed-nav-link">Stack</a>
          <a href="#contact" className="ed-nav-link">Contact</a>
          <a
            href="./Mohd-Talib-Akhtar-Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="ed-nav-link ed-nav-cv"
          >
            Resume ↓
          </a>
        </nav>
      </div>
    </header>
  );
}
