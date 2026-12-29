import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#050507]/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <a
              href="#top"
              className="font-display text-2xl font-bold tracking-tight text-white"
            >
              {PROFILE.brand.replace('.', '')}
              <span className="text-[#ff1e42]">.</span>
            </a>
            <p className="mt-1 text-xs text-zinc-500">
              {PROFILE.displayName} — IT Student &amp; Software Developer
            </p>
          </div>

          <nav
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-400"
            aria-label="Footer navigation"
          >
            <a href="#projects" className="hover:text-white transition-colors">
              Projects
            </a>
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
            <a href="#certifications" className="hover:text-white transition-colors">
              Certs
            </a>
            <a href="#skills" className="hover:text-white transition-colors">
              Skills
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Contact
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/[0.06] pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl leading-relaxed">
            <span className="font-semibold text-zinc-400">Declaration:</span> {PROFILE.declaration}
          </p>
          <p className="shrink-0 font-mono-tech text-[11px]">
            © {new Date().getFullYear()} {PROFILE.displayName}
          </p>
        </div>
      </div>
    </footer>
  );
}
