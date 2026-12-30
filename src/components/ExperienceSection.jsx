import { Briefcase, Calendar, CheckCircle2, Building2 } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';
import RevealOnScroll from './RevealOnScroll';

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative z-10 bg-[#0f172a]/55 py-20 sm:py-24 border-y border-slate-800/70">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <RevealOnScroll>
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400">
              Internship Experience
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Practical Industry Exposure
            </h2>
          </div>
        </RevealOnScroll>

        <div className="mx-auto mt-12 max-w-3xl">
          <div className="relative border-l-2 border-cyan-500/35 pl-6 sm:pl-9">
            {EXPERIENCE.map((item, idx) => (
              <RevealOnScroll key={item.id} delay={idx * 90}>
                <div className="relative">
                  <span className="absolute -left-[31px] sm:-left-[43px] top-7 h-4 w-4 rounded-full border-2 border-[#0f172a] bg-cyan-400 shadow-[0_0_14px_rgba(34,211,238,0.85)]" />

                  <article className="portfolio-card rounded-2xl p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                        <Briefcase className="h-3.5 w-3.5" />
                        {item.type}
                      </span>

                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-300">
                        <Calendar className="h-4 w-4 text-cyan-400" />
                        {item.period}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold text-white">
                      {item.role}
                    </h3>

                    <p className="mt-1.5 flex items-center gap-2 text-base font-medium text-cyan-300">
                      <Building2 className="h-4 w-4 shrink-0" />
                      {item.company}
                    </p>

                    <ul className="mt-6 space-y-3 border-t border-slate-700/60 pt-5">
                      {item.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-sm sm:text-base leading-relaxed text-slate-300"
                        >
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
