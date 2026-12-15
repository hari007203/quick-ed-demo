import { useEffect, useState, useRef } from 'react';
import Logo from './Logo';
import HelpModal from './HelpModal';
import './Navbar.css';

export default function Navbar({ activeSection = 'home', onNavigate }) {
  const currentTab = activeSection;
  const [coursesHovered, setCoursesHovered] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [helpModalOpen, setHelpModalOpen] = useState(false);
  const dropdownRef = useRef(null);
  const mobileToggleRef = useRef(null);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        mobileToggleRef.current?.focus();
      }
    };
    const desktop = window.matchMedia('(min-width: 921px)');
    const closeOnDesktop = () => { if (desktop.matches) setMobileMenuOpen(false); };
    window.addEventListener('keydown', closeOnEscape);
    desktop.addEventListener('change', closeOnDesktop);
    return () => {
      window.removeEventListener('keydown', closeOnEscape);
      desktop.removeEventListener('change', closeOnDesktop);
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = (tabKey) => {
    if (tabKey === 'help') {
      setMobileMenuOpen(false);
      setHelpModalOpen(true);
      return;
    }
    setCoursesHovered(false);
    setMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(tabKey);
    }
  };

  // Nav items exactly matching wireframe: logo, home, courses, help (email/contact), about, trainers, contact
  const navItems = [
    { key: 'home', label: 'Home' },
    { key: 'courses', label: 'Courses', hasDropdown: true },
    { key: 'help', label: 'Help', isHelp: true },
    { key: 'about', label: 'About Us' },
    { key: 'trainers', label: 'Trainers' },
    { key: 'contact', label: 'Contact' },
  ];

  const courseMenuItems = [
    { name: 'Python Full Stack', desc: 'Django, FastAPI & REST APIs', color: '#FFB52B' },
    { name: 'Java Full Stack', desc: 'Spring Boot 3, Microservices & React', color: '#E95617' },
    { name: 'Cybersecurity', desc: 'Ethical Hacking, SOC, PenTesting & Defense', color: '#E99928' },
    { name: 'GenAI & LLMs', desc: 'LangChain, RAG Pipelines & Autonomous Agents', color: '#FFC52F' },
    { name: 'Software Testing', desc: 'Playwright, Selenium & QA Automation', color: '#FF7043' },
  ];

  return (
    <>
      <nav className="qed-navbar" aria-label="Main navigation">
        <div className="qed-navbar-content">
          {/* 1. Logo */}
          <button type="button" className="qed-logo-wrapper" onClick={() => handleLinkClick('home')} aria-label="Quick Ed Solutions — Learn. Build. Succeed. Home">
            <Logo />
          </button>

          {/* 2. Menu Links */}
          <ul className="qed-menu">
            {navItems.map((item) => {
              const isActive = currentTab === item.key;

              if (item.hasDropdown) {
                return (
                  <li 
                    key={item.key} 
                    className="qed-menu-item dropdown-parent"
                    ref={dropdownRef}
                    onMouseEnter={() => setCoursesHovered(true)}
                    onMouseLeave={(event) => { if (!event.currentTarget.contains(document.activeElement)) setCoursesHovered(false); }}
                    onFocus={() => setCoursesHovered(true)}
                    onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setCoursesHovered(false); }}
                    onKeyDown={(event) => { if (event.key === 'Escape') setCoursesHovered(false); }}
                  >
                    <button
                      type="button"
                      className={`qed-nav-btn ${isActive ? 'active' : ''}`}
                      onClick={() => handleLinkClick('courses')}
                      aria-expanded={coursesHovered}
                    >
                      <span>{item.label}</span>
                      <span className="qed-courses-counter">{courseMenuItems.length}</span>
                      <svg 
                        className={`chevron-icon ${coursesHovered ? 'rotated' : ''}`} 
                        width="12" 
                        height="12" 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="2.5"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </button>

                    {/* Courses Dropdown */}
                    <div className={`qed-course-dropdown ${coursesHovered ? 'visible' : ''}`}>
                      <div className="dropdown-header">
                        <span>Flagship Programs</span>
                        <button 
                          type="button" 
                          className="see-all-courses-link"
                          onClick={() => handleLinkClick('courses')}
                        >
                          Explore All →
                        </button>
                      </div>

                      <div className="dropdown-courses-list">
                        {courseMenuItems.map((course, idx) => (
                          <button
                            type="button"
                            key={idx}
                            className="dropdown-course-row"
                            onClick={() => handleLinkClick('courses')}
                          >
                            <span className="course-dot" style={{ background: course.color, boxShadow: `0 0 8px ${course.color}` }} />
                            <span className="course-row-info">
                              <span className="course-row-name">{course.name}</span>
                              <span className="course-row-desc">{course.desc}</span>
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </li>
                );
              }

              if (item.isHelp) {
                return (
                  <li key={item.key} className="qed-menu-item">
                    <button
                      type="button"
                      className="qed-nav-btn help-btn"
                      onClick={() => setHelpModalOpen(true)}
                      title="Direct Support: Email & Contact details"
                    >
                      <span className="help-icon">📞</span>
                      <span>{item.label}</span>
                      <span className="help-quick-tag">Direct Support</span>
                    </button>
                  </li>
                );
              }

              return (
                <li key={item.key} className="qed-menu-item">
                  <button
                    type="button"
                    className={`qed-nav-btn ${isActive ? 'active' : ''}`}
                    onClick={() => handleLinkClick(item.key)}
                  >
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Right side: Mobile Toggle only */}
          <div className="qed-nav-actions">
            {/* Mobile Toggle */}
            <button 
              ref={mobileToggleRef}
              type="button" 
              className="qed-mobile-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              {mobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="qed-mobile-drawer" id="mobile-navigation">
            {navItems.map((item) => (
              <button
                key={item.key}
                type="button"
                className={`qed-mobile-link ${currentTab === item.key ? 'active' : ''}`}
                onClick={() => handleLinkClick(item.key)}
              >
                <span>{item.label}</span>
                {item.key === 'courses' && <span className="mobile-badge">{courseMenuItems.length} Programs</span>}
                {item.key === 'help' && <span className="mobile-badge" style={{ color: '#E95617', borderColor: '#E95617' }}>Phone / Mail</span>}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Help Modal displaying Email & Contact No as per wireframe arrow */}
      <HelpModal isOpen={helpModalOpen} onClose={() => setHelpModalOpen(false)} />
    </>
  );
} 
