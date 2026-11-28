import Container from "../ui/Container";
import SocialLinks from "../ui/SocialLinks";
import { profile } from "../../data/profile";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <Container className="flex flex-col items-start justify-between gap-4 py-8 text-sm text-slate-600 sm:flex-row sm:items-center">
        <div>
          <p className="font-medium text-slate-900">{profile.name}</p>
          <p className="mt-0.5 text-xs text-slate-500">
            &copy; {currentYear} {profile.brand}. {profile.role}.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <SocialLinks links={profile.socialLinks} />
          <a
            href="#home"
            className="text-sm font-medium text-slate-600 transition-colors hover:text-blue-600"
          >
            Back to top
          </a>
        </div>
      </Container>
    </footer>
  );
}
