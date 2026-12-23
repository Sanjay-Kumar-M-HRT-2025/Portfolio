import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Github,
  Globe,
  Image as ImageIcon,
  Linkedin,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import {
  EDUCATION,
  EXPERIENCE_DATA,
  PERSONAL_DETAILS,
  ROLE_RESUMES,
} from '../data/portfolioData';
import {
  downloadResumePdf,
  getResumeFileName,
  previewResumePdf,
} from '../utils/generateResumePdf';

export default function ResumeModal({ isOpen, initialRoleId, onClose }) {
  const [selectedRoleId, setSelectedRoleId] = useState(initialRoleId || ROLE_RESUMES[0].id);
  const [withPhoto, setWithPhoto] = useState(false);
  const [generatingAction, setGeneratingAction] = useState(null);
  const [pdfError, setPdfError] = useState('');

  useEffect(() => {
    if (initialRoleId) {
      setSelectedRoleId(initialRoleId);
    }
  }, [initialRoleId]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeRole = ROLE_RESUMES.find((r) => r.id === selectedRoleId) || ROLE_RESUMES[0];
  const downloadFileName = getResumeFileName(activeRole, withPhoto);
  const educationSummary = EDUCATION.slice(0, 2)
    .map((e) => `${e.degree.match(/\(([^)]+)\)/)?.[1] || e.degree}: ${e.score}`)
    .join(' • ');

  const handleDownloadPdf = async () => {
    setPdfError('');
    setGeneratingAction('download');
    try {
      await downloadResumePdf(activeRole, withPhoto);
    } catch (err) {
      setPdfError(err?.message || 'Unable to generate PDF. Please refresh and try again.');
    } finally {
      setGeneratingAction(null);
    }
  };

  const handlePreviewPdf = async () => {
    setPdfError('');
    setGeneratingAction('preview');
    try {
      await previewResumePdf(activeRole, withPhoto);
    } catch (err) {
      setPdfError(err?.message || 'Unable to open PDF preview. Please refresh and try again.');
    } finally {
      setGeneratingAction(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-3xl glass-panel p-5 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 rounded-xl p-2 bg-[var(--bg-muted)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-colors"
          aria-label="Close resume selector"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Modal Header */}
        <div className="pr-10 mb-6">
          <div className="inline-flex items-center gap-2 rounded-lg px-3 py-1 text-xs font-mono bg-[var(--accent-soft)] text-[var(--accent-1)] mb-2">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Role-Tailored ATS Résumé Studio</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold">
            Choose Target Role &amp; Download Résumé
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-[var(--text-muted)]">
            Each PDF is specifically tailored with role-weighted professional summary, prioritized
            technical stack, and Goldis / BookWedGo production highlights.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Role Selector + Format Toggle */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-2.5">
                1. Select Role (6 Tailored Profiles)
              </p>
              <div className="space-y-2">
                {ROLE_RESUMES.map((item) => {
                  const active = item.id === selectedRoleId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedRoleId(item.id)}
                      className={`w-full text-left rounded-2xl p-3.5 transition-all border ${
                        active
                          ? 'bg-[var(--ink-dark)] text-[var(--ink-on-dark)] border-[var(--ink-dark)] shadow-sm'
                          : 'bg-[var(--bg-muted)] border-[var(--border-subtle)] hover:border-[var(--ink-dark)]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-bold">
                          {item.role}
                        </span>
                        {active && <CheckCircle2 className="h-4 w-4 text-[var(--icon-accent)] shrink-0" />}
                      </div>
                      <p
                        className={`text-[11px] font-mono mt-0.5 ${
                          active ? 'opacity-80' : 'text-[var(--text-muted)]'
                        }`}
                      >
                        {item.badge}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* PDF Variant Toggle */}
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-2">
                2. Choose PDF Layout
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setWithPhoto(false)}
                  className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold border transition-all ${
                    !withPhoto
                      ? 'bg-[var(--ink-dark)] text-[var(--ink-on-dark)] border-[var(--ink-dark)]'
                      : 'bg-[var(--bg-muted)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                  }`}
                >
                  <ShieldCheck className="h-4 w-4" />
                  <span>ATS Classic</span>
                </button>
                <button
                  type="button"
                  onClick={() => setWithPhoto(true)}
                  className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold border transition-all ${
                    withPhoto
                      ? 'bg-[var(--ink-dark)] text-[var(--ink-on-dark)] border-[var(--ink-dark)]'
                      : 'bg-[var(--bg-muted)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                  }`}
                >
                  <ImageIcon className="h-4 w-4" />
                  <span>With Photo</span>
                </button>
              </div>
            </div>

            {/* Download & Preview Actions (Generated Live from portfolioData.js) */}
            <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleDownloadPdf}
                disabled={Boolean(generatingAction)}
                className="gradient-border-btn flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm disabled:opacity-60"
              >
                <Download className="h-4 w-4" />
                <span>
                  {generatingAction === 'download'
                    ? 'Generating PDF...'
                    : `Download ${activeRole.role} PDF`}
                </span>
              </button>
              <button
                type="button"
                onClick={handlePreviewPdf}
                disabled={Boolean(generatingAction)}
                className="flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold bg-[var(--bg-muted)] border border-[var(--border-subtle)] hover:border-[var(--accent-1)] transition-colors disabled:opacity-60"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>
                  {generatingAction === 'preview'
                    ? 'Opening Preview...'
                    : 'Preview Full PDF in New Tab'}
                </span>
              </button>
              {pdfError && (
                <p className="text-xs text-rose-600 dark:text-rose-400 font-medium">{pdfError}</p>
              )}
            </div>
          </div>

          {/* Right Column: Live Tailored Resume Preview Sheet */}
          <div className="lg:col-span-7 rounded-2xl p-5 sm:p-6 bg-[var(--bg-secondary)] border border-[var(--border-subtle)] space-y-5">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]">
              <div>
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-[var(--accent-1)]" />
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--accent-1)]">
                    Live Role Preview • {withPhoto ? 'With Photo' : 'ATS Classic'}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-3 mt-1">
                  <h3 className="font-display text-2xl font-extrabold">
                    {PERSONAL_DETAILS.fullName}
                  </h3>
                  <div className="flex items-center gap-1.5">
                    <a
                      href={PERSONAL_DETAILS.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Open LinkedIn Profile"
                      title="LinkedIn"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#0A66C2] text-white hover:opacity-90 transition-opacity"
                    >
                      <Linkedin className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={PERSONAL_DETAILS.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Open GitHub Profile"
                      title="GitHub"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--ink-dark)] text-[var(--ink-on-dark)] hover:opacity-85 transition-opacity"
                    >
                      <Github className="h-3.5 w-3.5 text-[var(--icon-accent)]" />
                    </a>
                    <a
                      href={PERSONAL_DETAILS.portfolio}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Open Portfolio Website"
                      title="Portfolio"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--accent-2)] text-white hover:opacity-90 transition-opacity"
                    >
                      <Globe className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
                <p className="text-base sm:text-lg font-bold text-[var(--accent-2)] mt-1">
                  {activeRole.role}
                </p>
                <p className="text-xs text-[var(--text-muted)] mt-1">
                  {PERSONAL_DETAILS.phone} • {PERSONAL_DETAILS.email} •{' '}
                  {PERSONAL_DETAILS.shortLocation}
                </p>
              </div>

              {withPhoto && (
                <div className="h-16 w-16 rounded-full overflow-hidden border-2 border-[var(--accent-1)] shrink-0">
                  <img
                    src="/images/resume-profile.png"
                    alt={PERSONAL_DETAILS.fullName}
                    className="h-full w-full object-cover object-[49%_12%] scale-[1.9] origin-[49%_14%]"
                  />
                </div>
              )}
            </div>

            <div>
              <h4 className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                Tailored Professional Summary
              </h4>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {activeRole.summary}
              </p>
            </div>

            <div>
              <h4 className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)] mb-2">
                Prioritized Skills for {activeRole.role}
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {activeRole.topSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg px-2.5 py-1 text-xs font-mono bg-[var(--accent-soft)] text-[var(--accent-1)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)] mb-2">
                Goldis &amp; BookWedGo Highlights (Role-Weighted)
              </h4>
              <ul className="space-y-2">
                {activeRole.goldisHighlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-[var(--text-secondary)]">
                    <span
                      className="h-1.5 w-1.5 rounded-full mt-1.5 shrink-0"
                      style={{ background: 'var(--accent-1)' }}
                    />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 space-y-1.5 pt-2.5 border-t border-[var(--border-subtle)]">
                {EXPERIENCE_DATA.products.map((product) => {
                  const stack = product.techStack || product.tags || [];
                  if (stack.length === 0) return null;
                  return (
                    <p key={product.id} className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                      <span className="font-semibold text-[var(--text-primary)]">
                        {product.name} Stack:
                      </span>{' '}
                      <span className="font-mono text-[var(--accent-2)]">{stack.join(', ')}</span>
                    </p>
                  );
                })}
              </div>
            </div>

            <div className="pt-3 border-t border-[var(--border-subtle)] space-y-1.5">
              <h4 className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                Links
              </h4>
              <div className="space-y-1 text-xs">
                <p>
                  <span className="font-semibold text-[var(--text-primary)]">LinkedIn:</span>{' '}
                  <a
                    href={PERSONAL_DETAILS.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[var(--accent-2)] underline hover:opacity-80 break-all"
                  >
                    {PERSONAL_DETAILS.linkedin}
                  </a>
                </p>
                <p>
                  <span className="font-semibold text-[var(--text-primary)]">GitHub:</span>{' '}
                  <a
                    href={PERSONAL_DETAILS.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[var(--accent-2)] underline hover:opacity-80 break-all"
                  >
                    {PERSONAL_DETAILS.github}
                  </a>
                </p>
                <p>
                  <span className="font-semibold text-[var(--text-primary)]">Portfolio:</span>{' '}
                  <a
                    href={PERSONAL_DETAILS.portfolio}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[var(--accent-2)] underline hover:opacity-80 break-all"
                  >
                    {PERSONAL_DETAILS.portfolio}
                  </a>
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[var(--text-muted)]">
              <span>{educationSummary}</span>
              <span>File: {downloadFileName}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
