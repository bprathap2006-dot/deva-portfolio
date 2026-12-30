import { useEffect, useState } from 'react';
import { METRICS } from '../data/portfolioData';
import { useInView } from './RevealOnScroll';

function Counter({ target, decimals = 0, suffix = '', active }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!active) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVal(target);
      return;
    }

    const start = performance.now();
    const duration = 1200;
    let raf;

    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(target * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
      else setVal(target);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target]);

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
    <section ref={ref} aria-label="Key Metrics" className="relative z-10 py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Exact 3-column horizontal hairline glass strip matching video frame_06! */}
        <div className="glass-card grid grid-cols-1 divide-y divide-white/[0.08] rounded-2xl sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {METRICS.map((item) => (
            <div key={item.id} className="px-8 py-9 text-center sm:text-left">
              <div className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white">
                <Counter
                  target={item.target}
                  decimals={item.decimals}
                  suffix={item.suffix}
                  active={isVisible}
                />
              </div>
              <div className="mx-auto sm:mx-0 mt-3 h-[2px] w-7 bg-[#ff1e42] shadow-[0_0_8px_rgba(255,30,66,0.9)]" />
              <p className="mt-3 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-400">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
