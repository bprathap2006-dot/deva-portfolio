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
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: width * 0.5, y: height * 0.35, targetX: width * 0.5, targetY: height * 0.35 };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Sharp glowing embers
    const emberCount = width < 768 ? 28 : 54;
    const embers = Array.from({ length: emberCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.2 + 0.6,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(Math.random() * 0.45 + 0.14),
      alpha: Math.random() * 0.65 + 0.25,
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: Math.random() * 0.025 + 0.01,
      hue: Math.random() > 0.35 ? '255, 30, 66' : '225, 29, 72',
    }));

    // Soft floating crimson bokeh orbs (like in the reference video)
    const bokehCount = width < 768 ? 4 : 7;
    const bokeh = Array.from({ length: bokehCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 52 + 26,
      vx: (Math.random() - 0.5) * 0.16,
      vy: (Math.random() - 0.5) * 0.14,
      alpha: Math.random() * 0.09 + 0.04,
      depth: Math.random() * 0.04 + 0.01,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth cursor interpolation
      mouse.x += (mouse.targetX - mouse.x) * 0.04;
      mouse.y += (mouse.targetY - mouse.y) * 0.04;

      // Subtle interactive crimson spotlight aura following mouse
      const spot = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 340);
      spot.addColorStop(0, 'rgba(225, 29, 72, 0.085)');
      spot.addColorStop(0.5, 'rgba(190, 18, 60, 0.025)');
      spot.addColorStop(1, 'rgba(7, 7, 9, 0)');
      ctx.fillStyle = spot;
      ctx.fillRect(0, 0, width, height);

      // Draw bokeh orbs
      for (const orb of bokeh) {
        if (!prefersReduced) {
          orb.x += orb.vx;
          orb.y += orb.vy;
          if (orb.x < -orb.r) orb.x = width + orb.r;
          if (orb.x > width + orb.r) orb.x = -orb.r;
          if (orb.y < -orb.r) orb.y = height + orb.r;
          if (orb.y > height + orb.r) orb.y = -orb.r;
        }
        const px = orb.x + (mouse.x - width * 0.5) * orb.depth;
        const py = orb.y + (mouse.y - height * 0.5) * orb.depth;

        const g = ctx.createRadialGradient(px, py, 0, px, py, orb.r);
        g.addColorStop(0, `rgba(255, 30, 66, ${orb.alpha * 1.4})`);
        g.addColorStop(0.55, `rgba(225, 29, 72, ${orb.alpha * 0.45})`);
        g.addColorStop(1, 'rgba(225, 29, 72, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, orb.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw rising ember particles
      for (const p of embers) {
        if (!prefersReduced) {
          p.x += p.vx + Math.sin(p.pulse) * 0.08;
          p.y += p.vy;
          p.pulse += p.pulseSpeed;

          if (p.y < -12) {
            p.y = height + 12;
            p.x = Math.random() * width;
          }
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
        }

        const flicker = 0.65 + 0.35 * Math.sin(p.pulse);
        const a = p.alpha * flicker;

        // Glow halo
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 3.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue}, ${a * 0.22})`;
        ctx.fill();

        // Core spark
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue}, ${a})`;
        ctx.fill();
      }

      if (!prefersReduced) {
        animationId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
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
