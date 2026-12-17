export default function NavBar() {
  return (
    <header className="ed-nav lab-nav">
      <div className="ed-nav-inner lab-nav-inner">
        <div className="ed-nav-left">
          <a href="#top" className="ed-nav-mast lab-nav-mast" aria-label="Talib, back to top">
            TA<span>.</span>
          </a>
          <span className="ed-nav-issue">ENGINEERING LAB / DUBAI</span>
        </div>
        <nav className="ed-nav-links" aria-label="Main navigation">
          <a href="#work" className="ed-nav-link">Experience</a>
          <a href="#projects" className="ed-nav-link">Projects</a>
          <a href="#about" className="ed-nav-link">Profile</a>
          <a href="#stack" className="ed-nav-link">Toolkit</a>
          <a href="#contact" className="ed-nav-link lab-nav-contact">Contact ↗</a>
        </nav>
      </div>
    </header>
  );
}
