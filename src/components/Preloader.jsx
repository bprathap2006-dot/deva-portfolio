import { useEffect, useState } from 'react';

export default function Preloader({ onComplete }) {
  const [count, setCount] = useState(0);
  const [glitching, setGlitching] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onComplete?.();
      return;
    }

    const start = performance.now();
    const duration = 1480;
    let raf;

    const tick = (now) => {
      const ratio = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - ratio, 2.7);
      setCount(Math.round(eased * 100));

      if (ratio < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setGlitching(true);
        setTimeout(() => {
          // Cross-dissolve background away first so headline floats over emerging Hero (h_04!)
          setExiting(true);
          setTimeout(() => onComplete?.(), 860);
        }, 280);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  const skip = () => {
    setExiting(true);
    setTimeout(() => onComplete?.(), 260);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col justify-between bg-[#0b0b0e] p-7 sm:p-12 ${
        exiting ? 'preloader-cross-exit' : ''
      }`}
      role="status"
      aria-label="Loading portfolio"
    >
      {/* Top-left huge rolling numeric counter (h_01 -> h_03) */}
      <div className="preloader-chrome flex items-start justify-between">
        <div className="overflow-hidden h-[5.2rem] sm:h-[6.5rem]">
          <span
            key={count === 100 ? 'final' : Math.floor(count / 4)}
            className="inline-block font-display text-6xl sm:text-8xl font-bold tracking-tight text-white tabular-nums leading-none"
          >
            {String(count).padStart(2, '0')}
          </span>
        </div>

        <button
          type="button"
          onClick={skip}
          className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-zinc-400 hover:text-white border border-white/15 hover:border-[#e11d48]/60 px-3.5 py-1.5 rounded-full transition-colors cursor-pointer"
        >
          Skip
        </button>
      </div>

      {/* Centered headline that cross-dissolves directly over the emerging Hero (h_04!) */}
      <div className="mx-auto max-w-4xl text-center">
        <h2
          className={`preloader-headline font-display text-2xl sm:text-4xl md:text-5xl font-bold uppercase tracking-[0.06em] leading-snug text-white ${
            glitching ? 'preloader-glitch' : ''
          }`}
        >
          THE{' '}
          <span className="text-[#ff1e42] crimson-glow-text">DEVELOPER</span>{' '}
          WHO TURNS{' '}
          <span className="text-[#ff1e42] crimson-glow-text">IDEAS</span>{' '}
          <br className="hidden sm:block" />
          INTO{' '}
          <span className="text-[#ff1e42] crimson-glow-text">SOFTWARE</span>
        </h2>
      </div>

      <div className="preloader-chrome mx-auto w-full max-w-xs">
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full bg-gradient-to-r from-[#9f1239] via-[#e11d48] to-[#ff1e42] shadow-[0_0_12px_rgba(255,30,66,0.9)] transition-[width] duration-75"
            style={{ width: `${count}%` }}
          />
        </div>
      </div>
    </div>
  );
}
