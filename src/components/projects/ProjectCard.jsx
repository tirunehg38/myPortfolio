import { useState } from "react";
import { cn } from "../../lib/cn";

function GitHubIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-3.5 w-3.5 shrink-0"
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5 shrink-0"
    >
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
  );
}

function ExpandIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5 shrink-0"
    >
      <path d="M15 3h6v6" />
      <path d="M9 21H3v-6" />
      <path d="m21 3-7 7" />
      <path d="m3 21 7-7" />
    </svg>
  );
}

export default function ProjectCard({ project, onInspect }) {
  const [imageIndex, setImageIndex] = useState(0);
  const images = project.images ?? [];
  const activeImage = images[imageIndex] ?? images[0];
  const hasMultipleImages = images.length > 1;
  const maxVisibleTags = 4;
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

  return (
    <article
      className={cn(
        "group flex flex-col overflow-hidden rounded-2xl border bg-[#1c1b26]/95 transition-all duration-200 hover:-translate-y-1",
        project.featured
          ? "border-[#f8d49a]/45 shadow-[0_22px_60px_rgba(0,0,0,0.52)] hover:border-[#f8d49a]/75"
          : "border-white/10 shadow-[0_16px_45px_rgba(0,0,0,0.42)] hover:border-[#f8d49a]/35"
      )}
    >
      {/* Top Preview Screenshot */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#13121a]">
        {activeImage && (
          <button
            type="button"
            onClick={() => onInspect(project, imageIndex)}
            aria-label={`Inspect ${project.title} screenshot`}
            className="block h-full w-full cursor-pointer text-left focus:outline-none"
          >
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          </button>
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1c1b26] via-[#1c1b26]/20 to-transparent"
        />

        {/* Top bar badges inside preview */}
        <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2">
          <span className="rounded-full border border-white/15 bg-[#17161e]/85 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#e8e7f0] backdrop-blur-md">
            {project.category}
          </span>

          <div className="pointer-events-auto flex items-center gap-1.5">
            {hasMultipleImages && (
              <div className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#17161e]/85 px-2 py-0.5 text-[10px] font-medium text-[#f8d49a] backdrop-blur-md">
                <button
                  type="button"
                  onClick={(e) => handleCycleImage(e, -1)}
                  aria-label="Previous screenshot"
                  className="px-0.5 hover:text-white"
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
                  className="px-0.5 hover:text-white"
                >
                  &rsaquo;
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => onInspect(project, imageIndex)}
              aria-label={`Open full preview for ${project.title}`}
              title="Full preview & details"
              className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/15 bg-[#17161e]/85 text-[#d4d3e0] backdrop-blur-md transition-colors hover:border-[#f8d49a]/50 hover:text-[#f8d49a]"
            >
              <ExpandIcon />
            </button>
          </div>
        </div>
      </div>

      {/* Overlapping Tech Pills */}
      <div className="relative z-10 -mt-3.5 flex flex-wrap items-center gap-1.5 px-5">
        {visibleStack.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-[#d88278]/30 bg-[#2d2124]/95 px-2.5 py-0.5 text-[11px] font-medium text-[#e8c6bc] backdrop-blur-sm"
          >
            {tech}
          </span>
        ))}
        {extraStackCount > 0 && (
          <span className="rounded-full border border-white/15 bg-[#252431]/95 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#f8d49a]">
            +{extraStackCount}
          </span>
        )}
      </div>

      {/* Content & Actions */}
      <div className="flex flex-1 flex-col justify-between px-5 pb-5 pt-4">
        <div>
          <h3
            className={cn(
              "text-lg font-extrabold tracking-tight transition-colors duration-150 sm:text-xl",
              project.featured
                ? "text-[#f8d49a]"
                : "text-[#f5f5f8] group-hover:text-[#f8d49a]"
            )}
          >
            {project.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-[#a8a7b5]">
            {project.summary}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-4">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#4a6278]/45 bg-[#22303e]/90 px-3.5 py-2 text-xs font-semibold text-[#dbe7f3] transition-colors hover:border-[#f8d49a]/50 hover:text-[#f8d49a]"
            >
              <span>Code Repo</span>
              <GitHubIcon />
            </a>
          )}

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#d88278]/40 bg-[#4b312d]/85 px-3.5 py-2 text-xs font-semibold text-[#f5c7b8] transition-colors hover:bg-[#5c3b36]"
            >
              <span>Live App</span>
              <ExternalLinkIcon />
            </a>
          )}

          <button
            type="button"
            onClick={() => onInspect(project, imageIndex)}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors",
              project.repoUrl || project.demoUrl
                ? "ml-auto border-white/10 bg-[#252431] text-[#c7c6d4] hover:border-[#f8d49a]/40 hover:text-[#f8d49a]"
                : "w-full justify-center border-[#d88278]/35 bg-[#33272c]/90 text-[#f8d49a] hover:border-[#f8d49a]/60 hover:bg-[#3f2f35]"
            )}
          >
            <ExpandIcon />
            <span>
              {hasMultipleImages
                ? `Preview (${images.length} Screens)`
                : "Preview & Details"}
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}
