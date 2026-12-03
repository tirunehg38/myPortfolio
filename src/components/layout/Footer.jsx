import { Link, useLocation } from "react-router-dom";
import {
  ArrowUp,
  ArrowUpRight,
  Compass,
  Cpu,
  FileText,
  FolderGit2,
  Globe,
  Home,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
} from "lucide-react";
import Container from "../ui/Container";
import {
  navigationLinks as fallbackNavigationLinks,
  profile as fallbackProfile,
} from "../../data/profile";

function GitHubIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function LinkedInIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function TelegramIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  );
}

function XIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function SocialPlatformIcon({ link }) {
  const key = `${link.iconKey || ""} ${link.platform || ""} ${link.label || ""} ${link.url || ""}`.toLowerCase();
  if (key.includes("github")) return <GitHubIcon className="h-4 w-4" />;
  if (key.includes("linkedin")) return <LinkedInIcon className="h-4 w-4" />;
  if (key.includes("telegram") || key.includes("t.me")) {
    return <TelegramIcon className="h-4 w-4" />;
  }
  if (key.includes("twitter") || key.includes("x.com")) {
    return <XIcon className="h-3.5 w-3.5" />;
  }
  if (key.includes("mail")) return <Mail className="h-4 w-4" />;
  return <Globe className="h-4 w-4" />;
}

function NavSectionIcon({ href = "", itemKey = "" }) {
  const id = `${itemKey} ${href}`.toLowerCase();
  if (id.includes("home") || id.includes("hero")) {
    return <Home className="h-3.5 w-3.5 text-[#f8d49a]/80" />;
  }
  if (id.includes("skill")) {
    return <Cpu className="h-3.5 w-3.5 text-[#f8d49a]/80" />;
  }
  if (id.includes("project")) {
    return <FolderGit2 className="h-3.5 w-3.5 text-[#f8d49a]/80" />;
  }
  if (id.includes("journey")) {
    return <Compass className="h-3.5 w-3.5 text-[#f8d49a]/80" />;
  }
  if (id.includes("resume")) {
    return <FileText className="h-3.5 w-3.5 text-[#f8d49a]/80" />;
  }
  if (id.includes("contact")) {
    return <Mail className="h-3.5 w-3.5 text-[#f8d49a]/80" />;
  }
  return <ArrowUpRight className="h-3.5 w-3.5 text-[#f8d49a]/80" />;
}

function resolveSocialLink(links, platformName, fallbackUrl) {
  const isTargetUrl = (url = "") => {
    const lower = url.toLowerCase();
    if (platformName === "github") return !lower.includes("linkedin.com");
    if (platformName === "linkedin") return !lower.includes("github.com");
    return true;
  };

  const matches = links.filter((link) => {
    const p = link.platform?.toLowerCase() || "";
    const icon = link.iconKey?.toLowerCase() || "";
    const label = link.label?.toLowerCase() || "";
    const url = link.url?.toLowerCase() || "";
    const matchesIdentity =
      p === platformName ||
      icon === platformName ||
      label === platformName ||
      url.includes(`${platformName}.com`);
    return matchesIdentity && Boolean(link.url) && isTargetUrl(link.url);
  });

  if (matches.length === 0) {
    return fallbackUrl
      ? {
          id: `fallback-${platformName}`,
          platform: platformName,
          label: platformName === "github" ? "GitHub" : "LinkedIn",
          url: fallbackUrl,
          iconKey: platformName,
        }
      : null;
  }

  const preferredPlacement = matches.filter(
    (link) => !link.placement || link.placement === "footer" || link.placement === "all"
  );
  const pool = preferredPlacement.length > 0 ? preferredPlacement : matches;
  const specific = pool.find(
    (link) => !/^https?:\/\/(www\.)?(github|linkedin)\.com\/?$/i.test(link.url.trim())
  );
  return specific || pool[0];
}

