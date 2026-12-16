import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { FiUsers, FiTool, FiTrendingUp, FiCompass, FiLayers, FiMessageSquare } from 'react-icons/fi';
import SoftSkillsPortrait from '../assets/soft-skills-trainer.webp';
import useDialogFocus from './useDialogFocus';
import { LeadershipProfile } from './LeadershipSection';
import './AboutUsPage.css';

const principles = [
  { title: 'People', icon: FiUsers, text: 'Small-group learning, mentoring and a supportive space to ask questions and learn from mistakes.' },
  { title: 'Practice', icon: FiTool, text: 'Guided labs, assessed projects and shared work that connect learning to real tasks.' },
  { title: 'Progress', icon: FiTrendingUp, text: 'Visible work, feedback and steady development of skills learners can explain.' },
];
const programs = [
  'Java Full Stack Development',
  'Python Full Stack Development',
  'GenAI & Large Language Models',
  'Cybersecurity & Networking',
  'Software Testing & QA Automation',
];
const method = [
  { title: 'Guided practice', icon: FiCompass, text: 'Learn concepts with structured instruction and practical exercises.' },
  { title: 'Meaningful projects', icon: FiLayers, text: 'Apply skills through projects and labs across the programme.' },
  { title: 'Individual feedback', icon: FiMessageSquare, text: 'Use constructive feedback to reflect, improve and communicate your work.' },
];
const future = [
  'A project studio where learners can collaborate across disciplines.',
  'A growing showcase of student-designed, built and tested work.',
  'Open learning resources learners can return to as they continue learning.',
  'An alumni community that can share experience with future learners.',
];
const departments = [
  ['Academics', 'Curriculum, batch planning and teaching quality.'],
  ['Admissions & Sales', 'Programme guidance, enquiry follow-up and admissions.'],
  ['Marketing', 'Brand communication, campaigns and digital channels.'],
  ['Placements & Student Success', 'Career guidance, learner support and alumni connections.'],
  ['Operations & Finance', 'Fees, accounts and day-to-day coordination.'],
  ['Administration & Technology', 'Learning systems, technical support and administration.'],
];

