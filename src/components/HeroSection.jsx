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

  // Scroll-linked shatter/split parallax (matches video t=09s -> t=10s!)
  const leftTx = -scrollP * 42 + mouse.x * -6;
  const leftTy = -scrollP * 58 + mouse.y * -4;
  const rightTx = scrollP * 48 + mouse.x * 8;
  const rightTy = -scrollP * 38 + mouse.y * 5;
  const midShardTx = scrollP * -18 + mouse.x * -14;
  const midShardRot = scrollP * -6;
  const heroFade = Math.max(0, 1 - scrollP * 1.15);

  return (
    <section
      id="top"
      className="relative z-10 flex min-h-screen items-center px-4 pt-20 pb-10 sm:px-8 lg:pt-24 lg:pb-12"
    >
      {/* Framed hero container with 3 diagonal glass shards (exact look of t=02s - t=09s!) */}
      <div
        style={{
          opacity: heroFade,
          transform: `scale(${1 - scrollP * 0.04}) translateY(${-scrollP * 24}px)`,
        }}
        className="relative mx-auto w-full max-w-7xl overflow-hidden rounded-[2rem] border border-white/[0.11] bg-[#0b0a0e]/88 shadow-[0_28px_90px_rgba(0,0,0,0.94)] min-h-[78vh] grid grid-cols-1 lg:grid-cols-12 items-stretch will-change-transform transition-transform duration-75 ease-out"
      >
        {/* Background Shard 1 (Left Dark Slate-Crimson Panel) */}
        <div
          aria-hidden="true"
          style={{
            transform: `translate3d(${mouse.x * -6 - scrollP * 22}px, ${mouse.y * -4}px, 0)`,
          }}
          className="hero-shard-left pointer-events-none absolute inset-0 hidden bg-gradient-to-br from-[#161b1f]/90 via-[#150b10]/94 to-[#0a080c] lg:block transition-transform duration-150 ease-out"
        />

        {/* Background Shard 2 (Center Subtle Reflective Emerald/Teal-Dark Shard from video t=02s!) */}
        <div
          aria-hidden="true"
          style={{
            transform: `translate3d(${midShardTx}px, ${mouse.y * 6}px, 0) rotate(${midShardRot}deg)`,
          }}
          className="hero-shard-center pointer-events-none absolute inset-0 hidden bg-gradient-to-b from-[#25453d]/58 via-[#12201f]/65 to-[#1a0a10]/90 lg:block transition-transform duration-150 ease-out"
        />

        {/* Background Shard 3 (Right Crimson-Smoke Zone) */}
        <div
          aria-hidden="true"
          style={{
            transform: `translate3d(${scrollP * 26 + mouse.x * 8}px, 0, 0)`,
          }}
          className="hero-shard-right pointer-events-none absolute inset-0 hidden bg-gradient-to-br from-[#2d0710]/85 via-[#18060c]/92 to-[#090609] lg:block transition-transform duration-150 ease-out"
        />

        {/* Glowing Diagonal Seam Lines separating the 3 glass shards */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 hidden h-full w-full lg:block animate-seam-glow"
        >
          {/* Left seam */}
          <line x1="54" y1="0" x2="38" y2="100" stroke="rgba(255,255,255,0.22)" strokeWidth="0.18" />
          {/* Right blazing crimson seam right beside portrait */}
          <line x1="72" y1="0" x2="44" y2="100" stroke="#ff1e42" strokeOpacity="0.65" strokeWidth="0.32" />
          <line x1="72" y1="0" x2="44" y2="100" stroke="#ff6b81" strokeOpacity="0.4" strokeWidth="0.12" />
        </svg>

        {/* Left Column — Content with scroll split */}
        <div
          style={{
            transform: `translate3d(${leftTx}px, ${leftTy}px, 0)`,
          }}
          className="relative z-20 flex flex-col justify-center px-7 py-12 sm:px-12 lg:col-span-6 lg:py-16 lg:pr-4 will-change-transform transition-transform duration-100 ease-out"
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

          <p className="mt-4 max-w-lg text-sm sm:text-[15px] leading-relaxed text-zinc-300/85">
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

        {/* Right Column — Crimson-Smoky Portrait with scroll split */}
        <div
          style={{
            transform: `translate3d(${rightTx}px, ${rightTy}px, 0) scale(${1 + scrollP * 0.05})`,
          }}
          className="relative z-10 flex items-end justify-center overflow-hidden lg:col-span-6 min-h-[400px] sm:min-h-[460px] lg:min-h-full will-change-transform transition-transform duration-100 ease-out"
        >
          {/* Red glowing aura pulsing behind portrait */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[14%] left-1/2 -translate-x-1/2 h-[390px] w-[390px] rounded-full bg-[#ff1e42]/32 blur-[96px] animate-pulse-aura"
          />

          <img
            src={PROFILE.portraitSrc}
            alt={PROFILE.displayName}
            className="relative z-10 h-full w-full max-w-[540px] object-cover object-top lg:object-contain lg:object-bottom"
          />

          {/* Soft bottom & side gradient melt */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0b0a0e] via-[#0b0a0e]/40 to-transparent z-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-24 bg-gradient-to-r from-[#0b0a0e]/85 to-transparent lg:block z-20"
          />
        </div>
      </div>
    </section>
  );
}
