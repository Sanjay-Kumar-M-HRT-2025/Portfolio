import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Code2,
  Download,
  Github,
  Layers,
  Linkedin,
  Play,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { HERO_METRICS, PERSONAL_DETAILS, ROLE_RESUMES } from '../data/portfolioData';
import { ACCENT_PALETTES } from '../hooks/useTheme';
import SpotlightCard from './SpotlightCard';

const MARQUEE_ITEMS = [
  'React.js Architecture',
  'Vite Bundling',
  'JavaScript ES6+',
  'Multi-Repo Ownership',
  'Interactive Canvas Editor',
  'Light · Dark · System UI',
  'Node.js & Express',
  'MongoDB & REST APIs',
  'BookWedGo CRM',
  'Goldis Enterprise',
];

const STICKER_CAROUSEL = [
  {
    id: 'main',
    src: '/images/stickers/sk-main.png',
    rasa: null,
    meaning: null,
  },
  {
    id: 'veera',
    src: '/images/stickers/sk-veera.png',
    rasa: 'Veera',
    meaning: 'Heroic Confidence',
  },
  {
    id: 'hasya',
    src: '/images/stickers/sk-hasya.png',
    rasa: 'Hasya',
    meaning: 'Pure Joy',
  },
  {
    id: 'adbhuta',
    src: '/images/stickers/sk-adbhuta.png',
    rasa: 'Adbhuta',
    meaning: 'Wonder & Surprise',
  },
  {
    id: 'krodha',
    src: '/images/stickers/sk-krodha.png',
    rasa: 'Krodha',
    meaning: 'Fierce Fury',
  },
  {
    id: 'shringara',
    src: '/images/stickers/sk-shringara.png',
    rasa: 'Shringara',
    meaning: 'Charm & Grace',
  },
  {
    id: 'karuna',
    src: '/images/stickers/sk-karuna.png',
    rasa: 'Karuna',
    meaning: 'Compassion & Empathy',
  },
  {
    id: 'bhayanaka',
    src: '/images/stickers/sk-bhayanaka.png',
    rasa: 'Bhayanaka',
    meaning: 'Startled Fear',
  },
  {
    id: 'bibhatsa',
    src: '/images/stickers/sk-bibhatsa.png',
    rasa: 'Bibhatsa',
    meaning: 'Disgust & Aversion',
  },
  {
    id: 'shanta',
    src: '/images/stickers/sk-shanta.png',
    rasa: 'Shanta',
    meaning: 'Peace & Serenity',
  },
];

