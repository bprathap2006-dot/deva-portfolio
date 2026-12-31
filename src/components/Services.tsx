import React, { useRef, useEffect } from 'react';
import { Award, ArrowUpRight } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const Services: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 90%',
            once: true,
          },
        })
        .from(titleRef.current, { y: 18, opacity: 0, duration: 0.5, ease: 'power3.out', clearProps: 'opacity,transform' })
        .from(
          '.service-item',
          { y: 20, opacity: 0, duration: 0.45, stagger: 0.06, ease: 'power3.out', clearProps: 'opacity,transform' },
          '-=0.2'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative w-full text-gray-100 py-20 px-6 md:px-16 lg:px-24 flex flex-col items-center justify-center overflow-hidden border-t border-white/5"
    >
      {/* Section Title */}
      <div ref={titleRef} className="flex flex-col items-center text-center mb-12 z-10">
        <span className="text-[#a31515] font-bold uppercase text-[10px] md:text-xs tracking-[0.2em] mb-2 flex items-center gap-1.5">
          <img src="/assets/icon.svg" alt="" aria-hidden="true" className="w-4 h-4 object-contain" />
          Credentials
        </span>
        <h2 className="text-3xl md:text-5xl font-black tracking-tight uppercase text-white">
          CERTIFICATIONS.
        </h2>
        <div className="w-12 h-1 bg-[#a31515] mt-2 rounded-full" />
      </div>

      {/* Numbered glass rows — clickable PDF opens in new tab */}
      <ul className="grid-blur relative list-none p-0 m-0 w-full max-w-4xl flex flex-col gap-3 md:gap-4 z-10">
        {CERTIFICATIONS.map((cert, i) => {
          const rowInner = (
            <>
              <span className="glass-chip shrink-0 w-9 h-9 md:w-11 md:h-11 rounded-full flex items-center justify-center text-xs md:text-sm font-black tabular-nums text-gray-200 group-hover:text-white">
                {String(i + 1).padStart(2, '0')}
              </span>

              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-sm md:text-xl text-gray-100 group-hover:text-[#ff334b] transition-colors">
                  {cert.title}
                </h3>
                <p className="text-xs md:text-sm font-semibold text-gray-400 mt-1">
                  {cert.detail}
                </p>
              </div>

              {cert.pdfUrl ? (
                <div className="shrink-0 flex items-center gap-2.5">
                  <span className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-red-400 opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
                    View Certificate
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                  <span
                    aria-hidden="true"
                    className={`w-9 h-9 md:w-11 md:h-11 rounded-full flex items-center justify-center transition-colors ${
                      cert.highlight
                        ? 'glass-chip-red text-white'
                        : 'glass-chip text-gray-300 group-hover:text-white group-hover:border-red-500/50'
                    }`}
                  >
                    <ArrowUpRight
                      className="w-4 h-4 md:w-5 md:h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={2}
                    />
                  </span>
                </div>
              ) : (
                <span
                  aria-hidden="true"
                  className="shrink-0 glass-chip w-9 h-9 md:w-11 md:h-11 rounded-full flex items-center justify-center text-gray-300 group-hover:text-white"
                >
                  <Award className="w-4 h-4 md:w-5 md:h-5" strokeWidth={2} />
                </span>
              )}
            </>
          );

          return (
            <li key={cert.id} className="service-item">
              {cert.pdfUrl ? (
                <a
                  href={cert.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View certificate: ${cert.title} (opens PDF in new tab)`}
                  className="glass glass-grid-card group relative flex items-center gap-4 md:gap-6 p-4 md:p-5 rounded-3xl cursor-pointer outline-none"
                >
                  {rowInner}
                </a>
              ) : (
                <div className="glass glass-grid-card group relative flex items-center gap-4 md:gap-6 p-4 md:p-5 rounded-3xl">
                  {rowInner}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
};
