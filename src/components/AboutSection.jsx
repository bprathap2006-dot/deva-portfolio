import { GraduationCap, Briefcase, MapPin, Calendar, CheckCircle2 } from 'lucide-react';
import { EDUCATION, INTERNSHIP, PROFILE } from '../data/portfolioData';
import RevealOnScroll from './RevealOnScroll';

export default function AboutSection({ portraitSrc }) {
  return (
    <section id="about" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <RevealOnScroll>
          <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.26em] text-[#ff1e42]">
            The Developer
          </p>
          <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
            About Me<span className="text-[#ff1e42]">.</span>
          </h2>
        </RevealOnScroll>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column — Bio, Education Timeline & Internship */}
          <div className="lg:col-span-7 space-y-8">
            <RevealOnScroll delay={60}>
              <div className="space-y-4 text-base leading-relaxed text-zinc-300">
                <p>
                  I&apos;m <strong className="text-white">{PROFILE.displayName}</strong>, a
                  dedicated <span className="text-[#ff5370] font-medium">B.Tech Information Technology</span>{' '}
                  student at A.K.T Memorial College of Engineering and Technology, Kallakurichi. I
                  enjoy building structured software solutions using{' '}
                  <strong className="text-white">Java</strong> and{' '}
                  <strong className="text-white">Python</strong>, backed by strong fundamentals in
                  OOP, Data Structures, and DBMS.
                </p>
                <p className="text-zinc-400">
                  With growing hands-on interest in Artificial Intelligence, Machine Learning, and
                  Explainable AI, I am actively working toward an entry-level software role where I
                  can turn analytical thinking into reliable, real-world impact.
                </p>
              </div>
            </RevealOnScroll>

            {/* Focus pills */}
            <RevealOnScroll delay={110}>
              <div>
                <h3 className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.22em] text-zinc-400">
                  Tech Focus Areas
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {['Java', 'Python', 'HTML', 'OOP', 'Data Structures', 'DBMS', 'AI & ML'].map(
                    (item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-white/[0.1] bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-zinc-200 hover:border-[#e11d48]/60 hover:bg-[#e11d48]/10 transition-colors"
                      >
                        {item}
                      </span>
                    )
                  )}
                </div>
              </div>
            </RevealOnScroll>

            {/* Education Timeline */}
            <RevealOnScroll delay={160}>
              <div>
                <h3 className="flex items-center gap-2 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.22em] text-[#ff5370]">
                  <GraduationCap className="h-4 w-4" />
                  Education Timeline
                </h3>

                <div className="relative mt-5 space-y-4 border-l border-[#e11d48]/35 pl-6">
                  {EDUCATION.map((edu, idx) => (
                    <div key={edu.degree} className="relative">
                      {/* Timeline dot */}
                      <span
                        className={`absolute -left-[31px] top-4 h-3 w-3 rounded-full border-2 border-[#070709] ${
                          idx === 0
                            ? 'bg-[#ff1e42] shadow-[0_0_12px_rgba(255,30,66,0.95)]'
                            : 'bg-zinc-500'
                        }`}
                      />
                      <div className="glass-card rounded-2xl p-5 hover:-translate-y-0.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#ff5370]">
                            {edu.period}
                          </span>
                          <span className="rounded-full border border-[#e11d48]/35 bg-[#e11d48]/10 px-3 py-0.5 font-mono-tech text-[11px] font-semibold text-white">
                            {edu.score}
                          </span>
                        </div>
                        <h4 className="mt-2 font-display text-lg font-bold text-white">
                          {edu.degree}
                        </h4>
                        <p className="mt-1 text-sm text-zinc-400">{edu.institution}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </RevealOnScroll>

            {/* Internship Card */}
            <RevealOnScroll delay={220}>
              <div className="glass-card relative overflow-hidden rounded-2xl p-6 border-[#e11d48]/35">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-[#e11d48]/20 blur-2xl"
                />
                <div className="relative">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ff5370]">
                      <Briefcase className="h-4 w-4" />
                      Industry Internship
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono-tech text-[11px] text-zinc-300">
                      <Calendar className="h-3 w-3 text-[#ff1e42]" />
                      {INTERNSHIP.period}
                    </span>
                  </div>

                  <h4 className="mt-3 font-display text-xl font-bold text-white">
                    {INTERNSHIP.role} —{' '}
                    <span className="text-[#ff3b5c]">{INTERNSHIP.company}</span>
                  </h4>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-zinc-400">
                    <MapPin className="h-3.5 w-3.5 text-[#e11d48]" />
                    {INTERNSHIP.location}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                    {INTERNSHIP.summary}
                  </p>

                  <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {INTERNSHIP.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-xs text-zinc-300">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#ff1e42]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </RevealOnScroll>
          </div>

          {/* Right Column — Tilted Red-Lit Portrait Card (inspired by reference video!) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end lg:sticky lg:top-28">
            <RevealOnScroll delay={140} className="w-full max-w-[360px]">
              <div className="group relative rotate-[2.5deg] hover:rotate-0 transition-transform duration-500">
                <div
                  aria-hidden="true"
                  className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-[#e11d48]/30 via-transparent to-[#ff1e42]/20 blur-2xl opacity-75 group-hover:opacity-100 transition-opacity duration-500"
                />
                <div className="glass-card relative overflow-hidden rounded-3xl border-[#e11d48]/40 p-2.5 shadow-[0_24px_70px_-15px_rgba(0,0,0,0.95)]">
                  <div className="relative overflow-hidden rounded-2xl aspect-[4/5] bg-[#0a080b]">
                    <img
                      src={portraitSrc}
                      alt={`${PROFILE.displayName} — Developer Card`}
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-transparent opacity-90"
                    />
                    <div className="absolute bottom-4 left-4 right-4 text-center">
                      <p className="font-display text-xl font-bold tracking-wide text-white">
                        {PROFILE.fullName}
                      </p>
                      <p className="mt-0.5 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.22em] text-[#ff5370]">
                        B.Tech IT • Developer
                      </p>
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
