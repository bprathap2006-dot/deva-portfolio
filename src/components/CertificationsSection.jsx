import { useState } from 'react';
import { Award, BadgeCheck, Landmark, Code2 } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import RevealOnScroll from './RevealOnScroll';

const FILTERS = ['All', 'Technical', 'Credentials', 'Government'];

const CATEGORY_ICON = {
  Technical: Code2,
  Credentials: BadgeCheck,
  Government: Landmark,
};

export default function CertificationsSection() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered =
    activeFilter === 'All'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((c) => c.category === activeFilter);

  return (
    <section id="certifications" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <RevealOnScroll>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.26em] text-[#ff1e42]">
                Credentials &amp; Learning
              </p>
              <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
                Certifications<span className="text-[#ff1e42]">.</span>
              </h2>
            </div>

            {/* Clean Filter Pills */}
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter certifications"
            >
              {FILTERS.map((filter) => {
                const active = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(filter)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-all cursor-pointer ${
                      active
                        ? 'bg-[#e11d48] text-white shadow-[0_0_20px_rgba(225,29,72,0.5)]'
                        : 'border border-white/12 bg-white/[0.03] text-zinc-400 hover:border-[#e11d48]/50 hover:text-white'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>
        </RevealOnScroll>

        {/* 2-Column Glassmorphic Card Grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((cert, idx) => {
            const Icon = CATEGORY_ICON[cert.category] || Award;
            return (
              <RevealOnScroll key={cert.id} delay={idx * 45}>
                <div className="glass-card group flex h-full items-start gap-4 rounded-2xl p-5 hover:-translate-y-1">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#e11d48]/35 bg-[#e11d48]/12 text-[#ff3b5c] group-hover:bg-[#e11d48]/22 group-hover:shadow-[0_0_18px_rgba(255,30,66,0.4)] transition-all">
                    <Icon className="h-5 w-5" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h3 className="font-display text-base font-bold leading-snug text-white group-hover:text-[#fff1f2]">
                        {cert.title}
                      </h3>
                      <span className="shrink-0 rounded-full border border-[#e11d48]/40 bg-[#e11d48]/12 px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#ff8fa3]">
                        {cert.highlight}
                      </span>
                    </div>

                    <p className="mt-1.5 text-sm font-medium text-zinc-300">{cert.issuer}</p>

                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-tech text-[11px] text-zinc-500">
                      <span>{cert.detail}</span>
                      <span className="text-[#ff1e42]">•</span>
                      <span>{cert.date}</span>
                    </div>
                  </div>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
