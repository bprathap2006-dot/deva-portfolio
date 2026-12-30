import { PROFILE } from '../data/portfolioData';

export default function HeroSection() {
  return (
    <section
      id="top"
      className="relative z-10 flex min-h-screen items-center px-4 pt-20 pb-10 sm:px-8 lg:pt-24 lg:pb-12"
    >
      {/* Main framed dark glass hero canvas matching video frame_02 & frame_03 */}
      <div className="relative mx-auto w-full max-w-7xl overflow-hidden rounded-[2rem] border border-white/[0.09] bg-[#0b0a0e]/85 shadow-[0_28px_90px_rgba(0,0,0,0.92)] min-h-[78vh] grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Diagonal red-glow geometric panel divider behind portrait (signature element from video!) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[56%] lg:block"
        >
          {/* Ambient crimson smoke wash */}
          <div className="hero-slash-panel absolute inset-0 bg-gradient-to-br from-[#2a0810]/70 via-[#0e070b]/95 to-[#090609]" />
          {/* Glowing red slash edge line */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
          >
            <line
              x1="16"
              y1="0"
              x2="0"
              y2="100"
              stroke="#ff1e42"
              strokeOpacity="0.45"
              strokeWidth="0.45"
            />
          </svg>
        </div>

        {/* Left Column — Text Content */}
        <div className="relative z-20 flex flex-col justify-center px-7 py-12 sm:px-12 lg:col-span-6 lg:py-16 lg:pr-4">
          <p className="font-mono-tech text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-[#ff3b5c]">
            {PROFILE.eyebrow}
          </p>

          <h1 className="mt-4 font-display text-5xl sm:text-6xl xl:text-[4.6rem] font-bold uppercase leading-[0.98] tracking-tight text-white">
            {PROFILE.fullName.split(' ').slice(0, 2).join(' ')}
            <span className="block">{PROFILE.fullName.split(' ').slice(2).join(' ')}</span>
          </h1>

          <p className="mt-5 font-display text-sm sm:text-base font-semibold uppercase tracking-[0.14em] text-zinc-100">
            {PROFILE.roleLine}
          </p>

          <p className="mt-4 max-w-lg text-sm sm:text-[15px] leading-relaxed text-zinc-400">
            {PROFILE.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="btn-shimmer inline-flex items-center justify-center rounded-full border border-[#ff1e42]/65 bg-gradient-to-r from-[#be123c] to-[#e11d48] hover:from-[#e11d48] hover:to-[#ff1e42] px-6 py-3 text-[11px] font-bold uppercase tracking-[0.18em] text-white shadow-[0_0_24px_rgba(225,29,72,0.45)] hover:shadow-[0_0_34px_rgba(255,30,66,0.7)] transition-all hover:-translate-y-0.5"
            >
              Explore My Work
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/[0.03] hover:border-[#ff1e42]/70 hover:bg-[#e11d48]/12 px-6 py-3 text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-100 transition-all hover:-translate-y-0.5"
            >
              Get In Touch
            </a>
          </div>
        </div>

        {/* Right Column — Dramatic Crimson-Smoky Portrait integrated seamlessly */}
        <div className="relative z-10 flex items-end justify-center overflow-hidden lg:col-span-6 min-h-[400px] sm:min-h-[460px] lg:min-h-full">
          {/* Glowing crimson aura behind head & shoulders */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[14%] left-1/2 -translate-x-1/2 h-[380px] w-[380px] rounded-full bg-[#ff1e42]/28 blur-[95px] animate-pulse-aura"
          />

          <img
            src={PROFILE.portraitSrc}
            alt={PROFILE.displayName}
            className="relative z-10 h-full w-full max-w-[540px] object-cover object-top lg:object-contain lg:object-bottom"
          />

          {/* Soft bottom & left gradient melt so portrait merges flawlessly into dark panel */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0b0a0e] via-[#0b0a0e]/40 to-transparent z-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-24 bg-gradient-to-r from-[#0b0a0e] to-transparent lg:block z-20"
          />
        </div>
      </div>
    </section>
  );
}
