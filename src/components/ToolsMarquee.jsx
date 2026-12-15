import { useEffect, useRef } from 'react';
import java from '../assets/technology-logos/java.svg';
import python from '../assets/technology-logos/python.svg';
import react from '../assets/technology-logos/react.svg';
import openai from '../assets/technology-logos/openai.svg';
import langchain from '../assets/technology-logos/langchain.svg';
import kali from '../assets/technology-logos/kali.svg';
import wireshark from '../assets/technology-logos/wireshark.svg';
import playwright from '../assets/technology-logos/playwright.svg';
import selenium from '../assets/technology-logos/selenium.svg';
import mysql from '../assets/technology-logos/mysql.svg';
import oracle from '../assets/technology-logos/oracle.svg';
import './ToolsMarquee.css';

const tools = [
  { name: 'Java 21', logos: [java], tag: 'Backend' },
  { name: 'Python', logos: [python], tag: 'AI & Backend' },
  { name: 'React.js', logos: [react], tag: 'Frontend' },
  { name: 'OpenAI & LLMs', logos: [openai], tag: 'GenAI' },
  { name: 'LangChain', logos: [langchain], tag: 'AI Agents' },
  { name: 'Kali Linux', logos: [kali], tag: 'Security' },
  { name: 'Wireshark', logos: [wireshark], tag: 'Cyber' },
  { name: 'Playwright', logos: [playwright], tag: 'Testing' },
  { name: 'Selenium', logos: [selenium], tag: 'Automation' },
  { name: 'MySQL & Oracle', logos: [mysql, oracle], tag: 'Database' },
];

function TechnologyCard({ tool, index }) {
  const reset = (event) => {
    const card = event.currentTarget;
    ['--tilt-x', '--tilt-y', '--pointer-x', '--pointer-y'].forEach(key => card.style.removeProperty(key));
    card.classList.remove('is-magnetic');
  };
  const move = (event) => {
    if (event.pointerType !== 'mouse' || !window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
    card.style.setProperty('--tilt-x', `${(0.5 - y) * 13}deg`);
    card.style.setProperty('--tilt-y', `${(x - 0.5) * 13}deg`);
    card.style.setProperty('--pointer-x', `${x * 100}%`);
    card.style.setProperty('--pointer-y', `${y * 100}%`);
    card.classList.add('is-magnetic');
  };
  return (
    <div className="tech-cell" style={{ '--item-delay': `${index * 140}ms` }}>
      <svg className="tech-wire tech-wire-right" viewBox="0 0 24 8" preserveAspectRatio="none" aria-hidden="true">
        <path pathLength="1" d="M0 4 H24" /><circle cx="12" cy="4" r="2.5" />
      </svg>
      <svg className="tech-wire tech-wire-down" viewBox="0 0 8 24" preserveAspectRatio="none" aria-hidden="true">
        <path pathLength="1" d="M4 0 V24" /><circle cx="4" cy="12" r="2.5" />
      </svg>
      <div className="tech-card" tabIndex={0} onPointerMove={move} onPointerLeave={reset} onPointerCancel={reset}>
        <div className="tech-logo" aria-hidden="true">
          {tool.logos.map(logo => <img key={logo} src={logo} alt="" width="48" height="48" />)}
        </div>
        <div className="tech-info"><strong>{tool.name}</strong><span>{tool.tag}</span></div>
      </div>
    </div>
  );
}

export default function ToolsMarquee() {
  const gridRef = useRef(null);
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      grid.classList.add('is-visible');
      observer.disconnect();
    }, { threshold: 0.08 });
    grid.classList.add('is-armed');
    observer.observe(grid);
    return () => {
      observer.disconnect();
      grid.classList.remove('is-armed', 'is-visible');
    };
  }, []);

  return (
    <section className="corporate-section tech-section" id="tools">
      <div className="corp-container">
        <header className="corp-section-head"><h2>Technologies &amp; frameworks</h2><p>Tools used across our practical programs.</p></header>
        <div className="tech-grid" ref={gridRef}>
          {tools.map((tool, index) => <TechnologyCard key={tool.name} tool={tool} index={index} />)}
        </div>
      </div>
    </section>
  );
}
