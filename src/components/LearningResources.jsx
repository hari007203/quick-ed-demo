import { useEffect, useRef, useState } from 'react';
import { FiCompass, FiBookOpen, FiLayers, FiCheckCircle, FiPlus, FiMinus, FiMessageCircle } from 'react-icons/fi';
import './LearningResources.css';

const journey = [
  ['Explore', 'Compare programs and review the syllabus.'],
  ['Learn', 'Build foundations with guided lessons.'],
  ['Build', 'Apply skills through projects and practical labs.'],
  ['Prepare', 'Review your work and prepare for interviews.']
];

const questions = [
  ['Which course should I start with?', 'Review the level and core skills in each course syllabus. Contact the admissions team for guidance on choosing a program.'],
  ['What projects are included?', 'Each course syllabus lists its practical highlights and technologies. Project and lab details vary by program.'],
  ['How can I ask about fees or batches?', 'Select Contact admissions or contact the academic desk by phone, email or WhatsApp.'],
  ['Is career support available?', 'Quick Ed Solutions offers career support and interview preparation. Contact the team for the support available with your chosen program.']
];

export default function LearningResources() {
  const journeyRef = useRef(null);
  const [expanded, setExpanded] = useState(null);
  const steps = [FiCompass, FiBookOpen, FiLayers, FiCheckCircle];
  useEffect(() => {
    const section = journeyRef.current;
    if (!section || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { section.classList.add('journey-visible'); observer.disconnect(); }
    }, { threshold: 0.1 });
    observer.observe(section);
    return () => { observer.disconnect(); section.classList.remove('journey-visible'); };
  }, []);
  return <>
    <section className="corporate-section corp-tinted journey-section" id="journey" ref={journeyRef}>
      <div className="corp-container">
        <header className="corp-section-head"><h2>Your learning journey</h2><p>From choosing a program to applying your skills.</p></header>
        <div className="journey-roadmap">{journey.map(([title, desc], i) => {
          const Icon = steps[i];
          return <article className="journey-step" key={title} style={{ '--step-index': i }}>
            <div className="journey-node"><Icon aria-hidden="true" /></div>
            <span className="corp-step">Step 0{i + 1}</span><h3>{title}</h3><p>{desc}</p>
          </article>;
        })}</div>
      </div>
    </section>
    <section className="corporate-section faq-section" id="faq">
      <div className="corp-container faq-layout">
        <div>
          <header className="corp-section-head"><h2>Frequently asked questions</h2></header>
          <aside className="faq-support"><FiMessageCircle aria-hidden="true" /><h3>Admissions support</h3><p>For programme guidance, contact our academic desk.</p><a href="mailto:quickedsolutions@gmail.com">Email admissions →</a></aside>
        </div>
        <div className="faq-accordion">{questions.map(([q, a], index) => <div className={`faq-item ${expanded === index ? 'is-open' : ''}`} key={q}>
          <button type="button" aria-expanded={expanded === index} aria-controls={`faq-answer-${index}`} onClick={() => setExpanded(expanded === index ? null : index)}>
            {q}{expanded === index ? <FiMinus aria-hidden="true" /> : <FiPlus aria-hidden="true" />}
          </button>
          <div className="faq-answer" id={`faq-answer-${index}`} inert={expanded !== index || undefined}><div><p>{a}</p></div></div>
        </div>)}</div>
      </div>
    </section>
  </>;
}

export function AdmissionsForm() {
  const [ready, setReady] = useState(false);
  const submit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nProgram: ${data.get('program')}\n\n${data.get('message')}`;
    window.location.href = `mailto:quickedsolutions@gmail.com?subject=${encodeURIComponent('Admissions enquiry')}&body=${encodeURIComponent(body)}`;
    setReady(true);
  };
  return <form className="corp-admissions-form" onSubmit={submit}>
    <h3>Admissions enquiry</h3>
    <p>Prepare an email to our academic desk.</p>
    <div className="corp-form-grid">
      <label>Your name<input name="name" autoComplete="name" required maxLength={100} /></label>
      <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
    </div>
    <label>Program<select name="program" required defaultValue=""><option value="" disabled>Select a program</option>{['Java Full Stack', 'Python Full Stack', 'GenAI & LLMs', 'Cybersecurity & Networking', 'Software Testing & QA Automation', 'General enquiry'].map(p => <option key={p}>{p}</option>)}</select></label>
    <label>Message<textarea name="message" rows="4" maxLength={2000} /></label>
    <button className="corp-primary" type="submit">Open email enquiry</button>
    {ready && <p role="status">Your email app should open with your enquiry. Send the email to complete your request.</p>}
  </form>;
}
