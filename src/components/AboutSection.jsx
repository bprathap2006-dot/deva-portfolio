import { useState } from 'react';
import { ABOUT_TECH, EDUCATION, PROFILE } from '../data/portfolioData';
import RevealOnScroll, { useInView } from './RevealOnScroll';

export default function AboutSection() {
  const [swingRef, swingVisible] = useInView({ threshold: 0.25, rootMargin: '0px' });
  const [nudge, setNudge] = useState(0);

  return (
    <section id="about" className="relative z-10 overflow-x-clip py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <RevealOnScroll>
          <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.26em] text-[#ff1e42]">
            Student • Developer • Learner
          </p>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight text-white">
            About Me<span className="text-[#ff1e42]">.</span>
          </h2>
        </RevealOnScroll>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Glass Card */}
          <RevealOnScroll delay={90} className="lg:col-span-7">
            <div className="glass-card rounded-3xl p-7 sm:p-9">
              <p className="text-base sm:text-lg leading-relaxed text-zinc-200">
                {PROFILE.summary}
              </p>

              {/* Technologies Pill Group */}
              <div className="mt-7">
                <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.22em] text-zinc-400">
                  Technologies &amp; Skills
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {ABOUT_TECH.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/[0.12] bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-zinc-100 hover:border-[#ff1e42]/60 hover:bg-[#e11d48]/14 hover:-translate-y-0.5 transition-all"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div className="mt-7 border-t border-white/[0.08] pt-6">
                <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.22em] text-zinc-400">
                  Education
                </p>
                <div className="mt-3.5 space-y-3">
                  {EDUCATION.map((edu) => (
                    <div
                      key={edu.degree}
                      className="flex flex-col justify-between gap-1 rounded-xl border border-white/[0.07] bg-white/[0.025] px-4 py-3 sm:flex-row sm:items-center hover:border-[#e11d48]/35 transition-colors"
                    >
                      <div>
                        <p className="font-display text-sm font-bold text-white">
                          {edu.degree}
                        </p>
                        <p className="text-xs text-zinc-400">
                          {edu.school}
                          {edu.score !== 'Completed' ? ` · ${edu.score}` : ''}
                        </p>
                      </div>
                      <div className="text-left sm:text-right shrink-0">
                        <p className="font-mono-tech text-[11px] font-semibold text-[#ff5370]">
                          {edu.period}
                        </p>
                        <p className="text-[11px] text-zinc-500">{edu.location}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </RevealOnScroll>

          {/* Right Hanging Pendulum Card matching video t=20s -> t=24s! */}
          <div ref={swingRef} className="lg:col-span-5 flex justify-center">
            <div className="relative pt-14 w-full max-w-[320px]">
              {/* Glowing red anchor pin */}
              <span
                aria-hidden="true"
                className="absolute top-0 left-1/2 -translate-x-1/2 z-30 h-3.5 w-3.5 rounded-full bg-[#ff1e42] shadow-[0_0_18px_rgba(255,30,66,0.95)]"
              />

              {/* Pendulum drop + continuous damped swing + hover nudge */}
              <div
                onMouseEnter={() => setNudge((n) => (n >= 0 ? -7 : 7))}
                onMouseLeave={() => setNudge(0)}
                style={{
                  transform: nudge ? `rotate(${nudge}deg)` : undefined,
                  transition: nudge ? 'transform 0.65s cubic-bezier(0.34, 1.56, 0.64, 1)' : undefined,
                }}
                className={`pendulum-pivot relative ${swingVisible ? 'pendulum-enter' : 'opacity-0'}`}
              >
                {/* Thin taut hanging string triangle */}
                <svg
                  viewBox="0 0 260 64"
                  className="pointer-events-none absolute -top-[54px] left-1/2 -translate-x-1/2 h-[60px] w-[260px]"
                  aria-hidden="true"
                >
                  <line x1="130" y1="2" x2="34" y2="60" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" />
                  <line x1="130" y1="2" x2="226" y2="60" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" />
                </svg>

                {/* Crimson backlight aura */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-5 rounded-3xl bg-[#e11d48]/30 blur-2xl animate-pulse-aura"
                />

                <div className="glass-card relative overflow-hidden rounded-2xl border-white/25 p-2 shadow-[0_28px_72px_rgba(0,0,0,0.92)]">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#0b070a]">
                    <img
                      src={PROFILE.portraitSrc}
                      alt={PROFILE.displayName}
                      className="h-full w-full object-cover object-top"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-transparent opacity-92"
                    />
                    <div className="absolute bottom-4 left-0 right-0 text-center px-3">
                      <p className="font-display text-lg font-bold tracking-wide text-white">
                        {PROFILE.fullName}
                      </p>
                      <p className="mt-0.5 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.22em] text-[#ff5370]">
                        B.Tech IT • Developer
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
