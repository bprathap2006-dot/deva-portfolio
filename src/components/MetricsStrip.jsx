import { useEffect, useState } from 'react';
import { HIGHLIGHTS } from '../data/portfolioData';
import { useInView } from './RevealOnScroll';

function AnimatedCounter({ target, decimals = 0, suffix = '', start }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!start) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVal(target);
      return;
    }

    const duration = 1250;
    const startTime = performance.now();
    let raf;

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(target * eased);
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setVal(target);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target]);

  return (
    <span className="tabular-nums">
      {val.toFixed(decimals)}
      <span className="text-[#ff1e42]">{suffix}</span>
    </span>
  );
}

export default function MetricsStrip() {
  const [ref, isVisible] = useInView({ threshold: 0.25, rootMargin: '0px' });

  return (
    <section ref={ref} aria-label="Key highlights" className="relative z-10 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((item, idx) => (
            <div
              key={item.id}
              className="glass-card rounded-2xl p-6 text-center sm:text-left hover:-translate-y-1.5"
              style={{
                transitionDelay: `${idx * 70}ms`,
              }}
            >
              <div className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                {item.type === 'number' ? (
                  <AnimatedCounter
                    target={item.target}
                    decimals={item.decimals}
                    suffix={item.suffix}
                    start={isVisible}
                  />
                ) : (
                  <span>
                    {item.display.split(' ')[0]}{' '}
                    <span className="text-[#ff1e42]">{item.display.split(' ').slice(1).join(' ')}</span>
                  </span>
                )}
              </div>
              <p className="mt-2 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-200">
                {item.label}
              </p>
              <p className="mt-1 text-xs text-zinc-500">{item.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
