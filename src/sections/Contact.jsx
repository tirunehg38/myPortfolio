import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import Button from "../components/ui/Button";
import SocialLinks from "../components/ui/SocialLinks";
import { profile } from "../data/profile";

export default function Contact() {
  return (
    <section id="contact" className="bg-white/85 py-20">
      <Container>
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-8 sm:p-10">
          <SectionHeading
            eyebrow="Contact"
            title="Start a Conversation"
            description="Available for full-stack software engineering roles and technical consulting."
          />

          <div className="mt-8 flex flex-wrap items-center gap-4">
            {profile.email ? (
              <Button href={`mailto:${profile.email}`}>Email Me</Button>
            ) : (
              <span className="text-sm text-slate-600">
                Phase 2 placeholder: Configure contact email and form endpoint in{" "}
                <code>src/data/profile.js</code>.
              </span>
            )}
            <SocialLinks links={profile.socialLinks} />
          </div>
        </div>
      </Container>
    </section>
  );
}
