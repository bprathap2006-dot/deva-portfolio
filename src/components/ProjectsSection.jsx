import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Upload,
  X,
  CheckCircle2,
  ShieldAlert,
  Sparkles,
  ScanFace,
  MapPin,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import RevealOnScroll, { useInView } from './RevealOnScroll';

function ZeroDayArtwork() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#08070a]">
      {/* Faint hexagonal grid backdrop */}
      <svg
        viewBox="0 0 480 270"
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="zdGlow" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#ff1e42" stopOpacity="0.42" />
            <stop offset="55%" stopColor="#9f1239" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#070709" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="zdStroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff4d6d" />
            <stop offset="100%" stopColor="#9f1239" />
          </linearGradient>
        </defs>
        <rect width="480" height="270" fill="#08070a" />
        <ellipse cx="240" cy="135" rx="190" ry="120" fill="url(#zdGlow)" />

        {/* Subtle network lattice lines */}
        <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
          <line x1="0" y1="68" x2="480" y2="68" />
          <line x1="0" y1="135" x2="480" y2="135" />
          <line x1="0" y1="202" x2="480" y2="202" />
          <line x1="80" y1="0" x2="80" y2="270" />
          <line x1="240" y1="0" x2="240" y2="270" />
          <line x1="400" y1="0" x2="400" y2="270" />
        </g>

        {/* Deflected threat vectors */}
        <g stroke="#ff1e42" strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="5 5">
          <path d="M22 44 L156 105" />
          <path d="M18 220 L158 164" />
          <path d="M458 54 L322 108" />
          <path d="M452 214 L320 164" />
        </g>

        {/* Rotating radar ring */}
        <g className="origin-[240px_135px] animate-radar-spin">
          <circle
            cx="240"
            cy="135"
            r="84"
            fill="none"
            stroke="#ff1e42"
            strokeOpacity="0.35"
            strokeWidth="1.2"
            strokeDasharray="16 14"
          />
          <circle cx="240" cy="51" r="3.5" fill="#ff1e42" />
          <circle cx="324" cy="135" r="2.5" fill="#fb7185" />
        </g>

        {/* Outer hexagon */}
        <polygon
          points="240,62 303,98 303,172 240,208 177,172 177,98"
          fill="rgba(225,29,72,0.08)"
          stroke="url(#zdStroke)"
          strokeWidth="1.6"
        />
        {/* Inner shield */}
        <path
          d="M240 92 L274 107 V138 C274 160 258 176 240 184 C222 176 206 160 206 138 V107 Z"
          fill="rgba(16,12,18,0.88)"
          stroke="#ff1e42"
          strokeWidth="2"
        />
        <circle cx="240" cy="136" r="10" fill="none" stroke="#ff5370" strokeWidth="1.8" />
        <circle cx="240" cy="136" r="3.5" fill="#ff1e42" />

        {/* Corner telemetry nodes */}
        {[
          [156, 105],
          [158, 164],
          [322, 108],
          [320, 164],
        ].map(([cx, cy], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r="7" fill="rgba(255,30,66,0.2)" />
            <circle cx={cx} cy={cy} r="3" fill="#ff3b5c" />
          </g>
        ))}
      </svg>

      <div className="pointer-events-none absolute top-3 right-3 flex items-center gap-1.5 rounded-full border border-[#e11d48]/40 bg-[#070709]/80 px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-widest text-[#ff5370]">
        <ShieldAlert className="h-3 w-3" />
        RL Defense
      </div>
    </div>
  );
}

