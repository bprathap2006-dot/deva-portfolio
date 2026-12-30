import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { EXPERIENCE_AND_CERTS } from '../data/portfolioData';
import RevealOnScroll from './RevealOnScroll';

export default function ExperienceCertsAccordion() {
  const [openId, setOpenId] = useState('hannon');

  const toggle = (id) => {
    setOpenId((curr) => (curr === id ? null : id));
  };

  return (
    <section id="experience" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <RevealOnScroll>
          <div className="text-center">
            <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.26em] text-[#ff1e42]">
              Experience &amp; Credentials
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight text-white">
              Experience &amp; Certs<span className="text-[#ff1e42]">.</span>
            </h2>
          </div>
        </RevealOnScroll>

        {/* Exact stacked horizontal accordion rows matching video frames 13 & 14! */}
        <div className="mt-12 space-y-3">
          {EXPERIENCE_AND_CERTS.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <RevealOnScroll key={item.id} delay={idx * 40}>
                <div
                  className={`glass-card overflow-hidden rounded-2xl transition-all duration-300 ${
                    isOpen
                      ? 'border-[#ff1e42]/60 shadow-[0_0_32px_-8px_rgba(255,30,66,0.35)]'
                      : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggle(item.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-7 sm:py-5 text-left cursor-pointer"
                  >
                    <div className="flex items-start sm:items-center gap-4 min-w-0">
                      <span className="font-mono-tech text-xs font-bold text-[#ff3b5c] shrink-0 mt-1 sm:mt-0">
                        {item.num}
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display text-sm sm:text-base font-bold text-white leading-snug">
                          {item.title}
                        </h3>
                        <span
                          className={`mt-1.5 inline-block rounded-full px-2.5 py-0.5 font-mono-tech text-[9px] font-semibold uppercase tracking-[0.16em] ${
                            item.highlight
                              ? 'bg-[#e11d48] text-white'
                              : 'border border-white/15 bg-white/[0.04] text-zinc-400'
                          }`}
                        >
                          {item.badge}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 sm:gap-4 shrink-0">
                      <span className="hidden sm:inline-block font-mono-tech text-xs font-semibold text-zinc-300">
                        {item.rightLabel}
                      </span>
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-full border transition-all ${
                          isOpen
                            ? 'border-[#ff1e42] bg-[#e11d48] text-white'
                            : 'border-white/20 bg-white/[0.03] text-zinc-300 hover:border-[#ff1e42]/70 hover:text-white'
                        }`}
                      >
                        {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </span>
                    </div>
                  </button>

                  {/* Smooth Expandable Details */}
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="border-t border-white/[0.07] px-5 py-4 sm:px-7 sm:py-5 text-sm leading-relaxed text-zinc-300">
                        <p className="sm:hidden mb-2 font-mono-tech text-[11px] font-semibold text-[#ff5370]">
                          {item.rightLabel}
                        </p>
                        {item.details}
                      </div>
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
