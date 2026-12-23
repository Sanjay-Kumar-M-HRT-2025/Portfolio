import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { MOODS } from '../data/siteContent';

const MOOD_INTERVAL = 2000;

export default function HeroSection({ mood, onMoodChange, onOpenResume }) {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(true);
  const [playing, setPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  // The outgoing colour stays underneath while the new one spreads over it.
  const previousFlood = useRef(mood.flood);
  const underneath = previousFlood.current;

  useEffect(() => {
    previousFlood.current = mood.flood;
  }, [mood]);

  // Hold the colour still once the visitor scrolls down to read.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.35,
    });
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !inView) return undefined;

    // From the opening pose (index -1) this starts at the first mood, then loops through all nine.
    const next = MOODS[(MOODS.findIndex((item) => item.id === mood.id) + 1) % MOODS.length];
    const image = new Image();
    image.src = next.src;
    const loaded = image.decode().catch(() => {});

    let cancelled = false;
    const timer = setTimeout(async () => {
      await loaded;
      if (!cancelled) onMoodChange(next);
    }, MOOD_INTERVAL);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [mood, playing, inView, onMoodChange]);

  return (
    <section ref={sectionRef} id="hero" className="hero" style={{ backgroundColor: underneath }}>
      <div key={mood.id} className="hero-flood" aria-hidden="true" />

      <div className="hero-stage">
        <h1 className="hero-name">
          <span className="hero-first">Sanjay</span> <span className="hero-last">Kumar</span>
        </h1>

        <div className="hero-figure">
          <img
            key={mood.id}
            src={mood.src}
            alt={
              mood.meaning
                ? `Sanjay in a black suit, acting out ${mood.meaning}`
                : 'Sanjay in a black suit and sunglasses'
            }
            draggable={false}
          />
        </div>

        <div className="hero-intro">
          <div className="actions">
            <a href="#contact" className="btn btn-solid">
              Hire me
            </a>
            <button type="button" className="btn btn-line" onClick={() => onOpenResume()}>
              Get résumé
            </button>
          </div>
        </div>

        <div className="reel">
          <button
            type="button"
            className="icon-btn"
            onClick={() => setPlaying((value) => !value)}
            aria-label={playing ? 'Pause the changing poses' : 'Play the changing poses'}
          >
            {playing ? <Pause /> : <Play />}
          </button>
          <div className="reel-frames">
            {MOODS.map((item, index) => {
              const active = item.id === mood.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  style={{ animationDelay: `${index * 90}ms` }}
                  aria-label={`Show the ${item.meaning} pose`}
                  aria-pressed={active}
                  onClick={() => onMoodChange(item)}
                >
                  <img src={`/images/faces/${item.id}.webp`} alt="" draggable={false} />
                  {active && playing && inView && (
                    <span className="reel-bar" style={{ '--reel-time': `${MOOD_INTERVAL}ms` }} />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
