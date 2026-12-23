import { useEffect } from 'react';
import { CheckCircle2, Download, Layers, Terminal, X } from 'lucide-react';
import { ROLE_RESUMES } from '../data/portfolioData';

export default function ProjectModal({ project, onClose, onOpenResume }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const matchedRoleObj =
    ROLE_RESUMES.find((r) => project.rolesMatched?.includes(r.role)) || ROLE_RESUMES[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl glass-panel p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 rounded-xl p-2 bg-[var(--bg-muted)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-colors"
          aria-label="Close project details"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header */}
        <div className="pr-10 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-lg px-2.5 py-1 text-xs font-mono bg-[var(--accent-soft)] text-[var(--accent-1)]">
              {project.category}
            </span>
            <span className="text-xs font-mono text-[var(--text-muted)]">({project.period})</span>
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-bold">{project.title}</h3>
          <p className="text-sm font-mono text-[var(--accent-2)]">Role: {project.role} — SK</p>
        </div>

        {/* Case Study Body */}
        <div className="mt-6 space-y-5">
          <div className="rounded-2xl p-4 bg-[var(--bg-muted)] border border-[var(--border-subtle)]">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
              Problem &amp; Context
            </h4>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{project.problem}</p>
          </div>

          <div className="rounded-2xl p-4 bg-[var(--bg-muted)] border border-[var(--border-subtle)]">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[var(--accent-1)] flex items-center gap-1.5 mb-1.5">
              <Terminal className="h-3.5 w-3.5" /> Architecture &amp; Execution
            </h4>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {project.architecture}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-2.5 flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5 text-[var(--accent-3)]" /> Key Outcomes
            </h4>
            <ul className="space-y-2">
              {project.outcomes.map((outcome, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                  <CheckCircle2 className="h-4 w-4 text-[var(--accent-3)] shrink-0 mt-0.5" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-2">
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg px-3 py-1 text-xs font-mono bg-[var(--bg-secondary)] border border-[var(--border-subtle)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="mt-7 pt-5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-[var(--text-muted)]">
            Relevant to: <strong className="text-[var(--text-primary)]">{matchedRoleObj.role}</strong>
          </span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenResume(matchedRoleObj.id);
            }}
            className="gradient-border-btn inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download {matchedRoleObj.role} Résumé</span>
          </button>
        </div>
      </div>
    </div>
  );
}
