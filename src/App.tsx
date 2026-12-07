import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Journey from './components/Journey';
import Interests from './components/Interests';
import Philosophy from './components/Philosophy';
import Vision from './components/Vision';
import Notes from './components/Notes';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { NavSectionId } from './types';

const SECTION_IDS: NavSectionId[] = ['home', 'about', 'journey', 'interests', 'philosophy', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');

  const navigateToSection = (id: NavSectionId) => {
    setActiveSection(id);
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      const headerOffset = 72;
      const elementTop = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: Math.max(0, elementTop - headerOffset),
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTION_IDS.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        {
          rootMargin: '-30% 0px -55% 0px',
          threshold: 0.01,
        }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#080807] text-[#A9A195] flex flex-col">
        <Navbar activeSection={activeSection} onNavigate={navigateToSection} />

        <main className="flex-grow">
          <Hero onNavigate={navigateToSection} />
          <About />
          <Journey />
          <Interests />
          <Philosophy />
          <Vision />
          <Notes />
          <Contact />
        </main>

        <Footer onNavigate={navigateToSection} />
      </div>
    </MotionConfig>
  );
}
