import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";

export default function Highlights() {
  return (
    <section
      id="highlights"
      className="border-b border-slate-200 bg-slate-50/85 py-16"
    >
      <Container>
        <SectionHeading
          eyebrow="Overview"
          title="Engineering Focus"
          description="Section foundation prepared for Phase 2 core engineering pillars and verified highlights."
        />

        <div className="mt-8 rounded-lg border border-dashed border-slate-300 bg-white p-6 text-sm text-slate-600">
          Phase 2 placeholder: Add verified domain focus areas (Frontend, Backend,
          Databases, APIs, System Architecture) in <code>src/data/profile.js</code>.
        </div>
      </Container>
    </section>
  );
}
