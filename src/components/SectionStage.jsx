import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { MousePointerClick } from 'lucide-react';
import SectionMotionArt from './SectionMotionArt';

const PASTEL_BY_VARIANT = {
  about: 'pastel-surface-1',
  experience: 'pastel-surface-2',
  projects: 'pastel-surface-3',
  skills: 'pastel-surface-4',
  education: 'pastel-surface-1',
  contact: 'pastel-surface-2',
};

const REVERT_DELAY_MS = 2500;
const SLIDE_DURATION_MS = 650;

// Shared user-scroll tracker (ignores programmatic scroll compensation)
let lastUserScrollTimestamp = 0;
let programmaticScrollGuard = false;
let scrollListenersAttached = false;

function ensureScrollTracker() {
  if (scrollListenersAttached || typeof window === 'undefined') return;
  scrollListenersAttached = true;
  const markUserScroll = () => {
    if (programmaticScrollGuard) return;
    lastUserScrollTimestamp = Date.now();
  };
  window.addEventListener('scroll', markUserScroll, { passive: true });
  window.addEventListener('wheel', markUserScroll, { passive: true });
  window.addEventListener('touchmove', markUserScroll, { passive: true });
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

export default function SectionStage({
  id,
  indexLabel,
  title,
  subtitle,
  variant,
  children,
}) {
  const cardRef = useRef(null);
  const stageRef = useRef(null);
  const memeLayerRef = useRef(null);
  const contentLayerRef = useRef(null);
  const lastPointerRef = useRef(null);
  const revertTimerRef = useRef(null);
  const animFrameRef = useRef(null);
  const prevRevealedRef = useRef(false);
  const currentAnimatedHeightRef = useRef(null);

  const [isHovered, setIsHovered] = useState(false);
  const [touchUnlocked, setTouchUnlocked] = useState(false);
  const [isOnScreen, setIsOnScreen] = useState(true);

  const isRevealed = isHovered || touchUnlocked;

  const cancelRevert = useCallback(() => {
    if (revertTimerRef.current) {
      clearTimeout(revertTimerRef.current);
      revertTimerRef.current = null;
    }
  }, []);

  const scheduleRevert = useCallback(() => {
    cancelRevert();
    revertTimerRef.current = setTimeout(() => {
      setIsHovered(false);
      setTouchUnlocked(false);
      revertTimerRef.current = null;
    }, REVERT_DELAY_MS);
  }, [cancelRevert]);

  useEffect(() => {
    ensureScrollTracker();
    return () => {
      cancelRevert();
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [cancelRevert]);

  // Observe visibility ONLY to auto-revert to meme 2.5s after scrolling off screen
  useEffect(() => {
    const node = cardRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsOnScreen(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isRevealed && !isOnScreen) {
      scheduleRevert();
    } else if (isRevealed && isOnScreen && isHovered) {
      cancelRevert();
    }
  }, [isRevealed, isOnScreen, isHovered, scheduleRevert, cancelRevert]);

  // Smooth slide transition + scroll compensation so current viewport section never shifts
  useLayoutEffect(() => {
    if (prevRevealedRef.current === isRevealed) return;
    prevRevealedRef.current = isRevealed;

    const stageEl = stageRef.current;
    const cardEl = cardRef.current;
    const targetLayer = isRevealed ? contentLayerRef.current : memeLayerRef.current;
    const oldLayer = isRevealed ? memeLayerRef.current : contentLayerRef.current;

    if (!stageEl || !cardEl || !targetLayer || !oldLayer) return;

    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }

    const fromHeight =
      currentAnimatedHeightRef.current ??
      oldLayer.getBoundingClientRect().height ??
      stageEl.getBoundingClientRect().height;
    const toHeight = targetLayer.getBoundingClientRect().height;

    if (Math.abs(toHeight - fromHeight) < 1) {
      stageEl.style.height = '';
      currentAnimatedHeightRef.current = null;
      return;
    }

    let prevFrameHeight = fromHeight;
    stageEl.style.height = `${fromHeight}px`;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / SLIDE_DURATION_MS);
      const eased = easeOutCubic(progress);
      const nextHeight = fromHeight + (toHeight - fromHeight) * eased;
      const delta = nextHeight - prevFrameHeight;
      prevFrameHeight = nextHeight;
      currentAnimatedHeightRef.current = nextHeight;

      // Compensate scroll synchronously when this card sits above the active viewport
      const cardRect = cardEl.getBoundingClientRect();
      if (cardRect.top < 110 && Math.abs(delta) > 0.05) {
        programmaticScrollGuard = true;
        window.scrollBy({ top: delta, left: 0, behavior: 'instant' });
        requestAnimationFrame(() => {
          programmaticScrollGuard = false;
        });
      }

      stageEl.style.height = `${nextHeight}px`;

      if (progress < 1) {
        animFrameRef.current = requestAnimationFrame(step);
      } else {
        stageEl.style.height = '';
        currentAnimatedHeightRef.current = null;
        animFrameRef.current = null;
      }
    };

    animFrameRef.current = requestAnimationFrame(step);
  }, [isRevealed]);

  const handleContainerMouseEnter = (e) => {
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    if (isRevealed) {
      cancelRevert();
    }
  };

  const handleContainerMouseMove = (e) => {
    const prev = lastPointerRef.current;
    const current = { x: e.clientX, y: e.clientY };
    lastPointerRef.current = current;

    if (isHovered) {
      cancelRevert();
      return;
    }

    // Ignore synthetic mousemove fired during or right after user scroll without real pointer motion
    if (Date.now() - lastUserScrollTimestamp < 140) return;
    if (!prev) return;

    const movedDistance = Math.hypot(current.x - prev.x, current.y - prev.y);
    if (movedDistance >= 3) {
      cancelRevert();
      setIsHovered(true);
    }
  };

  const handleContainerMouseLeave = () => {
    lastPointerRef.current = null;
    if (isRevealed) {
      scheduleRevert();
    }
  };

  const pastelBg = PASTEL_BY_VARIANT[variant] || 'pastel-surface-1';

  return (
    <section id={id} className="py-6 sm:py-9 relative">
      <div className="fluid-shell">
        <div
          ref={cardRef}
          onMouseEnter={handleContainerMouseEnter}
          onMouseMove={handleContainerMouseMove}
          onMouseLeave={handleContainerMouseLeave}
          className={`rounded-3xl border-[1.5px] border-[var(--border-subtle)] p-5 sm:p-7 lg:p-9 transition-colors duration-500 shadow-sm ${
            isRevealed ? 'bg-[var(--bg-elevated)]' : `${pastelBg}`
          }`}
        >
          {/* Clean Section Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-[var(--border-subtle)]">
            <div className="flex items-center gap-3">
              <SectionMotionArt variant={variant} compact />
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--accent-1)] font-semibold">
                  {indexLabel}
                </p>
                <h2 className="font-display text-xl sm:text-3xl font-bold tracking-tight">
                  {title}
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-[var(--text-muted)]">{subtitle}</span>
              {touchUnlocked && !isHovered && (
                <button
                  type="button"
                  onClick={() => setTouchUnlocked(false)}
                  className="lg:hidden rounded-lg px-2.5 py-1 text-[11px] font-mono bg-[var(--ink-dark)] text-[var(--ink-on-dark)]"
                >
                  Back to Meme
                </button>
              )}
            </div>
          </div>

          {/* Smooth Sliding & Crossfading Stage */}
          <div ref={stageRef} className="relative overflow-hidden">
            {/* Meme / GIF Layer */}
            <div
              ref={memeLayerRef}
              onClick={() => {
                if (!isRevealed) {
                  cancelRevert();
                  setTouchUnlocked(true);
                }
              }}
              className={`transition-all duration-500 ease-out ${
                !isRevealed
                  ? 'relative opacity-100 translate-y-0 cursor-pointer py-5 sm:py-8 flex flex-col items-center justify-center text-center gap-5'
                  : 'absolute inset-x-0 top-0 opacity-0 -translate-y-3 pointer-events-none py-5 sm:py-8 flex flex-col items-center justify-center text-center gap-5'
              }`}
              aria-hidden={isRevealed}
            >
              <SectionMotionArt variant={variant} />

              <span className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-mono font-semibold bg-[var(--ink-dark)] text-[var(--ink-on-dark)] shadow-sm">
                <MousePointerClick className="h-3.5 w-3.5 text-[var(--icon-accent)]" />
                <span>Move mouse inside this card to reveal {title}</span>
              </span>
            </div>

            {/* Interactive Content Layer */}
            <div
              ref={contentLayerRef}
              className={`transition-all duration-500 ease-out ${
                isRevealed
                  ? 'relative opacity-100 translate-y-0'
                  : 'absolute inset-x-0 top-0 opacity-0 translate-y-3 pointer-events-none'
              }`}
              aria-hidden={!isRevealed}
            >
              {children}
              {variant === 'skills' && (
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4 pastel-surface-4 border border-[var(--border-subtle)]">
                  <div className="flex items-center gap-3">
                    <img
                      src="/images/landing-code.gif"
                      alt="SK technical workflow animation"
                      className="h-14 w-24 rounded-xl object-cover border border-[var(--border-strong)] shrink-0"
                    />
                    <div>
                      <p className="text-xs font-mono font-bold text-[var(--text-primary)]">
                        SK Technical Tools &amp; Stack
                      </p>
                      <p className="text-xs text-[var(--text-muted)]">
                        Click any skill card above to filter matching projects immediately.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
