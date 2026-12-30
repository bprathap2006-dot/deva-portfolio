import { ABOUT_TECH, EDUCATION, PROFILE } from '../data/portfolioData';
import RevealOnScroll from './RevealOnScroll';

export default function AboutSection() {
  return (
    <section id="about" className="relative z-10 py-20 sm:py-28">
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
          {/* Left Glass Card matching video frame_10 & frame_11 */}
          <RevealOnScroll delay={80} className="lg:col-span-7">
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
                      className="rounded-lg border border-white/[0.12] bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-zinc-100 hover:border-[#ff1e42]/55 hover:bg-[#e11d48]/12 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Education compact structured list (exact resume details!) */}
              <div className="mt-7 border-t border-white/[0.08] pt-6">
                <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.22em] text-zinc-400">
                  Education
                </p>
                <div className="mt-3.5 space-y-3">
                  {EDUCATION.map((edu) => (
                    <div
                      key={edu.degree}
                      className="flex flex-col justify-between gap-1 rounded-xl border border-white/[0.07] bg-white/[0.025] px-4 py-3 sm:flex-row sm:items-center"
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

          {/* Right Hanging Tilted Portrait Card (SIGNATURE detail from video frames 10-11!) */}
          <div className="lg:col-span-5 flex justify-center">
            <RevealOnScroll delay={160} className="w-full max-w-[320px]">
              <div className="relative pt-14">
                {/* Glowing red anchor pin */}
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-1/2 -translate-x-1/2 z-20 h-3 w-3 rounded-full bg-[#ff1e42] shadow-[0_0_16px_rgba(255,30,66,0.95)]"
                />

                {/* Gently swaying hanging frame */}
                <div className="animate-hanging-sway relative">
                  {/* Thin hanging string triangle SVG */}
                  <svg
                    viewBox="0 0 260 64"
                    className="pointer-events-none absolute -top-[54px] left-1/2 -translate-x-1/2 h-[60px] w-[260px]"
                    aria-hidden="true"
                  >
                    <line
                      x1="130"
                      y1="2"
                      x2="34"
                      y2="60"
                      stroke="rgba(255,255,255,0.4)"
                      strokeWidth="1.2"
                    />
                    <line
                      x1="130"
                      y1="2"
                      x2="226"
                      y2="60"
                      stroke="rgba(255,255,255,0.4)"
                      strokeWidth="1.2"
                    />
                  </svg>

                  {/* Soft crimson aura behind card */}
                  <div
                    aria-hidden="true"
                    className="absolute -inset-4 rounded-3xl bg-[#e11d48]/28 blur-2xl"
                  />

                  <div className="glass-card relative overflow-hidden rounded-2xl border-white/20 p-2 shadow-[0_26px_70px_rgba(0,0,0,0.92)]">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#0b070a]">
                      <img
                        src={PROFILE.portraitSrc}
                        alt={PROFILE.displayName}
                        className="h-full w-full object-cover object-top"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-transparent opacity-90"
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
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
