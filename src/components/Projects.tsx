import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { PORTFOLIO_PROJECTS } from '../data/portfolioData';
import type { Project } from '../data/portfolioData';
import { gsap } from 'gsap';

interface ProjectsProps {
  onSelectProject: (p: Project) => void;
}

const CONFIG = {
  FOV: 42,
  CAM_Z: 9,
  CARD_W: 4.0,
  SPACING: 0.22,
  RAIL_SPAN: 1.5,
  FLY_SPAN: 0.42,
  HOLD: 0.18,
  RAIL: [
    [0, 3, -54],
    [-9, 1.8, -30],
    [-10, 0.4, -12],
    [-5.5, -0.3, -1],
    [0, -0.6, 2.8],
    [5.5, -0.3, -1],
    [10, 0.5, -10],
    [8, 1.5, -24],
    [1.8, 2.0, -32],
  ] as [number, number, number][],
  RAIL_MOBILE: [
    [0, 3, -46],
    [-3.8, 1.4, -24],
    [-3.2, 0, -7],
    [0, -0.5, 2.2],
    [3.2, 0, -7],
    [3.8, 1.4, -22],
    [1, 2.2, -30],
  ] as [number, number, number][],
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

function getTotalSpan(count: number) {
  return CONFIG.RAIL_SPAN + CONFIG.FLY_SPAN + (count - 1) * CONFIG.SPACING + CONFIG.HOLD;
}

function getCardProgress(scrollNorm: number, index: number, total: number) {
  const r = clamp01(scrollNorm) * getTotalSpan(total) - index * CONFIG.SPACING;
  return {
    rail: clamp01(r / CONFIG.RAIL_SPAN),
    fly: clamp01((r - CONFIG.RAIL_SPAN) / CONFIG.FLY_SPAN),
    opacity: r <= 0 ? 0 : Math.min(1, r / 0.12),
  };
}

function computeGridCells(count: number, width: number, height: number, fov: number, camZ: number) {
  const vFovRad = (fov / 2) * (Math.PI / 180);
  const viewH = 2 * camZ * Math.tan(vFovRad);
  const aspect = width / height;
  const viewW = viewH * aspect;
  // Two equal columns centred on desktop, stacked on mobile
  const cols = count === 2 ? (width < 768 ? 1 : 2) : aspect < 0.8 ? 2 : 3;
  const rows = Math.ceil(count / cols);
  const topFrac = Math.min(0.42, Math.max(0.28, 240 / Math.max(height, 1)));
  const topReserved = viewH * topFrac;
  const availH = viewH - topReserved - viewH * 0.08;
  const gap = Math.min(viewW, viewH) * (cols === 1 ? 0.04 : 0.045);
  const cardAspect = 16 / 9;
  const maxWidthFrac = cols === 1 ? 0.88 : 0.86;
  let cellW = Math.min(
    (viewW * maxWidthFrac - gap * (cols - 1)) / cols,
    ((availH - gap * (rows - 1)) / rows) * cardAspect
  );
  if (count === 2 && cols === 2) {
    cellW = Math.min(cellW, viewW * 0.40);
  }
  cellW = Math.max(cellW, 0.5);
  const cellH = cellW / cardAspect;
  const totalGridW = cols * cellW + (cols - 1) * gap;
  const totalGridH = rows * cellH + (rows - 1) * gap;
  const startY = viewH / 2 - topReserved - (availH - totalGridH) / 2;

  const cells = Array.from({ length: count }, (_, idx) => {
    const c = idx % cols;
    const r = Math.floor(idx / cols);
    return {
      x: -totalGridW / 2 + cellW / 2 + c * (cellW + gap),
      y: startY - cellH / 2 - r * (cellH + gap),
      side: cols > 1 && c === 0 ? -1 : cols > 1 && c === cols - 1 ? 1 : 0,
      vert: r === 0 ? 1 : r === rows - 1 ? -1 : 0,
    };
  });

  return { cells, cellW, cellH, cols, rows };
}

const ASPECT_16_9 = 16 / 9;

/** Render crisp high-DPI designed glass card texture (large 01 / 02 + title, NO fake screenshots!) */
function createGlassCardTexture(project: Project): THREE.CanvasTexture {
  const W = 1280;
  const H = 720;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  // Deep dark obsidian-crimson glass base
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#120c11');
  bg.addColorStop(0.55, '#0a080c');
  bg.addColorStop(1, '#1d0910');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Bottom crimson bloom
  const glow = ctx.createRadialGradient(W * 0.5, H * 1.15, 20, W * 0.5, H * 0.95, W * 0.62);
  glow.addColorStop(0, 'rgba(255, 30, 56, 0.42)');
  glow.addColorStop(0.5, 'rgba(163, 21, 21, 0.14)');
  glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Subtle top-left glass specular wash
  const sheen = ctx.createLinearGradient(0, 0, W * 0.55, H * 0.45);
  sheen.addColorStop(0, 'rgba(255, 255, 255, 0.08)');
  sheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, W, H);

  // Oversized faint hollow/tinted number watermark on right
  ctx.save();
  ctx.font = '700 340px "General Sans", system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'top';
  ctx.fillStyle = 'rgba(255, 42, 66, 0.11)';
  ctx.strokeStyle = 'rgba(255, 90, 110, 0.32)';
  ctx.lineWidth = 3;
  ctx.fillText(project.number, W - 70, 30);
  ctx.strokeText(project.number, W - 70, 30);
  ctx.restore();

  // Top-left subtitle label
  ctx.font = '700 28px "General Sans", system-ui, sans-serif';
  ctx.fillStyle = '#ff3b52';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(project.subtitle.toUpperCase(), 80, 96);

  // Red accent bar
  ctx.fillStyle = '#d81e2f';
  ctx.fillRect(80, 146, 86, 6);

  // Wrapped bold title
  ctx.font = '700 62px "General Sans", system-ui, sans-serif';
  ctx.fillStyle = '#ffffff';
  const words = project.title.split(' ');
  const maxW = W - 260;
  let line = '';
  let y = 200;
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line, 80, y);
      line = w;
      y += 76;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, 80, y);

  // Bottom hint
  ctx.font = '600 24px "General Sans", system-ui, sans-serif';
  ctx.fillStyle = 'rgba(229, 231, 235, 0.65)';
  ctx.fillText('CLICK TO READ DETAILS  →', 80, H - 96);

  // Hairline glass border
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, W - 4, H - 4);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  return tex;
}

