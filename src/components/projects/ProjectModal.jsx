import { useEffect, useState } from "react";
import { cn } from "../../lib/cn";

function CloseIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

export default function ProjectModal({
  project,
  initialImageIndex = 0,
  onClose,
}) {
  const [activeImageIdx, setActiveImageIdx] = useState(initialImageIndex);
  const images = project?.images ?? [];
  const activeImage = images[activeImageIdx] ?? images[0];

  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight" && images.length > 1) {
        setActiveImageIdx((prev) => (prev + 1) % images.length);
      } else if (event.key === "ArrowLeft" && images.length > 1) {
        setActiveImageIdx((prev) => (prev - 1 + images.length) % images.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [images.length, onClose, project]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/15 bg-[#1b1a24] shadow-[0_32px_90px_rgba(0,0,0,0.75)]"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/10 bg-[#1b1a24]/95 px-5 py-4 backdrop-blur-md sm:px-7">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#d9a49c]">
              {project.category}
            </p>
            <h3
              id="project-modal-title"
              className="truncate text-lg font-extrabold text-[#f8d49a] sm:text-xl"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#252431] text-[#d4d3e0] transition-colors hover:border-[#f8d49a]/50 hover:text-[#f8d49a]"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Screenshot Showcase */}
        <div className="p-5 sm:p-7">
          {activeImage && (
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#121118]">
              <img
                src={activeImage.src}
                alt={activeImage.alt}
                className="max-h-[55vh] w-full object-contain"
              />
              {activeImage.caption && (
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#171620] px-4 py-2.5 text-xs text-[#b4b3c0]">
                  <span>{activeImage.caption}</span>
                  {images.length > 1 && (
                    <span className="font-mono text-[#f8d49a]">
                      {activeImageIdx + 1} / {images.length}
                    </span>
                  )}
                </div>
              )}
            </div>
          )}

          {images.length > 1 && (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {images.map((img, idx) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={cn(
                    "cursor-pointer overflow-hidden rounded-lg border p-0.5 transition-all",
                    idx === activeImageIdx
                      ? "border-[#f8d49a] ring-1 ring-[#f8d49a]/40"
                      : "border-white/10 opacity-70 hover:opacity-100"
                  )}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="h-12 w-20 rounded object-cover object-top"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Description & Highlights */}
          <div className="mt-6 space-y-4">
            {project.subtitle && (
              <p className="text-sm font-semibold text-[#e6c79a]">
                {project.subtitle}
              </p>
            )}

            <p className="text-sm leading-relaxed text-[#c4c3d1] sm:text-[15px]">
              {project.summary}
            </p>

            {project.highlights?.length > 0 && (
              <div className="rounded-2xl border border-white/10 bg-[#22212d]/80 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9b9aab]">
                  Key Capabilities
                </p>
                <ul className="mt-2.5 space-y-2">
                  {project.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[#dedde9] sm:text-sm"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f8d49a]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Full Tech Stack */}
            {project.stack?.length > 0 && (
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9b9aab]">
                  Technologies Used
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#d88278]/30 bg-[#2d2124] px-3 py-1 text-xs font-medium text-[#e8c6bc]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {(project.repoUrl || project.demoUrl) && (
              <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-4">
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#4a6278]/50 bg-[#22303e] px-4 py-2 text-xs font-semibold text-[#dbe7f3] hover:border-[#f8d49a]/50 hover:text-[#f8d49a]"
                  >
                    Code Repo
                  </a>
                )}
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#d88278]/40 bg-[#4b312d] px-4 py-2 text-xs font-semibold text-[#f5c7b8] hover:bg-[#5c3b36]"
                  >
                    Live App
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
