import NavBar from './sections/NavBar';
import Hero from './sections/Hero';
import NumbersBand from './sections/NumbersBand';
import About from './sections/About';
import CaseStudies from './sections/CaseStudies';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import StackSection from './sections/Stack';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

export default function App() {
  return (
    <>
      <a className="ed-skip-link" href="#main-content">Skip to content</a>
      <NavBar />
      <main id="main-content">
        <Hero />
        <NumbersBand />
        <About />
        <CaseStudies />
        <Experience />
        <Projects />
        <StackSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
