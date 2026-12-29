import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'certifications', label: 'Experience & Certs' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#070709]/82 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.65)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Brand Mark */}
        <a
          href="#top"
          aria-label="Deva Ganesh V — Home"
          className="group flex items-center gap-2 font-display text-2xl font-bold tracking-tight text-white"
        >
          <span>
            DGV
            <span className="text-[#ff1e42] transition-all duration-300 group-hover:drop-shadow-[0_0_10px_rgba(255,30,66,0.9)]">
              .
            </span>
          </span>
          <span className="hidden xl:inline-block font-mono-tech text-[10px] font-medium uppercase tracking-[0.22em] text-zinc-500 border-l border-white/15 pl-2.5 ml-1">
            Deva Ganesh V
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const active = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                  active ? 'text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {link.label}
                <span
                  className={`absolute left-3.5 right-3.5 bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#e11d48] to-[#ff1e42] transition-all duration-300 ${
                    active ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="btn-shimmer hidden sm:inline-flex items-center justify-center rounded-full bg-[#e11d48] hover:bg-[#ff1e42] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-[0_0_24px_rgba(225,29,72,0.45)] hover:shadow-[0_0_32px_rgba(255,30,66,0.7)] transition-all"
          >
            Contact Me
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-zinc-200 hover:border-[#e11d48]/50 hover:text-white transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`lg:hidden overflow-hidden border-b border-white/[0.08] bg-[#09090d]/95 backdrop-blur-xl transition-all duration-300 ${
          mobileOpen ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0 border-transparent'
        }`}
      >
        <nav className="flex flex-col gap-1 px-6 py-5" aria-label="Mobile navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-zinc-300 hover:bg-[#e11d48]/12 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="mt-3 inline-flex items-center justify-center rounded-full bg-[#e11d48] hover:bg-[#ff1e42] px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-[0_0_24px_rgba(225,29,72,0.45)]"
          >
            Contact Me • {PROFILE.brand}
          </a>
        </nav>
      </div>
    </header>
  );
}
