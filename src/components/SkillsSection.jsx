import {
  Code2,
  Globe,
  Cpu,
  BarChart3,
  Wrench,
  Sparkles,
  Coffee,
  Database,
  Layers,
  GitBranch,
  Terminal,
  FileCode2,
} from 'lucide-react';
import { SKILL_GROUPS, TECH_STACK } from '../data/portfolioData';
import RevealOnScroll from './RevealOnScroll';

const GROUP_ICONS = {
  programming: Code2,
  web: Globe,
  core: Cpu,
  additional: BarChart3,
  tools: Wrench,
  emerging: Sparkles,
};

function TechLogo({ id, color }) {
  switch (id) {
    case 'java':
      return <Coffee className="h-7 w-7" style={{ color }} />;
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
      return <FileCode2 className="h-7 w-7" style={{ color }} />;
    case 'oop':
      return <Layers className="h-7 w-7" style={{ color }} />;
    case 'dsa':
      return <Cpu className="h-7 w-7" style={{ color }} />;
    case 'dbms':
      return <Database className="h-7 w-7" style={{ color }} />;
    case 'analytics':
      return <BarChart3 className="h-7 w-7" style={{ color }} />;
    case 'vscode':
      return <Terminal className="h-7 w-7" style={{ color }} />;
    case 'github':
      return <GitBranch className="h-7 w-7" style={{ color }} />;
    default:
      return <Code2 className="h-7 w-7" style={{ color }} />;
  }
}

export default function SkillsSection() {
  return (
    <section id="skills" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Part 1: TECHNICAL SKILLS */}
        <RevealOnScroll>
          <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.26em] text-[#ff1e42]">
            Capabilities
          </p>
          <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
            Technical Skills<span className="text-[#ff1e42]">.</span>
          </h2>
        </RevealOnScroll>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = GROUP_ICONS[group.id] || Code2;
            return (
              <RevealOnScroll key={group.id} delay={idx * 55}>
                <div className="glass-card group flex h-full items-start gap-4 rounded-2xl p-6 hover:-translate-y-1">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#e11d48]/35 bg-[#e11d48]/10 text-[#ff3b5c] group-hover:scale-105 group-hover:bg-[#e11d48]/20 transition-all">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-lg font-bold text-white">{group.title}</h3>
                    <p className="mt-1 text-xs text-zinc-500">{group.subtitle}</p>
                    <div className="mt-3.5 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-lg border border-white/[0.1] bg-white/[0.03] px-3 py-1 font-mono-tech text-xs font-medium text-zinc-200 group-hover:border-[#e11d48]/40 transition-colors"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>

        {/* Part 2: MY TECH STACK (glowing square icon grid inspired by reference video!) */}
        <div className="mt-20">
          <RevealOnScroll>
            <div className="text-center">
              <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.26em] text-[#ff1e42]">
                Languages &amp; Tools
              </p>
              <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
                My Tech Stack<span className="text-[#ff1e42]">.</span>
              </h2>
            </div>
          </RevealOnScroll>

          <div className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-4">
            {TECH_STACK.map((tech, idx) => (
              <RevealOnScroll key={tech.id} delay={idx * 45}>
                <div className="glass-card group flex h-28 w-28 sm:h-32 sm:w-32 flex-col items-center justify-center rounded-2xl p-3 text-center hover:-translate-y-2">
                  <div className="mb-2.5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.03] border border-white/[0.06] group-hover:border-[#e11d48]/40 group-hover:scale-110 transition-all duration-300">
                    <TechLogo id={tech.id} color={tech.color} />
                  </div>
                  <p className="font-display text-xs font-bold tracking-wide text-zinc-100">
                    {tech.name}
                  </p>
                  <p className="font-mono-tech text-[9px] uppercase tracking-wider text-zinc-500 mt-0.5">
                    {tech.category}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
