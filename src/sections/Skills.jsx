import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import { skillGroups } from "../data/skills";

export default function Skills() {
  return (
    <section id="skills" className="border-b border-slate-200 bg-white/85 py-20">
      <Container>
        <SectionHeading
          eyebrow="Capabilities"
          title="Technical Stack"
          description="Core technologies across frontend, backend, databases, APIs, and infrastructure."
        />

        {skillGroups.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {skillGroups.map(({ category, description, items }) => (
              <div
                key={category}
                className="rounded-lg border border-slate-200 bg-white p-6 shadow-xs"
              >
                <h3 className="text-base font-semibold text-slate-900">
                  {category}
                </h3>
                {description && (
                  <p className="mt-1 text-sm text-slate-600">{description}</p>
                )}
                <ul className="mt-4 flex flex-wrap gap-2">
                  {items.map((item) => (
                    <li
                      key={item}
                      className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-lg border border-dashed border-slate-300 bg-slate-50 p-6 text-sm text-slate-600">
            Phase 2 placeholder: Add verified skill groups in{" "}
            <code>src/data/skills.js</code>.
          </div>
        )}
      </Container>
    </section>
  );
}
