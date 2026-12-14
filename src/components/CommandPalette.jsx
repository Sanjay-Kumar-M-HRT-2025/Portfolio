import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Command, Download, Monitor, Moon, Palette, Play, Search, Sun, X } from 'lucide-react';
import { ACCENT_PALETTES } from '../hooks/useTheme';
import { ROLE_RESUMES } from '../data/portfolioData';

export default function CommandPalette({
  isOpen,
  onClose,
  onOpenResume,
  onOpenIntroVideo,
  setThemeMode,
  setPalette,
}) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleGlobalKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose('toggle');
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, [isOpen, onClose]);

  const actions = useMemo(() => {
    const sections = [
      { id: 'nav-hero', group: 'Navigate', label: 'Jump to Hero Overview', run: () => document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'nav-about', group: 'Navigate', label: 'Jump to About SK & Personal Details', run: () => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'nav-exp', group: 'Navigate', label: 'Jump to Work Experience (Goldis & BookWedGo)', run: () => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'nav-proj', group: 'Navigate', label: 'Jump to Featured Projects', run: () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'nav-skills', group: 'Navigate', label: 'Jump to Skills & Tech Arsenal', run: () => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'nav-edu', group: 'Navigate', label: 'Jump to Education & Certifications', run: () => document.getElementById('education')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'nav-contact', group: 'Navigate', label: 'Jump to Contact SK', run: () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'open-intro', group: 'Media', label: 'Open Intro Video Slot', icon: Play, run: () => onOpenIntroVideo?.() },
    ];

    const resumes = ROLE_RESUMES.map((r) => ({
      id: `res-${r.id}`,
      group: 'Download Résumé',
      label: `Résumé: ${r.role}`,
      icon: Download,
      run: () => onOpenResume(r.id),
    }));

    const themes = [
      { id: 't-dark', group: 'Theme', label: 'Switch Theme → Dark Mode', icon: Moon, run: () => setThemeMode('dark') },
      { id: 't-light', group: 'Theme', label: 'Switch Theme → Light Mode', icon: Sun, run: () => setThemeMode('light') },
      { id: 't-sys', group: 'Theme', label: 'Switch Theme → System Default', icon: Monitor, run: () => setThemeMode('system') },
      ...ACCENT_PALETTES.map((p) => ({
        id: `pal-${p.id}`,
        group: 'Palette',
        label: `Accent Palette → ${p.label}`,
        icon: Palette,
        run: () => setPalette(p.id),
      })),
    ];

    return [...resumes, ...sections, ...themes];
  }, [onOpenResume, onOpenIntroVideo, setThemeMode, setPalette]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-slate-950/75 backdrop-blur-sm"
      onClick={() => onClose()}
    >
      <div
        className="w-full max-w-xl rounded-2xl glass-panel overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border-subtle)]">
          <Search className="h-4 w-4 text-[var(--accent-1)] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, role résumé, theme, or section..."
            className="w-full bg-transparent text-sm focus:outline-none"
          />
          <button
            type="button"
            onClick={() => onClose()}
            className="rounded-lg p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-xs text-[var(--text-muted)]">
              No matching commands.
            </p>
          ) : (
            filtered.map((action) => {
              const Icon = action.icon || ArrowRight;
              return (
                <button
                  key={action.id}
                  type="button"
                  onClick={() => {
                    action.run();
                    setQuery('');
                    onClose();
                  }}
                  className="w-full flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-xs sm:text-sm hover:bg-[var(--accent-soft)] hover:text-[var(--accent-1)] transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-3.5 w-3.5 text-[var(--accent-1)]" />
                    <span className="font-medium">{action.label}</span>
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                    {action.group}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2 border-t border-[var(--border-subtle)] flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
          <span className="inline-flex items-center gap-1">
            <Command className="h-3 w-3" /> Quick Launcher
          </span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