export default function HeroSection({
  onOpenResume,
  onOpenIntroVideo,
  palette,
  setPalette,
}) {
  const [selectedRoleId, setSelectedRoleId] = useState(ROLE_RESUMES[0].id);
  const [portraitHovered, setPortraitHovered] = useState(false);
  const [carouselIdx, setCarouselIdx] = useState(0); // 0 = Main Resume_Profile sticker; 1..9 = Navarasa emotions

  const activeRole = ROLE_RESUMES.find((r) => r.id === selectedRoleId) || ROLE_RESUMES[0];

  useEffect(() => {
    if (!portraitHovered) {
      setCarouselIdx(0);
      return;
    }

    // Advance immediately into the first Navarasa emotion, then step every 2 seconds
    const initialKick = setTimeout(() => {
      setCarouselIdx((prev) => (prev === 0 ? 1 : (prev + 1) % STICKER_CAROUSEL.length));
    }, 350);

    const interval = setInterval(() => {
      setCarouselIdx((prev) => (prev + 1) % STICKER_CAROUSEL.length);
    }, 2000);

    return () => {
      clearTimeout(initialKick);
      clearInterval(interval);
    };
  }, [portraitHovered]);

  const handleTouchPortrait = () => {
    if (!portraitHovered) {
      setPortraitHovered(true);
    } else {
      setCarouselIdx((prev) => (prev + 1) % STICKER_CAROUSEL.length);
    }
  };

  const activeFrame = STICKER_CAROUSEL[carouselIdx] || STICKER_CAROUSEL[0];
  const activeRasa = activeFrame.rasa ? activeFrame : null;

  return (
    <section id="hero" className="relative pt-24 pb-6 sm:pt-28 sm:pb-10 lg:pt-32 lg:pb-12">
      <div className="fluid-shell relative z-10 space-y-6">
        {/* Main Full-Width Pastel Studio Bento Cockpit */}
        <div className="flex flex-col lg:flex-row gap-5 lg:gap-6 items-stretch">
          {/* Left Panel */}
          <SpotlightCard className="lg:flex-1 min-w-0 p-6 sm:p-8 lg:p-10 flex flex-col justify-between pastel-surface-1">
            <div className="space-y-6">
              {/* Top Tag Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
                <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold bg-white/85 dark:bg-zinc-900/80 border border-[var(--border-subtle)]">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>
                    Open for <strong className="text-[var(--accent-1)]">{activeRole.role}</strong>
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[var(--text-secondary)]">
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg dark-icon-badge">
                    <Terminal className="h-3 w-3" />
                  </span>
                  <span>Hyperready Technology</span>
                </span>
              </div>

              {/* Clean Legible Headline */}
              <div className="space-y-3">
                <h1 className="font-display text-3xl sm:text-5xl xl:text-[3.35rem] font-extrabold tracking-tight leading-[1.12]">
                  I&apos;m{' '}
                  <span className="inline-block rounded-2xl px-3 py-0.5 bg-[var(--ink-dark)] text-[var(--ink-on-dark)]">
                    SK
                  </span>{' '}
                  — building
                  <span className="block mt-1.5">
                    sharp web &amp;{' '}
                    <span className="text-[var(--accent-1)]">full-stack</span> products.
                  </span>
                </h1>

                <p className="max-w-2xl text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  {activeRole.tagline}. End-to-end ownership across{' '}
                  <span className="font-semibold text-[var(--text-primary)]">
                    React.js, Vite, JavaScript (ES6+), Node.js &amp; MongoDB
                  </span>{' '}
                  — from interactive canvas editors to stakeholder-approved CRMs.
                </p>
              </div>

              {/* Target Role Switcher */}
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[var(--text-secondary)] font-semibold">
                  <Sparkles className="h-3.5 w-3.5 text-[var(--accent-1)]" />
                  <span>Pick Target Role (Tailors Pitch &amp; Résumé)</span>
                </div>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {ROLE_RESUMES.map((item) => {
                    const isActive = item.id === selectedRoleId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedRoleId(item.id)}
                        className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-all duration-150 border ${
                          isActive
                            ? 'bg-[var(--ink-dark)] text-[var(--ink-on-dark)] border-[var(--ink-dark)] shadow-sm'
                            : 'bg-white/80 dark:bg-zinc-900/70 text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--ink-dark)]'
                        }`}
                      >
                        {item.role}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Dark Ink Action Buttons (Single Intro Video button) */}
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenResume(selectedRoleId)}
                  className="gradient-border-btn w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs sm:text-sm"
                >
                  <Download className="h-4 w-4 text-[var(--icon-accent)]" />
                  <span>Download {activeRole.role} CV</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenIntroVideo}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs sm:text-sm font-semibold bg-[var(--ink-dark)] text-[var(--ink-on-dark)] hover:opacity-90 transition-opacity"
                >
                  <Play className="h-3.5 w-3.5 fill-current text-[var(--icon-accent)]" />
                  <span>Intro Video</span>
                </button>

                <a
                  href="#projects"
                  className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 rounded-xl px-4 py-3 text-xs sm:text-sm font-semibold bg-white/90 dark:bg-zinc-900/80 text-[var(--text-primary)] border border-[var(--border-strong)] hover:bg-[var(--ink-dark)] hover:text-[var(--ink-on-dark)] transition-colors"
                >
                  <Layers className="h-3.5 w-3.5" />
                  <span>Projects</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Bottom Pastel Metrics & Quick Controls */}
            <div className="mt-7 pt-5 border-t border-[var(--border-subtle)] space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {HERO_METRICS.map((metric, idx) => {
                  const bgClass = [
                    'bg-white/85 dark:bg-zinc-900/75',
                    'pastel-surface-2',
                    'pastel-surface-3',
                    'pastel-surface-4',
                  ][idx % 4];
                  return (
                    <div
                      key={metric.label}
                      className={`rounded-xl p-3 border border-[var(--border-subtle)] ${bgClass}`}
                    >
                      <p className="font-display text-xl sm:text-2xl font-extrabold text-[var(--text-primary)]">
                        {metric.value}
                      </p>
                      <p className="text-[11px] font-semibold text-[var(--text-secondary)] truncate">
                        {metric.label}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--text-secondary)]">
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={PERSONAL_DETAILS.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 bg-[var(--ink-dark)] text-[var(--ink-on-dark)] font-semibold hover:opacity-90 transition-opacity"
                  >
                    <Github className="h-3.5 w-3.5 text-[var(--icon-accent)]" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={PERSONAL_DETAILS.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 bg-[var(--ink-dark)] text-[var(--ink-on-dark)] font-semibold hover:opacity-90 transition-opacity"
                  >
                    <Linkedin className="h-3.5 w-3.5 text-[var(--icon-accent)]" />
                    <span>LinkedIn</span>
                  </a>
                  {/* Compact Pastel Swatch Dots */}
                  <div className="flex items-center gap-1.5 pl-1" title="Switch Pastel Palette">
                    {ACCENT_PALETTES.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setPalette(p.id)}
                        aria-label={p.label}
                        className={`h-5 w-5 rounded-full border transition-transform ${
                          palette === p.id
                            ? 'scale-110 border-[var(--ink-dark)] ring-2 ring-[var(--ink-dark)]/25'
                            : 'border-black/20 hover:scale-105'
                        }`}
                        style={{ background: p.swatch }}
                      />
                    ))}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px]">
                  <Code2 className="h-3.5 w-3.5 text-[var(--accent-1)]" />
                  <span>MCA 85.77% · Tirupur / CBE</span>
                </span>
              </div>
            </div>
          </SpotlightCard>

          {/* Right Sticker-Cutout Depth Carousel (Main + 9 Navarasa Emotions) */}
          <SpotlightCard
            onMouseEnter={() => setPortraitHovered(true)}
            onMouseLeave={() => setPortraitHovered(false)}
            onClick={handleTouchPortrait}
            className="w-full max-w-[420px] mx-auto lg:mx-0 lg:w-[410px] xl:w-[450px] 2xl:w-[485px] shrink-0 p-3 sm:p-4 pastel-surface-2 cursor-pointer group"
          >
            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-[var(--pastel-1)]/85 via-[var(--pastel-4)]/60 to-slate-200/80 dark:from-zinc-900/95 dark:via-zinc-800/85 dark:to-zinc-950/95 w-full aspect-[3/4] lg:aspect-auto lg:h-full border border-[var(--border-subtle)] select-none">
              {/* Soft Studio Radial Backlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(255,255,255,0.65),transparent_68%)] dark:bg-[radial-gradient(circle_at_50%_46%,rgba(255,255,255,0.12),transparent_68%)]"
              />

              {/* 3-Layer Depth Sticker Stage */}
              <div className="relative h-full w-full flex items-end justify-center pt-12 pb-14 px-4 overflow-hidden">
                {STICKER_CAROUSEL.map((frame, index) => {
                  const diff = index - carouselIdx;
                  const isActive = diff === 0;
                  const isPrev = diff === -1;
                  const isNext = diff === 1;

                  let transform = `translateX(${diff < 0 ? '-52%' : '52%'}) scale(0.72)`;
                  let opacity = 0;
                  let zIndex = 5;
                  let filter = 'blur(10px) brightness(1.6)';

                  if (isActive) {
                    transform = 'translateX(0%) scale(1)';
                    opacity = 1;
                    zIndex = 30;
                    filter = 'drop-shadow(0 18px 28px rgba(15, 23, 42, 0.25))';
                  } else if (isPrev) {
                    transform = 'translateX(-30%) scale(0.84) rotate(-3deg)';
                    opacity = 0.68;
                    zIndex = 15;
                    filter =
                      'blur(5px) brightness(1.55) contrast(0.7) saturate(0.25) drop-shadow(0 0 18px rgba(255, 255, 255, 0.95))';
                  } else if (isNext) {
                    transform = 'translateX(30%) scale(0.84) rotate(3deg)';
                    opacity = 0.68;
                    zIndex = 15;
                    filter =
                      'blur(5px) brightness(1.55) contrast(0.7) saturate(0.25) drop-shadow(0 0 18px rgba(255, 255, 255, 0.95))';
                  }

                  return (
                    <div
                      key={frame.id}
                      aria-hidden={!isActive}
                      className="absolute inset-x-0 bottom-12 top-12 flex items-end justify-center pointer-events-none"
                      style={{
                        transform,
                        opacity,
                        zIndex,
                        filter,
                        transition:
                          'transform 700ms cubic-bezier(0.22, 1, 0.36, 1), opacity 620ms ease, filter 700ms ease',
                      }}
                    >
                      <img
                        src={frame.src}
                        alt={
                          frame.rasa
                            ? `SK — ${frame.rasa} (${frame.meaning})`
                            : 'SK — Main Studio Portrait'
                        }
                        draggable={false}
                        className="max-h-full max-w-full w-auto h-auto object-contain object-bottom"
                      />
                    </div>
                  );
                })}
              </div>

              {/* Top Overlay Status Pill */}
              <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-40">
                <span className="rounded-xl px-3 py-1.5 text-[11px] font-mono font-bold bg-[var(--ink-dark)]/90 text-[var(--ink-on-dark)] border border-white/15 shadow-sm">
                  {activeRasa ? `NAVARASA · ${activeRasa.rasa.toUpperCase()}` : 'SK · STUDIO'}
                </span>

                <span className="rounded-xl px-2.5 py-1 text-[10px] font-mono font-semibold bg-white/90 text-zinc-900 shadow-sm border border-black/5">
                  {activeRasa ? `${carouselIdx} / 9 · Navarasa` : 'Hover for Navarasa'}
                </span>
              </div>

              {/* Compact Floating Bottom Info Pill & Carousel Dots */}
              <div className="absolute inset-x-3 bottom-3 rounded-xl bg-white/88 dark:bg-zinc-900/88 backdrop-blur-md border border-[var(--border-subtle)] px-3.5 py-2.5 shadow-sm z-40">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-display text-sm sm:text-base font-extrabold text-[var(--text-primary)] leading-tight">
                      {activeRasa ? activeRasa.rasa : 'SK'}
                    </p>
                    <p className="text-[11px] sm:text-xs text-[var(--text-secondary)] font-medium truncate">
                      {activeRasa
                        ? activeRasa.meaning
                        : `${activeRole.role} · Main Profile`}
                    </p>
                  </div>

                  {/* Emotion Indicator Dots */}
                  <div className="flex items-center gap-1 pb-0.5 shrink-0">
                    {STICKER_CAROUSEL.map((f, i) => (
                      <button
                        key={f.id}
                        type="button"
                        aria-label={f.rasa ? `Show ${f.rasa}` : 'Show main portrait'}
                        onClick={(e) => {
                          e.stopPropagation();
                          setCarouselIdx(i);
                        }}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          carouselIdx === i
                            ? 'w-4 bg-[var(--ink-dark)]'
                            : 'w-1.5 bg-[var(--ink-dark)]/25 hover:bg-[var(--ink-dark)]/50'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </div>

        {/* Kinetic Tech Ticker Bar */}
        <div className="rounded-2xl glass-panel py-2.5 overflow-hidden">
          <div className="animate-marquee items-center gap-6">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-3 text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)] whitespace-nowrap"
              >
                <span className="h-2 w-2 rounded-full bg-[var(--ink-dark)]" />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
