import { lazy, Suspense } from "react";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import SocialLinks from "../components/ui/SocialLinks";
import { profile as fallbackProfile } from "../data/profile";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { cn } from "../lib/cn";

const Lanyard3D = lazy(() => import("../components/hero/Lanyard3D"));

const STAT_TONES = {
  light: "text-[#f5f5f8]",
  peach: "text-[#f8d49a]",
  coral: "text-[#e07b67]",
};

function NodesIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
    >
      <circle cx="12" cy="6" r="2.5" />
      <circle cx="6.5" cy="17" r="2.5" />
      <circle cx="17.5" cy="17" r="2.5" />
      <path d="M10.5 8.2 7.8 14.7M13.5 8.2l2.7 6.5M9 17h6" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function PointingHandUpIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 text-[#f8d49a]"
    >
      <path d="M12 11V4a1.5 1.5 0 0 0-3 0v9" />
      <path d="M12 10.5a1.5 1.5 0 0 1 3 0V12" />
      <path d="M15 11.5a1.5 1.5 0 0 1 3 0V14" />
      <path d="M18 13a1.5 1.5 0 0 1 3 0v2.5a6.5 6.5 0 0 1-6.5 6.5h-1.8a5.5 5.5 0 0 1-4.3-2.1L6 16.9a1.6 1.6 0 0 1 2.4-2.1L9 15.4" />
    </svg>
  );
}

function StaticBadgeFallback({ photo, name }) {
  return (
    <div className="flex h-[390px] w-full flex-col items-center justify-start sm:h-[500px]">
      <div className="h-[78px] w-9 border-x border-dashed border-[#e0c288]/45 bg-gradient-to-b from-[#2f2f38] via-[#24242c] to-[#2e2e37] sm:h-[104px] sm:w-11" />
      <div className="-mt-0.5 h-5 w-10 rounded-md border border-[#f0d8a8]/45 bg-gradient-to-b from-[#d8bc82] to-[#9b7e48] shadow-sm sm:h-6 sm:w-12" />
      <div className="-mt-1 h-2.5 w-2.5 rounded-full border-2 border-[#dfc287] sm:h-3 sm:w-3" />
      <div className="-mt-1.5 z-10 h-4 w-4 rounded-full border-[2.5px] border-[#e7ca8f] sm:h-5 sm:w-5" />
      <div className="-mt-3 h-[250px] w-[228px] overflow-hidden rounded-2xl border border-white/15 bg-[#0f172a] shadow-[0_22px_50px_rgba(0,0,0,0.68)] sm:-mt-3.5 sm:h-[310px] sm:w-[282px]">
        <img
          src={photo}
          alt={name}
          className="h-full w-full object-cover object-top"
        />
      </div>
    </div>
  );
}

