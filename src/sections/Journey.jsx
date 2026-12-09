import { useEffect, useRef, useState } from "react";
import { RefreshCw } from "lucide-react";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import { journeySectionMeta as fallbackMeta } from "../data/journey";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { cn } from "../lib/cn";

const TONE_STYLES = {
  slate: "border-[#5d7a94]/35 bg-[#293543] text-[#9ec3e0]",
  coral: "border-[#d88278]/40 bg-[#4b312d] text-[#f4b393]",
  indigo: "border-[#637eb2]/35 bg-[#283349] text-[#a5c0f0]",
  emerald: "border-[#4b8d7e]/35 bg-[#223935] text-[#83d8c4]",
  amber: "border-[#d8b068]/40 bg-[#3f3424] text-[#f8d49a]",
  rose: "border-[#e06c5a]/45 bg-[#47292d] text-[#f39b8e]",
};

function MilestoneIcon({ iconKey }) {
  switch (iconKey) {
    case "code":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
        >
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
    case "layout":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
        >
          <rect width="18" height="18" x="3" y="3" rx="2" />
          <path d="M3 9h18" />
          <path d="M9 21V9" />
        </svg>
      );
    case "layers":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
        >
          <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
          <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
          <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
        </svg>
      );
    case "server":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
        >
          <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
          <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
          <line x1="6" x2="6.01" y1="6" y2="6" />
          <line x1="6" x2="6.01" y1="18" y2="18" />
        </svg>
      );
    case "brain":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
        >
          <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
          <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
          <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" />
        </svg>
      );
    default:
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
        >
          <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
        </svg>
      );
  }
}

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3 w-3 shrink-0 text-[#f8d49a]"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export default function Journey({
  milestones = [],
  sectionMeta: propMeta,
  isLoading = false,
  isError = false,
  onRetry,
}) {
  const reducedMotion = usePrefersReducedMotion();
  const cardRefs = useRef([]);
  const [cardStates, setCardStates] = useState([]);
  const [isMobile, setIsMobile] = useState(false);

  const meta = propMeta || fallbackMeta;

  useEffect(() => {
    if (typeof window === "undefined" || isLoading || milestones.length === 0) {
      return undefined;
    }

    let rafId = 0;

    const updateStackStates = () => {
      rafId = 0;
      const mobileViewport = window.innerWidth < 640;
      setIsMobile(mobileViewport);

      const cards = cardRefs.current.slice(0, milestones.length);
      if (!cards.length) return;

      const baseTop = mobileViewport ? 76 : 96;
      const stepTop = mobileViewport ? 8 : 14;
      const rects = cards.map((el) => (el ? el.getBoundingClientRect() : null));
      let activeIndex = 0;

      for (let i = 0; i < rects.length; i++) {
        const rect = rects[i];
        if (!rect) continue;
        const stickyThreshold = baseTop + i * stepTop + 48;
        if (rect.top <= stickyThreshold) {
          activeIndex = i;
        }
      }

      const nextStates = rects.map((currRect, i) => {
        if (!currRect || i >= rects.length - 1 || !rects[i + 1]) {
          return { coverProgress: 0, isActive: i === activeIndex };
        }

        const nextRect = rects[i + 1];
        const startY = currRect.top + currRect.height * 0.85;
        const endY = currRect.top + 18;
        const span = Math.max(1, startY - endY);
        const raw = (startY - nextRect.top) / span;
        const coverProgress = Math.max(0, Math.min(1, raw));

        return {
          coverProgress,
          isActive: i === activeIndex,
        };
      });

      setCardStates(nextStates);
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateStackStates);
      }
    };

    updateStackStates();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [isLoading, milestones.length]);

  return (
    <section id="journey" className="relative overflow-x-clip py-14 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow={meta.eyebrow}
          title={meta.title}
          accentTitle={meta.accentTitle}
          description={meta.description}
        />

        {isLoading ? (
          <div className="mx-auto mt-10 max-w-3xl space-y-6">
            {[1, 2].map((idx) => (
              <div
                key={idx}
                className="h-56 animate-pulse rounded-3xl border border-white/10 bg-[#201f29]/75"
              />
            ))}
          </div>
        ) : isError ? (
          <div className="mx-auto mt-10 max-w-md rounded-2xl border border-[#e06c5a]/30 bg-[#201f29]/85 p-6 text-center">
            <p className="text-sm text-[#ea8a7b]">
              Unable to load journey milestones right now.
            </p>
            {onRetry && (
              <button
                type="button"
                onClick={() => onRetry()}
                className="btn-hover-glow-dark mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#f8d49a]/40 bg-[#17161e] px-4 py-2 text-xs font-semibold text-[#f8d49a]"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Retry</span>
              </button>
            )}
          </div>
        ) : milestones.length === 0 ? (
          <div className="mx-auto mt-10 max-w-md rounded-2xl border border-white/10 bg-[#201f29]/85 p-8 text-center">
            <p className="text-sm text-[#a8a7b5]">
              No journey milestones have been published yet.
            </p>
          </div>
        ) : (
          <div className="relative mx-auto mt-10 max-w-3xl space-y-8 pb-6 sm:mt-14 sm:space-y-16 sm:pb-12">
            {milestones.map((item, idx) => {
              const state = cardStates[idx] ?? {
                coverProgress: 0,
                isActive: idx === 0,
              };
              const p = reducedMotion ? 0 : state.coverProgress;
              const scale = 1 - p * (isMobile ? 0.04 : 0.055);
              const tilt =
                (idx % 2 === 0 ? -1 : 1) * p * (isMobile ? 0.9 : 1.45);
              const opacity = 1 - p * 0.28;
              const isHighlighted = state.isActive && p < 0.35;
              const stickyTop =
                (isMobile ? 76 : 96) + idx * (isMobile ? 8 : 14);
              const milestoneLabel = item.milestone || item.milestoneLabel;

              return (
                <article
                  key={item.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  style={{
                    top: `${stickyTop}px`,
                    zIndex: idx + 1,
                    transform: reducedMotion
                      ? undefined
                      : `scale(${scale.toFixed(4)}) rotate(${tilt.toFixed(3)}deg)`,
                    opacity: reducedMotion ? 1 : opacity.toFixed(3),
                  }}
                  className={cn(
                    "sticky origin-top rounded-2xl border bg-gradient-to-b from-[#23222e] to-[#1a1924] p-4 transition-[border-color,box-shadow] duration-200 will-change-transform sm:rounded-3xl sm:p-7",
                    isHighlighted
                      ? "border-[#f8d49a]/45 shadow-[0_28px_75px_rgba(0,0,0,0.68)]"
                      : "border-white/10 shadow-[0_20px_55px_rgba(0,0,0,0.55)] hover:border-white/20"
                  )}
                >
                  {/* Header row: icon left, milestone & status pills right */}
                  <div className="flex flex-wrap items-center justify-between gap-2.5 sm:items-start sm:gap-3">
                    <div
                      className={cn(
                        "inline-flex h-10 w-10 items-center justify-center rounded-xl border sm:h-12 sm:w-12 sm:rounded-2xl",
                        TONE_STYLES[item.tone] ?? TONE_STYLES.slate
                      )}
                    >
                      <MilestoneIcon iconKey={item.iconKey} />
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                      {item.dateLabel && (
                        <span className="rounded-full border border-white/10 bg-[#22212d] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#b4b3c0] sm:px-3 sm:py-1 sm:text-[11px]">
                          {item.dateLabel}
                        </span>
                      )}
                      {milestoneLabel && (
                        <span className="rounded-full border border-white/10 bg-[#272633] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#b4b3c0] sm:px-3 sm:py-1 sm:text-[11px]">
                          {milestoneLabel}
                        </span>
                      )}
                      <span
                        className={cn(
                          "rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] sm:px-3 sm:py-1 sm:text-[11px]",
                          item.status === "CURRENT FOCUS"
                            ? "border-[#f8d49a]/40 bg-[#f8d49a]/15 text-[#f8d49a]"
                            : "border-[#d88278]/25 bg-[#36272c] text-[#d9a49c]"
                        )}
                      >
                        {item.status}
                      </span>
                    </div>
                  </div>

                  {/* Eyebrow & title */}
                  <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9291a3] sm:mt-5 sm:text-[11px]">
                    {item.eyebrow}
                  </p>

                  <h3
                    className={cn(
                      "mt-1 text-lg font-extrabold leading-snug tracking-tight transition-colors duration-200 sm:mt-1.5 sm:text-2xl",
                      isHighlighted ? "text-[#f8d49a]" : "text-[#f5f5f8]"
                    )}
                  >
                    {item.title}
                  </h3>

                  {/* Narrative description */}
                  <div className="mt-2.5 space-y-2 text-[13px] leading-relaxed text-[#b2b1bf] sm:mt-3 sm:space-y-2.5 sm:text-sm">
                    {(item.paragraphs || []).map((text, pIdx) => (
                      <p key={pIdx}>{text}</p>
                    ))}
                  </div>

                  {/* Projects built at this stage */}
                  {(item.projects || []).length > 0 && (
                    <ul className="mt-3 space-y-1.5 rounded-xl border border-white/8 bg-[#171620]/70 px-3.5 py-2.5 sm:mt-4 sm:rounded-2xl sm:px-4 sm:py-3">
                      {item.projects.map((projectText) => (
                        <li
                          key={projectText}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#e6c79a] sm:text-[13px]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f8d49a]"
                          />
                          <span>{projectText}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Technologies row matching 444.png pill style */}
                  {(item.technologies || []).length > 0 && (
                    <div className="mt-4 border-t border-white/10 pt-3.5 sm:mt-5 sm:pt-4">
                      <ul className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                        {item.technologies.map((tech, techIdx) => {
                          const isLastTech =
                            techIdx === item.technologies.length - 1;
                          return (
                            <li
                              key={tech}
                              className={cn(
                                "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium sm:gap-1.5 sm:px-3 sm:py-1 sm:text-xs",
                                isLastTech && isHighlighted
                                  ? "border-[#f8d49a]/45 bg-[#2a2936] text-[#f5f5f8]"
                                  : "border-white/10 bg-[#252431] text-[#b9b8c7]"
                              )}
                            >
                              <CheckIcon />
                              <span>{tech}</span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </Container>
    </section>
  );
}
