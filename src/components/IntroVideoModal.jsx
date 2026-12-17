import { useEffect } from 'react';
import { Clapperboard, Film, Sparkles, X } from 'lucide-react';

export default function IntroVideoModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl rounded-3xl glass-panel p-5 sm:p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-xl p-2 bg-[var(--bg-muted)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-colors"
          aria-label="Close intro video modal"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="pr-10 mb-4">
          <div className="inline-flex items-center gap-2 rounded-lg px-2.5 py-1 text-[11px] font-mono bg-[var(--accent-soft)] text-[var(--accent-1)] mb-2">
            <Film className="h-3.5 w-3.5" />
            <span>SK Intro Video Slot</span>
          </div>
          <h3 className="font-display text-xl sm:text-2xl font-bold">
            Intro Video Coming Soon
          </h3>
        </div>

        {/* Meme Card */}
        <div className="rounded-2xl overflow-hidden border border-[var(--border-strong)] bg-slate-950 shadow-lg">
          <img
            src="/images/intro-meme.jpg"
            alt="Athula onnum illa keela potru meme placeholder"
            className="w-full h-auto object-cover"
          />
        </div>

        {/* Footer Note */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3 bg-[var(--bg-muted)] border border-[var(--border-subtle)] text-xs text-[var(--text-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <Clapperboard className="h-3.5 w-3.5 text-[var(--accent-1)] shrink-0" />
            <span>Placeholder active • SK&apos;s intro video drops here soon!</span>
          </span>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1 font-semibold text-[var(--accent-1)] hover:underline"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Back to Portfolio</span>
          </button>
        </div>
      </div>
    </div>
  );
}