function XaiArtwork() {
  const weights = [84, 62, 92, 48, 74, 56, 88];
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#08070a]">
      <svg viewBox="0 0 480 270" className="h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="xaiGlow" cx="42%" cy="48%" r="58%">
            <stop offset="0%" stopColor="#ff1e42" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#070709" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="480" height="270" fill="#08070a" />
        <rect width="480" height="270" fill="url(#xaiGlow)" />

        {/* Interpretable Decision Tree Nodes & Paths */}
        <g stroke="rgba(255,30,66,0.48)" strokeWidth="1.6" fill="none">
          <path d="M95 135 C140 135, 145 78, 195 78" />
          <path d="M95 135 C140 135, 145 192, 195 192" />
          <path d="M195 78 C240 78, 245 48, 290 48" strokeOpacity="0.85" />
          <path d="M195 78 C240 78, 245 112, 290 112" strokeOpacity="0.35" />
          <path d="M195 192 C240 192, 245 162, 290 162" strokeOpacity="0.7" />
          <path d="M195 192 C240 192, 245 224, 290 224" strokeOpacity="0.3" />
        </g>

        {/* Glass layer backdrop panel on right for attribution bars */}
        <rect
          x="324"
          y="42"
          width="124"
          height="186"
          rx="14"
          fill="rgba(20,14,20,0.75)"
          stroke="rgba(255,30,66,0.28)"
          strokeWidth="1"
        />
        {weights.map((w, idx) => (
          <g key={idx} transform={`translate(340, ${60 + idx * 22})`}>
            <rect width="92" height="10" rx="5" fill="rgba(255,255,255,0.06)" />
            <rect
              width={(w / 100) * 92}
              height="10"
              rx="5"
              fill={idx === 2 || idx === 6 ? '#ff1e42' : '#e11d48'}
              fillOpacity={0.35 + (w / 100) * 0.65}
            />
          </g>
        ))}

        {/* Tree Nodes */}
        {[
          [95, 135, 12],
          [195, 78, 10],
          [195, 192, 10],
          [290, 48, 8],
          [290, 112, 7],
          [290, 162, 8],
          [290, 224, 7],
        ].map(([cx, cy, r], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r={r + 8} fill="rgba(255,30,66,0.16)" />
            <circle
              cx={cx}
              cy={cy}
              r={r}
              fill="#120c12"
              stroke={i === 0 || i === 3 ? '#ff1e42' : '#fb7185'}
              strokeWidth="1.8"
            />
            <circle cx={cx} cy={cy} r="3" fill="#ff1e42" />
          </g>
        ))}
      </svg>

      <div className="pointer-events-none absolute top-3 right-3 flex items-center gap-1.5 rounded-full border border-[#e11d48]/40 bg-[#070709]/80 px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-widest text-[#ff5370]">
        <Sparkles className="h-3 w-3" />
        XAI Metrics
      </div>
    </div>
  );
}

