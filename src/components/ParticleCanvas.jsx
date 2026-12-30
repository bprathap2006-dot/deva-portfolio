import { useEffect, useRef } from 'react';

export default function ParticleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationId;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    let scrollY = window.scrollY;
    let prevScrollY = window.scrollY;
    let scrollVel = 0;

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, { passive: true });

    // Multi-depth twinkling ember sparks
    const sparkCount = w < 768 ? 36 : 74;
    const sparks = Array.from({ length: sparkCount }, () => {
      const depth = Math.random() * 0.8 + 0.25;
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        r: (Math.random() * 1.9 + 0.5) * depth,
        vx: (Math.random() - 0.5) * 0.24,
        vy: -(Math.random() * 0.45 + 0.14) * depth,
        depth,
        a: Math.random() * 0.65 + 0.25,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.028 + 0.012,
      };
    });

    // Large glowing crimson bokeh orbs (matching video frames 10-38!)
    const orbCount = w < 768 ? 6 : 11;
    const orbs = Array.from({ length: orbCount }, () => {
      const depth = Math.random() * 0.55 + 0.2;
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 48 + 20,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.16,
        depth,
        a: Math.random() * 0.19 + 0.07,
      };
    });

    const render = () => {
      ctx.clearRect(0, 0, w, h);

      // Compute smooth scroll velocity boost so embers rush slightly when scrolling
      const delta = scrollY - prevScrollY;
      prevScrollY = scrollY;
      scrollVel += (delta - scrollVel) * 0.12;
      const velBoost = Math.max(-12, Math.min(12, scrollVel * 0.28));

      // Signature diagonal crimson/magenta ambient wash (matches t=11s-38s in video)
      const gradX = w * (0.16 + Math.sin(scrollY * 0.0007) * 0.08);
      const gradY = h * (0.54 + Math.cos(scrollY * 0.0005) * 0.1);
      const wash = ctx.createRadialGradient(gradX, gradY, 0, gradX, gradY, Math.max(w, h) * 0.68);
      wash.addColorStop(0, 'rgba(225, 29, 72, 0.19)');
      wash.addColorStop(0.42, 'rgba(159, 18, 57, 0.08)');
      wash.addColorStop(1, 'rgba(7, 7, 9, 0)');
      ctx.fillStyle = wash;
      ctx.fillRect(0, 0, w, h);

      // Glowing bokeh orbs with parallax shift
      for (const orb of orbs) {
        if (!prefersReduced) {
          orb.x += orb.vx;
          orb.y += orb.vy - velBoost * orb.depth * 0.45;
          if (orb.x < -orb.r * 1.5) orb.x = w + orb.r;
          if (orb.x > w + orb.r * 1.5) orb.x = -orb.r;
          if (orb.y < -orb.r * 1.5) orb.y = h + orb.r;
          if (orb.y > h + orb.r * 1.5) orb.y = -orb.r;
        }
        const g = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r);
        g.addColorStop(0, `rgba(255, 30, 66, ${orb.a * 1.35})`);
        g.addColorStop(0.42, `rgba(225, 29, 72, ${orb.a * 0.48})`);
        g.addColorStop(1, 'rgba(225, 29, 72, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Drifting sparks
      for (const s of sparks) {
        if (!prefersReduced) {
          s.x += s.vx + Math.sin(s.phase) * 0.07;
          s.y += s.vy - velBoost * s.depth * 0.85;
          s.phase += s.speed;
          if (s.y < -12) {
            s.y = h + 12;
            s.x = Math.random() * w;
          } else if (s.y > h + 12) {
            s.y = -12;
            s.x = Math.random() * w;
          }
          if (s.x < -12) s.x = w + 12;
          if (s.x > w + 12) s.x = -12;
        }

        const alpha = s.a * (0.6 + 0.4 * Math.sin(s.phase));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * 3.1, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 30, 66, ${alpha * 0.22})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 110, 134, ${alpha})`;
        ctx.fill();
      }

      if (!prefersReduced) {
        animationId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
