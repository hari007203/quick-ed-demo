import { lazy, Suspense, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroAboutAgency from './components/HeroAboutAgency';
import ScrollEffects from './components/ScrollEffects';
import './App.css';
import './corporate.css';
import './mobile.css';

const Footer = lazy(() => import('./components/Footer'));
const LeadershipPage = lazy(() => import('./components/LeadershipSection').then(module => ({ default: module.LeadershipProfile })));
const LegalPage = lazy(() => import('./components/LegalPage'));
const AdmissionsDialog = lazy(() => import('./components/AdmissionsDialog'));
const BrochureModal = lazy(() => import('./components/BrochureModal'));
const HomeSections = lazy(() => import('./components/HomeSections'));
const ChatWidget = lazy(() => import('./components/ChatWidget'));

export default function App({ introComplete }) {
  const [activeSection, setActiveSection] = useState('home');
  const [brochureOpen, setBrochureOpen] = useState(false);
  const [admissionsOpen, setAdmissionsOpen] = useState(false);
  const [aboutPage, setAboutPage] = useState(() => window.location.hash === '#about-us');
  const legalPage = ['/privacy', '/terms'].includes(window.location.pathname) ? window.location.pathname.slice(1) : null;

  useEffect(() => {
    if (legalPage || aboutPage || introComplete) return;
    const timer = window.setTimeout(() => {
      import('./components/HomeSections').catch(() => {});
    }, 2700);
    return () => window.clearTimeout(timer);
  }, [legalPage, aboutPage, introComplete]);

  useEffect(() => {
    const sync = () => setAboutPage(window.location.hash === '#about-us');
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);
  useEffect(() => {
    if (aboutPage) window.scrollTo(0, 0);
  }, [aboutPage]);

  const navigate = (id) => {
    if (legalPage) {
      window.location.href = id === 'about' ? '/#about-us' : '/#' + id;
      return;
    }
    if (id === 'contact') { setAdmissionsOpen(true); return; }
    if (id === 'about') { setActiveSection('about'); window.location.hash = 'about-us'; return; }
    if (aboutPage) {
      window.location.hash = id === 'home' ? 'home' : id;
      setActiveSection(id);
      window.setTimeout(() => document.getElementById(id)?.scrollIntoView(), 0);
      return;
    }
    setActiveSection(id);
    const target = document.getElementById(id);
    target?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  };

  return (
    <div className="app-shell" id="home">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar activeSection={activeSection} onNavigate={navigate} />
      <ScrollEffects />
      <main id="main-content">
        {legalPage ? <Suspense fallback={null}><LegalPage page={legalPage} /></Suspense> : aboutPage ? <section className="about-leadership-page"><div className="corp-container"><header className="corp-section-head"><h1>About Us</h1><p>Quick Ed Solutions leadership and operations.</p></header><Suspense fallback={null}><LeadershipPage detailed /></Suspense></div></section> : <>
        <HeroAboutAgency onExploreCoursesClick={() => navigate('courses')} onTalkClick={() => navigate('contact')} />
        {introComplete && <Suspense fallback={null}><HomeSections onContact={() => navigate('contact')} /></Suspense>}
        </>}
      </main>
      {introComplete && <Suspense fallback={null}><Footer onNavigate={navigate} onBrochure={() => setBrochureOpen(true)} /></Suspense>}
      {brochureOpen && <Suspense fallback={null}><BrochureModal isOpen={brochureOpen} onClose={() => setBrochureOpen(false)} courseTitle="Quick Ed Solutions All Flagship Programs" /></Suspense>}
      {admissionsOpen && <Suspense fallback={null}><AdmissionsDialog isOpen={admissionsOpen} onClose={() => setAdmissionsOpen(false)} /></Suspense>}
      {introComplete && <Suspense fallback={null}><ChatWidget /></Suspense>}
    </div>
  );
}
