import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import { experiences } from "../data/experience";

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-b border-slate-200 bg-slate-50/85 py-20"
    >
      <Container>
        <SectionHeading
          eyebrow="Experience"
          title="Work History"
          description="Roles, systems delivered, and engineering responsibilities."
        />

        {experiences.length > 0 ? (
          <div className="mt-10 space-y-6">
            {experiences.map((item) => (
              <article
                key={item.id ?? `${item.company}-${item.period}`}
                className="rounded-lg border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                  <h3 className="text-base font-semibold text-slate-900">
                    {item.role} &middot;{" "}
                    <span className="text-blue-600">{item.company}</span>
                  </h3>
                  <p className="font-mono text-xs text-slate-500">
                    {item.period}
                  </p>
                </div>
                {item.summary && (
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {item.summary}
                  </p>
                )}
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-lg border border-dashed border-slate-300 bg-white p-6 text-sm text-slate-600">
            Phase 2 placeholder: Add verified roles and impact in{" "}
            <code>src/data/experience.js</code>.
          </div>
        )}
      </Container>
    </section>
  );
}