export default function Hero({
  profile: propProfile,
  socialLinks: propSocialLinks,
  isLoading = false,
}) {
  const reducedMotion = usePrefersReducedMotion();
  const profile = propProfile
    ? { ...fallbackProfile, ...propProfile }
    : fallbackProfile;

  const heroLinks = (propSocialLinks || profile.socialLinks || []).filter(
    (link) => link.placement === "hero" || link.placement === "all"
  );
  const heroStats = profile.heroStats || [];
  const primaryHref = profile.primaryCtaHref || "#projects";
  const secondaryHref = profile.secondaryCtaHref || "#contact";

  if (isLoading && !propProfile) {
    return (
      <section
        id="home"
        className="relative flex min-h-[calc(100vh-5.5rem)] items-center overflow-x-clip py-8 sm:py-16 lg:py-20"
      >
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-5 lg:col-span-6">
              <div className="h-7 w-44 animate-pulse rounded-full bg-white/10" />
              <div className="h-14 w-3/4 animate-pulse rounded-2xl bg-white/10" />
              <div className="h-24 w-full max-w-lg animate-pulse rounded-2xl bg-white/10" />
              <div className="flex gap-3">
                <div className="h-11 w-40 animate-pulse rounded-full bg-white/10" />
                <div className="h-11 w-36 animate-pulse rounded-full bg-white/10" />
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="mx-auto h-[420px] w-full max-w-[390px] animate-pulse rounded-[24px] border border-white/10 bg-[#1a1922]/85" />
            </div>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-5.5rem)] items-center overflow-x-clip py-8 sm:py-16 lg:py-20"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Intro, CTAs & Stats */}
          <div className="lg:col-span-6 xl:col-span-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#d88278]/30 bg-[#a65555]/15 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#d9a49c] sm:px-4 sm:text-[11px]">
              <span>{profile.eyebrow}</span>
            </p>

            <h1 className="mt-5 tracking-tight sm:mt-6">
              <span className="block text-[2rem] font-extrabold leading-[1.1] text-[#f5f5f8] sm:text-5xl lg:text-[3.75rem]">
                {profile.greetingPrefix}{" "}
                <span className="text-[#f8d49a]">{profile.greetingName}</span>
              </span>
              <span className="mt-2 block text-xl font-bold leading-snug text-[#dedde9] sm:mt-2.5 sm:text-3xl lg:text-[2.15rem]">
                {profile.role}
              </span>
            </h1>

            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[#a8a7b5] sm:mt-6 sm:text-[17px]">
              {profile.summary}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Button href={primaryHref} size="md" className="w-full sm:w-auto">
                <NodesIcon />
                <span>{profile.primaryCtaLabel}</span>
              </Button>
              <Button
                href={secondaryHref}
                variant="secondary"
                size="md"
                className="w-full sm:w-auto"
              >
                <MailIcon />
                <span>{profile.secondaryCtaLabel}</span>
              </Button>
            </div>

            {/* Hero metrics row (33.png) */}
            <div className="mt-8 border-t border-white/10 pt-6 sm:mt-10 sm:pt-7">
              <dl className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-0 sm:gap-y-5">
                {heroStats.map((stat, idx) => (
                  <div
                    key={stat.label}
                    className={cn(
                      "flex flex-col",
                      idx > 0 && "border-l border-white/10 pl-3 sm:pl-8",
                      idx < heroStats.length - 1 && "pr-2 sm:pr-8"
                    )}
                  >
                    <dt className="order-2 mt-1 text-[9px] font-semibold uppercase tracking-[0.11em] text-[#8d8c9d] sm:text-[11px] sm:tracking-[0.14em]">
                      {stat.label}
                    </dt>
                    <dd
                      className={cn(
                        "order-1 text-lg font-extrabold tracking-tight sm:text-3xl",
                        STAT_TONES[stat.tone] ?? STAT_TONES.light
                      )}
                    >
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {heroLinks.length > 0 && (
              <div className="mt-8">
                <SocialLinks links={heroLinks} />
              </div>
            )}
          </div>

          {/* Right column: True 3D Physics Lanyard Badge (Option A) */}
          <div className="lg:col-span-6 xl:col-span-6">
            <div className="mx-auto flex w-full max-w-[330px] flex-col items-center sm:max-w-[390px]">
              <div className="relative w-full overflow-hidden rounded-[24px] border border-white/10 bg-[#1a1922]/85 shadow-[0_24px_80px_rgba(0,0,0,0.55)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,rgba(248,212,154,0.08),transparent_65%)]"
                />

                {reducedMotion ? (
                  <StaticBadgeFallback photo={profile.photo} name={profile.name} />
                ) : (
                  <Suspense
                    fallback={
                      <StaticBadgeFallback
                        photo={profile.photo}
                        name={profile.name}
                      />
                    }
                  >
                    <Lanyard3D
                      profile={profile}
                      fallback={
                        <StaticBadgeFallback
                          photo={profile.photo}
                          name={profile.name}
                        />
                      }
                    />
                  </Suspense>
                )}
              </div>

              {/* Static hint pill pushed below the card border */}
              <div className="mt-3.5 inline-flex select-none items-center gap-2 rounded-full border border-[#f8d49a]/25 bg-[#201f29]/95 px-3.5 py-1.5 text-[11px] font-medium text-[#e8d2ac] shadow-[0_10px_28px_rgba(0,0,0,0.4)] sm:mt-4 sm:px-4 sm:text-xs">
                <PointingHandUpIcon />
                <span>{profile.badgeHint}</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