function RevealSections() {
  const rootRef = useRef(null);
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root?.querySelectorAll('[data-about-reveal]').forEach((node) => node.classList.add('about-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('about-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    root.querySelectorAll('[data-about-reveal]').forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return <div className="about-institutional" ref={rootRef}>
    <section className="about-opening">
      <div className="about-wrap">
        <p className="about-kicker">Quick Ed Solutions · Learn. Build. Succeed.</p>
        <h1>Practical learning.<br /><span>Capability you can demonstrate.</span></h1>
        <p className="about-opening-copy">Quick Ed Solutions provides practical technology education across full-stack development, generative AI, cybersecurity and software testing. Learners build skills through guided instruction, hands-on work and constructive feedback.</p>
      </div>
    </section>

    <section className="about-programs about-wrap" aria-labelledby="about-programs-title">
      <div><p className="about-kicker">Our programmes</p><h2 id="about-programs-title">Five areas of practical technology learning</h2></div>
      <ul>{programs.map((program, index) => <li key={program} style={{ '--about-index': index }}><span>0{index + 1}</span>{program}</li>)}</ul>
    </section>

    <section className="about-mission-vision about-wrap" data-about-reveal>
      <article className="about-mission-card">
        <p className="about-kicker">Our mission</p>
        <h2>Turn uncertainty into capability.</h2>
        <p>We provide practical technology education where learners can ask questions, learn from mistakes and build work they can confidently explain. Our aim is to help students move from following instructions to solving problems independently.</p>
      </article>
      <article className="about-vision-card">
        <p className="about-kicker">Our vision</p>
        <h2>Creators, testers and defenders.</h2>
        <p>We are working towards a learning community where students become capable creators, testers and defenders of digital solutions through shared projects, open resources and alumni connection.</p>
      </article>
    </section>

    <section className="about-principles-section" data-about-reveal>
      <div className="about-wrap">
        <header className="about-section-heading"><p className="about-kicker">How we think about learning</p><h2>The 3P model</h2><p>People, practice and progress shape the experience for learners and the institute.</p></header>
        <div className="about-card-grid about-three-grid">{principles.map(({ title, icon: Icon, text }, index) => <article className="about-editorial-card" key={title} style={{ '--about-index': index }}><Icon aria-hidden="true" /><span className="about-card-index">0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
      </div>
    </section>

    <section className="about-method-section" data-about-reveal>
      <div className="about-wrap about-method-layout">
        <header className="about-section-heading"><p className="about-kicker">Teaching methodology</p><h2>Learning made practical.</h2><p>Structured learning gives students room to practice, build and understand what they have made.</p></header>
        <div className="about-method-list">{method.map(({ title, icon: Icon, text }, index) => <article key={title} style={{ '--about-index': index }}><span className="about-method-icon"><Icon aria-hidden="true" /></span><div><span className="about-card-index">0{index + 1}</span><h3>{title}</h3><p>{text}</p></div></article>)}</div>
      </div>
    </section>

    <section className="about-future-section" data-about-reveal>
      <div className="about-wrap about-future-layout">
        <header className="about-section-heading"><p className="about-kicker">Looking ahead</p><h2>A community that keeps learning.</h2><p>Our future direction is grounded in student work, shared knowledge and connection between learners.</p></header>
        <ul>{future.map((item, index) => <li key={item} style={{ '--about-index': index }}><span>0{index + 1}</span>{item}</li>)}</ul>
      </div>
    </section>

    <section className="about-departments-section" data-about-reveal>
      <div className="about-wrap">
        <header className="about-section-heading"><p className="about-kicker">Working together</p><h2>Departments &amp; responsibilities</h2><p>Teams coordinate teaching, student support and the day-to-day work of the institute.</p></header>
        <div className="about-department-grid">{departments.map(([title, text], index) => <article key={title} style={{ '--about-index': index }}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
      </div>
    </section>
  </div>;
}

function FounderProfile() {
  const [open, setOpen] = useState(false);
  const cardRef = useRef(null);
  const close = () => setOpen(false);
  const dialogRef = useDialogFocus(open, close);
  useEffect(() => {
    const card = cardRef.current;
    if (!card || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      card?.classList.add('about-profile-visible');
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { card.classList.add('about-profile-visible'); observer.disconnect(); }
    }, { threshold: 0.08 });
    observer.observe(card);
    return () => observer.disconnect();
  }, []);
  return <>
    <article className="about-leader-card about-leader-founder" ref={cardRef} aria-labelledby="about-founder-name">
      <div className="about-leader-portrait"><img src={SoftSkillsPortrait} alt="Suhas Chowdhary, Founder and Director" loading="lazy" /></div>
      <div className="about-leader-copy">
        <p className="about-kicker">Leadership</p>
        <h3 id="about-founder-name">Suhas Chowdhary</h3>
        <p className="about-leader-role">Founder &amp; Director</p>
        <p>Guides the institute’s vision and oversees its operations, finance and partnerships, while supporting counselling and placement activities.</p>
        <ul className="about-responsibility-list">
          <li>Vision, fees, budgeting and hiring</li><li>Company partnerships</li><li>Counselling and placement support</li>
        </ul>
        <button className="about-profile-button" type="button" onClick={() => setOpen(true)}>View Full Profile <span aria-hidden="true">→</span></button>
      </div>
    </article>
    {open && createPortal(<div className="about-profile-backdrop" onClick={close}>
      <div className="about-profile-dialog" ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="about-founder-dialog-title" tabIndex={-1} onClick={(event) => event.stopPropagation()}>
        <button type="button" className="about-profile-close" onClick={close} aria-label="Close founder profile">×</button>
        <p className="about-kicker">Founder &amp; Director</p><h2 id="about-founder-dialog-title">Suhas Chowdhary</h2>
        <p>As Founder and Director, Suhas guides the institute’s vision and coordinates its operational and partnership responsibilities.</p>
        <h3>Areas of responsibility</h3><ul><li>Vision, fees, budgeting and hiring</li><li>Company partnerships</li><li>Accounts, payroll and tax coordination</li><li>Counselling and placement support</li></ul>
      </div>
    </div>, document.body)}
  </>;
}

export default function AboutUsPage() {
  return <>
    <RevealSections />
    <section className="about-leaders" aria-labelledby="about-leaders-title">
      <div className="about-wrap"><header className="about-section-heading"><p className="about-kicker">Leadership &amp; operations</p><h2 id="about-leaders-title">The people behind Quick Ed Solutions</h2></header>
        <FounderProfile />
        <LeadershipProfile detailed variant="light" reverse />
      </div>
    </section>
  </>;
}
