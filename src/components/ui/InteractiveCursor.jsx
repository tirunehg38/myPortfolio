import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";

const BURST_COLORS = [
  "#f8d49a", // Warm Gold
  "#fbe0b3", // Soft Peach
  "#f472b6", // Blossom Pink
  "#d88278", // Rose Terracotta
  "#a78bfa", // Cosmic Violet
  "#4ade80", // Emerald Leaf
  "#38bdf8", // Sky Cyan
];

const PARTICLE_SHAPES = ["flower", "leaf", "star", "leaf", "flower", "spark"];

function drawLeaf(ctx, size, color) {
  ctx.beginPath();
  ctx.moveTo(0, -size * 1.15);
  ctx.quadraticCurveTo(size * 0.85, -size * 0.25, 0, size * 1.15);
  ctx.quadraticCurveTo(-size * 0.85, -size * 0.25, 0, -size * 1.15);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();

  // Delicate luminous center vein
  ctx.strokeStyle = "rgba(255, 250, 240, 0.72)";
  ctx.lineWidth = Math.max(0.6, size * 0.14);
  ctx.beginPath();
  ctx.moveTo(0, -size * 0.85);
  ctx.lineTo(0, size * 0.85);
  ctx.stroke();
}

function drawFlower(ctx, size, color) {
  const petals = 5;
  const petalDist = size * 0.56;
  const petalRadius = size * 0.44;

  ctx.fillStyle = color;
  for (let i = 0; i < petals; i++) {
    const a = (i / petals) * Math.PI * 2;
    ctx.beginPath();
    ctx.ellipse(
      Math.cos(a) * petalDist,
      Math.sin(a) * petalDist,
      petalRadius,
      petalRadius * 0.68,
      a,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }

  // Bright warm golden flower core
  ctx.fillStyle = "#fff6dc";
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.28, 0, Math.PI * 2);
  ctx.fill();
}

function drawRewardStar(ctx, size, color) {
  const points = 4;
  const outer = size * 1.2;
  const inner = size * 0.42;

  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (i / (points * 2)) * Math.PI * 2;
    const px = Math.cos(a) * r;
    const py = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();

  ctx.fillStyle = "#fff9ef";
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.28, 0, Math.PI * 2);
  ctx.fill();
}

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, summary, [role="button"], [tabindex]:not([tabindex="-1"])';

