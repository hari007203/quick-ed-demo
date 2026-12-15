import { createPortal } from 'react-dom';
import useDialogFocus from './useDialogFocus';
import { AdmissionsForm } from './LearningResources';
import './AdmissionsDialog.css';

export default function AdmissionsDialog({ isOpen, onClose }) {
  const dialogRef = useDialogFocus(isOpen, onClose);
  if (!isOpen) return null;
  return createPortal(
    <div className="admissions-backdrop" onClick={onClose}>
      <div className="admissions-dialog" ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="admissions-title" tabIndex={-1} onClick={event => event.stopPropagation()}>
        <header className="admissions-header">
          <div><span>Quick Ed Solutions</span><h2 id="admissions-title">Talk to admissions</h2><p>Get in touch about programs, fees and upcoming batches.</p></div>
          <button type="button" onClick={onClose} aria-label="Close admissions dialog">×</button>
        </header>
        <AdmissionsForm />
      </div>
    </div>,
    document.body
  );
}
