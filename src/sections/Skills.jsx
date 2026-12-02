import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, ChevronUp, RefreshCw } from "lucide-react";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import TechIcon from "../components/skills/TechIcon";
import { skillsSectionMeta as fallbackMeta } from "../data/skills";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { cn } from "../lib/cn";

const ACCENT_STYLES = {
  peach: {
    tile: "bg-[#f8d49a]/15 text-[#f8d49a] border-[#f8d49a]/25",
    value: "text-[#f8d49a]",
    bar: "bg-gradient-to-r from-[#f8d49a] to-[#fbe0b3]",
  },
  coral: {
    tile: "bg-[#e06c5a]/15 text-[#e06c5a] border-[#e06c5a]/25",
    value: "text-[#e06c5a]",
    bar: "bg-gradient-to-r from-[#d96250] to-[#ea8a7b]",
  },
  emerald: {
    tile: "bg-[#22c55e]/15 text-[#22c55e] border-[#22c55e]/25",
    value: "text-[#22c55e]",
    bar: "bg-gradient-to-r from-[#16a34a] to-[#4ade80]",
  },
};

function TrendIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 text-[#f8d49a]"
    >
      <path d="M3 3v18h18" />
      <path d="m7 14 4-4 3 3 5-6" />
    </svg>
  );
}

function SwapIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5"
    >
      <path d="m17 2 4 4-4 4" />
      <path d="M3 6h18" />
      <path d="m7 22-4-4 4-4" />
      <path d="M21 18H3" />
    </svg>
  );
}

function buildSeamlessRow(items) {
  if (items.length === 0) return [];
  // Ensure short filtered rows still span wider than the viewport before duplicating
  let filled = [...items];
  while (filled.length < 7) {
    filled = [...filled, ...items];
  }
  return [...filled, ...filled];
}

