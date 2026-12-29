import { useRef, useState } from 'react';
import { ArrowDownRight, Github, Upload, Sparkles, RotateCcw } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function HeroSection({
  portraitSrc,
  portraitMode,
  onPortraitUpload,
  onTogglePortraitMode,
  onResetPortrait,
  hasCustomPortrait,
}) {
  const fileInputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  const handleFile = (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    const url = URL.createObjectURL(file);
    onPortraitUpload(url);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    handleFile(file);
  };

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-14 lg:pt-28 lg:pb-16"
    >
      {/* Dramatic ambient crimson aura glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[6%] h-[520px] w-[520px] rounded-full bg-[#e11d48]/22 blur-[140px] animate-pulse-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 -left-24 h-[360px] w-[360px] rounded-full bg-[#9f1239]/18 blur-[120px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        {/* Left Column — Content */}
        <div className="lg:col-span-7">
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#e11d48]/40 bg-[#e11d48]/10 px-4 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff1e42] opacity-80" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ff1e42]" />
            </span>
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ff5370]">
              {PROFILE.eyebrow}
            </span>
          </div>

          {/* Large Bold Display Name */}
          <h1 className="mt-6 font-display text-5xl font-bold uppercase leading-[0.98] tracking-tight text-white sm:text-6xl xl:text-[5.25rem]">
            {PROFILE.fullName.split(' ').slice(0, 2).join(' ')}
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-100 to-[#ff3b5c]">
              {PROFILE.fullName.split(' ').slice(2).join(' ')}
              <span className="text-[#ff1e42]">.</span>
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-5 font-display text-lg font-medium tracking-wide text-zinc-100 sm:text-xl">
            IT Student{' '}
            <span className="mx-1.5 text-[#ff1e42]">•</span> Java &amp; Python Developer{' '}
            <span className="mx-1.5 text-[#ff1e42]">•</span> AI &amp; ML Enthusiast
          </p>

          {/* Concise Summary */}
          <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-400">
            {PROFILE.summary}
          </p>

          {/* Two Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-[#e11d48] hover:bg-[#ff1e42] px-7 py-3.5 text-sm font-bold uppercase tracking-[0.12em] text-white shadow-[0_0_28px_rgba(225,29,72,0.5)] hover:shadow-[0_0_40px_rgba(255,30,66,0.75)] transition-all hover:-translate-y-0.5"
            >
              Explore Projects
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.03] hover:border-[#e11d48]/70 hover:bg-[#e11d48]/10 px-7 py-3.5 text-sm font-bold uppercase tracking-[0.12em] text-white transition-all hover:-translate-y-0.5"
            >
              <Github className="h-4 w-4 text-[#ff3b5c]" />
              GitHub
            </a>
          </div>

          {/* Subtle quick info strip */}
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.07] pt-5 text-xs font-mono-tech text-zinc-400">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#e11d48]" />
              {PROFILE.location}
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Open to Entry-Level Roles
            </span>
          </div>
        </div>

        {/* Right Column — Dramatic Red-Lit Portrait Frame with Upload Slot */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            className={`group relative w-full max-w-[410px] rounded-3xl p-2 transition-all duration-500 ${
              dragging ? 'scale-[1.02] ring-2 ring-[#ff1e42]' : ''
            }`}
          >
            {/* Outer crimson ambient aura */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-[#e11d48]/35 via-transparent to-[#ff1e42]/28 blur-2xl opacity-75 group-hover:opacity-100 transition-opacity duration-500"
            />

            {/* Portrait frame */}
            <div className="relative overflow-hidden rounded-[1.5rem] border border-[#e11d48]/35 bg-[#0b080b] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.95)] aspect-[4/5]">
              {/* Top corner tech accents */}
              <span className="pointer-events-none absolute top-3.5 left-3.5 z-20 h-5 w-5 border-t-2 border-l-2 border-[#ff1e42]/80 rounded-tl-md" />
              <span className="pointer-events-none absolute top-3.5 right-3.5 z-20 h-5 w-5 border-t-2 border-r-2 border-[#ff1e42]/80 rounded-tr-md" />
              <span className="pointer-events-none absolute bottom-3.5 left-3.5 z-20 h-5 w-5 border-b-2 border-l-2 border-[#ff1e42]/80 rounded-bl-md" />
              <span className="pointer-events-none absolute bottom-3.5 right-3.5 z-20 h-5 w-5 border-b-2 border-r-2 border-[#ff1e42]/80 rounded-br-md" />

              {portraitSrc ? (
                <img
                  src={portraitSrc}
                  alt="Deva Ganesh V portrait with dramatic crimson lighting"
                  className={`h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03] ${
                    portraitMode === 'original' ? 'brightness-95 contrast-105' : ''
                  }`}
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                  <Upload className="h-10 w-10 text-[#ff1e42] mb-3" />
                  <p className="font-display text-lg font-semibold text-white">Upload Portrait</p>
                  <p className="mt-1 text-xs text-zinc-400">Drag &amp; drop or click to choose</p>
                </div>
              )}

              {/* Subtle crimson vignette overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-[#e11d48]/10 opacity-90"
              />
              {portraitMode === 'original' && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#e11d48]/28 via-transparent to-[#ff1e42]/20 mix-blend-screen"
                />
              )}

              {/* Drag overlay */}
              {dragging && (
                <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#070709]/85 backdrop-blur-sm">
                  <Upload className="h-10 w-10 text-[#ff1e42] mb-2 animate-bounce" />
                  <p className="font-display text-base font-semibold text-white">
                    Drop photo to update portrait
                  </p>
                </div>
              )}

              {/* Bottom caption */}
              <div className="absolute bottom-4 left-4 right-4 z-20 flex items-end justify-between gap-2">
                <div>
                  <p className="font-display text-sm font-bold tracking-wider text-white uppercase">
                    {PROFILE.fullName}
                  </p>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#ff5370]">
                    B.Tech IT • Developer
                  </p>
                </div>

                {/* Unobtrusive Portrait Controls */}
                <div className="flex items-center gap-1.5 opacity-85 sm:opacity-0 sm:group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-300">
                  {!hasCustomPortrait && (
                    <button
                      type="button"
                      onClick={onTogglePortraitMode}
                      title={
                        portraitMode === 'studio'
                          ? 'Preview original photo'
                          : 'Switch to red-lit studio portrait'
                      }
                      className="inline-flex h-8 items-center gap-1 rounded-full border border-white/20 bg-[#070709]/80 px-2.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-200 hover:border-[#ff1e42] hover:text-white backdrop-blur-md transition-colors cursor-pointer"
                    >
                      <Sparkles className="h-3 w-3 text-[#ff3b5c]" />
                      {portraitMode === 'studio' ? 'Orig' : 'Red FX'}
                    </button>
                  )}

                  {hasCustomPortrait && (
                    <button
                      type="button"
                      onClick={onResetPortrait}
                      title="Reset to default portrait"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#070709]/80 text-zinc-200 hover:border-[#ff1e42] hover:text-white backdrop-blur-md transition-colors cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    title="Upload your own portrait photo"
                    className="inline-flex h-8 items-center gap-1 rounded-full border border-[#e11d48]/60 bg-[#e11d48]/85 hover:bg-[#ff1e42] px-2.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md transition-colors cursor-pointer"
                  >
                    <Upload className="h-3 w-3" />
                    Photo
                  </button>
                </div>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  handleFile(file);
                  e.target.value = '';
                }}
              />
            </div>

            {/* Subtle helper hint */}
            <p className="mt-2.5 text-center font-mono-tech text-[10px] uppercase tracking-[0.18em] text-zinc-500">
              Hover portrait to swap or drop a custom photo
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
