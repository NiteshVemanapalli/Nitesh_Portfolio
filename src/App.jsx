import { useState } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Work from './components/Work';
import Research from './components/Research';
import Experience from './components/Experience';
import About from './components/About';
import Contact from './components/Contact';
import { useActiveSection, useReveal } from './hooks/useReveal';
import { nav } from './content';

const SECTION_IDS = nav.map((n) => n.href.replace('#', ''));

export default function App() {
  const [active, setActive] = useState('');
  useReveal([]);
  useActiveSection(SECTION_IDS, setActive);

  return (
    <>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-bg"
      >
        Skip to content
      </a>
      <Nav active={active} />
      <main>
        <Hero />
        <Work />
        <Research />
        <Experience />
        <About />
      </main>
      <Contact />
    </>
  );
}
