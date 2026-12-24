import { useState } from 'react';
import { Check, Copy, FileText, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { PERSONAL_DETAILS } from '../data/portfolioData';

export default function ContactSection({ onOpenResume }) {
  const [copied, setCopied] = useState(false);

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    PERSONAL_DETAILS.email
  )}`;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_DETAILS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // The mailto icon link remains available if clipboard access is blocked.
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="shell contact-grid">
        <div className="contact-text">
          <h2>Let&apos;s ship something good.</h2>

          <div className="actions contact-actions">
            <button type="button" className="btn btn-solid" onClick={copyEmail}>
              {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
              <span aria-live="polite">{copied ? 'Email copied' : 'Copy email'}</span>
            </button>
            <button type="button" className="btn btn-line" onClick={() => onOpenResume()}>
              <FileText aria-hidden="true" />
              <span>Get résumé</span>
            </button>
          </div>

          <ul className="contact-links">
            <li>
              <a
                href={gmailComposeUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-icon-link"
                aria-label={`Compose Gmail to ${PERSONAL_DETAILS.email}`}
                title={`Gmail: ${PERSONAL_DETAILS.email}`}
              >
                <Mail aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={`tel:${PERSONAL_DETAILS.phone.replace(/\s/g, '')}`}
                className="contact-icon-link"
                aria-label={`Call ${PERSONAL_DETAILS.phone}`}
                title={PERSONAL_DETAILS.phone}
              >
                <Phone aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={PERSONAL_DETAILS.linkedin}
                target="_blank"
                rel="noreferrer"
                className="contact-icon-link"
                aria-label="Open LinkedIn profile"
                title="LinkedIn"
              >
                <Linkedin aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={PERSONAL_DETAILS.github}
                target="_blank"
                rel="noreferrer"
                className="contact-icon-link"
                aria-label="Open GitHub profile"
                title="GitHub"
              >
                <Github aria-hidden="true" />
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
