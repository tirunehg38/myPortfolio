import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

const STAR_COUNT = 950;
const MICRO_ORB_COUNT = 140;
const GALAXY_ARMS = 4;

// Color palette matched to styles/tokens.css & sections/Projects.jsx
const PALETTE = [
  { r: 248, g: 212, b: 154 }, // Warm Gold (#f8d49a)
  { r: 251, g: 224, b: 179 }, // Peach (#fbe0b3)
  { r: 216, g: 130, b: 120 }, // Rose (#d88278)
  { r: 217, g: 164, b: 156 }, // Terracotta (#d9a49c)
  { r: 93, g: 122, b: 148 },  // Slate Blue (#5d7a94)
  { r: 139, g: 92, b: 246 },  // Cosmic Violet (#8b5cf6)
];

function createSeededRandom(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function pickPaletteIndex(radiusRatio, rand) {
  const jitter = rand();
  if (radiusRatio < 0.22) {
    return jitter > 0.45 ? 0 : 1; // Gold / Peach core
  }
  if (radiusRatio < 0.5) {
    if (jitter < 0.35) return 0;
    return jitter > 0.65 ? 2 : 3; // Gold -> Rose / Terracotta
  }
  if (radiusRatio < 0.78) {
    if (jitter < 0.3) return 3;
    return jitter > 0.6 ? 5 : 4; // Terracotta -> Slate / Violet
  }
  return jitter > 0.45 ? 4 : 5; // Slate Blue / Cosmic Violet outer arms
}

function createGlowSprites() {
  return PALETTE.map(({ r, g, b }) => {
    const sprite = document.createElement("canvas");
    sprite.width = 32;
    sprite.height = 32;
    const sctx = sprite.getContext("2d");
    if (!sctx) return sprite;

    const grad = sctx.createRadialGradient(16, 16, 0, 16, 16, 16);
    grad.addColorStop(0, "rgba(255, 250, 242, 0.95)");
    grad.addColorStop(0.22, `rgba(${r}, ${g}, ${b}, 0.85)`);
    grad.addColorStop(0.55, `rgba(${r}, ${g}, ${b}, 0.24)`);
    grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

    sctx.fillStyle = grad;
    sctx.fillRect(0, 0, 32, 32);
    return sprite;
  });
}

function createGalaxyParticles(starCount, orbCount) {
  const rand = createSeededRandom(20261209);
  const particles = [];
  const total = starCount + orbCount;

  for (let i = 0; i < total; i++) {
    const isOrb = i >= starCount;
    const isAmbientField = i % 5 === 0;

    // Initial spiral galaxy layout + cosmic field across the entire viewport
    const t = Math.pow(rand(), isAmbientField ? 0.65 : 1.12);
    const radius = isAmbientField ? 0.1 + rand() * 1.25 : 0.02 + t * 1.02;

    const armIndex = i % GALAXY_ARMS;
    const armBaseAngle = (armIndex / GALAXY_ARMS) * Math.PI * 2;
    const spiralTwist = radius * 4.3;
    const gaussianLike = (rand() + rand() - 1) * (0.28 + radius * 0.55);
    const scatter = isAmbientField ? (rand() - 0.5) * Math.PI * 2 : gaussianLike;

    const angle = armBaseAngle + spiralTwist + scatter;
    const radiusRatio = Math.min(1, radius);

    // Random movement angle & speed per particle so particles wander independently
    const moveAngle = rand() * Math.PI * 2;
    const moveSpeed = 6 + rand() * 18; // px per second in random direction

    // Tiny particles (1.1 - 3.2px stars, 3.0 - 5.2px delicate micro-orbs)
    const size = isOrb
      ? 3.0 + rand() * 2.2
      : 1.1 + Math.pow(rand(), 1.6) * 2.2;

    const alpha = isOrb
      ? 0.34 + rand() * 0.26
      : 0.28 + rand() * 0.56;

    particles.push({
      nx: Math.cos(angle) * radius * 0.52 + (rand() - 0.5) * 0.08,
      ny: Math.sin(angle) * radius * 0.34 + (rand() - 0.5) * (isAmbientField ? 0.45 : 0.14),
      vx: Math.cos(moveAngle) * moveSpeed,
      vy: Math.sin(moveAngle) * moveSpeed,
      orbitSpeed: (rand() > 0.25 ? 1 : -1) * (0.008 + rand() * 0.02),
      wanderPhaseX: rand() * Math.PI * 2,
      wanderPhaseY: rand() * Math.PI * 2,
      wanderFreqX: 0.25 + rand() * 0.55,
      wanderFreqY: 0.25 + rand() * 0.55,
      wanderAmp: 8 + rand() * 18,
      twinklePhase: rand() * Math.PI * 2,
      twinkleSpeed: 0.9 + rand() * 1.8,
      parallaxFactor: 0.4 + rand() * 0.8,
      size,
      alpha,
      colorIndex: pickPaletteIndex(radiusRatio, rand),
    });
  }

  return particles;
}

function wrapCoord(value, span, margin) {
  const full = span + margin * 2;
  return ((((value + margin) % full) + full) % full) - margin;
}

export default function ThreeBackground() {
  const canvasRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const sprites = createGlowSprites();
    const particles = createGalaxyParticles(STAR_COUNT, MICRO_ORB_COUNT);

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let scrollProgress = 0;
    let smoothScroll = 0;
    let pointerX = 0;
    let pointerY = 0;
    let smoothPointerX = 0;
    let smoothPointerY = 0;
    let rafId = 0;

    const updateSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const updateScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const handlePointerMove = (event) => {
      pointerX = (event.clientX / Math.max(1, width) - 0.5) * 2;
      pointerY = (event.clientY / Math.max(1, height) - 0.5) * 2;
    };

    const renderFrame = (timeMs) => {
      const t = timeMs * 0.001;

      smoothScroll += (scrollProgress - smoothScroll) * 0.06;
      smoothPointerX += (pointerX - smoothPointerX) * 0.05;
      smoothPointerY += (pointerY - smoothPointerY) * 0.05;

      ctx.clearRect(0, 0, width, height);

      const scaleBase = Math.max(width, height);
      const centerX = width * 0.5 + smoothPointerX * 20;
      const centerY =
        height * (0.48 + (smoothScroll - 0.5) * 0.14) + smoothPointerY * 14;

      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      // Soft warm galactic mist matching page colors
      const coreRadius = Math.min(width, height) * 0.44;
      const coreGrad = ctx.createRadialGradient(
        centerX,
        centerY,
        0,
        centerX,
        centerY,
        coreRadius
      );
      coreGrad.addColorStop(0, "rgba(248, 212, 154, 0.08)");
      coreGrad.addColorStop(0.36, "rgba(216, 130, 120, 0.045)");
      coreGrad.addColorStop(0.72, "rgba(139, 92, 246, 0.025)");
      coreGrad.addColorStop(1, "rgba(23, 22, 30, 0)");
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(centerX, centerY, coreRadius, 0, Math.PI * 2);
      ctx.fill();

      const margin = 16;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Gentle per-particle swirl combined with random linear + organic wander motion
        const swirl = t * p.orbitSpeed + smoothScroll * 0.75 * p.parallaxFactor;
        const cosS = Math.cos(swirl);
        const sinS = Math.sin(swirl);
        const rotatedX = p.nx * cosS - p.ny * sinS;
        const rotatedY = p.nx * sinS + p.ny * cosS;

        const baseX = centerX + rotatedX * scaleBase;
        const baseY = centerY + rotatedY * scaleBase;

        const wanderX = Math.sin(t * p.wanderFreqX + p.wanderPhaseX) * p.wanderAmp;
        const wanderY = Math.cos(t * p.wanderFreqY + p.wanderPhaseY) * p.wanderAmp;

        const rawX = baseX + p.vx * t + wanderX + smoothPointerX * 14 * p.parallaxFactor;
        const rawY =
          baseY +
          p.vy * t +
          wanderY -
          smoothScroll * 90 * p.parallaxFactor +
          smoothPointerY * 10 * p.parallaxFactor;

        const x = wrapCoord(rawX, width, margin);
        const y = wrapCoord(rawY, height, margin);

        const twinkle = 0.68 + 0.32 * Math.sin(t * p.twinkleSpeed + p.twinklePhase);
        const r = p.size;

        ctx.globalAlpha = p.alpha * twinkle;
        ctx.drawImage(sprites[p.colorIndex], x - r, y - r, r * 2, r * 2);
      }

      ctx.restore();
    };

    updateSize();
    updateScroll();

    window.addEventListener("resize", updateSize, { passive: true });
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    if (reducedMotion) {
      renderFrame(0);
    } else {
      const tick = (now) => {
        renderFrame(now);
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", updateSize);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, [reducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#17161e]"
    >
      {/* Soft obsidian nebula backdrop matched to page colors */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_22%,rgba(216,130,120,0.08),transparent_44%),radial-gradient(circle_at_82%_36%,rgba(248,212,154,0.07),transparent_46%),radial-gradient(circle_at_52%_76%,rgba(139,92,246,0.07),transparent_52%),radial-gradient(circle_at_22%_86%,rgba(93,122,148,0.07),transparent_45%)]" />
      <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />
    </div>
  );
}
