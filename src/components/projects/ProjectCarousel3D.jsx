import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  animate,
  motion as Motion,
  useAnimationFrame,
  useMotionValue,
  useMotionValueEvent,
  useTransform,
} from "framer-motion";
import { ChevronLeft, ChevronRight, Mouse } from "lucide-react";
import { cn } from "../../lib/cn";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import ProjectCard from "./ProjectCard";

const PAGE_SIZE = 4;

function wrapIndex(index, total) {
  if (total <= 0) return 0;
  return ((index % total) + total) % total;
}

function getWrappedOffset(itemIndex, virtualPos, total) {
  if (total <= 1) return 0;
  const raw = (((itemIndex - virtualPos) % total) + total) % total;
  if (total === 2) {
    return raw > 1 ? raw - 2 : raw;
  }
  return raw > total / 2 ? raw - total : raw;
}

function CarouselRingCard({
  project,
  index,
  total,
  virtualPos,
  isActive,
  cardWidth,
  cardHeight,
  radius,
  anglePerSlot,
  onInspect,
  onBringToFront,
  onHoverChange,
  onTouchCard,
}) {
  const offset = useTransform(virtualPos, (pos) =>
    getWrappedOffset(index, pos, total)
  );

  // Real CSS 3D circular arc transforms: rotateY() + translateZ() + perspective depth
  const transform = useTransform(offset, (d) => {
    const absD = Math.abs(d);
    const angle = d * anglePerSlot;
    // Scale hierarchy: center (1.0) > inner side (~0.83) > outer side (~0.67)
    const scale =
      absD <= 1
        ? 1 - absD * 0.17
        : Math.max(0.58, 0.83 - (absD - 1) * 0.16);
    const yLift = absD <= 1 ? absD * 6 : 6 + (absD - 1) * 8;
    return `translate3d(-50%, -50%, ${-radius}px) translateY(${yLift}px) rotateY(${angle}deg) translateZ(${radius}px) scale(${scale.toFixed(4)})`;
  });

  const opacity = useTransform(offset, (d) => {
    const absD = Math.abs(d);
    const maxVisible = cardWidth < 260 ? 1.75 : 2.45;
    const fadeStart = cardWidth < 260 ? 1.25 : 2.0;
    if (absD > maxVisible) return 0;
    if (absD > fadeStart) {
      return Math.max(0, 0.72 * (1 - (absD - fadeStart) / (maxVisible - fadeStart)));
    }
    if (absD <= 1) return 1 - absD * 0.08;
    return Math.max(0.65, 0.92 - (absD - 1) * 0.2);
  });

  const filter = useTransform(offset, (d) => {
    const absD = Math.abs(d);
    const brightness = Math.max(0.62, 1 - absD * 0.17);
    return `brightness(${brightness.toFixed(3)})`;
  });

  const zIndex = useTransform(offset, (d) =>
    Math.round(50 - Math.abs(d) * 10)
  );

  const pointerEvents = useTransform(offset, (d) => {
    const limit = cardWidth < 260 ? 1.55 : 2.2;
    return Math.abs(d) > limit ? "none" : "auto";
  });

  // Directional cool-top to warm-gold-bottom/inner-edge rim lighting matching projects.png
  const rimBackground = useTransform(offset, (d) => {
    const absD = Math.abs(d);
    const clampedDir = Math.max(-1, Math.min(1, d));
    const angle = (180 + clampedDir * 44).toFixed(1);
    const topAlpha = Math.max(0.14, 0.34 - absD * 0.08).toFixed(3);
    const midAlpha = Math.max(0.06, 0.14 - absD * 0.03).toFixed(3);
    const goldAlpha = Math.max(0.22, 0.8 - absD * 0.25).toFixed(3);
    return `linear-gradient(${angle}deg, rgba(226, 232, 240, ${topAlpha}) 0%, rgba(255, 255, 255, ${midAlpha}) 42%, rgba(248, 212, 154, ${goldAlpha}) 100%)`;
  });

  return (
    <Motion.div
      onMouseEnter={() => onHoverChange(project.id, true)}
      onMouseMove={() => onHoverChange(project.id, true)}
      onMouseLeave={() => onHoverChange(project.id, false)}
      onPointerEnter={(e) => {
        if (e.pointerType !== "touch") {
          onHoverChange(project.id, true);
        }
      }}
      onPointerMove={(e) => {
        if (e.pointerType !== "touch") {
          onHoverChange(project.id, true);
        }
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "touch") {
          onHoverChange(project.id, false);
        }
      }}
      onTouchStart={onTouchCard}
      style={{
        width: `${cardWidth}px`,
        height: `${cardHeight}px`,
        transform,
        opacity,
        filter,
        zIndex,
        pointerEvents,
        transformStyle: "preserve-3d",
        backfaceVisibility: "hidden",
      }}
      className="absolute left-1/2 top-1/2 will-change-transform"
    >
      <ProjectCard
        project={project}
        isActive={isActive}
        rimBackground={rimBackground}
        onInspect={onInspect}
        onSelectCard={() => onBringToFront(index)}
      />
    </Motion.div>
  );
}