export default function Footer({
  profile: propProfile,
  socialLinks = [],
  settings,
}) {
  const { pathname } = useLocation();
  const currentYear = new Date().getFullYear();
  const profile = propProfile
    ? { ...fallbackProfile, ...propProfile }
    : fallbackProfile;

  const navigationLinks = (() => {
    const rawLinks =
      settings?.navigationLabels?.length > 0
        ? settings.navigationLabels
        : fallbackNavigationLinks;
    const visibility = settings?.sectionVisibility;
    if (!visibility) return rawLinks;
    return rawLinks.filter((item) => !item.key || visibility[item.key] !== false);
  })();

  const allLinks = Array.isArray(socialLinks) ? socialLinks : [];
  const resolvedGithub = resolveSocialLink(allLinks, "github", profile.githubUrl);
  const resolvedLinkedin = resolveSocialLink(allLinks, "linkedin", profile.linkedinUrl);

  const extraFooterLinks = allLinks.filter((link) => {
    const isFooterEligible =
      !link.placement || link.placement === "footer" || link.placement === "all";
    if (!isFooterEligible || !link.url) return false;
    const lower = `${link.platform || ""} ${link.iconKey || ""} ${link.label || ""} ${link.url}`.toLowerCase();
    return !lower.includes("github") && !lower.includes("linkedin");
  });

  const displaySocialLinks = [
    resolvedGithub,
    resolvedLinkedin,
    ...extraFooterLinks,
  ].filter(Boolean);

  const contactEmail = settings?.contactEmail || profile.email;
  const contactPhone = profile.phone;
  const locationText = profile.location;
  const availabilityText = profile.availability;
  const primaryTitle = settings?.footerText || profile.name;
  const subText =
    settings?.footerSubtext || `${profile.brand}. ${profile.role}.`;

  const resolveSectionHref = (href) => {
    if (!href) return "/";
    if (pathname !== "/" && href.startsWith("#")) {
      return `/${href}`;
    }
    return href;
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#13121a]/95 text-[#b4b3c0]">
      {/* Subtle warm ambient top highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#f8d49a]/40 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[42rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(248,212,154,0.07)_0%,transparent_70%)] blur-2xl"
      />

      <Container className="relative z-10 py-5 sm:py-6">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
          {/* Column 1: Brand Identity & Social Links */}
          <div className="md:col-span-4">
            <a
              href={resolveSectionHref("#home")}
              className="inline-flex items-center gap-1.5 text-base font-extrabold tracking-tight text-white transition-opacity hover:opacity-90"
            >
              <span>{profile.brandPrimary}</span>
              <span className="text-[#f8d49a]">{profile.brandAccent}</span>
              <span
                aria-hidden="true"
                className="ml-1 inline-block h-2 w-2 rounded-full bg-[#e39b83] shadow-[0_0_10px_#e39b83]"
              />
            </a>

            <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-[#a8a7b5]">
              {profile.role} — crafting responsive interfaces, resilient backend
              APIs, and practical full-stack digital products.
            </p>

            {availabilityText && (
              <p className="mt-2 inline-flex items-center gap-2 rounded-full border border-[#22c55e]/25 bg-[#22c55e]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#86efac]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#4ade80]" />
                <span>{availabilityText}</span>
              </p>
            )}

            {displaySocialLinks.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                {displaySocialLinks.map((item) => {
                  const url = item.href || item.url;
                  return (
                    <a
                      key={item.id || `${item.label}-${url}`}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      title={item.label}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#1e1d28] px-2.5 py-1 text-xs font-semibold text-[#e6e5f0] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#f8d49a]/45 hover:bg-[#262534] hover:text-[#f8d49a]"
                    >
                      <SocialPlatformIcon link={item} />
                      <span>{item.label}</span>
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* Column 2: Quick Navigation (2 columns for compact footer height) */}
          <div className="md:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#d9a49c]">
              Explore Pages
            </p>
            <ul className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-1.5">
              {navigationLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={resolveSectionHref(item.href)}
                    className="group inline-flex items-center gap-2 whitespace-nowrap text-[13px] font-medium text-[#b4b3c0] transition-colors hover:text-[#f8d49a]"
                  >
                    <NavSectionIcon href={item.href} itemKey={item.key} />
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
              {profile.resumeVisible !== false && (
                <li>
                  {profile.resumeUrl ? (
                    <a
                      href={profile.resumeUrl}
                      download={profile.resumeFileName || "Resume.pdf"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 whitespace-nowrap text-[13px] font-medium text-[#b4b3c0] transition-colors hover:text-[#f8d49a]"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#f8d49a]/80" />
                      <span>Download CV</span>
                    </a>
                  ) : (
                    <a
                      href={resolveSectionHref("#resume")}
                      className="group inline-flex items-center gap-2 whitespace-nowrap text-[13px] font-medium text-[#b4b3c0] transition-colors hover:text-[#f8d49a]"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#f8d49a]/80" />
                      <span>Download CV</span>
                    </a>
                  )}
                </li>
              )}
            </ul>
          </div>

          {/* Column 3: Direct Contact */}
          <div className="md:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#d9a49c]">
              Get In Touch
            </p>
            <div className="mt-2.5 space-y-1.5 text-[13px]">
              {contactEmail && (
                <a
                  href={`mailto:${contactEmail}`}
                  className="flex items-center gap-2 text-[#d4d3e0] transition-colors hover:text-[#f8d49a]"
                >
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#1e1d28] text-[#f8d49a]">
                    <Mail className="h-3.5 w-3.5" />
                  </span>
                  <span className="truncate">{contactEmail}</span>
                </a>
              )}

              {contactPhone && (
                <a
                  href={`tel:${contactPhone.replace(/[^\d+]/g, "")}`}
                  className="flex items-center gap-2 text-[#d4d3e0] transition-colors hover:text-[#f8d49a]"
                >
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#1e1d28] text-[#f8d49a]">
                    <Phone className="h-3.5 w-3.5" />
                  </span>
                  <span>{contactPhone}</span>
                </a>
              )}

              {locationText && (
                <p className="flex items-center gap-2 text-[#a8a7b5]">
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#1e1d28] text-[#d9a49c]">
                    <MapPin className="h-3.5 w-3.5" />
                  </span>
                  <span>{locationText}</span>
                </p>
              )}

              <div className="pt-1">
                <a
                  href={resolveSectionHref("#contact")}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#f8d49a] px-3.5 py-1.5 text-xs font-bold text-[#17161e] shadow-[0_8px_24px_rgba(248,212,154,0.2)] transition-all hover:bg-[#fbe0b3]"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Send a Message</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Utility Bar */}
        <div className="mt-5 flex flex-col items-start justify-between gap-2.5 border-t border-white/10 pt-3.5 text-xs text-[#8a8999] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <p className="font-semibold text-[#f5f5f8]">{primaryTitle}</p>
            <span aria-hidden="true" className="hidden text-white/25 sm:inline">
              &bull;
            </span>
            <p>
              &copy; {currentYear} {subText}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={resolveSectionHref("#home")}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#1e1d28] px-3 py-1.5 font-medium text-[#d4d3e0] transition-colors hover:border-[#f8d49a]/40 hover:text-[#f8d49a]"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Back to top</span>
            </a>
            <Link
              to="/admin/login"
              className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#7c7b8d] transition-colors hover:text-[#f8d49a]"
              aria-label="Admin sign in"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Admin</span>
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
