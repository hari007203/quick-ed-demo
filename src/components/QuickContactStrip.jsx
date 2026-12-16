// 1. Import official brand icons from react-icons
import { FaLinkedin, FaInstagram, FaWhatsapp, FaTelegram } from 'react-icons/fa6';
import { FiPhoneCall, FiMail, FiUsers } from 'react-icons/fi';
import { useEffect, useRef } from 'react';
import './LearningResources.css';

export default function QuickContactStrip() {
  const sectionRef = useRef(null);
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { section.classList.add('contact-revealed'); observer.disconnect(); }
    }, { threshold: 0.1 });
    observer.observe(section);
    return () => { observer.disconnect(); section.classList.remove('contact-revealed'); };
  }, []);
  const socials = [
    { 
      name: 'LinkedIn', 
      icon: <FaLinkedin />, 
      url: 'https://www.linkedin.com/in/suhas-nagulapalli-25114b450/',
      color: '#E79A20'
    },
    { 
      name: 'Instagram', 
      icon: <FaInstagram />, 
      url: 'https://www.instagram.com/quick_ed_solutions?vrfl=MTY5dndvc2xhOTZncA==', 
      color: '#FF7043'
    },
    { 
      name: 'WhatsApp',
      icon: <FaWhatsapp />,
      url: 'https://wa.me/918374852001',
      color: '#E99928'
    },
    { 
      name: 'Telegram',
      icon: <FaTelegram />,
      url: 'https://t.me/QuickEdJobs',
      color: '#FFB52B'
    },
  ];

  return (
    <section className="contact-strip-section" aria-label="Contact channels" ref={sectionRef}>
      <div className="contact-strip-container">
        {/* Wireframe Section 6: make a call | send an email | social media logos */}
        <div className="contact-trio-grid">
          {/* 1. Make A Call - PRESERVED EXACTLY AS IS */}
          <a href="tel:+918374852001" className="contact-action-box call-box">
            <div className="action-icon-circle call-icon-bg">
              <FiPhoneCall aria-hidden="true" />
            </div>
            <div className="action-text-content">
              <span className="action-eyebrow">Direct Admissions Hotline</span>
              <h3 className="action-main-text">Admissions Hotline</h3>
              <p className="action-detail">+91 83748 52001</p>
              <span className="action-avail">Admissions enquiries</span>
            </div>
            <span className="action-arrow-tag">Call Now ↗</span>
          </a>

          {/* 2. Send An Email - PRESERVED EXACTLY AS IS */}
          <a href="mailto:quickedsolutions@gmail.com" className="contact-action-box email-box">
            <div className="action-icon-circle email-icon-bg">
              <FiMail aria-hidden="true" />
            </div>
            <div className="action-text-content">
              <span className="action-eyebrow">Email enquiries</span>
              <h3 className="action-main-text">Academic Desk</h3>
              <p className="action-detail">quickedsolutions@gmail.com</p>
            </div>
            <span className="action-arrow-tag">Write Mail ↗</span>
          </a>

          {/* 3. Social Media Logos - UPDATED WITH react-icons */}
          <div className="contact-action-box socials-box">
            <div className="action-icon-circle"><FiUsers aria-hidden="true" /></div>
            <div className="action-text-content">
              <span className="action-eyebrow">Join Student Community</span>
              <h3 className="action-main-text">Social Community</h3>
            </div>

            <div className="social-icons-cluster">
              {socials.map((social, idx) => (
                <a 
                  key={idx} 
                  href={social.url} 
                  target="_blank" 
                  rel="noreferrer"
                  className="social-logo-chip"
                  title={social.name}
                >
                  <span className="social-brand-icon" aria-hidden="true">
                    {social.icon}
                  </span>
                  <span className="soc-label">{social.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
