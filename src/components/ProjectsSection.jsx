import { useState } from 'react';
import { ArrowUpRight, ShieldAlert, ScanFace, Sparkles, RotateCcw } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import RevealOnScroll, { useInView } from './RevealOnScroll';

function ProjectVisual({ type }) {
  if (type === 'interview') {
    return (
      <svg viewBox="0 0 220 120" className="h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="ivG" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#ff1e42" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#08060a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="220" height="120" fill="#0b070b" />
        <ellipse cx="110" cy="60" rx="85" ry="50" fill="url(#ivG)" />
        <path
          d="M110 20 C90 20, 78 36, 78 58 C78 82, 92 98, 110 100 C128 98, 142 82, 142 58 C142 36, 130 20, 110 20 Z"
          fill="rgba(225,29,72,0.08)"
          stroke="#ff3b5c"
          strokeWidth="1.2"
        />
        <g stroke="rgba(255,59,92,0.45)" strokeWidth="0.7">
          <line x1="84" y1="50" x2="136" y2="50" />
          <line x1="90" y1="74" x2="130" y2="74" />
          <line x1="110" y1="22" x2="110" y2="98" />
        </g>
        {[24, 34, 46, 30, 18].map((h, i) => (
          <rect key={`l-${i}`} x={20 + i * 9} y={60 - h / 2} width="4" height={h} rx="2" fill="#ff1e42" fillOpacity={0.45 + i * 0.12} />
        ))}
        {[18, 30, 46, 34, 24].map((h, i) => (
          <rect key={`r-${i}`} x={158 + i * 9} y={60 - h / 2} width="4" height={h} rx="2" fill="#ff1e42" fillOpacity={0.9 - i * 0.12} />
        ))}
      </svg>
    );
  }

  if (type === 'zeroday') {
    return (
      <svg viewBox="0 0 220 120" className="h-full w-full" aria-hidden="true">
        <rect width="220" height="120" fill="#0b070b" />
        <g className="origin-[110px_60px] animate-radar-spin">
          <circle cx="110" cy="60" r="40" fill="none" stroke="#ff1e42" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="8 6" />
          <circle cx="110" cy="20" r="2.5" fill="#ff1e42" />
        </g>
        <g stroke="#ff1e42" strokeOpacity="0.42" strokeWidth="1" strokeDasharray="4 4">
          <line x1="18" y1="24" x2="80" y2="48" />
          <line x1="20" y1="96" x2="80" y2="72" />
          <line x1="202" y1="28" x2="140" y2="48" />
          <line x1="198" y1="92" x2="140" y2="72" />
        </g>
        <path
          d="M110 34 L132 43 V62 C132 76 122 86 110 92 C98 86 88 76 88 62 V43 Z"
          fill="rgba(225,29,72,0.12)"
          stroke="#ff3b5c"
          strokeWidth="1.5"
        />
        <circle cx="110" cy="62" r="6" fill="#ff1e42" fillOpacity="0.88" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 220 120" className="h-full w-full" aria-hidden="true">
      <rect width="220" height="120" fill="#0b070b" />
      <g stroke="rgba(255,59,92,0.55)" strokeWidth="1.2" fill="none">
        <path d="M40 60 C66 60, 68 34, 92 34" />
        <path d="M40 60 C66 60, 68 86, 92 86" />
        <path d="M92 34 C112 34, 114 22, 130 22" />
        <path d="M92 34 C112 34, 114 48, 130 48" strokeOpacity="0.4" />
        <path d="M92 86 C112 86, 114 72, 130 72" />
        <path d="M92 86 C112 86, 114 98, 130 98" strokeOpacity="0.4" />
      </g>
      {[[40, 60], [92, 34], [92, 86], [130, 22], [130, 48], [130, 72], [130, 98]].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={i === 0 ? 5.5 : 4} fill="#140910" stroke="#ff3b5c" strokeWidth="1.4" />
      ))}
      {[42, 32, 48, 26, 38].map((w, i) => (
        <g key={i} transform={`translate(152, ${28 + i * 14})`}>
          <rect width="50" height="7" rx="3.5" fill="rgba(255,255,255,0.06)" />
          <rect width={w} height="7" rx="3.5" fill="#ff1e42" fillOpacity={0.45 + (w / 48) * 0.5} />
        </g>
      ))}
    </svg>
  );
}

