import Logo from './Logo';
import { FiPhone, FiMail } from 'react-icons/fi';
import { useEffect, useRef } from 'react';
import './Footer.css';
import './FooterInstitutional.css';
// 1. Import official brand icons from react-icons
import { FaLinkedin, FaInstagram, FaWhatsapp, FaTelegram } from 'react-icons/fa6';

export default function Footer({ onNavigate, onBrochure }) {
  const columnsRef = useRef(null);
  useEffect(() => {
    const columns = columnsRef.current;
    if (!columns || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { columns.classList.add('footer-revealed'); observer.disconnect(); }
    }, { threshold: 0.1 });
    observer.observe(columns);
    return () => { observer.disconnect(); columns.classList.remove('footer-revealed'); };
  }, []);
  const currentYear = new Date().getFullYear();

  // Social media configuration with official brand colors
  const footerSocials = [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/suhas-nagulapalli-25114b450/', icon: <FaLinkedin />, color: '#E79A20' },
    { name: 'Instagram', url: 'https://www.instagram.com/quick_ed_solutions?vrfl=MTY5dndvc2xhOTZncA==', icon: <FaInstagram />, color: '#FF7043' },
    { name: 'WhatsApp', url: 'https://whatsapp.com/channel/0029VbDpypODDmFZVIBAxY0n', icon: <FaWhatsapp />, color: '#E99928' },
    { name: 'Telegram', url: 'https://t.me/QuickEdJobs', icon: <FaTelegram />, color: '#FFB52B' },
  ];

  return (
    <footer className="qed-footer-root">
      <div className="qed-footer-container">
        {/* Wireframe Section 7: logo | quick links | contact us | social media logos */}
        <div className="footer-columns-grid" ref={columnsRef}>
          {/* 1. Logo & Mission - UNCHANGED */}
          <div className="footer-col col-brand">
            <Logo size="small" />
            <p className="footer-tagline">
              Practical technology education and career-focused learning for aspiring professionals.
            </p>
          </div>

          {/* 2. Quick Links - UNCHANGED */}
          <div className="footer-col col-links">
            <h2 className="footer-heading">Quick Links</h2>
            <ul className="footer-nav-list">
              <li><button type="button" onClick={() => onNavigate('home')}>Home</button></li>
              <li><button type="button" onClick={() => onNavigate('about')}>About Us</button></li>
              <li><button type="button" onClick={() => onNavigate('courses')}>Our Programs</button></li>
              <li><button type="button" onClick={() => onNavigate('trainers')}>Our Trainers</button></li>
              <li><button type="button" onClick={() => onNavigate('why-us')}>Why Choose Us</button></li>
              <li><button type="button" onClick={onBrochure}>Download Course Brochure</button></li>
            </ul>
          </div>

          {/* 3. Contact Us - UNCHANGED */}
          <div className="footer-col col-contact">
            <h2 className="footer-heading">Contact Us</h2>
            <ul className="footer-contact-list">
              {/* <li>
                <span className="c-icon">📍</span>
                <span>Tech Innovation Hub, Cyber City Sector 62</span>
              </li> */}
              <li>
                <span className="c-icon"><FiPhone aria-hidden="true" /></span>
                <a href="tel:+918374852001">+91 83748 52001</a>
              </li>
              <li>
                <span className="c-icon"><FiMail aria-hidden="true" /></span>
                <a href="mailto:quickedsolutions@gmail.com">quickedsolutions@gmail.com</a>
              </li>
            </ul>
          </div>

          {/* 4. Social Media Logos - UPDATED WITH react-icons */}
          <div className="footer-col col-social">
            <h2 className="footer-heading">Stay Connected</h2>
            <p className="social-sub">Follow us for course updates, learning resources and announcements.</p>
            <div className="footer-social-icons">
              {footerSocials.map((social, idx) => (
                <a 
                  key={idx}
                  href={social.url} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="f-soc" 
                  title={social.name}
                  aria-label={social.name}
                  style={{ 
                    color: social.color, 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center'
                  }}
                >
                  {social.icon}
                </a>
              ))}
            </div>
            {/* <div className="newsletter-box">
              <input type="email" placeholder="Student email for updates..." />
              <button type="button">Join</button>
            </div> */}
          </div>
        </div>

        {/* Bottom Horizontal Underline from the wireframe sketch - UNCHANGED */}
        <div className="footer-sketch-underline" />

        <div className="footer-bottom-bar">
          <p>© {currentYear} Quick Ed Solutions Pvt Ltd. All rights reserved.</p>
          <div className="legal-links">
            <a href="/privacy">Privacy Policy</a>
            <span>•</span>
            <a href="/terms">Terms of Service</a>
            {/* <span>•</span>
            <a href="#placement">Placement Policy</a> */}
          </div>
        </div>
      </div>
    </footer>
  );
}