export default function ProjectCarousel3D({
  projects,
  isModalOpen = false,
  onInspect,
}) {
  const reducedMotion = usePrefersReducedMotion();
  const stageRef = useRef(null);
  const [stageWidth, setStageWidth] = useState(() =>
    typeof window !== "undefined" ? Math.min(window.innerWidth - 32, 1120) : 1120
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [isCardHovered, setIsCardHovered] = useState(false);
  const [isTouchPaused, setIsTouchPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const virtualPos = useMotionValue(0);
  const animControlsRef = useRef(null);
  const isSnappingRef = useRef(false);
  const hoveredCardsRef = useRef(new Set());
  const touchPauseTimerRef = useRef(null);

  const dragStateRef = useRef({
    active: false,
    pointerId: null,
    startX: 0,
    startPos: 0,
    lastX: 0,
    lastTime: 0,
    velocityX: 0,
  });

  const total = projects.length;
  const safeActiveIndex = total > 0 ? wrapIndex(activeIndex, total) : 0;

  useEffect(() => {
    if (animControlsRef.current) {
      animControlsRef.current.stop();
    }
    isSnappingRef.current = false;
    virtualPos.set(0);
  }, [total, virtualPos]);

  const handleCardHoverChange = useCallback((cardId, hovered) => {
    if (hovered) {
      hoveredCardsRef.current.add(cardId);
    } else {
      hoveredCardsRef.current.delete(cardId);
    }
    setIsCardHovered(hoveredCardsRef.current.size > 0);
  }, []);

  const handleTouchCard = useCallback(() => {
    setIsTouchPaused(true);
    if (touchPauseTimerRef.current) {
      clearTimeout(touchPauseTimerRef.current);
    }
    touchPauseTimerRef.current = setTimeout(() => {
      setIsTouchPaused(false);
    }, 5000);
  }, []);

  useEffect(() => {
    const node = stageRef.current;
    if (!node || typeof ResizeObserver === "undefined") return undefined;

    const updateWidth = () => {
      setStageWidth(node.clientWidth || 1120);
    };
    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (animControlsRef.current) {
        animControlsRef.current.stop();
      }
      if (touchPauseTimerRef.current) {
        clearTimeout(touchPauseTimerRef.current);
      }
    };
  }, []);

  const layout = useMemo(() => {
    if (stageWidth < 560) {
      const cardWidth = Math.min(264, Math.max(220, stageWidth - 72));
      return {
        cardWidth,
        cardHeight: 404,
        radius: 540,
        anglePerSlot: 27,
        perspective: 980,
        stageHeight: 428,
      };
    }

    if (stageWidth < 960) {
      return {
        cardWidth: 268,
        cardHeight: 422,
        radius: 780,
        anglePerSlot: 21,
        perspective: 1240,
        stageHeight: 444,
      };
    }

    return {
      cardWidth: 290,
      cardHeight: 438,
      radius: 860,
      anglePerSlot: 20,
      perspective: 1360,
      stageHeight: 460,
    };
  }, [stageWidth]);

  useMotionValueEvent(virtualPos, "change", (latest) => {
    if (total <= 1) return;
    const nextIdx = wrapIndex(Math.round(latest), total);
    setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
  });

  useAnimationFrame((_, delta) => {
    if (
      reducedMotion ||
      total <= 1 ||
      isCardHovered ||
      isTouchPaused ||
      isDragging ||
      isModalOpen ||
      isSnappingRef.current
    ) {
      return;
    }

    const stepsPerSecond = 0.18;
    virtualPos.set(virtualPos.get() + (delta / 1000) * stepsPerSecond);
  });

  const animateToPos = useCallback(
    (targetPos) => {
      if (animControlsRef.current) {
        animControlsRef.current.stop();
      }
      isSnappingRef.current = true;

      animControlsRef.current = animate(virtualPos, targetPos, {
        type: reducedMotion ? "tween" : "spring",
        duration: reducedMotion ? 0.2 : undefined,
        stiffness: 195,
        damping: 26,
        mass: 0.92,
        onComplete: () => {
          isSnappingRef.current = false;
        },
      });
    },
    [reducedMotion, virtualPos]
  );

  const handleStep = useCallback(
    (stepDelta) => {
      if (total <= 1) return;
      const currentNearest = Math.round(virtualPos.get());
      animateToPos(currentNearest + stepDelta);
    },
    [animateToPos, total, virtualPos]
  );

  const handleBringToFront = useCallback(
    (targetIdx) => {
      if (total <= 1) return;
      const current = virtualPos.get();
      const signedDelta = getWrappedOffset(targetIdx, current, total);
      animateToPos(current + signedDelta);
    },
    [animateToPos, total, virtualPos]
  );

  const handlePointerDown = (e) => {
    if (total <= 1) return;
    if (e.button !== 0 && e.pointerType === "mouse") return;
    if (e.target.closest("button, a")) return;

    if (animControlsRef.current) {
      animControlsRef.current.stop();
    }
    isSnappingRef.current = false;

    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      captured: false,
      startX: e.clientX,
      startPos: virtualPos.get(),
      lastX: e.clientX,
      lastTime: performance.now(),
      velocityX: 0,
    };
  };

  const handlePointerMove = (e) => {
    const drag = dragStateRef.current;
    if (!drag.active) return;

    const dx = e.clientX - drag.startX;
    if (!drag.captured && Math.abs(dx) > 6) {
      drag.captured = true;
      setIsDragging(true);
      e.currentTarget.setPointerCapture?.(drag.pointerId);
    }
    if (!drag.captured) return;

    const now = performance.now();
    const dt = Math.max(8, now - drag.lastTime);
    drag.velocityX = (e.clientX - drag.lastX) / dt;
    drag.lastX = e.clientX;
    drag.lastTime = now;

    const pixelsPerCard = stageWidth < 560 ? 190 : 235;
    virtualPos.set(drag.startPos - dx / pixelsPerCard);
  };

  const finishDrag = (e) => {
    const drag = dragStateRef.current;
    if (!drag.active) return;
    drag.active = false;
    setIsDragging(false);

    if (drag.captured && drag.pointerId != null) {
      e.currentTarget.releasePointerCapture?.(drag.pointerId);
    }

    const current = virtualPos.get();
    if (drag.captured) {
      if (touchPauseTimerRef.current) {
        clearTimeout(touchPauseTimerRef.current);
      }
      setIsTouchPaused(false);
      const momentum = Math.max(-1.1, Math.min(1.1, -drag.velocityX * 0.42));
      animateToPos(Math.round(current + momentum));
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handleStep(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleStep(1);
    }
  };

  // 4 pagination dots per page
  const currentPage = Math.floor(safeActiveIndex / PAGE_SIZE);
  const pageStart = currentPage * PAGE_SIZE;
  const pageProjects = projects.slice(pageStart, pageStart + PAGE_SIZE);

  return (
    <div
      className="relative mt-5 sm:mt-6"
      role="region"
      aria-roledescription="carousel"
      aria-label="3D Circular Projects Carousel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      {/* 3D Perspective Stage */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        style={{
          height: `${layout.stageHeight}px`,
          perspective: `${layout.perspective}px`,
          perspectiveOrigin: "50% 45%",
          touchAction: "pan-y",
        }}
        className={cn(
          "relative mx-auto w-full max-w-[1180px] overflow-visible select-none outline-none",
          total > 1
            ? isDragging
              ? "cursor-grabbing"
              : "cursor-grab"
            : "cursor-default"
        )}
      >
        {/* Elliptical Golden Stage Rings:
            - Inner big bright ring across the 3 center cards
            - Outer semi-bright ring sweeping around outer cards, crossing the bright ring on both sides
              with brighter crossing hotspots, then fading out after crossing */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-10 z-0 flex items-center justify-center sm:-bottom-8"
        >
          <div className="relative h-28 w-[136%] max-w-none shrink-0 sm:h-60 sm:w-[98%] sm:max-w-[1140px]">
            {/* Soft horizontal golden floor bloom under the center cards */}
            <div className="absolute bottom-2 left-1/2 h-10 w-[56%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(248,212,154,0.38)_0%,rgba(248,212,154,0.12)_52%,transparent_78%)] blur-lg sm:bottom-5 sm:h-14 sm:w-[54%] sm:blur-xl" />

            {/* Brighter golden flare hotspots right at the left & right ring crossing points (x ≈ 25% and 75%) */}
            <div
              className="absolute bottom-[26px] left-[25%] h-3 w-14 -translate-x-1/2 rounded-full bg-[#fff5cf]/75 blur-sm sm:bottom-[62px] sm:h-4 sm:w-28 sm:blur-md"
            />
            <div
              className="absolute bottom-[26px] right-[25%] h-3 w-14 translate-x-1/2 rounded-full bg-[#fff5cf]/75 blur-sm sm:bottom-[62px] sm:h-4 sm:w-28 sm:blur-md"
            />

            <svg
              viewBox="0 0 1140 240"
              fill="none"
              preserveAspectRatio="none"
              className="h-full w-full overflow-visible"
            >
              <defs>
                {/* Big bright inner ring gradient (covers 3 center cards) */}
                <linearGradient
                  id="inner-bright-ring-grad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#fde68a" stopOpacity="0.82" />
                  <stop offset="18%" stopColor="#fff4cc" stopOpacity="1" />
                  <stop offset="50%" stopColor="#fff7d6" stopOpacity="1" />
                  <stop offset="82%" stopColor="#fff4cc" stopOpacity="1" />
                  <stop offset="100%" stopColor="#fde68a" stopOpacity="0.82" />
                </linearGradient>

                {/* Outer semi-bright ring:
                    - Semi-bright around outer cards
                    - Brightens at the crossing points (25% and 75%)
                    - Hides itself (fades to 0) inward after crossing */}
                <linearGradient
                  id="outer-crossing-ring-grad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#f8d49a" stopOpacity="0.32" />
                  <stop offset="12%" stopColor="#f8d49a" stopOpacity="0.52" />
                  <stop offset="23%" stopColor="#fde68a" stopOpacity="0.95" />
                  <stop offset="26%" stopColor="#fff5cf" stopOpacity="0.88" />
                  <stop offset="33%" stopColor="#f8d49a" stopOpacity="0" />
                  <stop offset="67%" stopColor="#f8d49a" stopOpacity="0" />
                  <stop offset="74%" stopColor="#fff5cf" stopOpacity="0.88" />
                  <stop offset="77%" stopColor="#fde68a" stopOpacity="0.95" />
                  <stop offset="88%" stopColor="#f8d49a" stopOpacity="0.52" />
                  <stop offset="100%" stopColor="#f8d49a" stopOpacity="0.32" />
                </linearGradient>

                <linearGradient
                  id="ring-vertical-depth"
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.14" />
                  <stop offset="48%" stopColor="#ffffff" stopOpacity="0.32" />
                  <stop offset="76%" stopColor="#ffffff" stopOpacity="0.94" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
                </linearGradient>

                <mask id="ring-depth-mask">
                  <rect
                    x="0"
                    y="0"
                    width="1140"
                    height="240"
                    fill="url(#ring-vertical-depth)"
                  />
                </mask>

                <filter
                  id="inner-bright-glow"
                  x="-20%"
                  y="-50%"
                  width="140%"
                  height="200%"
                >
                  <feGaussianBlur stdDeviation="5.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>

                <filter
                  id="crossing-glow"
                  x="-20%"
                  y="-50%"
                  width="140%"
                  height="200%"
                >
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Outer ring: crosses the bright ring at x≈285 & x≈855, bright at crossing, hides inward after crossing */}
              <ellipse
                cx="570"
                cy="108"
                rx="556"
                ry="76"
                stroke="url(#outer-crossing-ring-grad)"
                strokeWidth="1.6"
                mask="url(#ring-depth-mask)"
                filter="url(#crossing-glow)"
              />

              {/* Big bright golden ring covering the 3 center cards */}
              <ellipse
                cx="570"
                cy="122"
                rx="395"
                ry="74"
                stroke="url(#inner-bright-ring-grad)"
                strokeWidth="2.5"
                mask="url(#ring-depth-mask)"
                filter="url(#inner-bright-glow)"
              />

              {/* Extra luminous highlight nodes right at the crossing points */}
              <circle
                cx="285"
                cy="173"
                r="4.5"
                fill="#fff7d6"
                opacity="0.9"
                filter="url(#inner-bright-glow)"
              />
              <circle
                cx="855"
                cy="173"
                r="4.5"
                fill="#fff7d6"
                opacity="0.9"
                filter="url(#inner-bright-glow)"
              />
            </svg>
          </div>
        </div>

        {/* 3D Preserve-3D Cards Stage */}
        <div
          style={{ transformStyle: "preserve-3d" }}
          className="relative z-10 h-full w-full"
        >
          {projects.map((project, idx) => (
            <CarouselRingCard
              key={project.id}
              project={project}
              index={idx}
              total={total}
              virtualPos={virtualPos}
              isActive={idx === safeActiveIndex}
              cardWidth={layout.cardWidth}
              cardHeight={layout.cardHeight}
              radius={layout.radius}
              anglePerSlot={layout.anglePerSlot}
              onInspect={onInspect}
              onBringToFront={handleBringToFront}
              onHoverChange={handleCardHoverChange}
              onTouchCard={handleTouchCard}
            />
          ))}
        </div>

        {/* Left / Right Navigation Arrows */}
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleStep(-1);
              }}
              aria-label="Previous project"
              className="absolute left-0 top-1/2 z-[60] inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#f8d49a]/55 bg-[#121322]/90 text-[#f8d49a] shadow-[0_8px_24px_rgba(0,0,0,0.65),0_0_18px_rgba(248,212,154,0.18)] backdrop-blur-md transition-all duration-200 hover:scale-110 hover:border-[#f8d49a] hover:bg-gradient-to-br hover:from-[#f8d49a]/25 hover:via-[#d88278]/20 hover:to-[#8b5cf6]/25 hover:text-[#fbe0b3] hover:shadow-[0_10px_28px_rgba(248,212,154,0.38),0_0_20px_rgba(139,92,246,0.28)] sm:left-2 sm:h-11 sm:w-11"
            >
              <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleStep(1);
              }}
              aria-label="Next project"
              className="absolute right-0 top-1/2 z-[60] inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#f8d49a]/55 bg-[#121322]/90 text-[#f8d49a] shadow-[0_8px_24px_rgba(0,0,0,0.65),0_0_18px_rgba(248,212,154,0.18)] backdrop-blur-md transition-all duration-200 hover:scale-110 hover:border-[#f8d49a] hover:bg-gradient-to-br hover:from-[#f8d49a]/25 hover:via-[#d88278]/20 hover:to-[#8b5cf6]/25 hover:text-[#fbe0b3] hover:shadow-[0_10px_28px_rgba(248,212,154,0.38),0_0_20px_rgba(139,92,246,0.28)] sm:right-2 sm:h-11 sm:w-11"
            >
              <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>
          </>
        )}
      </div>

      {/* Pushed-Down Pagination Dots (4 dots) & Drag Hint */}
      {total > 1 && (
        <div className="mt-14 flex flex-col items-center gap-3 sm:mt-12 sm:gap-3.5">
          <div
            className="flex items-center justify-center gap-2.5"
            role="tablist"
            aria-label="Project slides"
          >
            {pageProjects.map((project, offsetIdx) => {
              const targetIndex = pageStart + offsetIdx;
              const active = targetIndex === safeActiveIndex;
              return (
                <button
                  key={project.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Show ${project.title}`}
                  onClick={() => handleBringToFront(targetIndex)}
                  className={cn(
                    "h-2.5 w-2.5 cursor-pointer rounded-full transition-all duration-300",
                    active
                      ? "scale-110 bg-[#f8d49a] shadow-[0_0_14px_rgba(248,212,154,0.75)]"
                      : "bg-white/25 hover:bg-white/50"
                  )}
                />
              );
            })}
          </div>

          <p className="inline-flex items-center gap-2 text-xs text-[#a8a7b8]">
            <Mouse className="h-3.5 w-3.5 text-[#f8d49a]/85" />
            <span>Drag to rotate &bull; Explore more projects</span>
          </p>
        </div>
      )}
    </div>
  );
}
