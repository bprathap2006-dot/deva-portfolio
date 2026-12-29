import { useEffect, useState } from 'react';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onComplete?.();
      return;
    }

    const start = performance.now();
    const duration = 1550; // Crisp & fast like the reference video intro
    let raf;

    const tick = (now) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      // Smooth cubic ease-out counter
      const eased = 1 - Math.pow(1 - ratio, 2.8);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setExiting(true);
          setTimeout(() => onComplete?.(), 550);
        }, 180);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  const handleSkip = () => {
    setExiting(true);
    setTimeout(() => onComplete?.(), 260);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col justify-between bg-[#070709] p-8 sm:p-12 transition-opacity duration-500 ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      role="status"
      aria-label="Loading portfolio"
    >
      {/* Top-left large percentage counter (inspired by reference video) */}
      <div className="flex items-start justify-between">
        <div className="font-display text-6xl sm:text-8xl font-bold tracking-tighter text-white tabular-nums">
          {String(progress).padStart(2, '0')}
          <span className="text-2xl sm:text-3xl text-[#ff1e42] ml-1">%</span>
        </div>
        <button
          type="button"
          onClick={handleSkip}
          className="font-mono-tech text-xs uppercase tracking-[0.22em] text-zinc-400 hover:text-white border border-white/10 hover:border-[#e11d48]/50 px-3.5 py-2 rounded-full transition-colors cursor-pointer"
        >
          Skip Intro
        </button>
      </div>

      {/* Centered statement with crimson highlights */}
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="font-display text-2xl sm:text-4xl md:text-5xl font-bold uppercase tracking-[0.06em] leading-snug text-white">
          The{' '}
          <span className="text-[#ff1e42] crimson-glow-text">Developer</span>{' '}
          Who Turns{' '}
          <span className="text-[#ff1e42] crimson-glow-text">Ideas</span>{' '}
          Into{' '}
          <span className="text-[#ff1e42] crimson-glow-text">Software</span>
        </h2>
        <p className="mt-4 font-mono-tech text-xs uppercase tracking-[0.3em] text-zinc-500">
          Deva Ganesh V • Portfolio
        </p>
      </div>

      {/* Subtle bottom loading progress bar */}
      <div className="w-full max-w-md mx-auto">
        <div className="h-[2px] w-full bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#9f1239] via-[#e11d48] to-[#ff1e42] shadow-[0_0_16px_rgba(255,30,66,0.9)] transition-[width] duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
