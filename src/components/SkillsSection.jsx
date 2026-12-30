import {
  Coffee,
  FileCode2,
  Layers,
  Cpu,
  Database,
  BarChart3,
  Terminal,
  GitBranch,
  Code2,
} from 'lucide-react';
import { SKILL_CARDS, TECH_STACK } from '../data/portfolioData';
import RevealOnScroll, { useInView } from './RevealOnScroll';

function TechIcon({ id }) {
  switch (id) {
    case 'java':
      return <Coffee className="h-7 w-7 text-[#f89820]" />;
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden="true">
          <path
            d="M12 2.5c-4.2 0-3.9 1.8-3.9 1.8v2h4v.7H6.4S4 6.7 4 11s2.1 4.1 2.1 4.1h1.3v-2s-.1-2.1 2.1-2.1h3.6s2 .1 2-2V4.7S15.4 2.5 12 2.5Zm-2 1.3a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z"
            fill="#3776ab"
          />
          <path
            d="M12 21.5c4.2 0 3.9-1.8 3.9-1.8v-2h-4V17h5.7s2.4.3 2.4-4-2.1-4.1-2.1-4.1h-1.3v2s.1 2.1-2.1 2.1h-3.6s-2-.1-2 2v4.3s-.3 2.2 3.1 2.2Zm2-1.3a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z"
            fill="#ffd43b"
          />
        </svg>
      );
    case 'html':
      return <FileCode2 className="h-7 w-7 text-[#f97316]" />;
    case 'oop':
      return <Layers className="h-7 w-7 text-[#ff3b5c]" />;
    case 'dsa':
      return <Cpu className="h-7 w-7 text-[#fb7185]" />;
    case 'dbms':
      return <Database className="h-7 w-7 text-[#38bdf8]" />;
    case 'analytics':
      return <BarChart3 className="h-7 w-7 text-[#10b981]" />;
    case 'vscode':
      return <Terminal className="h-7 w-7 text-[#0ea5e9]" />;
    case 'github':
      return <GitBranch className="h-7 w-7 text-zinc-100" />;
    default:
      return <Code2 className="h-7 w-7 text-[#ff3b5c]" />;
  }
}

export default function SkillsSection() {
  const [skillsRef, skillsVisible] = useInView({ threshold: 0.14, rootMargin: '0px 0px -30px 0px' });
  const [stackRef, stackVisible] = useInView({ threshold: 0.14, rootMargin: '0px 0px -30px 0px' });

  return (
    <section id="skills" className="relative z-10 overflow-x-clip py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Part 1: Alternating Left/Right Slide Blur-to-Focus Cards (t=30s - t=31s!) */}
        <RevealOnScroll>
          <div className="text-center">
            <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.26em] text-[#ff1e42]">
              What I Work With
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight text-white">
              Technical Skills<span className="text-[#ff1e42]">.</span>
            </h2>
          </div>
        </RevealOnScroll>

        <div ref={skillsRef} className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
          {SKILL_CARDS.map((card, idx) => {
            const sideClass = idx % 2 === 0 ? 'skill-slide-left' : 'skill-slide-right';
            return (
              <div
                key={card.id}
                style={{ transitionDelay: `${Math.floor(idx / 2) * 110 + (idx % 2) * 60}ms` }}
                className={`${sideClass} ${skillsVisible ? 'is-visible' : ''}`}
              >
                <div className="glass-card flex h-full items-center justify-between gap-4 rounded-2xl px-6 py-5 hover:-translate-y-1">
                  <div className="min-w-0">
                    <h3 className="font-display text-base sm:text-lg font-bold text-white">
                      {card.title}
                    </h3>
                    <p className="mt-1 font-mono-tech text-[11px] uppercase tracking-wider text-zinc-400">
                      {card.detail}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-zinc-300">
                    {card.badge}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Part 2: Sequential Bouncy Scale-Pop Tech Stack Tiles (t=32s - t=33s!) */}
        <div className="mt-20">
          <RevealOnScroll>
            <div className="text-center">
              <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.26em] text-[#ff1e42]">
                Languages &amp; Tools
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-white">
                My Tech Stack<span className="text-[#ff1e42]">.</span>
              </h2>
            </div>
          </RevealOnScroll>

          <div
            ref={stackRef}
            className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-3.5 sm:gap-4"
          >
            {TECH_STACK.map((item, idx) => (
              <div
                key={item.id}
                style={{ transitionDelay: `${idx * 65}ms` }}
                className={`stack-pop ${stackVisible ? 'is-visible' : ''}`}
              >
                <div className="glass-card group flex h-24 w-24 sm:h-28 sm:w-28 flex-col items-center justify-center rounded-2xl p-3 text-center hover:-translate-y-2 hover:scale-105">
                  <div className="mb-2 transition-transform duration-300 group-hover:scale-110">
                    <TechIcon id={item.id} />
                  </div>
                  <span className="font-display text-[11px] font-semibold leading-tight text-zinc-200">
                    {item.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
