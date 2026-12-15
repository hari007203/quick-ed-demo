import { useEffect, useRef } from 'react';
import { FiCode, FiUsers, FiCheck } from 'react-icons/fi';
import './WhyChooseUs.css';
import { ScrollDecoration } from './ScrollEffects';

const features = [
  {
    title: 'Real-World Engineering Projects',
    icon: FiCode,
    benefits: ['Application development', 'Practical problem-solving', 'Project-based learning'],
  },
  {
    title: 'Personalized Expert Mentorship',
    icon: FiUsers,
    benefits: ['Technical guidance', 'Professional development', 'Constructive feedback'],
  },
];

export default function WhyChooseUs() {
  const sectionRef = useRef(null);
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { section.classList.add('why-revealed'); observer.disconnect(); }
    }, { threshold: 0.08 });
    observer.observe(section);
    return () => { observer.disconnect(); section.classList.remove('why-revealed'); };
  }, []);

  return (
    <section className="why-choose-section institutional-why" id="why-us" ref={sectionRef}>
      <ScrollDecoration />
      <div className="why-choose-container">
        <header className="why-header">
          <span className="why-kicker">Why Quick Ed Solutions</span>
          <h2>Built for Real-World Success.</h2>
          <p>Bridge the gap between theoretical knowledge and practical industry skills.</p>
        </header>
        <div className="why-feature-grid">
          {features.map(({ title, icon: Icon, benefits }) => (
            <article className="why-feature" key={title}>
              <div className="why-feature-icon"><Icon aria-hidden="true" /></div>
              <h3>{title}</h3>
              <ul>{benefits.map((benefit, index) => (
                <li key={benefit} style={{ '--benefit-index': index }}><FiCheck aria-hidden="true" />{benefit}</li>
              ))}</ul>
            </article>
          ))}
        </div>
        <aside className="why-philosophy">
          <div className="why-quote-icon" aria-hidden="true">“</div>
          <div className="why-quote-content">
            <h3>Our Learning Philosophy</h3>
            <p className="why-quote-line">“Learn with purpose. Build with confidence. Succeed with expertise.”</p>
            <p className="why-quote-description">We believe education should go beyond tutorials and help learners develop the confidence to solve meaningful, real-world problems.</p>
            <div className="why-quote-signature">Quick Ed Solutions</div>
          </div>
        </aside>
      </div>
    </section>
  );
}
