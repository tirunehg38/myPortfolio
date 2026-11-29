import Container from "../ui/Container";
import SocialLinks from "../ui/SocialLinks";
import { profile } from "../../data/profile";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#14131a]/80">
      <Container className="flex flex-col items-start justify-between gap-4 py-6 text-sm text-[#8a8999] sm:flex-row sm:items-center">
        <div>
          <p className="font-semibold text-[#f5f5f8]">{profile.name}</p>
          <p className="mt-0.5 text-xs text-[#8a8999]">
            &copy; {currentYear} {profile.brand}. {profile.role}.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <SocialLinks links={profile.socialLinks} />
          <a
            href="#home"
            className="text-xs font-medium text-[#b4b3c0] transition-colors hover:text-[#f8d49a]"
          >
            Back to top
          </a>
        </div>
      </Container>
    </footer>
  );
}
