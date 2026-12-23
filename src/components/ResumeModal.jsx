import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { ROLE_RESUMES } from '../data/portfolioData';

export default function ResumeModal({ isOpen, initialRoleId, onClose }) {
  const dialogRef = useRef(null);
  const [roleId, setRoleId] = useState(initialRoleId || ROLE_RESUMES[0].id);
  const [withPhoto, setWithPhoto] = useState(false);
  const [busy, setBusy] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialRoleId) setRoleId(initialRoleId);
  }, [initialRoleId, isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  const role = ROLE_RESUMES.find((item) => item.id === roleId) || ROLE_RESUMES[0];

  const run = async (name) => {
    setError('');
    setBusy(name);
    try {
      // The PDF library is large, so it loads only when someone wants a résumé.
      const { downloadResumePdf, previewResumePdf } = await import('../utils/generateResumePdf');
      await (name === 'download' ? downloadResumePdf : previewResumePdf)(role, withPhoto);
    } catch {
      setError("The PDF couldn't be made. Refresh the page and try again.");
    } finally {
      setBusy(null);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="resume"
      aria-labelledby="resume-title"
      onClose={onClose}
      onClick={(e) => e.target === dialogRef.current && onClose()}
    >
      <div className="resume-inner">
        <div className="resume-head">
          <h2 id="resume-title">Which role are you hiring for?</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <X />
          </button>
        </div>

        <fieldset className="resume-roles">
          <legend className="sr-only">Role</legend>
          {ROLE_RESUMES.map((item) => (
            <label key={item.id}>
              <input
                type="radio"
                name="resume-role"
                checked={item.id === roleId}
                onChange={() => setRoleId(item.id)}
              />
              <span>{item.role}</span>
            </label>
          ))}
        </fieldset>

        <label className="resume-photo">
          <input type="checkbox" checked={withPhoto} onChange={(e) => setWithPhoto(e.target.checked)} />
          Include my photo
        </label>

        <div className="actions">
          <button
            type="button"
            className="btn btn-solid"
            disabled={Boolean(busy)}
            onClick={() => run('download')}
          >
            {busy === 'download' ? 'Making PDF…' : 'Download PDF'}
          </button>
          <button
            type="button"
            className="btn btn-line"
            disabled={Boolean(busy)}
            onClick={() => run('preview')}
          >
            {busy === 'preview' ? 'Opening…' : 'Preview'}
          </button>
        </div>
        {error && <p role="alert">{error}</p>}
      </div>
    </dialog>
  );
}
