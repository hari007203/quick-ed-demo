import { useState } from 'react';
import useDialogFocus from './useDialogFocus';

export default function BrochureModal({ isOpen, onClose, courseTitle = 'All Flagship Programs' }) {
  const [downloaded, setDownloaded] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const dialogRef = useDialogFocus(isOpen, onClose);

  if (!isOpen) return null;

  const handleDownload = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent('Course brochure request');
    const body = encodeURIComponent(`Please send the brochure for ${courseTitle}.\nEmail: ${emailInput}`);
    window.location.href = `mailto:quickedsolutions@gmail.com?subject=${subject}&body=${body}`;
    setDownloaded(true);
    setTimeout(() => {
      setDownloaded(false);
      onClose();
    }, 2400);
  };

  return (
    <div className="brochure-modal-overlay" onClick={onClose}>
      <div ref={dialogRef} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="brochure-dialog-title" className="brochure-modal-box" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="brochure-modal-header">
          <div>
            <span className="brochure-pill">Official 2026 Curriculum</span>
            <h3 className="brochure-title" id="brochure-dialog-title">Request Course Brochure</h3>
            <p className="brochure-sub">Request the syllabus and project information for <strong>{courseTitle}</strong>.</p>
          </div>
          <button type="button" className="brochure-close" onClick={onClose} aria-label="Close brochure request">✕</button>
        </div>

        {/* Brochure Highlights Preview */}
        <div className="brochure-features-list">
          <div className="feature-item">
            <span className="feature-icon">📑</span>
            <div>
              <strong>Complete Day-by-Day Syllabus</strong>
              <p>Lecture breakdown, hands-on lab plans & architectural diagrams.</p>
            </div>
          </div>
          <div className="feature-item">
            <span className="feature-icon">💼</span>
            <div>
              <strong>Career Support</strong>
              <p>Ask the academic desk about interview preparation and career guidance.</p>
            </div>
          </div>
          <div className="feature-item">
            <span className="feature-icon">🚀</span>
            <div>
              <strong>Capstone Project Blueprints</strong>
              <p>Production enterprise apps you will build & deploy to your portfolio.</p>
            </div>
          </div>
        </div>

        {/* Instant Download Form */}
        {!downloaded ? (
          <form className="brochure-form" onSubmit={handleDownload}>
            <div className="input-group">
              <label htmlFor="brochure-email">Your email address</label>
              <input 
                id="brochure-email"
                type="email" 
                required 
                placeholder="name@university.edu or student@gmail.com"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
              />
            </div>
            <button type="submit" className="brochure-submit-btn">
              <span>Request brochure by email</span>
            </button>
          </form>
        ) : (
          <div className="brochure-success-state">
            <span className="success-icon">🎉</span>
            <h4>Request prepared</h4>
            <p>Send the message from your email app to complete your request.</p>
          </div>
        )}
      </div>
    </div>
  );
}
