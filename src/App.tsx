import { useEffect } from 'react';
import gsap from 'gsap';
import './index.css';
import Hero from './components/Hero/Hero';
import Skills from './components/Skills/Skills';
import Projects from './components/Projects/Projects';
import Contact from './components/Contact/Contact';

function App() {
  useEffect(() => {
    // We already have GSAP inside components, we can just ensure body has no weird initial states
    gsap.to('body', { opacity: 1, duration: 0.1 });
  }, []);

  return (
    <div className="app-container">
      <main>
        <Hero />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}

export default App;
