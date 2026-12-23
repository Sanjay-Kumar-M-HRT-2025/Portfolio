import { useState } from 'react';
import { PERSONAL_DETAILS } from '../data/portfolioData';

export default function ContactSection({ onOpenResume }) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_DETAILS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // The address is still visible and linked if the clipboard is blocked.
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="shell contact-grid">
        <div className="contact-text">
          <h2>Got a role for me?</h2>
          <a className="contact-email" href={`mailto:${PERSONAL_DETAILS.email}`}>
            {PERSONAL_DETAILS.email}
          </a>
          <div className="actions">
            <button type="button" className="btn btn-solid" onClick={copyEmail}>
              <span aria-live="polite">{copied ? 'Copied' : 'Copy email'}</span>
            </button>
            <button type="button" className="btn btn-line" onClick={() => onOpenResume()}>
              Get résumé
            </button>
          </div>
          <ul className="contact-links">
            <li>
              <a href={`tel:${PERSONAL_DETAILS.phone.replace(/\s/g, '')}`}>{PERSONAL_DETAILS.phone}</a>
            </li>
            <li>
              <a href={PERSONAL_DETAILS.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={PERSONAL_DETAILS.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </li>
          </ul>
          <p className="contact-foot">
            © {new Date().getFullYear()} {PERSONAL_DETAILS.fullName}, {PERSONAL_DETAILS.shortLocation}
          </p>
        </div>
        <img
          className="contact-figure"
          src="/images/stickers/sk-hasya.webp"
          alt="Sanjay smiling with both thumbs up"
          loading="lazy"
        />
      </div>
    </section>
  );
}
