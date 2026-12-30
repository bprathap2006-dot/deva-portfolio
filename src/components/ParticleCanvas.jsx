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

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    // Floating sharp ember sparks
    const sparkCount = w < 768 ? 32 : 64;
    const sparks = Array.from({ length: sparkCount }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2.1 + 0.55,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -(Math.random() * 0.42 + 0.12),
      a: Math.random() * 0.65 + 0.25,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.025 + 0.01,
    }));

    // Soft glowing crimson bokeh spheres (like video frames 06-18!)
    const orbCount = w < 768 ? 5 : 9;
    const orbs = Array.from({ length: orbCount }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 44 + 18,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.16,
      a: Math.random() * 0.16 + 0.06,
    }));

    const render = () => {
      ctx.clearRect(0, 0, w, h);

      // Left-side subtle magenta-crimson atmospheric glow wash like video frames 06-18
      const bgGlow = ctx.createRadialGradient(w * 0.18, h * 0.55, 0, w * 0.18, h * 0.55, Math.max(w, h) * 0.62);
      bgGlow.addColorStop(0, 'rgba(225, 29, 72, 0.14)');
      bgGlow.addColorStop(0.5, 'rgba(159, 18, 57, 0.05)');
      bgGlow.addColorStop(1, 'rgba(7, 7, 9, 0)');
      ctx.fillStyle = bgGlow;
      ctx.fillRect(0, 0, w, h);

      // Glowing bokeh orbs
      for (const orb of orbs) {
        if (!prefersReduced) {
          orb.x += orb.vx;
          orb.y += orb.vy;
          if (orb.x < -orb.r) orb.x = w + orb.r;
          if (orb.x > w + orb.r) orb.x = -orb.r;
          if (orb.y < -orb.r) orb.y = h + orb.r;
          if (orb.y > h + orb.r) orb.y = -orb.r;
        }
        const g = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r);
        g.addColorStop(0, `rgba(255, 30, 66, ${orb.a})`);
        g.addColorStop(0.45, `rgba(225, 29, 72, ${orb.a * 0.45})`);
        g.addColorStop(1, 'rgba(225, 29, 72, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Drifting sparks
      for (const s of sparks) {
        if (!prefersReduced) {
          s.x += s.vx;
          s.y += s.vy;
          s.phase += s.speed;
          if (s.y < -10) {
            s.y = h + 10;
            s.x = Math.random() * w;
          }
          if (s.x < -10) s.x = w + 10;
          if (s.x > w + 10) s.x = -10;
        }
        const alpha = s.a * (0.65 + 0.35 * Math.sin(s.phase));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * 3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 30, 66, ${alpha * 0.22})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 92, 118, ${alpha})`;
        ctx.fill();
      }

      if (!prefersReduced) {
        animationId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener('resize', onResize);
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
