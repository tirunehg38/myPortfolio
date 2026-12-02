import { useState } from "react";
import { RefreshCw, Rocket } from "lucide-react";
import Container from "../components/ui/Container";
import ProjectCarousel3D from "../components/projects/ProjectCarousel3D";
import ProjectModal from "../components/projects/ProjectModal";
import { projectsSectionMeta as fallbackMeta } from "../data/projects";
import { usePublicProjects } from "../hooks/usePortfolioData";

export default function Projects({
  projects: propProjects,
  sectionMeta: propSectionMeta,
  isLoading: propIsLoading,
  isError: propIsError,
  onRetry,
}) {
  const [modalState, setModalState] = useState({
    project: null,
    imageIndex: 0,
  });

  const shouldFetchSelf = propProjects === undefined;
  const queryResult = usePublicProjects();

  const projects = shouldFetchSelf ? queryResult.data ?? [] : propProjects;
  const isLoading = shouldFetchSelf ? queryResult.isLoading : Boolean(propIsLoading);
  const isError = shouldFetchSelf ? queryResult.isError : Boolean(propIsError);
  const retryFn = onRetry || queryResult.refetch;
  const meta = propSectionMeta || fallbackMeta;

  return (
    <section
      id="projects"
      className="relative overflow-x-clip bg-gradient-to-b from-[#0b0c18]/90 via-[#0e0f1f]/95 to-[#11111d]/90 py-16 sm:py-24"
    >
      {/* Top & Bottom Soft Section Blending */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#17161e] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#17161e] to-transparent"
      />

      {/* Purple & Gold Ambient Stage Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[520px] w-[92%] max-w-6xl -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.22)_0%,rgba(88,28,135,0.14)_38%,transparent_72%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[18%] top-[28%] -z-0 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.2)_0%,transparent_70%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[16%] top-[34%] -z-0 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(248,212,154,0.14)_0%,transparent_70%)] blur-3xl"
      />

      <Container className="relative z-10">
        {/* Section Header matching public/imagesForp.f/projects.png */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-4">
            <span
              aria-hidden="true"
              className="hidden h-px w-20 bg-gradient-to-r from-transparent to-[#f8d49a]/45 sm:block"
            />
            <p className="inline-flex items-center gap-2 rounded-full border border-[#f8d49a]/35 bg-[#171626]/85 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#f8d49a] shadow-[0_4px_20px_rgba(0,0,0,0.45),0_0_24px_rgba(139,92,246,0.18)] backdrop-blur-md">
              <Rocket className="h-3.5 w-3.5 text-[#f8d49a]" />
              <span>{meta.eyebrow}</span>
            </p>
            <span
              aria-hidden="true"
              className="hidden h-px w-20 bg-gradient-to-l from-transparent to-[#f8d49a]/45 sm:block"
            />
          </div>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#f5f5f8] sm:text-5xl">
            {meta.title}{" "}
            <span className="text-[#f8d49a]">{meta.accentTitle}</span>
          </h2>

          <p className="mt-2.5 text-sm leading-relaxed text-[#b2b1c4] sm:text-base">
            {meta.description}
          </p>
        </div>

        {/* 3D Circular Carousel directly beneath subtitle */}
        {isLoading ? (
          <div className="mx-auto mt-10 flex h-[430px] max-w-4xl items-center justify-center gap-6">
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                className={`h-[390px] w-[265px] animate-pulse rounded-2xl border border-white/10 bg-[#121322]/90 ${
                  idx !== 1 ? "hidden opacity-60 sm:block" : ""
                }`}
              />
            ))}
          </div>
        ) : isError ? (
          <div className="mx-auto mt-10 max-w-md rounded-2xl border border-[#e06c5a]/30 bg-[#171626]/90 p-6 text-center">
            <p className="text-sm font-medium text-[#ea8a7b]">
              Unable to load projects from the server right now.
            </p>
            {retryFn && (
              <button
                type="button"
                onClick={() => retryFn()}
                className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#f8d49a]/40 bg-[#201f29] px-4 py-2 text-xs font-semibold text-[#f8d49a] hover:border-[#f8d49a]"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Retry</span>
              </button>
            )}
          </div>
        ) : projects.length === 0 ? (
          <div className="mx-auto mt-10 max-w-md rounded-2xl border border-white/10 bg-[#171626]/85 p-8 text-center">
            <p className="text-sm font-medium text-[#b2b1c4]">
              No published projects are available right now.
            </p>
          </div>
        ) : (
          <ProjectCarousel3D
            projects={projects}
            isModalOpen={Boolean(modalState.project)}
            onInspect={(selected, imageIndex = 0) =>
              setModalState({ project: selected, imageIndex })
            }
          />
        )}
      </Container>

      <ProjectModal
        project={modalState.project}
        initialImageIndex={modalState.imageIndex}
        onClose={() => setModalState({ project: null, imageIndex: 0 })}
      />
    </section>
  );
}
