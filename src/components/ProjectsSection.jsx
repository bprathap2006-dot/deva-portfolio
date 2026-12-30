import { ArrowUpRight, BrainCircuit, ShieldCheck } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import RevealOnScroll from './RevealOnScroll';

export default function ProjectsSection({ onSelectProject }) {
  return (
    <section id="projects" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <RevealOnScroll>
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400">
              Projects
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Featured Work &amp; Presentations
            </h2>
            <p className="mt-3 text-base text-slate-400">
              Click any card to view the full description, key features, and technologies used.
            </p>
          </div>
        </RevealOnScroll>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {PROJECTS.map((project, idx) => {
            const isFeatured = project.featured;
            const Icon = isFeatured ? BrainCircuit : ShieldCheck;

            return (
              <RevealOnScroll
                key={project.id}
                delay={idx * 90}
                className={isFeatured ? 'lg:col-span-7' : 'lg:col-span-5'}
              >
                <article
                  role="button"
                  tabIndex={0}
                  onClick={() => onSelectProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  className="portfolio-card group flex h-full cursor-pointer flex-col justify-between rounded-2xl p-6 sm:p-8 focus:outline-none focus:ring-2 focus:ring-cyan-400/60"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 transition-transform duration-200 group-hover:scale-105">
                        <Icon className="h-6 w-6" />
                      </div>

                      <ArrowUpRight className="h-5 w-5 shrink-0 text-slate-500 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-400" />
                    </div>

                    <div className="mt-5">
                      <span className="inline-flex items-center rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                        {project.badge}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold leading-snug text-white transition-colors group-hover:text-cyan-200 sm:text-2xl">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-400">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-slate-700/60 pt-5">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-slate-700/80 bg-[#0b1120]/75 px-2.5 py-1 text-xs font-medium text-slate-300 transition-colors group-hover:border-cyan-500/35"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <p className="mt-4 text-xs font-semibold text-cyan-400 group-hover:underline">
                      Click to view details →
                    </p>
                  </div>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
