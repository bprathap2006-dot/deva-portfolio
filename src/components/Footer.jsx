import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#060508]/95">
      <div className="mx-auto max-w-6xl px-5 py-9 sm:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          {/* Left Wordmark */}
          <div className="text-center md:text-left">
            <a href="#top" className="font-display text-2xl font-bold uppercase text-white">
              <span className="text-[#ff1e42]">{PROFILE.brand.slice(0, 1)}</span>
              {PROFILE.brand.slice(1)}
              <span className="text-[#ff1e42]">.</span>
            </a>
            <p className="mt-0.5 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-zinc-500">
              IT Student &amp; Developer
            </p>
          </div>

          {/* Center Social Pills matching video frame_17! */}
          <div className="flex items-center gap-3">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/15 bg-white/[0.03] px-4 py-1.5 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-300 hover:border-[#ff1e42] hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/15 bg-white/[0.03] px-4 py-1.5 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-300 hover:border-[#ff1e42] hover:text-white transition-colors"
            >
              LinkedIn
            </a>
          </div>

          {/* Right Quick Links + Copyright */}
          <div className="text-center md:text-right">
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap justify-center gap-x-5 gap-y-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-400 md:justify-end"
            >
              <a href="#about" className="hover:text-white transition-colors">
                About
              </a>
              <a href="#skills" className="hover:text-white transition-colors">
                Skills
              </a>
              <a href="#projects" className="hover:text-white transition-colors">
                Projects
              </a>
              <a href="#experience" className="hover:text-white transition-colors">
                Certs
              </a>
              <a href="#contact" className="hover:text-white transition-colors">
                Contact
              </a>
            </nav>
            <p className="mt-2 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-zinc-600">
              © 2026 {PROFILE.displayName}. All rights reserved.
            </p>
          </div>
        </div>

        {/* Exact Declaration note from resume PDF */}
        <div className="mt-6 border-t border-white/[0.05] pt-4 text-center text-[11px] text-zinc-500">
          <span className="font-semibold uppercase tracking-wider text-zinc-400 mr-1.5">
            Declaration:
          </span>
          {PROFILE.declaration}
        </div>
      </div>
    </footer>
  );
}
