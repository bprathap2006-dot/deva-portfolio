import { useState } from 'react';
import { ABOUT_TECH, EDUCATION, PROFILE } from '../data/portfolioData';
import RevealOnScroll, { useInView } from './RevealOnScroll';

export default function AboutSection() {
  const [swingRef, swingVisible] = useInView({ threshold: 0.22, rootMargin: '0px' });
  const [cardTilt, setCardTilt] = useState({ ry: 0, hovered: false });

  const handleCardMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    setCardTilt({ ry: (px - 0.5) * 12, hovered: true }); // ±6deg
  };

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

          {/* Right Vertical Hanging ID Card with Damped Pendulum Physics */}
          <div ref={swingRef} className="id-card-stage lg:col-span-5 flex justify-center">
            <div className="relative flex flex-col items-center w-full max-w-[300px]">
              {/* Small glowing red anchor dot pinned at top center */}
              <span
                aria-hidden="true"
                className="relative z-30 h-3.5 w-3.5 rounded-full bg-[#ff1e42] shadow-[0_0_18px_rgba(255,30,66,0.95)] ring-4 ring-[#ff1e42]/20"
              />

              {/* Pendulum Pivot Group (transform-origin: top center; preserve-3d) */}
              <div
                className={`id-pendulum-pivot flex flex-col items-center w-full ${
                  swingVisible ? 'id-pendulum-active' : 'opacity-0'
                }`}
              >
                {/* Thin vertical cord suspending the ID badge */}
                <div
                  aria-hidden="true"
                  className="h-14 w-[2px] bg-gradient-to-b from-[#ff1e42]/80 via-white/50 to-white/30"
                />

                {/* Metallic/Crimson ID Clasp Slot */}
                <div
                  aria-hidden="true"
                  className="-mb-2 z-20 h-4 w-10 rounded-t-md border border-white/25 bg-[#191015] shadow-md flex items-center justify-center"
                >
                  <span className="h-1 w-5 rounded-full bg-[#ff1e42]/70" />
                </div>

                {/* Soft crimson backlight aura behind card */}
                <div className="relative w-full">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-4 rounded-3xl bg-[#e11d48]/28 blur-2xl animate-pulse-aura"
                  />

                  {/* Framed Vertical ID Badge Card — Hover: rotateY(±6deg) translateZ(12px) */}
                  <div
                    onMouseMove={handleCardMove}
                    onMouseLeave={() => setCardTilt({ ry: 0, hovered: false })}
                    style={{
                      transform: cardTilt.hovered
                        ? `rotateY(${cardTilt.ry}deg) translateZ(12px)`
                        : 'rotateY(0deg) translateZ(0px)',
                    }}
                    className="relative overflow-hidden rounded-2xl border border-white/20 bg-[#0d090e] p-2.5 shadow-[0_26px_68px_rgba(0,0,0,0.94)] transition-all duration-200 ease-out hover:border-[#ff1e42]/75 hover:shadow-[0_0_32px_rgba(255,30,66,0.42)]"
                  >
                    {/* Crisp Badge Lanyard Slot Cutout */}
                    <div className="mx-auto mb-2.5 h-2 w-12 rounded-full bg-[#070709] ring-1 ring-white/15" />

                    {/* Unblurred, razor-sharp vertical portrait */}
                    <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-[#0a070b]">
                      <img
                        src={PROFILE.portraitSrc}
                        alt={PROFILE.displayName}
                        className="portrait-sharp h-full w-full"
                      />
                    </div>

                    {/* Clean ID Card Footer Strip (no blur over face!) */}
                    <div className="mt-3 text-center pb-1">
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
