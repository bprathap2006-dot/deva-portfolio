import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Certs' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveId(visible[0].target.id);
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
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/[0.08] bg-[#070709]/85 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.65)]'
          : 'border-b border-white/[0.04] bg-[#070709]/40 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Left Wordmark matching video (first letter crimson accent like ASWIN.) */}
        <a
          href="#top"
          className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-white"
        >
          <span className="text-[#ff1e42]">{PROFILE.brand.slice(0, 1)}</span>
          {PROFILE.brand.slice(1)}
          <span className="text-[#ff1e42]">.</span>
        </a>

        {/* Center Nav Links */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const active = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors ${
                  active ? 'text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right Crimson Pill CTA */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="btn-shimmer hidden sm:inline-flex items-center justify-center rounded-full bg-[#e11d48] hover:bg-[#ff1e42] px-5 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-white shadow-[0_0_22px_rgba(225,29,72,0.5)] hover:shadow-[0_0_30px_rgba(255,30,66,0.75)] transition-all"
          >
            Let&apos;s Talk
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-zinc-200 hover:border-[#e11d48]/60 hover:text-white md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden overflow-hidden border-b border-white/[0.08] bg-[#09080c]/95 backdrop-blur-xl transition-all duration-300 ${
          mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 border-transparent'
        }`}
      >
        <nav className="flex flex-col gap-1 px-5 py-4" aria-label="Mobile navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-300 hover:bg-[#e11d48]/15 hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="mt-2 inline-flex items-center justify-center rounded-full bg-[#e11d48] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-white"
          >
            Let&apos;s Talk
          </a>
        </nav>
      </div>
    </header>
  );
}
