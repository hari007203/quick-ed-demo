import { useEffect, useMemo, useRef, useState } from 'react';
import './CoursesSection.css';
import useDialogFocus from './useDialogFocus';
import javaLogo from '../assets/technology-logos/java.svg';
import pythonLogo from '../assets/technology-logos/python.svg';
import reactLogo from '../assets/technology-logos/react.svg';
import openaiLogo from '../assets/technology-logos/openai.svg';
import langchainLogo from '../assets/technology-logos/langchain.svg';
import kaliLogo from '../assets/technology-logos/kali.svg';
import wiresharkLogo from '../assets/technology-logos/wireshark.svg';
import playwrightLogo from '../assets/technology-logos/playwright.svg';
import seleniumLogo from '../assets/technology-logos/selenium.svg';

export default function CoursesSection() {
  const gridRef = useRef(null);
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      grid.classList.add('courses-revealed');
      observer.disconnect();
    }, { threshold: 0.08 });
    observer.observe(grid);
    return () => { observer.disconnect(); grid.classList.remove('courses-revealed'); };
  }, []);

  const moveSpotlight = (event) => {
    if (event.pointerType !== 'mouse' || !window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    card.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
  };
  const resetSpotlight = (event) => {
    event.currentTarget.style.removeProperty('--spot-x');
    event.currentTarget.style.removeProperty('--spot-y');
  };
  const [activeCourseModal, setActiveCourseModal] = useState(null);
  const closeCourseModal = () => {
    setActiveCourseModal(null);
    if (window.location.hash.startsWith('#course-')) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#courses`);
    }
  };
  const dialogRef = useDialogFocus(Boolean(activeCourseModal), closeCourseModal);

  const courses = useMemo(() => [
    {
      id: 'java-fullstack',
      category: 'fullstack',
      title: 'Java Full Stack Development',
      badge: 'Bestseller',
      accentColor: '#D94B13',
      accentRgb: '217, 75, 19',
      accentGradient: 'linear-gradient(135deg, #D94B13 0%, #F05A16 100%)',
      tagline: 'Enterprise-grade Java backend paired with high-performance React frontend.',
      duration: '16 Weeks',
      projects: '8 Enterprise Projects',
      level: 'Beginner to Advanced',
      skills: ['Java, HTML5, CSS3, JavaScript, React.js & SQL'],
      highlights: [
        'End-to-End Enterprise Microservices Architecture',
        'Spring Security with JWT & OAuth2',
        'Frontend state management with Redux Toolkit',
        'CI/CD deployment pipelines on AWS Cloud'
      ]
    },
    {
      id: 'python-fullstack',
      category: 'fullstack',
      title: 'Python Full Stack Development',
      badge: 'High Demand',
      accentColor: '#FFB52B',
      accentRgb: '255, 181, 43',
      accentGradient: 'linear-gradient(135deg, #FFB52B 0%, #DF8515 100%)',
      tagline: 'Build ultra-fast modern web applications and scalable data backends.',
      duration: '14 Weeks',
      projects: '6+ Production Apps',
      level: 'All Levels',
      skills: ['Generative AI, LLMs, Prompt Engineering, Python, Django, FastAPI, REST APIs & Full-Stack Development'],
      highlights: [
        'Async microservices using FastAPI & Pydantic',
        'Modern SSR Web Apps with Next.js & React',
        'Database optimization with PostgreSQL & Redis caching',
        'Automated testing with PyTest & GitHub Actions'
      ]
    },
    {
      id: 'genai',
      category: 'ai',
      title: 'GenAI & Large Language Models',
      badge: 'Trending #1',
      accentColor: '#FFC52F',
      accentRgb: '255, 197, 47',
      accentGradient: 'linear-gradient(135deg, #FFC52F 0%, #E49A19 100%)',
      tagline: 'Master Generative AI, Retrieval Augmented Generation (RAG), and Autonomous Agents.',
      duration: '10 Weeks',
      projects: '5 Production AI Deployments',
      level: 'Intermediate',
      skills: ['LLMs', 'Prompt Engineering', 'LangChain', 'LlamaIndex', 'RAG Pipelines', 'Vector DBs (Pinecone)', 'OpenAI APIs', 'Fine-Tuning'],
      highlights: [
        'Building Enterprise Context-Aware RAG Systems',
        'Multi-Agent Collaboration with LangGraph & CrewAI',
        'Vector Embeddings & Semantic Search optimization',
        'Custom Fine-Tuning of Open-Source Models (Llama 3)'
      ]
    },
    {
      id: 'cybersecurity',
      category: 'security',
      title: 'Cybersecurity & Networking',
      badge: 'Career Accelerator',
      accentColor: '#E99928',
      accentRgb: '233, 153, 40',
      accentGradient: 'linear-gradient(135deg, #E99928 0%, #C87517 100%)',
      tagline: 'Protect digital assets, analyze live threats, and master offensive security techniques.',
      duration: '12 Weeks',
      projects: '12 Hands-on Virtual Labs',
      level: 'Beginner to Advanced',
      skills: ['Ethical Hacking', 'Network Security', 'TCP/IP', 'Routing & Switching', 'Linux', 'Kali Linux', 'Penetration Testing', 'SIEM Tools'],
      skillsLabel: 'Cybersecurity & Ethical Hacking Skills:',
      highlights: [
        'Real-world offensive penetration testing in isolated cyber ranges',
        'Vulnerability assessment & exploit development basics',
        'Web application security auditing (OWASP standards)',
        'Incident response, log forensics & SIEM setup'
      ]
    },
    {
      id: 'software-testing',
      category: 'testing',
      title: 'Software Testing & QA Automation',
      badge: 'Job Ready',
      accentColor: '#FF7043',
      accentRgb: '255, 112, 67',
      accentGradient: 'linear-gradient(135deg, #FF7043 0%, #E94A23 100%)',
      tagline: 'Master automation frameworks with Playwright, Selenium, and CI/CD test pipelines.',
      duration: '10 Weeks',
      projects: '4 Real Automation Suites',
      level: 'Beginner Friendly',
      skills: ['Manual Testing, Automation Testing, Selenium, Playwright, API Testing, SQL & Test Case Design'],
      highlights: [
        'Modern Web Automation with Playwright & TypeScript/Java',
        'Comprehensive REST API Testing & Automation with Postman',
        'Test Design Patterns: Page Object Model (POM)',
        'Continuous Testing integration inside Jenkins CI/CD pipelines'
      ]
    }
  ], []);

  useEffect(() => {
    const openLinkedCourse = () => {
      const course = courses.find(item => window.location.hash === `#course-${item.id}`);
      if (course) setActiveCourseModal(course);
    };
    openLinkedCourse();
    window.addEventListener('hashchange', openLinkedCourse);
    return () => window.removeEventListener('hashchange', openLinkedCourse);
  }, [courses]);

  const courseSymbols = {
    'java-fullstack': [javaLogo, reactLogo],
    'python-fullstack': [pythonLogo],
    genai: [openaiLogo, langchainLogo],
    cybersecurity: [kaliLogo, wiresharkLogo],
    'software-testing': [playwrightLogo, seleniumLogo],
  };

  return (
    <section className="corporate-section course-grid-section" id="courses">
      <div className="corp-container">
        <header className="corp-section-head">
          <span className="corp-eyebrow">Flagship programs</span>
          <h2>Explore our courses</h2>
          <p>Explore practical courses designed to turn your ambition into real-world skills.</p>
        </header>
        <div className="corp-course-grid" ref={gridRef}>
          {courses.map((course, index) => (
            <div className="course-reveal-slot" key={course.id} style={{ '--reveal-delay': `${index * 130}ms` }}>
            <article className="corp-card course-grid-card" id={`course-${course.id}`} onPointerMove={moveSpotlight} onPointerLeave={resetSpotlight} onPointerCancel={resetSpotlight}>
              <div className="course-logo-group" aria-hidden="true">
                {courseSymbols[course.id].map(logo => <img key={logo} src={logo} alt="" width="40" height="40" />)}
              </div>
              <span className="corp-eyebrow">{course.level}</span>
              <h3>{course.title}</h3>
              <p>{course.tagline}</p>
              <span className="corp-course-projects">{course.projects}</span>
              <button className="corp-link" type="button" onClick={() => setActiveCourseModal(course)} aria-label={`View syllabus for ${course.title}`}>
                View syllabus <span aria-hidden="true">→</span>
              </button>
            </article>
            </div>
          ))}
        </div>
      </div>
      {activeCourseModal && (
        <div className="syllabus-overlay" onClick={closeCourseModal}>
          <div ref={dialogRef} tabIndex={-1} className="syllabus-content" role="dialog" aria-modal="true" aria-labelledby="course-syllabus-title" onClick={(e) => e.stopPropagation()}>
            <div className="modal-top">
              <div><span className="modal-tag">Curriculum overview</span><h3 className="modal-heading" id="course-syllabus-title">{activeCourseModal.title}</h3></div>
              <button type="button" className="close-x" onClick={closeCourseModal} aria-label="Close course syllabus">✕</button>
            </div>
            <div className="modal-scrollable">
              <p className="modal-description">{activeCourseModal.tagline}</p>
              <p>{activeCourseModal.projects} · {activeCourseModal.level}</p>
              <h4 className="block-title">Key highlights</h4>
              <ul className="highlights-listing">{activeCourseModal.highlights.map((h) => <li key={h}><span className="bullet-point" />{h}</li>)}</ul>
              <h4 className="block-title">{activeCourseModal.skillsLabel || 'Core Technical Expertise'}</h4>
              <div className="tech-badge-cloud">{activeCourseModal.skills.map((skill) => <span key={skill} className="tech-chip">{skill}</span>)}</div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