const VERT_SHADER = `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`;

const FRAG_SHADER = `
  uniform sampler2D map;
  uniform float uOpacity;
  uniform float uHover;
  varying vec2 vUv;
  float rbox(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
  void main() {
    vec2 uv = vUv;
    if (!gl_FrontFacing) uv.x = 1.0 - uv.x;
    vec2 p = (uv - 0.5) * vec2(${ASPECT_16_9.toFixed(4)}, 1.0);
    float d = rbox(p, vec2(${(ASPECT_16_9 / 2).toFixed(4)}, 0.5), 0.07);
    float mask = 1.0 - smoothstep(-0.003, 0.003, d);
    if (mask < 0.01) discard;
    vec3 col = texture2D(map, uv).rgb;
    col *= 0.92 + 0.18 * uHover;
    col += vec3(1.0) * 0.05 * smoothstep(0.55, 1.0, uv.y) * (1.0 - uv.x * 0.6);
    col += vec3(1.0, 0.12, 0.2) * 0.16 * uHover * smoothstep(0.45, 0.0, uv.y);
    float rim = smoothstep(-0.022, -0.004, d);
    vec3 rimCol = mix(vec3(0.75, 0.75, 0.8), vec3(1.0, 0.3, 0.38), uHover);
    col = mix(col, rimCol, rim * (0.38 + 0.4 * uHover));
    gl_FragColor = vec4(col, mask * uOpacity);
  }
`;

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const containerRef = useRef<HTMLElement>(null);
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const onSelectRef = useRef(onSelectProject);
  onSelectRef.current = onSelectProject;

  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const targets = Array.from(el.querySelectorAll('[data-project-heading] > *')) as HTMLElement[];
    const ctx = gsap.context(() => {
      gsap.from(targets, {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'opacity,transform',
      });
    }, el);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setFallbackMode(true);
      return;
    }
    const container = containerRef.current;
    const canvasWrap = canvasWrapRef.current;
    const tooltip = tooltipRef.current;
    if (!container || !canvasWrap) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      setFallbackMode(true);
      return;
    }

    const isMobile = window.matchMedia('(max-width: 768px), (pointer: coarse)').matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.setClearColor(0, 0);
    canvasWrap.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block';

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(CONFIG.FOV, 1, 0.1, 200);
    camera.position.set(0, 0, CONFIG.CAM_Z);

    const railPoints = (isMobile ? CONFIG.RAIL_MOBILE : CONFIG.RAIL).map(([x, y, z]) => new THREE.Vector3(x, y, z));
    const spline = new THREE.CatmullRomCurve3(railPoints, false, 'centripetal');

    const samplePts: THREE.Vector3[] = [];
    const sampleTangs: THREE.Vector3[] = [];
    for (let i = 0; i <= 400; i++) {
      samplePts.push(spline.getPointAt(i / 400));
      sampleTangs.push(spline.getTangentAt(i / 400));
    }

    const sampleSpline = (tNorm: number, outPos: THREE.Vector3, outTang: THREE.Vector3) => {
      const scaled = Math.max(0, Math.min(1, tNorm)) * 400;
      const idx = Math.min(Math.floor(scaled), 399);
      const frac = scaled - idx;
      outPos.lerpVectors(samplePts[idx], samplePts[idx + 1], frac);
      outTang.lerpVectors(sampleTangs[idx], sampleTangs[idx + 1], frac).normalize();
    };

    const cardGeom = new THREE.PlaneGeometry(ASPECT_16_9, 1, 24, 14);

    const cards = PORTFOLIO_PROJECTS.map((proj, idx) => {
      const tex = createGlassCardTexture(proj);
      const mat = new THREE.ShaderMaterial({
        vertexShader: VERT_SHADER,
        fragmentShader: FRAG_SHADER,
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false,
        uniforms: {
          map: { value: tex },
          uOpacity: { value: 0 },
          uHover: { value: 0 },
        },
      });
      const mesh = new THREE.Mesh(cardGeom, mat);
      mesh.userData.index = idx;
      scene.add(mesh);
      return { project: proj, mesh, mat, tex, hover: 0 };
    });

    let viewW = 1;
    let viewH = 1;
    let gridInfo: ReturnType<typeof computeGridCells> | null = null;

    const onResize = () => {
      viewW = canvasWrap.clientWidth;
      viewH = canvasWrap.clientHeight;
      renderer.setSize(viewW, viewH, false);
      camera.aspect = viewW / viewH;
      camera.updateProjectionMatrix();
      gridInfo = computeGridCells(cards.length, viewW, viewH, CONFIG.FOV, CONFIG.CAM_Z);
    };
    onResize();
    window.addEventListener('resize', onResize);

    let scrollTarget = 0;
    let scrollCurrent = 0;
    let isSectionIntersecting = false;

    const onScroll = () => {
      const rect = container.getBoundingClientRect();
      const scrollRange = rect.height - window.innerHeight;
      scrollTarget = scrollRange > 0 ? Math.max(0, Math.min(1, -rect.top / scrollRange)) : 0;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const io = new IntersectionObserver(
      ([entry]) => {
        isSectionIntersecting = entry.isIntersecting;
      },
      { rootMargin: '250px' }
    );
    io.observe(canvasWrap);

    const raycaster = new THREE.Raycaster();
    const mouseNdc = new THREE.Vector2(9, 9);
    let hoverIndex = -1;
    let ptrX = 0;
    let ptrY = 0;
    let downX = 0;
    let downY = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvasWrap.getBoundingClientRect();
      ptrX = e.clientX - rect.left;
      ptrY = e.clientY - rect.top;
      mouseNdc.set((ptrX / rect.width) * 2 - 1, -(ptrY / rect.height) * 2 + 1);
    };
    const onPointerLeave = () => mouseNdc.set(9, 9);
    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
      onPointerMove(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 8) return;
      onPointerMove(e);
      checkRaycast();
      if (hoverIndex >= 0) {
        onSelectRef.current(cards[hoverIndex].project);
      }
    };
    const checkRaycast = () => {
      raycaster.setFromCamera(mouseNdc, camera);
      const hits = raycaster.intersectObjects(
        cards.filter((c) => c.mat.uniforms.uOpacity.value > 0.3).map((c) => c.mesh)
      );
      hoverIndex = hits.length ? hits[0].object.userData.index : -1;
    };

    canvasWrap.addEventListener('pointermove', onPointerMove);
    canvasWrap.addEventListener('pointerleave', onPointerLeave);
    canvasWrap.addEventListener('pointerdown', onPointerDown);
    canvasWrap.addEventListener('pointerup', onPointerUp);

    const ptPos = new THREE.Vector3();
    const ptTang = new THREE.Vector3();
    const flatTang = new THREE.Vector3();
    const normVec = new THREE.Vector3();
    const upVec = new THREE.Vector3(0, 1, 0);
    const rotMat = new THREE.Matrix4();
    const baseQuat = new THREE.Quaternion();
    const identityQuat = new THREE.Quaternion();
    const bankQuat = new THREE.Quaternion();
    const gridPos = new THREE.Vector3();
    const ctrlPos = new THREE.Vector3();
    const railEndPos = new THREE.Vector3();
    const tempVec = new THREE.Vector3();

    let lastTime = performance.now();
    let animId = 0;

    const renderLoop = (timeNow: number) => {
      animId = requestAnimationFrame(renderLoop);
      const dt = Math.min((timeNow - lastTime) / 1000, 0.05);
      lastTime = timeNow;

      if (!isSectionIntersecting || document.hidden) return;

      scrollCurrent += (scrollTarget - scrollCurrent) * (1 - Math.exp(-7 * dt));
      if (Math.abs(scrollTarget - scrollCurrent) < 1e-5) scrollCurrent = scrollTarget;
      if (!gridInfo) return;

      cards.forEach((c, idx) => {
        const prog = getCardProgress(scrollCurrent, idx, cards.length);
        sampleSpline(prog.rail, ptPos, ptTang);

        flatTang.set(ptTang.x, 0, ptTang.z);
        if (flatTang.lengthSq() < 1e-4) flatTang.set(1, 0, 0);
        flatTang.normalize();
        normVec.crossVectors(flatTang, upVec).normalize();
        if (normVec.z < 0) normVec.negate();

        rotMat.makeBasis(tempVec.crossVectors(upVec, normVec).normalize(), upVec, normVec);
        baseQuat.setFromRotationMatrix(rotMat);

        const cardScale = CONFIG.CARD_W / ASPECT_16_9;
        const cell = gridInfo!.cells[idx];

        if (prog.fly <= 0) {
          c.mesh.position.copy(ptPos);
          c.mesh.quaternion.copy(baseQuat);
          c.mesh.scale.setScalar(cardScale);
        } else {
          sampleSpline(1, railEndPos, ptTang);
          gridPos.set(cell.x, cell.y, 0);
          ctrlPos.set(cell.x + cell.side * gridInfo!.cellW * 0.9, cell.y + cell.vert * gridInfo!.cellH * 1.4, 1.2);

          const tEased = easeInOutCubic(prog.fly);
          const invT = 1 - tEased;

          c.mesh.position.set(
            invT * invT * railEndPos.x + 2 * invT * tEased * ctrlPos.x + tEased * tEased * gridPos.x,
            invT * invT * railEndPos.y + 2 * invT * tEased * ctrlPos.y + tEased * tEased * gridPos.y,
            invT * invT * railEndPos.z + 2 * invT * tEased * ctrlPos.z + tEased * tEased * gridPos.z
          );

          identityQuat.identity();
          c.mesh.quaternion.copy(baseQuat).slerp(identityQuat, tEased);
          bankQuat.setFromAxisAngle(tempVec.set(0, 0, 1), Math.sin(Math.PI * tEased) * 0.18 * (cell.side || cell.vert || 1));
          c.mesh.quaternion.multiply(bankQuat);
          c.mesh.scale.setScalar(THREE.MathUtils.lerp(cardScale, gridInfo!.cellH, tEased));
        }

        c.mesh.renderOrder = Math.round(c.mesh.position.z * 100);
        c.hover += ((idx === hoverIndex ? 1 : 0) - c.hover) * (1 - Math.exp(-10 * dt));
        c.mat.uniforms.uHover.value = c.hover;
        c.mesh.scale.multiplyScalar(1 + c.hover * 0.045);
        c.mat.uniforms.uOpacity.value = prog.opacity;
        c.mesh.visible = prog.opacity > 0.001;
      });

      scene.updateMatrixWorld(true);
      checkRaycast();
      canvasWrap.style.cursor = hoverIndex >= 0 ? 'pointer' : '';

      if (tooltip) {
        if (hoverIndex >= 0) {
          const hoveredProj = cards[hoverIndex].project;
          if (tooltip.dataset.id !== hoveredProj.id) {
            tooltip.dataset.id = hoveredProj.id;
            (tooltip.querySelector('[data-t]') as HTMLElement).textContent = hoveredProj.title;
            (tooltip.querySelector('[data-s]') as HTMLElement).textContent = hoveredProj.subtitle;
            (tooltip.querySelector('[data-c]') as HTMLElement).textContent = hoveredProj.category;
          }
          tooltip.style.opacity = '1';
          const maxLeft = viewW - tooltip.offsetWidth - 8;
          const maxTop = viewH - tooltip.offsetHeight - 8;
          tooltip.style.transform = `translate(${Math.max(8, Math.min(ptrX + 18, maxLeft))}px, ${Math.max(8, Math.min(ptrY + 18, maxTop))}px)`;
        } else {
          tooltip.style.opacity = '0';
        }
      }

      renderer.render(scene, camera);
      canvasWrap.setAttribute('data-scene-ready', '1');
    };

    animId = requestAnimationFrame(renderLoop);

    return () => {
      cancelAnimationFrame(animId);
      io.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      canvasWrap.removeEventListener('pointermove', onPointerMove);
      canvasWrap.removeEventListener('pointerleave', onPointerLeave);
      canvasWrap.removeEventListener('pointerdown', onPointerDown);
      canvasWrap.removeEventListener('pointerup', onPointerUp);
      cards.forEach((c) => {
        c.mat.dispose();
        c.tex.dispose();
      });
      cardGeom.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  const headerContent = (
    <div data-project-heading className="flex flex-col items-center text-center">
      <span className="text-[#a31515] font-bold uppercase text-sm md:text-base tracking-[0.2em] mb-2">
        Featured Works
      </span>
      <h2 className="text-5xl md:text-7xl font-black tracking-tight uppercase text-white">
        PROJECTS.
      </h2>
      <div className="w-20 h-1.5 bg-[#a31515] mt-3 rounded-full" />
    </div>
  );

  return fallbackMode ? (
    <section id="projects" ref={containerRef} className="relative w-full text-gray-100 py-28 px-4 md:px-10 border-t border-white/5">
      {headerContent}
      <div className="max-w-5xl mx-auto mt-14 grid grid-cols-1 md:grid-cols-2 gap-8">
        {PORTFOLIO_PROJECTS.map((proj) => (
          <button
            key={proj.id}
            onClick={() => onSelectProject(proj)}
            className="glass glass-panel-card relative overflow-hidden rounded-3xl p-8 text-left group hover:scale-[1.02] transition-transform duration-300 flex flex-col justify-between min-h-[260px]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-6 top-3 font-black text-8xl text-red-500/15 select-none"
            >
              {proj.number}
            </span>
            <div className="relative z-10">
              <span className="text-xs uppercase tracking-[0.2em] text-red-400 font-bold">
                {proj.subtitle}
              </span>
              <h3 className="text-2xl font-black text-white mt-2 pr-14">{proj.title}</h3>
              <p className="text-gray-300 text-sm mt-3 leading-relaxed">{proj.description}</p>
            </div>
            {proj.tags.length > 0 && (
              <div className="relative z-10 flex flex-wrap gap-2 mt-6">
                {proj.tags.map((t) => (
                  <span key={t} className="glass-chip px-3 py-1 rounded-full text-xs text-gray-200">
                    {t}
                  </span>
                ))}
              </div>
            )}
          </button>
        ))}
      </div>
    </section>
  ) : (
    <section id="projects" ref={containerRef} className="relative w-full text-gray-100 border-t border-white/5" style={{ height: '300vh' }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div className="absolute inset-x-0 top-20 md:top-24 z-20 px-4 pointer-events-none">
          {headerContent}
        </div>
        <div ref={canvasWrapRef} className="absolute inset-0 z-10" data-no-ripple aria-label="Featured projects" role="region" />
        <div
          ref={tooltipRef}
          className="pointer-events-none absolute left-0 top-0 z-30 glass rounded-xl px-4 py-3 transition-opacity duration-200 max-w-[18rem]"
          style={{ opacity: 0 }}
        >
          <span data-c className="block text-[10px] uppercase tracking-[0.2em] text-red-400 font-bold" />
          <span data-t className="block text-base font-black text-white leading-tight mt-0.5" />
          <span data-s className="block text-xs text-gray-400 mt-0.5" />
        </div>
      </div>
    </section>
  );
};
