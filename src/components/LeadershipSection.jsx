import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { FiBriefcase, FiGlobe, FiBookOpen } from 'react-icons/fi';
import portrait from '../assets/gnana-marketing-lead.jpg';
import useDialogFocus from './useDialogFocus';
import './LeadershipSection.css';

const biography = [
  'Gnana Aditya Neelagiri brings experience in international digital marketing, university sports marketing, technology consulting and commercial operations.',
  'His professional background includes Sports Marketing Assistant at the University of East London, freelance digital marketing for five organisations, SAP MM Consultant at Tata Consultancy Services and retail management.',
  'At Quick Ed Solutions, he leads brand development, digital marketing, student engagement, operational coordination and project delivery, supporting organized programme launches, consistent communication and a seamless student experience.',
];
const expertise = [
  'Strategic Marketing & Brand Development',
  'Digital Marketing & Student Engagement',
  'Operations & Process Improvement',
  'Project Management & Stakeholder Coordination',
];
const experience = [
  { name: 'University of East London', role: 'Sports Marketing Assistant', icon: FiBookOpen },
  { name: 'Tata Consultancy Services', role: 'SAP MM Consultant', icon: FiBriefcase },
  { name: 'London Businesses', role: 'Freelance digital marketing for five organisations', icon: FiGlobe },
];

export function LeadershipProfile({ detailed = false, variant = 'dark', reverse = false }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const dialogRef = useDialogFocus(open, close);
  const panelRef = useRef(null);
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { panel.classList.add('leadership-revealed'); observer.disconnect(); }
    }, { threshold: 0.08 });
    observer.observe(panel);
    return () => { observer.disconnect(); panel.classList.remove('leadership-revealed'); };
  }, []);
  return <>
    <div className={`leadership-panel ${variant === 'light' ? 'leadership-panel-light' : ''} ${reverse ? 'leadership-panel-reverse' : ''}`} ref={panelRef}>
      <div className="leadership-portrait"><img src={portrait} alt="Gnana Aditya Neelagiri" loading="lazy" /></div>
      <div className="leadership-copy">
        <span className="leadership-label">Leadership &amp; Operations</span>
        <h3>Gnana Aditya Neelagiri</h3>
        <p className="leadership-role">Marketing &amp; Operations Lead</p>
        <p>{biography[0]}</p>
        <div className="leadership-experience">
          {experience.map(({ name, role, icon: Icon }, index) => <div key={name} style={{ '--experience-index': index }}>
            <Icon aria-hidden="true" /><strong>{name}</strong><span>{role}</span>
          </div>)}
        </div>
        <button className="leadership-button" type="button" onClick={() => setOpen(true)}>View Full Profile <span aria-hidden="true">→</span></button>
      </div>
    </div>
    {detailed && <div className="leadership-details">
      <h2>Biography</h2>{biography.map(text => <p key={text}>{text}</p>)}
      <h2>Expertise</h2><ul>{expertise.map(item => <li key={item}>{item}</li>)}</ul>
    </div>}
    {open && createPortal(<div className="leadership-backdrop" onClick={close}>
      <div className="leadership-dialog" ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="leadership-title" tabIndex={-1} onClick={event => event.stopPropagation()}>
        <button className="leadership-close" type="button" onClick={close} aria-label="Close leadership profile">×</button>
        <span className="leadership-label">Leadership &amp; Operations</span>
        <h2 id="leadership-title">Gnana Aditya Neelagiri</h2>
        <p className="leadership-role">Marketing &amp; Operations Lead</p>
        <h3>Biography</h3>{biography.map(text => <p key={text}>{text}</p>)}
        <h3>Expertise</h3><ul>{expertise.map(item => <li key={item}>{item}</li>)}</ul>
      </div>
    </div>, document.body)}
  </>;
}

export default function LeadershipSection() {
  return <section className="leadership-section" id="leadership">
    <div className="corp-container"><LeadershipProfile /></div>
  </section>;
}

