import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SoftwareStrip } from './SoftwareStrip';
import { SKILL_CARDS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export const Skills: React.FC = () => {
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
          '.matrix-item',
          { y: 20, opacity: 0, duration: 0.45, stagger: 0.04, ease: 'power3.out', clearProps: 'opacity,transform' },
          '-=0.2'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative w-full text-gray-100 py-28 px-6 md:px-12 lg:px-20 flex flex-col items-center justify-center overflow-hidden border-t border-white/5"
    >
      {/* Section Title with Glitch Effect */}
      <div ref={titleRef} className="flex flex-col items-center text-center mb-16 z-10">
        <span className="text-[#a31515] font-bold uppercase text-sm md:text-base tracking-[0.2em] mb-2">
          What I Work With
        </span>
        <h2
          data-text="TECHNICAL SKILLS."
          className="skills-glitch-title text-4xl sm:text-5xl md:text-7xl font-black tracking-tight uppercase text-white"
        >
          TECHNICAL SKILLS.
        </h2>
        <div className="w-20 h-1.5 bg-[#a31515] mt-3 rounded-full" />
      </div>

      {/* 6 Skill Cards in 2 Columns — NO level badges */}
      <div className="relative w-full max-w-5xl z-10">
        <div className="red-halo" aria-hidden="true" />
        <div className="grid-blur relative grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-7">
          {SKILL_CARDS.map((skill) => (
            <div
              key={skill.name}
              className="matrix-item glass glass-grid-card group p-6 md:p-8 rounded-3xl flex flex-col justify-center gap-1"
            >
              <h3 className="font-bold text-lg md:text-2xl text-gray-100 group-hover:text-[#ff334b] transition-colors">
                {skill.name}
              </h3>
              <span className="text-xs md:text-sm font-semibold text-gray-400 uppercase tracking-wider">
                {skill.category}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack logo tiles */}
      <SoftwareStrip />
    </section>
  );
};
