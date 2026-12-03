import { useState } from "react";
import { motion as Motion } from "framer-motion";
import { ExternalLink, Eye, Flame } from "lucide-react";
import { cn } from "../../lib/cn";
import { safeExternalHref } from "../../lib/url";
import GitHubIcon from "./GitHubIcon";
import ProjectPreviewVisual from "./ProjectPreviewVisual";

const DEFAULT_RIM_GRADIENT =
  "linear-gradient(180deg, rgba(226, 232, 240, 0.34) 0%, rgba(255, 255, 255, 0.12) 44%, rgba(248, 212, 154, 0.78) 100%)";

export default function ProjectCard({
  project,
  isActive = false,
  rimBackground,
  onInspect,
  onSelectCard,
}) {
  const [imageIndex, setImageIndex] = useState(0);
  const images = project.images ?? [];
  const activeImage = images[imageIndex] ?? images[0];
  const hasMultipleImages = images.length > 1;
  const repoHref = safeExternalHref(project.repoUrl);
  const demoHref = safeExternalHref(project.demoUrl);
  const maxVisibleTags = 5;
  const visibleStack = (project.stack ?? []).slice(0, maxVisibleTags);
  const extraStackCount = Math.max(
    0,
    (project.stack?.length ?? 0) - maxVisibleTags
  );

  const handleCycleImage = (e, step) => {
    e.stopPropagation();
    if (!hasMultipleImages) return;
    setImageIndex((prev) => (prev + step + images.length) % images.length);
  };

  const handleCardSurfaceClick = () => {
    if (!isActive && onSelectCard) {
      onSelectCard();
    }
  };

  return (
    <Motion.div
      style={{
        background: rimBackground ?? DEFAULT_RIM_GRADIENT,
      }}
      className={cn(
        "h-full w-full rounded-2xl p-[1px] transition-shadow duration-300",
        isActive
          ? "scale-[1.03] shadow-[0_28px_80px_rgba(0,0,0,0.88),0_12px_40px_rgba(248,212,154,0.18),0_0_80px_rgba(139,92,246,0.14)]"
          : "shadow-[0_20px_50px_rgba(0,0,0,0.72)]"
      )}
    >
      <article
        onClick={handleCardSurfaceClick}
        className={cn(
          "group relative flex h-full w-full flex-col overflow-hidden rounded-[15px] bg-[#121322]/95 backdrop-blur-xl select-none",
          !isActive && "cursor-pointer"
        )}
      >
        {/* Subtle inner top hairline reflection */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent transition-opacity duration-300",
            isActive ? "opacity-90" : "opacity-45"
          )}
        />

        {/* Top Preview Frame (clean rounded cutout without bright inner border) */}
        <div className="p-3 pb-0 sm:p-3.5 sm:pb-0">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#0b0d18]">
            {activeImage ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (isActive) {
                    onInspect(project, imageIndex);
                  } else if (onSelectCard) {
                    onSelectCard();
                  }
                }}
                aria-label={
                  isActive
                    ? `Inspect ${project.title} details`
                    : `Bring ${project.title} to front`
                }
                className="block h-full w-full cursor-pointer text-left focus:outline-none"
              >
                <img
                  src={activeImage.src}
                  alt={activeImage.alt}
                  draggable={false}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </button>
            ) : (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (isActive) {
                    onInspect(project, 0);
                  } else if (onSelectCard) {
                    onSelectCard();
                  }
                }}
                aria-label={
                  isActive
                    ? `Inspect ${project.title} details`
                    : `Bring ${project.title} to front`
                }
                className="block h-full w-full cursor-pointer text-left focus:outline-none"
              >
                <ProjectPreviewVisual theme={project.previewTheme} />
              </button>
            )}

            {/* Bottom vignette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#0b0d18]/85 to-transparent"
            />

            {/* Top badges inside preview */}
            <div className="pointer-events-none absolute inset-x-2.5 top-2.5 flex items-center justify-between gap-2">
              {project.featured ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#f8d49a] px-2.5 py-1 text-[11px] font-bold text-[#15141d] shadow-[0_6px_18px_rgba(248,212,154,0.35)]">
                  <Flame className="h-3 w-3 fill-current" />
                  <span>Featured</span>
                </span>
              ) : (
                <span className="rounded-full border border-white/15 bg-[#121322]/85 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#d4d3e0] backdrop-blur-md">
                  {project.category}
                </span>
              )}

              {hasMultipleImages && isActive && (
                <div className="pointer-events-auto inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#121322]/85 px-2 py-0.5 text-[10px] font-medium text-[#f8d49a] backdrop-blur-md">
                  <button
                    type="button"
                    onClick={(e) => handleCycleImage(e, -1)}
                    aria-label="Previous screenshot"
                    className="cursor-pointer px-0.5 hover:text-white"
                  >
                    &lsaquo;
                  </button>
                  <span className="font-mono">
                    {imageIndex + 1}/{images.length}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => handleCycleImage(e, 1)}
                    aria-label="Next screenshot"
                    className="cursor-pointer px-0.5 hover:text-white"
                  >
                    &rsaquo;
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Card Body */}
        <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-5">
          <div>
            <h3
              className={cn(
                "truncate text-base font-extrabold tracking-tight transition-colors duration-200 sm:text-[19px]",
                isActive
                  ? "text-[#f8d49a]"
                  : "text-[#ecebf4] group-hover:text-[#f8d49a]"
              )}
            >
              {project.title}
            </h3>

            <p className="mt-1 line-clamp-2 min-h-[2.25rem] text-xs leading-relaxed text-[#a8a7b8] sm:mt-1.5 sm:min-h-[2.5rem] sm:text-[13px]">
              {project.cardSummary ?? project.summary}
            </p>

            {/* Tech Stack Pills */}
            <div className="mt-2.5 flex flex-wrap items-center gap-1.5 sm:mt-3.5">
              {visibleStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/12 bg-[#1c1f33]/90 px-2 py-0.5 text-[10px] font-medium text-[#d8d7e6] sm:px-2.5 sm:text-[11px]"
                >
                  {tech}
                </span>
              ))}
              {extraStackCount > 0 && (
                <span className="rounded-full border border-[#f8d49a]/25 bg-[#242136] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#f8d49a]">
                  +{extraStackCount}
                </span>
              )}
            </div>
          </div>

          {/* Footer Actions */}
          <div
            style={{ transform: "translateZ(2px)" }}
            className="relative z-20 mt-3 flex items-center gap-2 pt-1.5 sm:mt-4 sm:gap-2.5 sm:pt-2"
          >
            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onTouchStart={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                if (isActive) {
                  onInspect(project, imageIndex);
                } else if (onSelectCard) {
                  onSelectCard();
                }
              }}
              className={cn(
                "inline-flex flex-1 touch-manipulation cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2 text-xs font-bold transition-all duration-200 sm:px-4",
                isActive
                  ? "bg-[#f8d49a] text-[#16151f] shadow-[0_8px_24px_rgba(248,212,154,0.3)] hover:bg-[#fbe0b3]"
                  : "border border-[#f8d49a]/40 bg-[#1a1b2c]/90 text-[#f8d49a] hover:border-[#f8d49a] hover:bg-[#24253b]"
              )}
            >
              <Eye className="h-3.5 w-3.5 shrink-0" />
              <span>View Project</span>
            </button>

            {demoHref && (
              <a
                href={demoHref}
                target="_blank"
                rel="noopener noreferrer"
                onPointerDown={(e) => e.stopPropagation()}
                onTouchStart={(e) => e.stopPropagation()}
                onClick={(e) => e.stopPropagation()}
                aria-label={`Open ${project.title} live demo`}
                title="Live Demo"
                className="relative z-20 inline-flex h-9 w-9 shrink-0 touch-manipulation items-center justify-center rounded-full border border-white/15 bg-[#1b1c2d] text-[#f5f5f8] transition-colors hover:border-[#f8d49a]/60 hover:text-[#f8d49a]"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            )}

            {repoHref ? (
              <a
                href={repoHref}
                target="_blank"
                rel="noopener noreferrer"
                onPointerDown={(e) => e.stopPropagation()}
                onTouchStart={(e) => e.stopPropagation()}
                onClick={(e) => e.stopPropagation()}
                aria-label={`Open ${project.title} GitHub repository`}
                title={`GitHub Repository: ${repoHref}`}
                className="relative z-20 inline-flex h-9 w-9 shrink-0 touch-manipulation items-center justify-center rounded-full border border-white/15 bg-[#1b1c2d] text-[#f5f5f8] transition-colors hover:border-[#f8d49a]/60 hover:text-[#f8d49a]"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
            ) : (
              <button
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onTouchStart={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  onInspect(project, imageIndex);
                }}
                aria-label={`View ${project.title} details (GitHub link not set)`}
                title="GitHub link not set — view project details"
                className="relative z-20 inline-flex h-9 w-9 shrink-0 touch-manipulation cursor-pointer items-center justify-center rounded-full border border-white/10 bg-[#1b1c2d] text-[#9c9bad] transition-colors hover:border-[#f8d49a]/60 hover:text-[#f8d49a]"
              >
                <GitHubIcon className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </article>
    </Motion.div>
  );
}
