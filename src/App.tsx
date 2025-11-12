import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Contact from './components/Contact';
import BackToTop from './components/BackToTop';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-[#1F1F1F] to-[#5A5A5A]">
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Experience />
      <Contact />
      <BackToTop />
    </div>
  );
}

export default App;