function ProjectCard({ project, index, customImg, onUpload, onOpenModal }) {
  const [ref, isVisible] = useInView({ threshold: 0.16, rootMargin: '0px 0px -20px 0px' });
  const fileRef = useRef(null);
  const imgSrc = customImg || project.defaultImage;

  const tiltDeg = index === 0 ? '-10deg' : index === 1 ? '0deg' : '10deg';

  const handleFile = (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    onUpload(project.id, URL.createObjectURL(file));
  };

  return (
    <div ref={ref} className="project-perspective-wrap h-full">
      <article
        onClick={() => onOpenModal(project)}
        style={{
          '--tilt-y': tiltDeg,
          transitionDelay: `${index * 110}ms`,
        }}
        className={`project-3d-card glass-card group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        {/* Top Preview Area */}
        <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.06] bg-[#0a080c]">
          {imgSrc ? (
            <>
              <img
                src={imgSrc}
                alt={`${project.title} preview`}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {project.visualType === 'interview' && !customImg && (
                <div className="pointer-events-none absolute top-3 right-3 flex items-center gap-1.5 rounded-full border border-[#e11d48]/40 bg-[#070709]/80 px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-widest text-[#ff5370]">
                  <ScanFace className="h-3 w-3" />
                  Multimodal AI
                </div>
              )}
            </>
          ) : project.visualType === 'zeroday' ? (
            <ZeroDayArtwork />
          ) : (
            <XaiArtwork />
          )}

          {/* Subtle red hover wash */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a080c] via-transparent to-transparent opacity-80"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#e11d48]/0 group-hover:bg-[#e11d48]/10 transition-colors duration-300"
          />

          {/* Large stylized project number */}
          <span className="absolute top-3 left-3.5 font-display text-3xl font-bold leading-none text-white/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
            {project.number}
            <span className="text-[#ff1e42]">.</span>
          </span>

          {/* Drop-in screenshot replacement button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              fileRef.current?.click();
            }}
            title="Replace preview with your project screenshot"
            className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1 rounded-full border border-white/20 bg-[#070709]/82 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-zinc-200 opacity-85 sm:opacity-0 sm:group-hover:opacity-100 hover:border-[#ff1e42] hover:bg-[#e11d48]/85 hover:text-white backdrop-blur-md transition-all cursor-pointer"
          >
            <Upload className="h-3 w-3" />
            Screenshot
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onClick={(e) => e.stopPropagation()}
            onChange={(e) => {
              handleFile(e.target.files?.[0]);
              e.target.value = '';
            }}
          />
        </div>

        {/* Card Body */}
        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.2em] text-[#ff5370]">
              {project.category}
            </span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#ff1e42]" />
          </div>

          <h3 className="mt-2.5 font-display text-xl font-bold leading-snug text-white group-hover:text-[#fff1f2] transition-colors">
            {project.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-zinc-400 flex-1">
            {project.shortDesc}
          </p>

          {/* Tech Tags */}
          <div className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-white/[0.09] bg-white/[0.03] px-2.5 py-1 font-mono-tech text-[10px] font-medium text-zinc-300 group-hover:border-[#e11d48]/35 transition-colors"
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

export default function ProjectsSection() {
  const [customImages, setCustomImages] = useState({});
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleUpload = (id, url) => {
    setCustomImages((prev) => ({ ...prev, [id]: url }));
  };

  return (
    <section id="projects" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <RevealOnScroll>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.26em] text-[#ff1e42]">
                Featured Work
              </p>
              <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
                Projects<span className="text-[#ff1e42]">.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm text-zinc-400">
              Click any card to explore full details, or hover to drop in your own project screenshots.
            </p>
          </div>
        </RevealOnScroll>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              customImg={customImages[project.id]}
              onUpload={handleUpload}
              onOpenModal={setSelected}
            />
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#e11d48]/45 bg-[#0c0a0f] p-6 sm:p-8 shadow-[0_25px_80px_rgba(0,0,0,0.95)]"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close modal"
              className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-zinc-300 hover:border-[#ff1e42] hover:text-white transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-3">
              <span className="font-display text-4xl font-bold text-[#ff1e42]">
                {selected.number}
              </span>
              <div>
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#ff5370]">
                  {selected.category}
                </p>
                <p className="flex items-center gap-1.5 text-xs text-zinc-400 mt-0.5">
                  <MapPin className="h-3 w-3 text-[#e11d48]" />
                  {selected.venue}
                </p>
              </div>
            </div>

            <h3
              id="project-modal-title"
              className="mt-4 font-display text-2xl sm:text-3xl font-bold text-white"
            >
              {selected.title}
            </h3>

            {/* Preview visual inside modal */}
            <div className="mt-5 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/[0.08]">
              {customImages[selected.id] || selected.defaultImage ? (
                <img
                  src={customImages[selected.id] || selected.defaultImage}
                  alt={selected.title}
                  className="h-full w-full object-cover"
                />
              ) : selected.visualType === 'zeroday' ? (
                <ZeroDayArtwork />
              ) : (
                <XaiArtwork />
              )}
            </div>

            <p className="mt-5 text-sm sm:text-base leading-relaxed text-zinc-300">
              {selected.fullDesc}
            </p>

            <div className="mt-6">
              <h4 className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-400">
                Key Highlights
              </h4>
              <ul className="mt-3 space-y-2.5">
                {selected.highlights.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm text-zinc-300">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#ff1e42]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.08] pt-5">
              {selected.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#e11d48]/35 bg-[#e11d48]/10 px-3 py-1 font-mono-tech text-[11px] font-medium text-[#ff8fa3]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
