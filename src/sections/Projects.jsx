import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import ProjectCard from "../components/projects/ProjectCard";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section id="projects" className="border-b border-slate-200 bg-white/85 py-20">
      <Container>
        <SectionHeading
          eyebrow="Case Studies"
          title="Selected Engineering Projects"
          description="Detailed architecture breakdowns, technical decisions, and implementation outcomes."
        />

        {projects.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.id ?? project.title} {...project} />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-lg border border-dashed border-slate-300 bg-slate-50 p-6 text-sm text-slate-600">
            Phase 2 placeholder: Case study entries will render here from{" "}
            <code>src/data/projects.js</code>.
          </div>
        )}
      </Container>
    </section>
  );
}
