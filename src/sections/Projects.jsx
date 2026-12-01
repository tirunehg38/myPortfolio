import { useMemo, useState } from "react";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import ProjectCard from "../components/projects/ProjectCard";
import ProjectModal from "../components/projects/ProjectModal";
import {
  INITIAL_VISIBLE_PROJECTS,
  projectFilterCategories,
  projects,
  projectsSectionMeta,
} from "../data/projects";
import { cn } from "../lib/cn";

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const [modalState, setModalState] = useState({
    project: null,
    imageIndex: 0,
  });

  const categories = useMemo(() => {
    const fromData = new Set(
      projects.flatMap((p) => p.categories ?? (p.category ? [p.category] : []))
    );
    const ordered = projectFilterCategories.filter(
      (cat) => cat === "All" || fromData.has(cat)
    );
    fromData.forEach((cat) => {
      if (!ordered.includes(cat)) ordered.push(cat);
    });
    return ordered;
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return projects;
    return projects.filter((project) => {
      const tags = project.categories ?? [project.category];
      return tags.includes(selectedCategory);
    });
  }, [selectedCategory]);

  const visibleProjects = showAll
    ? filteredProjects
    : filteredProjects.slice(0, INITIAL_VISIBLE_PROJECTS);

  const hasMoreProjects = filteredProjects.length > INITIAL_VISIBLE_PROJECTS;

  return (
    <section id="projects" className="relative overflow-x-clip py-14 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow={projectsSectionMeta.eyebrow}
          title={projectsSectionMeta.title}
          accentTitle={projectsSectionMeta.accentTitle}
          description={projectsSectionMeta.description}
        />

        {/* Category Filter Tabs */}
        {categories.length > 1 && (
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2 sm:mt-8">
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category);
                    setShowAll(false);
                  }}
                  className={cn(
                    "cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition-all duration-150",
                    isActive
                      ? "border-[#f8d49a] bg-[#f8d49a] text-[#17161e] shadow-[0_4px_16px_rgba(248,212,154,0.22)]"
                      : "border-white/10 bg-[#201f29]/85 text-[#b4b3c0] hover:border-white/25 hover:text-white"
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        )}

        {/* Responsive 3-column Project Showcase Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-10 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onInspect={(selected, imageIndex) =>
                setModalState({ project: selected, imageIndex })
              }
            />
          ))}
        </div>

        {/* Scalability toggle when 10+ projects are added */}
        {hasMoreProjects && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="cursor-pointer rounded-full border border-[#f8d49a]/35 bg-[#201f29]/90 px-6 py-2.5 text-xs font-semibold text-[#f8d49a] transition-all hover:border-[#f8d49a] hover:bg-[#2a2936]"
            >
              {showAll
                ? "Show Fewer Projects"
                : `View All ${filteredProjects.length} Projects`}
            </button>
          </div>
        )}
      </Container>

      <ProjectModal
        key={
          modalState.project
            ? `${modalState.project.id}-${modalState.imageIndex}`
            : "closed"
        }
        project={modalState.project}
        initialImageIndex={modalState.imageIndex}
        onClose={() => setModalState({ project: null, imageIndex: 0 })}
      />
    </section>
  );
}