export default function InteractiveCursor() {
  const reducedMotion = usePrefersReducedMotion();
  const [isFinePointer, setIsFinePointer] = useState(() => {
    if (typeof window === "undefined" || !window.matchMedia) return false;
    return window.matchMedia("(pointer: fine)").matches;
  });

  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const burstCanvasRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const mq = window.matchMedia("(pointer: fine)");
    const onChange = (e) => setIsFinePointer(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!isFinePointer) return undefined;

    const dotEl = dotRef.current;
    const ringEl = ringRef.current;
    const canvas = burstCanvasRef.current;
    const ctx = canvas ? canvas.getContext("2d") : null;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resizeCanvas = () => {
      if (!canvas || !ctx) return;
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();

    const target = { x: width * 0.5, y: height * 0.5 };
    const dotPos = { x: target.x, y: target.y };
    const ringPos = { x: target.x, y: target.y };

    let visible = false;
    let isHovering = false;
    let isPressed = false;
    let cursorRafId = 0;
    let burstRafId = 0;

    const particles = [];
    const shockwaves = [];

    const setCursorOpacity = (show) => {
      const opacity = show ? "1" : "0";
      if (dotEl) dotEl.style.opacity = opacity;
      if (ringEl) ringEl.style.opacity = opacity;
    };

    const renderBursts = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const wave = shockwaves[i];
        wave.radius += (wave.maxRadius - wave.radius) * 0.16;
        wave.alpha *= 0.89;

        if (wave.alpha < 0.02) {
          shockwaves.splice(i, 1);
          continue;
        }

        // Soft glowing shockwave ring
        ctx.strokeStyle = wave.color;
        ctx.globalAlpha = wave.alpha;
        ctx.lineWidth = wave.lineWidth * wave.alpha;
        ctx.shadowColor = wave.color;
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.arc(wave.x, wave.y, wave.radius, 0, Math.PI * 2);
        ctx.stroke();

        // Initial central flash glow
        if (wave.flashAlpha > 0.02) {
          const grad = ctx.createRadialGradient(
            wave.x,
            wave.y,
            0,
            wave.x,
            wave.y,
            wave.maxRadius * 0.7
          );
          grad.addColorStop(0, `rgba(255, 248, 232, ${wave.flashAlpha * 0.7})`);
          grad.addColorStop(0.4, `rgba(248, 212, 154, ${wave.flashAlpha * 0.35})`);
          grad.addColorStop(1, "rgba(139, 92, 246, 0)");
          ctx.shadowBlur = 0;
          ctx.globalAlpha = 1;
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(wave.x, wave.y, wave.maxRadius * 0.7, 0, Math.PI * 2);
          ctx.fill();
          wave.flashAlpha *= 0.82;
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.age += 1;
        p.x += p.vx + Math.sin(p.age * 0.14 + p.swayPhase) * p.swayAmp;
        p.y += p.vy;
        p.vx *= 0.94;
        p.vy *= 0.94;
        p.vy += 0.045; // gentle floating gravity
        p.rotation += p.vr;
        p.alpha *= 0.955;
        p.size *= 0.992;

        if (p.alpha < 0.04 || p.size < 0.5) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 14;
        ctx.globalAlpha = p.alpha;

        if (p.shape === "flower") {
          drawFlower(ctx, p.size, p.color);
        } else if (p.shape === "leaf") {
          drawLeaf(ctx, p.size, p.color);
        } else if (p.shape === "star") {
          drawRewardStar(ctx, p.size, p.color);
        } else {
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.55, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      ctx.restore();

      if (particles.length > 0 || shockwaves.length > 0) {
        burstRafId = window.requestAnimationFrame(renderBursts);
      } else {
        burstRafId = 0;
      }
    };

    const spawnBurst = (x, y) => {
      if (reducedMotion || !ctx) return;

      // Dual multi-tone shockwaves
      shockwaves.push(
        {
          x,
          y,
          radius: 6,
          maxRadius: 56,
          alpha: 0.95,
          flashAlpha: 0.9,
          lineWidth: 2.6,
          color: "#f8d49a",
        },
        {
          x,
          y,
          radius: 4,
          maxRadius: 74,
          alpha: 0.78,
          flashAlpha: 0,
          lineWidth: 2.0,
          color: "#8b5cf6",
        }
      );

      // Rich multi-color glowing flowers, leaves, and reward stars
      const burstCount = 24;
      for (let i = 0; i < burstCount; i++) {
        const baseAngle = (i / burstCount) * Math.PI * 2;
        const angle = baseAngle + (Math.random() - 0.5) * 0.4;
        const speed = 2.0 + Math.random() * 4.2;
        const shape = PARTICLE_SHAPES[i % PARTICLE_SHAPES.length];
        const size =
          shape === "flower"
            ? 5.2 + Math.random() * 3.8
            : shape === "leaf"
              ? 4.6 + Math.random() * 3.4
              : shape === "star"
                ? 4.2 + Math.random() * 3.2
                : 2.2 + Math.random() * 2.0;

        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.6,
          rotation: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.14,
          swayPhase: Math.random() * Math.PI * 2,
          swayAmp: shape === "leaf" || shape === "flower" ? 0.35 : 0.12,
          age: 0,
          size,
          alpha: 0.96,
          shape,
          color: BURST_COLORS[(i + Math.floor(Math.random() * 4)) % BURST_COLORS.length],
        });
      }

      if (!burstRafId) {
        burstRafId = window.requestAnimationFrame(renderBursts);
      }
    };

    const updateCursorFrame = () => {
      const dotEase = reducedMotion ? 1 : 0.45;
      const ringEase = reducedMotion ? 1 : 0.14;

      dotPos.x += (target.x - dotPos.x) * dotEase;
      dotPos.y += (target.y - dotPos.y) * dotEase;

      // Hollow ring follows the solid dot smoothly
      ringPos.x += (dotPos.x - ringPos.x) * ringEase;
      ringPos.y += (dotPos.y - ringPos.y) * ringEase;

      if (dotEl) {
        const dotScale = isPressed ? 0.78 : isHovering ? 0.85 : 1;
        dotEl.style.transform = `translate3d(${dotPos.x}px, ${dotPos.y}px, 0) translate(-50%, -50%) scale(${dotScale})`;
      }

      if (ringEl) {
        const ringScale = isPressed ? 0.82 : isHovering ? 1.45 : 1;
        ringEl.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%) scale(${ringScale})`;
        ringEl.style.borderColor = isHovering
          ? "rgba(216, 130, 120, 0.85)"
          : "rgba(248, 212, 154, 0.72)";
        ringEl.style.boxShadow = isHovering
          ? "0 0 18px rgba(216, 130, 120, 0.35), inset 0 0 10px rgba(139, 92, 246, 0.22)"
          : "0 0 14px rgba(248, 212, 154, 0.22)";
      }

      cursorRafId = window.requestAnimationFrame(updateCursorFrame);
    };

    const handlePointerMove = (event) => {
      target.x = event.clientX;
      target.y = event.clientY;
      if (!visible) {
        visible = true;
        dotPos.x = target.x;
        dotPos.y = target.y;
        ringPos.x = target.x;
        ringPos.y = target.y;
        setCursorOpacity(true);
      }
      const hovered =
        event.target instanceof Element &&
        Boolean(event.target.closest(INTERACTIVE_SELECTOR));
      isHovering = hovered;
    };

    const handlePointerDown = (event) => {
      if (event.pointerType === "touch") return;
      isPressed = true;
      target.x = event.clientX;
      target.y = event.clientY;
      if (!visible) {
        visible = true;
        dotPos.x = target.x;
        dotPos.y = target.y;
        ringPos.x = target.x;
        ringPos.y = target.y;
        setCursorOpacity(true);
      }
      spawnBurst(event.clientX, event.clientY);
    };

    const handlePointerUp = () => {
      isPressed = false;
    };

    const handleMouseLeave = () => {
      visible = false;
      isPressed = false;
      setCursorOpacity(false);
    };

    window.addEventListener("resize", resizeCanvas, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, {
      capture: true,
      passive: true,
    });
    window.addEventListener("pointerdown", handlePointerDown, {
      capture: true,
      passive: true,
    });
    window.addEventListener("pointerup", handlePointerUp, {
      capture: true,
      passive: true,
    });
    document.addEventListener("mouseleave", handleMouseLeave);

    cursorRafId = window.requestAnimationFrame(updateCursorFrame);

    return () => {
      if (cursorRafId) window.cancelAnimationFrame(cursorRafId);
      if (burstRafId) window.cancelAnimationFrame(burstRafId);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("pointermove", handlePointerMove, true);
      window.removeEventListener("pointerdown", handlePointerDown, true);
      window.removeEventListener("pointerup", handlePointerUp, true);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [isFinePointer, reducedMotion]);

  if (!isFinePointer) return null;

  const cursorOverlay = (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999]">
      {/* Multi-color click explosion canvas */}
      <canvas
        ref={burstCanvasRef}
        className="pointer-events-none fixed inset-0 block h-full w-full"
      />

      {/* Hollow trailing ring following the solid dot */}
      <div
        ref={ringRef}
        style={{ opacity: 0 }}
        className="pointer-events-none fixed left-0 top-0 h-9 w-9 rounded-full border-[1.5px] border-[#f8d49a]/75 transition-[opacity,border-color,box-shadow] duration-200 will-change-transform"
      />

      {/* Solid glowing dot following the cursor */}
      <div
        ref={dotRef}
        style={{ opacity: 0 }}
        className="pointer-events-none fixed left-0 top-0 h-2.5 w-2.5 rounded-full bg-gradient-to-br from-[#fff5e1] via-[#f8d49a] to-[#d88278] shadow-[0_0_12px_rgba(248,212,154,0.85),0_0_22px_rgba(216,130,120,0.45)] transition-opacity duration-200 will-change-transform"
      />
    </div>
  );

  if (typeof document === "undefined") {
    return cursorOverlay;
  }

  return createPortal(cursorOverlay, document.body);
}
