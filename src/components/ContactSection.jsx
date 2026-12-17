import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PERSONAL_DETAILS, ROLE_RESUMES } from '../data/portfolioData';
import SectionStage from './SectionStage';
import SpotlightCard from './SpotlightCard';

export default function ContactSection({ onOpenResume }) {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    targetRole: ROLE_RESUMES[0].role,
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [copiedKey, setCopiedKey] = useState(null);

  const handleCopy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) return;

    const subject = encodeURIComponent(
      `[Portfolio Inquiry — ${formState.targetRole}] from ${formState.name}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\nTarget Role: ${formState.targetRole}\n\nMessage:\n${formState.message}`
    );
    window.location.href = `mailto:${PERSONAL_DETAILS.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4500);
  };

  return (
    <SectionStage
      id="contact"
      indexLabel="06 · Let's Collaborate"
      title="Get in Touch"
      subtitle="Direct message or download a role résumé"
      variant="contact"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Direct Channels & Resume Trigger */}
        <div className="lg:col-span-5 space-y-4">
          <SpotlightCard className="p-5 sm:p-6 space-y-3.5 pastel-surface-1">
            <h3 className="font-display text-lg font-bold">Direct Contact Channels</h3>

            <button
              type="button"
              onClick={() => handleCopy('email', PERSONAL_DETAILS.email)}
              className="w-full flex items-center justify-between gap-3 rounded-2xl p-3.5 bg-white/85 dark:bg-zinc-900/75 border border-[var(--border-subtle)] hover:border-[var(--ink-dark)] transition-colors text-left"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl dark-icon-badge">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-mono text-[var(--text-muted)]">Email (Copy)</p>
                  <p className="text-xs sm:text-sm font-semibold truncate">
                    {PERSONAL_DETAILS.email}
                  </p>
                </div>
              </div>
              {copiedKey === 'email' ? (
                <Check className="h-4 w-4 text-emerald-600 shrink-0" />
              ) : (
                <Copy className="h-4 w-4 text-[var(--text-muted)] shrink-0" />
              )}
            </button>

            <button
              type="button"
              onClick={() => handleCopy('phone', PERSONAL_DETAILS.phone)}
              className="w-full flex items-center justify-between gap-3 rounded-2xl p-3.5 bg-white/85 dark:bg-zinc-900/75 border border-[var(--border-subtle)] hover:border-[var(--ink-dark)] transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl dark-icon-badge">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-mono text-[var(--text-muted)]">Phone (Copy)</p>
                  <p className="text-xs sm:text-sm font-semibold">{PERSONAL_DETAILS.phone}</p>
                </div>
              </div>
              {copiedKey === 'phone' ? (
                <Check className="h-4 w-4 text-emerald-600 shrink-0" />
              ) : (
                <Copy className="h-4 w-4 text-[var(--text-muted)] shrink-0" />
              )}
            </button>

            <div className="flex items-center gap-3 rounded-2xl p-3.5 bg-white/85 dark:bg-zinc-900/75 border border-[var(--border-subtle)]">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl dark-icon-badge">
                <MapPin className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[11px] font-mono text-[var(--text-muted)]">Location</p>
                <p className="text-xs sm:text-sm font-medium">{PERSONAL_DETAILS.location}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <a
                href={PERSONAL_DETAILS.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl px-4 py-3 text-xs font-semibold bg-[var(--ink-dark)] text-[var(--ink-on-dark)] hover:opacity-90 transition-opacity"
              >
                <span className="flex items-center gap-2">
                  <Linkedin className="h-4 w-4 text-[var(--icon-accent)]" />
                  LinkedIn
                </span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={PERSONAL_DETAILS.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl px-4 py-3 text-xs font-semibold bg-[var(--ink-dark)] text-[var(--ink-on-dark)] hover:opacity-90 transition-opacity"
              >
                <span className="flex items-center gap-2">
                  <Github className="h-4 w-4 text-[var(--icon-accent)]" />
                  GitHub
                </span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </SpotlightCard>

          <SpotlightCard className="p-5 pastel-surface-3">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-mono font-bold text-[var(--accent-1)]">
                  6 Role-Specific CVs
                </p>
                <h4 className="font-display text-base font-bold mt-0.5">
                  Download Tailored Résumé
                </h4>
              </div>
              <button
                type="button"
                onClick={() => onOpenResume()}
                className="gradient-border-btn shrink-0 flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs"
              >
                <Download className="h-3.5 w-3.5 text-[var(--icon-accent)]" />
                <span>Select Role</span>
              </button>
            </div>
          </SpotlightCard>
        </div>

        {/* Right: Inquiry Form */}
        <SpotlightCard className="lg:col-span-7 p-5 sm:p-7 pastel-surface-4">
          <h3 className="font-display text-xl font-bold mb-1">Send a Direct Message</h3>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] mb-5">
            Select the role or collaboration topic and launch a pre-formatted email inquiry.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-[var(--text-secondary)] mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                  placeholder="Recruiter / Hiring Manager"
                  className="w-full rounded-xl px-4 py-2.5 text-sm bg-white/90 dark:bg-zinc-900/80 border border-[var(--border-subtle)] focus:border-[var(--ink-dark)] focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-[var(--text-secondary)] mb-1.5">
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                  placeholder="you@company.com"
                  className="w-full rounded-xl px-4 py-2.5 text-sm bg-white/90 dark:bg-zinc-900/80 border border-[var(--border-subtle)] focus:border-[var(--ink-dark)] focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-[var(--text-secondary)] mb-1.5">
                Target Role
              </label>
              <div className="flex flex-wrap gap-2">
                {ROLE_RESUMES.map((r) => {
                  const active = formState.targetRole === r.role;
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setFormState((s) => ({ ...s, targetRole: r.role }))}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all border ${
                        active
                          ? 'bg-[var(--ink-dark)] text-[var(--ink-on-dark)] border-[var(--ink-dark)]'
                          : 'bg-white/85 dark:bg-zinc-900/75 text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--ink-dark)]'
                      }`}
                    >
                      {r.role}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-[var(--text-secondary)] mb-1.5">
                Message
              </label>
              <textarea
                rows={4}
                required
                value={formState.message}
                onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                placeholder="Share role details, project scope, or interview availability..."
                className="w-full rounded-xl px-4 py-3 text-sm bg-white/90 dark:bg-zinc-900/80 border border-[var(--border-subtle)] focus:border-[var(--ink-dark)] focus:outline-none transition-colors resize-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                className="gradient-border-btn inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm"
              >
                <Send className="h-4 w-4 text-[var(--icon-accent)]" />
                <span>Send Message to SK</span>
              </button>

              {submitted && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  <Check className="h-4 w-4" />
                  Email client opened with pre-filled inquiry!
                </span>
              )}
            </div>
          </form>
        </SpotlightCard>
      </div>
    </SectionStage>
  );
}
