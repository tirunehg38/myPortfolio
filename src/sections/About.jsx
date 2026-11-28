import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";

export default function About() {
  return (
    <section
      id="about"
      className="border-b border-slate-200 bg-slate-50/85 py-20"
    >
      <Container>
        <SectionHeading
          eyebrow="About"
          title="Engineering Approach"
          description="Section foundation prepared for Phase 2 background, engineering philosophy, and architectural workflow."
        />

        <div className="mt-8 rounded-lg border border-dashed border-slate-300 bg-white p-6 text-sm text-slate-600">
          Phase 2 placeholder: Populate your engineering background and approach
          from <code>src/data/profile.js</code>.
        </div>
      </Container>
    </section>
  );
}
