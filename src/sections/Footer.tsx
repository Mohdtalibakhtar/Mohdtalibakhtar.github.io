export default function Footer() {
  return (
    <footer className="ed-foot">
      <div className="ed-shell">
        <div className="ed-foot-row">
          <span className="ed-foot-text">
            © {new Date().getFullYear()} Mohd Talib Akhtar · Designed &amp; built in Dubai
          </span>
          <span className="ed-foot-text">
            <a href="#top">Back to top ↑</a> &nbsp;·&nbsp;
            <a href="https://github.com/Mohdtalibakhtar" target="_blank" rel="noopener noreferrer">GitHub</a> &nbsp;·&nbsp;
            <a href="https://linkedin.com/in/mohdtalibakhtar" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
