import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent } from 'react';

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

type Phase = 'idle' | 'drag' | 'snap' | 'instant';
const SNAP_MS = 340;

// Carrete minimalista:
// - avance automático con fundido lento; pausa con el ratón encima, con foco o con la pestaña oculta
// - arrastre con el dedo o el ratón: la foto sigue al gesto y la siguiente asoma por el lado
// - teclado (← →), botón de pausa (WCAG 2.2.2) y respeto a prefers-reduced-motion
export default function HeroCarousel({ slides, interval = 5000, labels = DEFAULT_LABELS }: Props) {
  const total = slides.length;
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [announce, setAnnounce] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [phase, setPhase] = useState<Phase>('idle');
  const [dx, setDx] = useState(0);

  const stageRef = useRef<HTMLDivElement>(null);
  const gesture = useRef<{ x: number; y: number; t: number; axis: 'x' | 'y' | null; id: number } | null>(null);
  const suppressClick = useRef(false);
  const timers = useRef<number[]>([]);

  const wrap = useCallback((i: number) => ((i % total) + total) % total, [total]);
  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const onVis = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      document.removeEventListener('visibilitychange', onVis);
      timers.current.forEach(clearTimeout);
    };
  }, []);

  const running = !hovered && !hidden && !stopped && !reduced && phase === 'idle';

  useEffect(() => {
    if (!running || total < 2) return;
    const id = window.setTimeout(() => {
      setAnnounce(false);
      setIndex((i) => wrap(i + 1));
    }, interval);
    return () => window.clearTimeout(id);
  }, [index, running, total, interval, wrap]);

  const goUser = (i: number) => {
    setAnnounce(true);
    setIndex(wrap(i));
  };

  // ---------- Arrastre ----------
  const width = () => stageRef.current?.clientWidth ?? 1;

  const onPointerDown = (e: RPointerEvent<HTMLDivElement>) => {
    if (total < 2 || phase === 'snap') return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    gesture.current = { x: e.clientX, y: e.clientY, t: performance.now(), axis: null, id: e.pointerId };
  };

  const onPointerMove = (e: RPointerEvent<HTMLDivElement>) => {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    const mx = e.clientX - g.x;
    const my = e.clientY - g.y;
    if (g.axis === null) {
      if (Math.abs(mx) < 8 && Math.abs(my) < 8) return;
      g.axis = Math.abs(mx) > Math.abs(my) ? 'x' : 'y';
      if (g.axis === 'x') {
        try {
          stageRef.current?.setPointerCapture(e.pointerId);
        } catch {
          /* algunos navegadores no permiten capturar; el arrastre sigue funcionando */
        }
        setPhase('drag');
      }
    }
    if (g.axis === 'x') setDx(mx);
  };

  const endGesture = (e: RPointerEvent<HTMLDivElement>) => {
    const g = gesture.current;
    gesture.current = null;
    if (!g || g.axis !== 'x') return;
    suppressClick.current = true;
    const mx = e.clientX - g.x;
    const velocity = Math.abs(mx) / Math.max(1, performance.now() - g.t); // px/ms
    const w = width();
    const commit = Math.abs(mx) > w * 0.18 || (velocity > 0.45 && Math.abs(mx) > 24);
    setPhase('snap');
    if (!commit) {
      setDx(0);
      later(() => setPhase('idle'), SNAP_MS);
      return;
    }
    const dir = mx < 0 ? 1 : -1;
    setDx(dir === 1 ? -w : w);
    later(() => {
      setPhase('instant'); // cambia de foto sin fundido ni salto visual
      setAnnounce(true);
      setIndex((i) => wrap(i + dir));
      setDx(0);
      requestAnimationFrame(() => requestAnimationFrame(() => setPhase('idle')));
    }, SNAP_MS);
  };

  const moving = phase === 'drag' || phase === 'snap';
  const neighbor = dx < 0 ? wrap(index + 1) : wrap(index - 1);

  const slideStyle = (i: number): CSSProperties | undefined => {
    if (!moving) return undefined;
    if (i === index) return { transform: `translate3d(${dx}px,0,0)`, zIndex: 2 };
    if (i === neighbor && dx !== 0) return { transform: `translate3d(calc(${dx < 0 ? 100 : -100}% + ${dx}px),0,0)`, zIndex: 2 };
    return undefined;
  };
  const slideClass = (i: number) => {
    const c = ['carousel__slide'];
    if (i === index) c.push('is-active');
    if (moving && (i === index || (i === neighbor && dx !== 0))) c.push('is-moving');
    if (phase === 'snap') c.push('is-snapping');
    return c.join(' ');
  };

  const current = slides[index];
  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <section
      className="carousel"
      aria-roledescription="carrusel"
      aria-label={labels.region}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') goUser(index + 1);
        if (e.key === 'ArrowLeft') goUser(index - 1);
      }}
    >
      <div
        ref={stageRef}
        className={`carousel__stage${phase === 'drag' ? ' is-dragging' : ''}${phase === 'instant' ? ' is-instant' : ''}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endGesture}
        onPointerCancel={endGesture}
        onClickCapture={(e) => {
          if (suppressClick.current) {
            e.preventDefault();
            e.stopPropagation();
            suppressClick.current = false;
          }
        }}
      >
        {slides.map((s, i) => (
          <a
            key={s.slug}
            href={s.href}
            className={slideClass(i)}
            style={slideStyle(i)}
            aria-hidden={i !== index}
            tabIndex={i === index ? 0 : -1}
            role="group"
            aria-roledescription="diapositiva"
            aria-label={`${i + 1} ${labels.of} ${total}: ${s.title}`}
            draggable={false}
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
              draggable={false}
            />
          </a>
        ))}
      </div>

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
    </section>
  );
}
