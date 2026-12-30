import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

export default function HeroSection() {
  const [scrollP, setScrollP] = useState(0);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const vh = window.innerHeight || 800;
        setScrollP(Math.min(Math.max(window.scrollY / vh, 0), 1));
        ticking = false;
      });
    };

    const onMouseMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setMouse({ x: nx, y: ny });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  // Subtle global tilt capped at ±6deg for 3D shattered-glass parallax
  const stageRx = -mouse.y * 5.2;
  const stageRy = mouse.x * 5.6;

  // Individual shard transforms: distinct Z depths (20px / 50px / 35px) + opposite X/Y + diagonal scroll split
  const leftTransform = `translate3d(${mouse.x * -10 - scrollP * 44}px, ${mouse.y * -6 - scrollP * 26}px, 20px)`;
  const centerTransform = `translate3d(${mouse.x * 4}px, ${mouse.y * 3 - scrollP * 48}px, 50px)`;
  const rightTransform = `translate3d(${6 + mouse.x * 12 + scrollP * 46}px, ${-4 + mouse.y * 8 + scrollP * 18}px, 35px)`;

  const seamsTransform = `translate3d(${mouse.x * 6}px, ${mouse.y * 4 - scrollP * 16}px, 52px)`;
  const heroFade = Math.max(0, 1 - scrollP * 1.18);

  return (
    <section
      id="top"
      className="relative z-10 flex min-h-screen items-center px-4 pt-20 pb-10 sm:px-8 lg:pt-24 lg:pb-12"
    >
      {/* Main Hero Canvas */}
      <div
        style={{ opacity: heroFade }}
        className="relative mx-auto w-full max-w-7xl overflow-hidden rounded-[2rem] border border-white/[0.11] bg-[#0b0a0e]/92 shadow-[0_28px_90px_rgba(0,0,0,0.95)] min-h-[78vh] grid grid-cols-1 lg:grid-cols-12 items-stretch"
      >
        {/* Subtle dark diagonal ambient accent strictly behind text/portrait */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#120b10] via-[#09070a] to-[#1a070d]/85"
        />

        {/* Left Column — Content (zero blur over portrait!) */}
        <div
          style={{
            transform: `translate3d(${mouse.x * -5 - scrollP * 34}px, ${-scrollP * 40}px, 0)`,
          }}
          className="relative z-20 flex flex-col justify-center px-7 py-12 sm:px-12 lg:col-span-6 lg:py-16 lg:pr-4 will-change-transform transition-transform duration-150 ease-out"
        >
          <p className="font-mono-tech text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-[#ff3b5c]">
            {PROFILE.eyebrow}
          </p>

          <h1 className="mt-4 font-display text-5xl sm:text-6xl xl:text-[4.65rem] font-bold uppercase leading-[0.97] tracking-tight text-white">
            {PROFILE.fullName.split(' ').slice(0, 2).join(' ')}
            <span className="block">{PROFILE.fullName.split(' ').slice(2).join(' ')}</span>
          </h1>

          <p className="mt-5 font-display text-sm sm:text-base font-semibold uppercase tracking-[0.14em] text-zinc-100">
            {PROFILE.roleLine}
          </p>

          <p className="mt-4 max-w-lg text-sm sm:text-[15px] leading-relaxed text-zinc-300/90">
            {PROFILE.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="btn-shimmer inline-flex items-center justify-center rounded-full border border-[#ff1e42]/70 bg-gradient-to-r from-[#be123c] to-[#e11d48] hover:from-[#e11d48] hover:to-[#ff1e42] px-6 py-3 text-[11px] font-bold uppercase tracking-[0.18em] text-white shadow-[0_0_26px_rgba(225,29,72,0.5)] hover:shadow-[0_0_36px_rgba(255,30,66,0.78)] transition-all hover:-translate-y-0.5"
            >
              Explore My Work
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-white/25 bg-black/30 hover:border-[#ff1e42]/75 hover:bg-[#e11d48]/14 px-6 py-3 text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-100 transition-all hover:-translate-y-0.5"
            >
              Get In Touch
            </a>
          </div>
        </div>

        {/* Right Column — EXACT 3D Shattered-Glass Sliced Portrait Stage */}
        <div className="hero-shatter-stage relative z-10 flex items-center justify-center px-5 py-8 sm:px-10 lg:col-span-6 lg:py-10">
          {/* Crimson aura strictly BEHIND the portrait shards */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[380px] w-[380px] rounded-full bg-[#ff1e42]/30 blur-[96px] animate-pulse-aura"
          />

          {/* 3D Tilting Shattered Portrait Container */}
          <div
            style={{
              transform: `rotateX(${stageRx}deg) rotateY(${stageRy}deg)`,
              transformStyle: 'preserve-3d',
            }}
            className="relative w-full max-w-[440px] aspect-[3/4] transition-transform duration-150 ease-out"
          >
            {/* SHARD 1: Left Diagonal Slice (Z = 20px) with slate-crimson tint on outer edge only */}
            <div
              style={{ transform: leftTransform }}
              className="shard-left pointer-events-none absolute inset-0 overflow-hidden rounded-2xl transition-transform duration-150 ease-out"
            >
              <img
                src={PROFILE.portraitSrc}
                alt=""
                aria-hidden="true"
                className="portrait-sharp h-full w-full"
              />
              {/* Dark slate-crimson outer edge tint */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0f172a]/55 via-[#e11d48]/15 to-transparent"
              />
            </div>

            {/* SHARD 2: Center Main Diagonal Pane (Z = 50px) — RAZOR-SHARP UNBLURRED FACE! */}
            <div
              style={{ transform: centerTransform }}
              className="shard-center absolute inset-0 overflow-hidden rounded-2xl shadow-[0_24px_60px_rgba(0,0,0,0.85)] transition-transform duration-150 ease-out"
            >
              <img
                src={PROFILE.portraitSrc}
                alt={PROFILE.displayName}
                className="portrait-sharp h-full w-full"
              />
              {/* Subtle edge fade at very bottom only — ZERO blur or tint on face */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#070709]/85 to-transparent"
              />
            </div>

            {/* SHARD 3: Right Diagonal Slice (Z = 35px) — Cracked-mirror offset + crimson rim glow */}
            <div
              style={{ transform: rightTransform }}
              className="shard-right pointer-events-none absolute inset-0 overflow-hidden rounded-2xl transition-transform duration-150 ease-out"
            >
              <img
                src={PROFILE.portraitSrc}
                alt=""
                aria-hidden="true"
                className="portrait-sharp h-full w-full"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#ff1e42]/28 via-transparent to-transparent"
              />
            </div>

            {/* Thin Glowing White-to-Crimson Diagonal Seam Lines along both cut edges */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              style={{ transform: seamsTransform }}
              className="pointer-events-none absolute inset-0 h-full w-full animate-seam-glow transition-transform duration-150 ease-out"
            >
              <defs>
                <linearGradient id="crackSeamGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                  <stop offset="48%" stopColor="#ff3b5c" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#e11d48" stopOpacity="0.55" />
                </linearGradient>
                <filter id="seamBlur" x="-20%" y="-10%" width="140%" height="120%">
                  <feGaussianBlur stdDeviation="0.45" result="glow" />
                  <feMerge>
                    <feMergeNode in="glow" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Left cut seam: (34%, 0%) -> (6%, 100%) */}
              <line
                x1="34"
                y1="0"
                x2="6"
                y2="100"
                stroke="#ff1e42"
                strokeOpacity="0.55"
                strokeWidth="0.9"
                filter="url(#seamBlur)"
              />
              <line
                x1="34"
                y1="0"
                x2="6"
                y2="100"
                stroke="url(#crackSeamGrad)"
                strokeWidth="0.32"
              />

              {/* Right cut seam: (88%, 0%) -> (60%, 100%) */}
              <line
                x1="88"
                y1="0"
                x2="60"
                y2="100"
                stroke="#ff1e42"
                strokeOpacity="0.6"
                strokeWidth="0.9"
                filter="url(#seamBlur)"
              />
              <line
                x1="88"
                y1="0"
                x2="60"
                y2="100"
                stroke="url(#crackSeamGrad)"
                strokeWidth="0.32"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
