import { useEffect, useMemo, useState } from "react";
import { motion as Motion } from "framer-motion";
import Container from "../ui/Container";
import Button from "../ui/Button";
import {
  navigationLinks as fallbackNavigationLinks,
  profile as fallbackProfile,
} from "../../data/profile";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { cn } from "../../lib/cn";

function SendIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5"
    >
      <path d="M22 2 11 13" />
      <path d="m22 2-7 20-4-9-9-4Z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4"
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export default function Navbar({
  profile: propProfile,
  socialLinks = [],
  settings,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const reducedMotion = usePrefersReducedMotion();

  const profile = propProfile
    ? { ...fallbackProfile, ...propProfile }
    : fallbackProfile;

  const navigationLinks = useMemo(() => {
    const rawLinks =
      settings?.navigationLabels?.length > 0
        ? settings.navigationLabels
        : fallbackNavigationLinks;
    const visibility = settings?.sectionVisibility;
    if (!visibility) return rawLinks;
    return rawLinks.filter((item) => !item.key || visibility[item.key] !== false);
  }, [settings]);

  const navbarSocialLinks = useMemo(() => {
    const list = Array.isArray(socialLinks) ? socialLinks : [];
    const targeted = list.filter(
      (link) => !link.placement || link.placement === "navbar" || link.placement === "all"
    );
    return targeted.length > 0 ? targeted : list;
  }, [socialLinks]);

  const resolvePlatformUrl = (platformName, fallbackUrl) => {
    const isTargetUrl = (url = "") => {
      const lower = url.toLowerCase();
      if (platformName === "github") return !lower.includes("linkedin.com");
      if (platformName === "linkedin") return !lower.includes("github.com");
      return true;
    };

    const matches = navbarSocialLinks.filter((link) => {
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

    if (matches.length === 0) return fallbackUrl;

    // Prefer a specific profile URL over a bare domain placeholder like "https://github.com"
    const specific = matches.find(
      (link) => !/^https?:\/\/(www\.)?(github|linkedin)\.com\/?$/i.test(link.url.trim())
    );
    return (specific || matches[0]).url;
  };

  const githubLink = resolvePlatformUrl("github", profile.githubUrl);
  const linkedinLink = resolvePlatformUrl("linkedin", profile.linkedinUrl);

  useEffect(() => {
    const sectionIds = navigationLinks
      .map((link) => link.href.replace("#", ""))
      .filter(Boolean);

    if (sectionIds.length === 0) {
      return undefined;
    }

    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;

      const sections = sectionIds
        .map((id) => ({ id, el: document.getElementById(id) }))
        .filter((item) => Boolean(item.el));

      if (sections.length === 0) return;

      const doc = document.documentElement;
      const scrollBottom = window.scrollY + window.innerHeight;

      if (window.scrollY < 80) {
        setActiveHref(`#${sections[0].id}`);
        return;
      }

      if (scrollBottom >= doc.scrollHeight - 24) {
        setActiveHref(`#${sections[sections.length - 1].id}`);
        return;
      }

      const anchorY = Math.min(window.innerHeight * 0.36, 320);
      let currentId = sections[0].id;

      for (const section of sections) {
        const rect = section.el.getBoundingClientRect();
        if (rect.top <= anchorY) {
          currentId = section.id;
        }
      }

      setActiveHref(`#${currentId}`);
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [navigationLinks]);

  const iconBtnClass =
    "btn-hover-glow-dark inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#252430] text-[#b4b3c0]";

  return (
    <header className="sticky top-0 z-40 pt-4 sm:pt-5">
      <Container as="nav" aria-label="Primary navigation">
        <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border border-white/10 bg-[#1b1a23]/90 px-4 py-2.5 shadow-[0_14px_40px_rgba(0,0,0,0.45)] backdrop-blur-md sm:px-6">
          <a
            href="#home"
            onClick={() => setActiveHref("#home")}
            className="inline-flex shrink-0 items-center gap-1.5 text-base font-extrabold tracking-tight text-white transition-opacity hover:opacity-90"
          >
            <span>{profile.brandPrimary}</span>
            <span className="text-[#f8d49a]">{profile.brandAccent}</span>
            <span
              aria-hidden="true"
              className="ml-1 inline-block h-2 w-2 rounded-full bg-[#e39b83] shadow-[0_0_10px_#e39b83]"
            />
          </a>

          <div className="hidden items-center md:flex">
            <ul className="flex items-center gap-1">
              {navigationLinks.map(({ label, href }) => {
                const isActive = activeHref === href;
                return (
                  <li key={href}>
                    <a
                      href={href}
                      onClick={() => setActiveHref(href)}
                      className={cn(
                        "nav-link-glow relative inline-flex items-center rounded-full px-3.5 py-1.5 text-[13px] font-medium",
                        isActive
                          ? "border border-[#f8d49a]/35 bg-gradient-to-r from-[#f8d49a]/14 via-[#d88278]/12 to-[#8b5cf6]/14 text-white shadow-[0_4px_16px_rgba(248,212,154,0.14)]"
                          : "border border-transparent text-[#b4b3c0]"
                      )}
                    >
                      {label}
                      {isActive && (
                        <Motion.span
                          layoutId={reducedMotion ? undefined : "navbar-active-underline"}
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          aria-hidden="true"
                          className="absolute -bottom-[2px] left-1/2 h-[2.5px] w-7 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#f8d49a] via-[#d88278] to-[#8b5cf6] shadow-[0_0_10px_rgba(248,212,154,0.7)]"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Spaced separator between nav links and right 3 action buttons */}
            <div className="ml-8 flex items-center gap-2.5 border-l border-white/10 pl-6 lg:ml-14 lg:pl-8">
              {githubLink && (
                <a
                  href={githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                  className={iconBtnClass}
                >
                  <GitHubIcon />
                </a>
              )}

              {linkedinLink && (
                <a
                  href={linkedinLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  className={iconBtnClass}
                >
                  <LinkedInIcon />
                </a>
              )}

              <Button
                href="#contact"
                size="sm"
                onClick={() => setActiveHref("#contact")}
                className="ml-0.5 px-4 py-2 text-xs"
              >
                <SendIcon />
                <span>Let&apos;s Talk</span>
              </Button>
            </div>
          </div>

          <button
            type="button"
            className="btn-hover-glow-dark inline-flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-full border border-white/10 bg-[#252430] text-[#f5f5f8] md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            aria-controls="primary-navigation"
            onClick={() => setIsOpen((prev) => !prev)}
          >
            <span className="block h-0.5 w-4 rounded-full bg-current" />
            <span className="block h-0.5 w-4 rounded-full bg-current" />
            <span className="block h-0.5 w-4 rounded-full bg-current" />
          </button>

          {isOpen && (
            <div
              id="primary-navigation"
              className="absolute left-0 right-0 top-[calc(100%+0.75rem)] rounded-3xl border border-white/10 bg-[#1b1a23]/95 p-4 shadow-[0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-md md:hidden"
            >
              <ul className="flex flex-col gap-1.5">
                {navigationLinks.map(({ label, href }) => {
                  const isActive = activeHref === href;
                  return (
                    <li key={href}>
                      <a
                        href={href}
                        onClick={() => {
                          setActiveHref(href);
                          setIsOpen(false);
                        }}
                        className={cn(
                          "nav-link-glow relative block rounded-2xl border px-4 py-2.5 text-sm font-medium",
                          isActive
                            ? "border-[#f8d49a]/35 bg-gradient-to-r from-[#f8d49a]/15 via-[#d88278]/12 to-[#8b5cf6]/15 text-[#fbe0b3]"
                            : "border-transparent text-[#b4b3c0]"
                        )}
                      >
                        {label}
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="mt-1.5 block h-[2px] w-12 rounded-full bg-gradient-to-r from-[#f8d49a] via-[#d88278] to-[#8b5cf6]"
                          />
                        )}
                      </a>
                    </li>
                  );
                })}
                <li className="mt-2 flex items-center gap-2.5 border-t border-white/10 pt-3">
                  {githubLink && (
                    <a
                      href={githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      title="GitHub"
                      className={iconBtnClass}
                    >
                      <GitHubIcon />
                    </a>
                  )}
                  {linkedinLink && (
                    <a
                      href={linkedinLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      title="LinkedIn"
                      className={iconBtnClass}
                    >
                      <LinkedInIcon />
                    </a>
                  )}
                  <Button
                    href="#contact"
                    size="sm"
                    onClick={() => {
                      setActiveHref("#contact");
                      setIsOpen(false);
                    }}
                    className="flex-1"
                  >
                    <SendIcon />
                    <span>Let&apos;s Talk</span>
                  </Button>
                </li>
              </ul>
            </div>
          )}
        </div>
      </Container>
    </header>
  );
}
