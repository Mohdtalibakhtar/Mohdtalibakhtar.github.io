import NavBar from './sections/NavBar';
import Hero from './sections/Hero';
import NumbersBand from './sections/NumbersBand';
import About from './sections/About';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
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
        <About />
        <Experience />
        <Projects />
        <StackSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