function MarqueeRow({ items, direction }) {
  const trackItems = useMemo(() => buildSeamlessRow(items), [items]);

  return (
    <div className="marquee-track overflow-hidden py-1.5">
      <div
        className={cn(
          "flex w-max gap-4 will-change-transform",
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right"
        )}
      >
        {trackItems.map((skill, idx) => (
          <div
            key={`${skill.id}-${idx}`}
            className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-white/10 bg-[#22212c]/95 px-5 py-2.5 text-sm font-medium text-[#f5f5f8] shadow-[0_6px_20px_rgba(0,0,0,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#f8d49a]/45 hover:bg-[#2a2936]"
          >
            <TechIcon iconKey={skill.iconKey} className="h-5 w-5 shrink-0" />
            <span>{skill.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const MOBILE_INITIAL_COMPETENCIES = 3;

export default function Skills({
  skills = [],
  sectionMeta: propMeta,
  isLoading = false,
  isError = false,
  onRetry,
}) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [reverseDirection, setReverseDirection] = useState(false);
  const [barsVisible, setBarsVisible] = useState(false);
  const [showAllMobile, setShowAllMobile] = useState(false);
  const gridRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  const meta = propMeta || fallbackMeta;

  const techStack = useMemo(
    () =>
      skills.filter(
        (item) => item.skillType === "marquee" || item.skillType === "both"
      ),
    [skills]
  );

  const competencyLevels = useMemo(
    () =>
      skills
        .filter(
          (item) =>
            item.skillType === "competency" || item.skillType === "both"
        )
        .map((item) => ({
          id: item.id,
          name: item.name,
          level: item.proficiency ?? item.level ?? 75,
          accent: item.accent || "peach",
          iconKey: item.iconKey || "code",
        })),
    [skills]
  );

  const categories = useMemo(() => {
    const unique = Array.from(new Set(techStack.map((item) => item.category)));
    return ["All", ...unique];
  }, [techStack]);

  const activeCategory = categories.includes(selectedCategory)
    ? selectedCategory
    : "All";

  const filteredSkills = useMemo(() => {
    if (activeCategory === "All") return techStack;
    return techStack.filter((item) => item.category === activeCategory);
  }, [activeCategory, techStack]);

  const { rowOne, rowTwo } = useMemo(() => {
    const splitIndex = Math.ceil(filteredSkills.length / 2);
    const first = filteredSkills.slice(0, splitIndex);
    const second = filteredSkills.slice(splitIndex);
    return {
      rowOne: first,
      rowTwo: second.length > 0 ? second : first,
    };
  }, [filteredSkills]);

  useEffect(() => {
    if (reducedMotion || isLoading) {
      return undefined;
    }

    const node = gridRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setBarsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reducedMotion, isLoading, competencyLevels.length]);

  const showFilledBars = reducedMotion || barsVisible;

  return (
    <section id="skills" className="relative overflow-x-clip py-14 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow={meta.eyebrow}
          title={meta.title}
          accentTitle={meta.accentTitle}
          description={meta.description}
        />

        {isLoading ? (
          <div className="mt-10 space-y-6">
            <div className="h-32 animate-pulse rounded-3xl border border-white/10 bg-[#1a1922]/65" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((idx) => (
                <div
                  key={idx}
                  className="h-24 animate-pulse rounded-2xl border border-white/10 bg-[#201f29]/80"
                />
              ))}
            </div>
          </div>
        ) : isError ? (
          <div className="mx-auto mt-10 max-w-md rounded-2xl border border-[#e06c5a]/30 bg-[#201f29]/85 p-6 text-center">
            <p className="text-sm text-[#ea8a7b]">
              Unable to load skills right now.
            </p>
            {onRetry && (
              <button
                type="button"
                onClick={() => onRetry()}
                className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#f8d49a]/40 bg-[#17161e] px-4 py-2 text-xs font-semibold text-[#f8d49a]"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Retry</span>
              </button>
            )}
          </div>
        ) : skills.length === 0 ? (
          <div className="mx-auto mt-10 max-w-md rounded-2xl border border-white/10 bg-[#201f29]/85 p-8 text-center">
            <p className="text-sm text-[#a8a7b5]">
              No skills have been published yet.
            </p>
          </div>
        ) : (
          <>
            <p className="mt-6 text-center text-sm font-semibold text-[#f5f5f8] sm:text-base">
              {meta.marqueeLead}
            </p>

            {/* Dynamic category filter + flow direction toggle */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              {categories.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={cn(
                      "rounded-full border px-3 py-1.5 text-xs font-semibold transition-all duration-150 sm:px-3.5",
                      isActive
                        ? "border-[#f8d49a] bg-[#f8d49a] text-[#17161e] shadow-[0_4px_16px_rgba(248,212,154,0.22)]"
                        : "border-white/10 bg-[#201f29]/80 text-[#b4b3c0] hover:border-white/20 hover:text-white"
                    )}
                  >
                    {category}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setReverseDirection((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#223243]/80 px-3 py-1.5 text-xs font-semibold text-[#d9e5f0] transition-colors hover:border-[#f8d49a]/40 hover:text-[#f8d49a] sm:ml-1 sm:px-3.5"
                title="Reverse marquee scroll direction"
              >
                <SwapIcon />
                <span>
                  {reverseDirection ? "Flow: L→R / R→L" : "Flow: R→L / L→R"}
                </span>
              </button>
            </div>

            {/* Dual-row opposite scrolling marquee */}
            {techStack.length > 0 && (
              <div className="relative mt-7 overflow-hidden rounded-2xl border border-white/[0.06] bg-[#1a1922]/65 py-4 [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] sm:mt-8 sm:rounded-3xl sm:py-6 sm:[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(248,212,154,0.06),transparent_65%)]"
                />
                <div className="relative space-y-3">
                  <MarqueeRow
                    items={rowOne}
                    direction={reverseDirection ? "right" : "left"}
                  />
                  <MarqueeRow
                    items={rowTwo}
                    direction={reverseDirection ? "left" : "right"}
                  />
                </div>
              </div>
            )}

            {/* Core Competency Levels */}
            {competencyLevels.length > 0 && (
              <div ref={gridRef} className="mt-16">
                <div className="flex items-center justify-center gap-2.5">
                  <TrendIcon />
                  <h3 className="text-xl font-bold tracking-tight text-[#f5f5f8] sm:text-2xl">
                    Core Competency Levels
                  </h3>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {competencyLevels.map(
                    ({ id, name, level, accent, iconKey }, idx) => {
                      const style = ACCENT_STYLES[accent] ?? ACCENT_STYLES.peach;
                      const hiddenOnMobile =
                        !showAllMobile && idx >= MOBILE_INITIAL_COMPETENCIES;
                      return (
                        <article
                          key={id}
                          className={cn(
                            "group rounded-2xl border border-white/10 bg-[#201f29]/90 p-5 shadow-[0_8px_24px_rgba(0,0,0,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#f8d49a]/45 hover:shadow-[0_12px_32px_rgba(248,212,154,0.08)]",
                            hiddenOnMobile && "hidden sm:block"
                          )}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <span
                                className={cn(
                                  "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border",
                                  style.tile
                                )}
                              >
                                <TechIcon iconKey={iconKey} className="h-5 w-5" />
                              </span>
                              <h4 className="text-sm font-semibold leading-snug text-[#f5f5f8]">
                                {name}
                              </h4>
                            </div>

                            <span
                              className={cn(
                                "shrink-0 font-mono text-xs font-semibold",
                                style.value
                              )}
                            >
                              {level}%
                            </span>
                          </div>

                          <div
                            role="progressbar"
                            aria-label={name}
                            aria-valuenow={level}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/10"
                          >
                            <div
                              className={cn(
                                "h-full rounded-full transition-all duration-700 ease-out motion-reduce:transition-none",
                                style.bar
                              )}
                              style={{
                                width: showFilledBars ? `${level}%` : "0%",
                              }}
                            />
                          </div>
                        </article>
                      );
                    }
                  )}
                </div>

                {competencyLevels.length > MOBILE_INITIAL_COMPETENCIES && (
                  <div className="mt-6 flex justify-center sm:hidden">
                    <button
                      type="button"
                      onClick={() => setShowAllMobile((prev) => !prev)}
                      aria-expanded={showAllMobile}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#f8d49a]/40 bg-[#201f29]/90 px-5 py-2 text-xs font-semibold text-[#f8d49a] shadow-[0_6px_20px_rgba(0,0,0,0.3)] transition-all hover:border-[#f8d49a] hover:bg-[#2a2936]"
                    >
                      {showAllMobile ? (
                        <>
                          <span>See Less</span>
                          <ChevronUp className="h-4 w-4" />
                        </>
                      ) : (
                        <>
                          <span>
                            See More (
                            {competencyLevels.length -
                              MOBILE_INITIAL_COMPETENCIES}{" "}
                            more)
                          </span>
                          <ChevronDown className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </Container>
    </section>
  );
}