function ProjectCard({ project, index, play, playKey, onSelect }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });

  // Exact tiny-row -> wireframe fly-by trajectories matching p_03 -> p_17!
  const rowX = index === 0 ? '-65px' : index === 1 ? '0px' : '65px';
  const flyX = index === 0 ? '48px' : index === 1 ? '-24px' : '-56px';
  const spawnRy = index === 0 ? '-18deg' : index === 1 ? '18deg' : '-18deg';
  const flyRy = index === 0 ? '18deg' : index === 1 ? '-14deg' : '-18deg';
  const snapRy = index === 0 ? '-5deg' : index === 1 ? '4deg' : '5deg';

  const BadgeIcon =
    project.visual === 'interview' ? ScanFace : project.visual === 'zeroday' ? ShieldAlert : Sparkles;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 16,
      ry: (px - 0.5) * 16,
      gx: px * 100,
      gy: py * 100,
      hovered: true,
    });
  };

  const resetTilt = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });
  };

  return (
    <div
      key={playKey}
      className={play ? 'project-tunnel-play relative h-full' : 'project-tunnel-hidden relative h-full'}
      style={{
        '--row-x': rowX,
        '--fly-x': flyX,
        '--spawn-ry': spawnRy,
        '--fly-ry': flyRy,
        '--snap-ry': snapRy,
        animationDelay: `${index * 280}ms`,
      }}
    >
      {/* Translucent double-exposure ghost wireframe echo during fly-by (matches video p_08!) */}
      <div
        aria-hidden="true"
        style={{ animationDelay: `${index * 280}ms` }}
        className="project-ghost-echo pointer-events-none absolute inset-0 rounded-2xl border border-white/60 bg-white/[0.03] opacity-0"
      />

      <article
        role="button"
        tabIndex={0}
        onClick={() => onSelect(project)}
        onMouseMove={handleMouseMove}
        onMouseLeave={resetTilt}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(project);
          }
        }}
        style={{
          animationDelay: `${index * 280}ms`,
          transform: tilt.hovered
            ? `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(16px)`
            : 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)',
        }}
        className="glass-card project-flash-card group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl p-5 sm:p-6 transition-transform duration-150 ease-out"
      >
        {/* Diagonal crimson specular glare sweep on hover */}
        <div
          aria-hidden="true"
          style={{
            opacity: tilt.hovered ? 1 : 0,
            background: `linear-gradient(125deg, transparent 22%, rgba(255,30,66,0.18) ${tilt.gx - 8}%, rgba(255,255,255,0.12) ${tilt.gx}%, transparent ${tilt.gx + 16}%)`,
          }}
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-200"
        />

        {/* Preview Graphic */}
        <div className="relative z-20 h-32 w-full overflow-hidden rounded-xl border border-white/[0.09] bg-[#0b070b]">
          <ProjectVisual type={project.visual} />
          <div className="absolute top-2.5 left-2.5 flex items-center gap-1 rounded-full border border-[#ff1e42]/45 bg-[#070709]/85 px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold text-[#ff5370]">
            <BadgeIcon className="h-3 w-3" />
            {project.number}
          </div>
          <ArrowUpRight className="absolute top-2.5 right-2.5 h-4 w-4 text-zinc-400 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#ff1e42]" />
        </div>

        {/* Title area with LARGE, FAINT HOLLOW INDEX NUMBER directly behind title */}
        <div className="relative z-20 mt-5 flex flex-1 flex-col">
          <span
            aria-hidden="true"
            className="hollow-index-num pointer-events-none absolute -top-4 right-0 font-display text-7xl font-bold leading-none select-none"
          >
            {project.number}
          </span>

          <p className="relative z-10 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.2em] text-[#ff5370]">
            {project.subtitle}
          </p>

          <h3 className="relative z-10 mt-2 font-display text-lg sm:text-xl font-bold leading-snug text-white group-hover:text-[#ffe4e6] transition-colors">
            {project.title}
          </h3>

          <p className="relative z-10 mt-2.5 flex-1 text-sm leading-relaxed text-zinc-400">
            {project.shortDesc}
          </p>

          <div className="relative z-10 mt-5 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-white/[0.09] bg-white/[0.03] px-2.5 py-0.5 font-mono-tech text-[10px] font-medium text-zinc-300 group-hover:border-[#e11d48]/45 transition-colors"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}

export default function ProjectsSection({ onSelectProject }) {
  const [stageRef, inView] = useInView({ threshold: 0.14, rootMargin: '0px 0px -30px 0px' });
  const [playKey, setPlayKey] = useState(0);

  return (
    <section id="projects" className="relative z-10 overflow-x-clip py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <RevealOnScroll>
          <div className="text-center">
            <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.26em] text-[#ff1e42]">
              Featured Work
            </p>
            <div className="mt-2 flex items-center justify-center gap-3">
              <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight text-white">
                Projects<span className="text-[#ff1e42]">.</span>
              </h2>
              <button
                type="button"
                onClick={() => setPlayKey((k) => k + 1)}
                title="Replay 3D Z-tunnel effect"
                aria-label="Replay 3D Z-tunnel effect"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-zinc-400 hover:border-[#ff1e42] hover:text-[#ff3b5c] transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </RevealOnScroll>

        <div
          ref={stageRef}
          className="projects-tunnel-stage mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {PROJECTS.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              play={inView}
              playKey={`${project.id}-${playKey}`}
              onSelect={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
