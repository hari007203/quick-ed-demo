import Hari from '../assets/Hari.webp';
import Akash from '../assets/akash-profile.webp';
import Karthik from '../assets/KArthik-profile.webp';
import Ameesha from '../assets/Ameesha-profile.webp';
import SoftSkills from '../assets/soft-skills-trainer.webp';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import useDialogFocus from './useDialogFocus';
import './TrainersSection.css';

// Trainer profiles shown in the carousel
const TRAINERS = [
  {
    id: 1,
    name: 'Sri Hari Chilumuri',
    role: 'Java Developer | Frontend & Backend Development',
    companies: [],
    image: Hari,
    accentColor: '#D94B13',
    mentored: '430+ Engineers',
    specialty: 'Java, HTML5, CSS3, JavaScript, React.js & SQL',
    qualifications: 'Computer Science graduate',
    bio: 'Computer Science graduate with a strong foundation in Java programming, frontend development and database management. Focused on building responsive web applications, developing practical software solutions and continuously strengthening technical skills.',
  },
  {
    id: 2,
    name: 'Akash Katam',
    role: 'GenAI & Python Full-Stack Developer',
    companies: [],
    image: Akash,
    accentColor: '#FFC52F',
    mentored: '380+ Engineers',
    specialty: 'Generative AI, LLMs, Prompt Engineering, Python, Django, FastAPI, REST APIs & Full-Stack Development',
    bio: 'Specializes in Generative AI concepts and Python-based application development, with a focus on building intelligent applications, developing backend services and integrating AI capabilities into modern full-stack solutions.',
  },
  {
    id: 3,
    name: 'Karthik Neelagiri',
    role: 'Cybersecurity & Network Security Specialist',
    companies: [],
    image: Karthik,
    accentColor: '#E99928',
    mentored: '310+ Engineers',
    specialty: 'Ethical Hacking, Network Security, TCP/IP, Routing & Switching, Linux, SOC Operations & SIEM Tools',
    bio: 'Focuses on cybersecurity fundamentals and network infrastructure, covering ethical hacking, network defense, Linux security and security monitoring. Emphasizes hands-on lab exercises, practical troubleshooting and real-world security concepts.',
  },
  {
    id: 4,
    name: 'Ameesha Gade',
    role: 'Software Testing & QA Trainer',
    companies: [],
    image: Ameesha,
    accentColor: '#FF7043',
    mentored: '390+ Engineers',
    specialty: 'Manual Testing, Automation Testing, Selenium, Playwright, API Testing, SQL & Test Case Design',
    bio: 'Focuses on software testing fundamentals and quality assurance practices, covering manual and automation testing, test case design, API validation and defect tracking. Emphasizes practical exercises and hands-on projects to help learners develop industry-relevant testing skills.',
  },
  {
    id: 5,
    name: 'Suhas Nagulapalli',
    linkedin: 'https://www.linkedin.com/in/suhas-nagulapalli-25114b450/',
    role: 'Communication & Career Readiness Mentor',
    image: SoftSkills,
    initials: 'SS',
    accentColor: '#FFC52F',
    mentored: '250+',
    specialty: 'Communication, Public Speaking, Interview Preparation, Teamwork, Leadership & Workplace Etiquette',
    expertiseLabel: 'Core Expertise:',
    statusLabel: 'Soft Skills Mentor',
    features: ['Public Speaking Practice', 'Interview Preparation', 'Workplace Communication'],
    bio: 'Helps learners build confidence for professional settings through practical communication exercises, public speaking, interview preparation, teamwork and workplace etiquette.',
  },

];

export default function TrainersSection() {
  const gridRef = useRef(null);
  const timer = useRef(null);
  const [profile, setProfile] = useState(null);
  const [closing, setClosing] = useState(false);
  const closeProfile = () => {
    if (timer.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setProfile(null); return; }
    setClosing(true);
    timer.current = window.setTimeout(() => {
      setProfile(null); setClosing(false); timer.current = null;
    }, 200);
  };
  const dialogRef = useDialogFocus(Boolean(profile), closeProfile);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { grid.classList.add('faculty-revealed'); observer.disconnect(); }
    }, { threshold: 0.05 });
    observer.observe(grid);
    return () => { observer.disconnect(); grid.classList.remove('faculty-revealed'); };
  }, []);
  return (
    <section className="corporate-section trainer-grid-section faculty-showcase" id="trainers">
      <div className="corp-container">
        <header className="corp-section-head">
          <span className="corp-eyebrow">Our faculty</span>
          <h2>Meet the trainers</h2>
          <p>Explore the expertise behind our technology and career skills programs.</p>
        </header>
        <div className="faculty-grid" ref={gridRef}>
          {TRAINERS.map((trainer, index) => (
            <article className="faculty-card" id={`trainer-${trainer.id}`} key={trainer.id} style={{ '--faculty-delay': `${index * 100}ms` }}>
              <div className="faculty-portrait">
                {trainer.image ? <img src={trainer.image} alt={trainer.name} loading="lazy" width="460" height="575" /> : <div className="faculty-initials" aria-hidden="true">{trainer.initials}</div>}
              </div>
              <div className="faculty-details">
                <h3>{trainer.name}</h3>
                <p className="faculty-role">{trainer.role}</p>
                <p className="faculty-specialty">{trainer.specialty}</p>
                {trainer.qualifications && <p className="faculty-mentored">{trainer.qualifications}</p>}
                <p className="faculty-mentored">Mentored {trainer.mentored}</p>
                <button type="button" onClick={() => setProfile(trainer)} aria-label={`View profile for ${trainer.name}`}>View profile <span aria-hidden="true">→</span></button>
              </div>
            </article>
          ))}
        </div>
      </div>
      {profile && createPortal(
        <div className={`faculty-backdrop ${closing ? 'is-closing' : ''}`} onClick={closeProfile}>
          <div className="faculty-dialog" ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="faculty-dialog-title" tabIndex={-1} onClick={event => event.stopPropagation()}>
            <button className="faculty-close" type="button" onClick={closeProfile} aria-label="Close trainer profile">×</button>
            <div className="faculty-dialog-head">
              {profile.image && <img src={profile.image} alt="" />}
              <div><span>Faculty profile</span><h2 id="faculty-dialog-title">{profile.name}</h2><p className="faculty-role">{profile.role}</p></div>
            </div>
            <h3>Biography</h3><p>{profile.bio}</p>
            <h3>{profile.expertiseLabel || 'Specialization'}</h3><p>{profile.specialty}</p>
            <p>Mentored {profile.mentored}</p>
            {profile.features && <ul>{profile.features.map(feature => <li key={feature}>{feature}</li>)}</ul>}
            {profile.companies?.length > 0 && <p>{profile.companies.join(' · ')}</p>}
            {profile.qualifications && <><h3>Qualifications</h3><p>{profile.qualifications}</p></>}
            {profile.certifications?.length > 0 && <><h3>Certifications</h3><ul>{profile.certifications.map(item => <li key={item}>{item}</li>)}</ul></>}
            {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn profile ↗</a>}
          </div>
        </div>, document.body
      )}
    </section>
  );
}

