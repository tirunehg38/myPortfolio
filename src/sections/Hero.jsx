import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import SocialLinks from "../components/ui/SocialLinks";
import { profile } from "../data/profile";

export default function Hero() {
  return (
    <section id="home" className="border-b border-slate-200 bg-white/80 py-20 sm:py-24">
      <Container>
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded border border-blue-200 bg-blue-50 px-3 py-1 font-mono text-xs font-medium text-blue-700">
            {profile.role}
          </p>

          <h1 className="mt-5 text-3xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            {profile.name} —{" "}
            <span className="text-blue-600">{profile.headline}</span>
          </h1>

          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
            {profile.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href="#projects" size="md">
              View Case Studies
            </Button>
            <Button href="#contact" variant="secondary" size="md">
              Get in Touch
            </Button>
          </div>

          {profile.socialLinks.length > 0 && (
            <div className="mt-8">
              <SocialLinks links={profile.socialLinks} />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
