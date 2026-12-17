import { useState } from 'react';
import {
  Command,
  Download,
  Menu,
  Monitor,
  Moon,
  Palette,
  Sun,
  X,
} from 'lucide-react';
import { ACCENT_PALETTES } from '../hooks/useTheme';

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Tools & Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({
  progress,
  isScrolled,
  activeSection,
  themeMode,
  setThemeMode,
  palette,
  setPalette,
  onOpenResume,
  onOpenCommandPalette,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const cycleTheme = () => {
    const order = ['light', 'dark', 'system'];
    const next = order[(order.indexOf(themeMode) + 1) % order.length];
    setThemeMode(next);
  };

  const ThemeIcon = themeMode === 'dark' ? Moon : themeMode === 'light' ? Sun : Monitor;

  const scrollToSection = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40">
      {/* Top Scroll Progress Bar */}
      <div className="h-[3px] w-full bg-transparent">
        <div
          className="h-full transition-all duration-150 ease-out"
          style={{
            width: `${progress}%`,
            background: 'var(--ink-dark)',
          }}
        />
      </div>

      <div className="fluid-shell pt-3">
        <nav
          className={`flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 glass-panel ${
            isScrolled ? 'shadow-lg' : ''
          }`}
        >
          {/* Brand Monogram (Dark Ink Badge) */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('hero');
            }}
            className="flex items-center gap-2.5 group"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl font-display text-sm font-extrabold tracking-tight dark-icon-badge shadow-sm transition-transform duration-200 group-hover:-translate-y-0.5">
              SK
            </span>
            <div className="hidden sm:block leading-tight">
              <span className="block font-display text-sm font-bold tracking-tight">SK.DEV</span>
              <span className="block text-[11px] font-mono text-[var(--text-muted)]">
                Pastel Studio
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1 rounded-xl p-1 bg-[var(--bg-muted)] border border-[var(--border-subtle)]">
            {NAV_LINKS.map((item) => {
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
                    active
                      ? 'bg-[var(--ink-dark)] text-[var(--ink-on-dark)] shadow-sm'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Right Controls (Dark Ink Buttons & Icons) */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              title="Quick Command Palette (Ctrl+K)"
              className="hidden md:flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-mono bg-[var(--ink-dark)] text-[var(--ink-on-dark)] hover:opacity-90 transition-opacity"
            >
              <Command className="h-3.5 w-3.5 text-[var(--icon-accent)]" />
              <span>Ctrl K</span>
            </button>

            <button
              type="button"
              onClick={cycleTheme}
              title={`Mode: ${themeMode} (click to switch Light / Dark / System)`}
              className="flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold bg-[var(--ink-dark)] text-[var(--ink-on-dark)] hover:opacity-90 transition-opacity"
            >
              <ThemeIcon className="h-3.5 w-3.5 text-[var(--icon-accent)]" />
              <span className="hidden sm:inline capitalize">{themeMode}</span>
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => setPaletteOpen((v) => !v)}
                title="Switch Pastel Theme"
                className="flex items-center justify-center rounded-xl p-2 bg-[var(--ink-dark)] text-[var(--icon-accent)] hover:opacity-90 transition-opacity"
                aria-label="Choose pastel theme"
              >
                <Palette className="h-3.5 w-3.5" />
              </button>

              {paletteOpen && (
                <div
                  className="absolute right-0 mt-2 w-52 rounded-2xl p-2 glass-panel z-50"
                  onMouseLeave={() => setPaletteOpen(false)}
                >
                  <p className="px-2 py-1 text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                    Pastel Palette
                  </p>
                  {ACCENT_PALETTES.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setPalette(p.id);
                        setPaletteOpen(false);
                      }}
                      className={`w-full flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-xs font-semibold transition-colors ${
                        palette === p.id
                          ? 'bg-[var(--ink-dark)] text-[var(--ink-on-dark)]'
                          : 'hover:bg-[var(--bg-muted)] text-[var(--text-secondary)]'
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full shrink-0 border border-[var(--border-strong)]"
                        style={{ background: p.swatch }}
                      />
                      <span>{p.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => onOpenResume()}
              className="gradient-border-btn flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs"
            >
              <Download className="h-3.5 w-3.5 text-[var(--icon-accent)]" />
              <span>Résumé</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden rounded-xl p-2 bg-[var(--ink-dark)] text-[var(--ink-on-dark)]"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown */}
        {mobileOpen && (
          <div className="lg:hidden mt-2 rounded-2xl p-3 glass-panel space-y-1">
            {NAV_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  activeSection === item.id
                    ? 'bg-[var(--ink-dark)] text-[var(--ink-on-dark)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-muted)]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
