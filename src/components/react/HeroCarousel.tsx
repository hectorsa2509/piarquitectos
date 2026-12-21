import { useCallback, useEffect, useRef, useState } from 'react';

export interface Slide {
  slug: string;
  href: string;
  title: string;
  meta: string;
  image: { src: string; srcset?: string; width: number; height: number; alt: string };
}

interface Props {
  slides: Slide[];
  interval?: number; // ms
  labels?: { region: string; of: string; prev: string; next: string; pause: string; play: string };
}

const DEFAULT_LABELS = { region: 'Proyectos destacados', of: 'de', prev: 'Proyecto anterior', next: 'Proyecto siguiente', pause: 'Pausar', play: 'Reproducir' };

// Carrete minimalista: fundido lento entre proyectos, avance automático,
// pausa al pasar el ratón / al enfocar / si la pestaña no está visible,
// teclado (← →) y swipe táctil. Respeta prefers-reduced-motion.
export default function HeroCarousel({ slides, interval = 5000, labels = DEFAULT_LABELS }: Props) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false); // pausa temporal (hover/foco/pestaña oculta)
  const [stopped, setStopped] = useState(false); // pausa elegida por el usuario
  const [announce, setAnnounce] = useState(false); // solo anunciar cambios hechos por el usuario
  const [reduced, setReduced] = useState(false);
  const touchX = useRef<number | null>(null);
  const total = slides.length;

  const go = useCallback((i: number) => setIndex(((i % total) + total) % total), [total]);
  const goUser = (i: number) => {
    setAnnounce(true);
    go(i);
  };

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onVis = () => setPaused(document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  useEffect(() => {
    if (paused || stopped || reduced || total < 2) return;
    const id = window.setTimeout(() => {
      setAnnounce(false);
      go(index + 1);
    }, interval);
    return () => window.clearTimeout(id);
  }, [index, paused, stopped, reduced, total, interval, go]);
  const running = !paused && !stopped && !reduced;

  const current = slides[index];
  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <section
      className="carousel"
      aria-roledescription="carrusel"
      aria-label={labels.region}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') goUser(index + 1);
        if (e.key === 'ArrowLeft') goUser(index - 1);
      }}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 40) goUser(index + (dx < 0 ? 1 : -1));
        touchX.current = null;
      }}
    >
      <div className="carousel__stage">
        {slides.map((s, i) => (
          <a
            key={s.slug}
            href={s.href}
            className={`carousel__slide${i === index ? ' is-active' : ''}`}
            aria-hidden={i !== index}
            tabIndex={i === index ? 0 : -1}
            role="group"
            aria-roledescription="diapositiva"
            aria-label={`${i + 1} ${labels.of} ${total}: ${s.title}`}
          >
            <img
              src={s.image.src}
              srcSet={s.image.srcset}
              sizes="100vw"
              width={s.image.width}
              height={s.image.height}
              alt={s.image.alt}
              loading={i === 0 ? 'eager' : 'lazy'}
              fetchPriority={i === 0 ? 'high' : 'auto'}
              decoding="async"
            />
          </a>
        ))}
      </div>

      <div className="carousel__bar">
        <div className="carousel__caption" aria-live={announce ? 'polite' : 'off'} aria-atomic="true">
          <span className="carousel__count">
            {pad(index + 1)} <span>/ {pad(total)}</span>
          </span>
          <a href={current.href} className="carousel__title">
            {current.title}
          </a>
          <span className="carousel__meta">{current.meta}</span>
        </div>

        <div className="carousel__controls">
          <div className="carousel__progress" aria-hidden="true">
            {slides.map((s, i) => (
              <button
                key={s.slug}
                type="button"
                tabIndex={-1}
                className={`carousel__tick${i === index ? ' is-active' : ''}${i < index ? ' is-done' : ''}`}
                style={{ ['--dur' as string]: `${interval}ms`, ['--play' as string]: running ? 'running' : 'paused' }}
                onClick={() => goUser(i)}
              >
                <span />
              </button>
            ))}
          </div>
          {!reduced && (
            <button
              type="button"
              className="carousel__arrow carousel__toggle"
              onClick={() => setStopped((v) => !v)}
              aria-label={stopped ? labels.play : labels.pause}
              aria-pressed={stopped}
            >
              {stopped ? '▶' : '❚❚'}
            </button>
          )}
          <button type="button" className="carousel__arrow" onClick={() => goUser(index - 1)} aria-label={labels.prev}>
            ←
          </button>
          <button type="button" className="carousel__arrow" onClick={() => goUser(index + 1)} aria-label={labels.next}>
            →
          </button>
        </div>
      </div>
    </section>
  );
}
