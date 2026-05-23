import { useEffect, useRef, useState, useCallback } from 'react';
import { Routes, Route, useLocation, Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';

import { useLenis } from './hooks/useLenis';
import CustomCursor from './components/cursor/CustomCursor';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

import Hero from './components/home/Hero';
import StatsBar from './components/home/StatsBar';
import ServicesSection from './components/home/ServicesSection';
import ClientsSection from './components/home/ClientsSection';
import WhyUs from './components/home/WhyUs';
import CTABanner from './components/home/CTABanner';

import ServicesPage from './components/services/ServicesPage';
import AboutPage from './components/about/AboutPage';
import ClientsPage from './components/clients/ClientsPage';
import ContactPage from './components/contact/ContactPage';

import './App.css';

gsap.registerPlugin(ScrollTrigger);

/* ── Scroll Progress Bar ── */
function ScrollProgress() {
  const barRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      if (!barRef.current) return;
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      barRef.current.style.width = `${progress}%`;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="scroll-progress">
      <div ref={barRef} className="scroll-progress__bar" />
    </div>
  );
}

/* ── Section Dots (right side navigation) ── */
function SectionDots() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sections = [
    { id: 'hero', label: 'Hero' },
    { id: 'services', label: 'Services' },
    { id: 'clients', label: 'Clients' },
    { id: 'why-us', label: 'Why Us' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight / 2;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveIndex(i);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="section-dot-container">
      {sections.map((section, i) => (
        <button
          key={section.id}
          className={`section-dot ${i === activeIndex ? 'section-dot--active' : ''}`}
          onClick={() => scrollToSection(section.id)}
          aria-label={`Scroll to ${section.label}`}
        >
          <span className="section-dot__tooltip">{section.label}</span>
        </button>
      ))}
    </div>
  );
}

/* ── Page Transition Overlay ── */
function PageTransition({ children }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

/* ── Transition Overlay ── */
function TransitionOverlay() {
  const location = useLocation();
  const overlayRef = useRef(null);
  const isFirst = useRef(true);

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }

    const el = overlayRef.current;
    if (!el) return;

    const tl = gsap.timeline();
    tl.set(el, { display: 'block' })
      .fromTo(el, { x: '-100%' }, { x: '0%', duration: 0.4, ease: 'power2.inOut' })
      .to(el, { x: '100%', duration: 0.4, ease: 'power2.inOut', delay: 0.1 })
      .set(el, { display: 'none' });
  }, [location.pathname]);

  return (
    <div ref={overlayRef} className="transition-overlay" style={{ display: 'none' }}>
      <div className="transition-overlay__line" />
    </div>
  );
}

/* ── Home Page ── */
function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      <div id="services">
        <ServicesSection />
      </div>
      <div id="clients">
        <ClientsSection />
      </div>
      <div id="why-us">
        <WhyUs />
      </div>
      <div id="contact">
        <CTABanner />
      </div>
    </>
  );
}

/* ── Scroll To Top on Route Change ── */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    ScrollTrigger.refresh();
  }, [pathname]);
  return null;
}

/* ── App ── */
export default function App() {
  useLenis();
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <>
      <CustomCursor />
      <ScrollProgress />
      {isHome && <SectionDots />}
      <TransitionOverlay />
      <ScrollToTop />

      <Navbar transparentAtTop={isHome} />

      <main>
        <PageTransition>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/clients" element={<ClientsPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </PageTransition>
      </main>

      <Footer />
    </>
  );
}
