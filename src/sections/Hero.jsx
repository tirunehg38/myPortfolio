import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import SocialLinks from "../components/ui/SocialLinks";
import { profile } from "../data/profile";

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

function HangingIdCard() {
  return (
    <div className="relative mx-auto flex w-full max-w-[440px] flex-col items-center overflow-hidden rounded-[24px] border border-white/10 bg-[#1a1922]/85 px-6 pb-12 pt-0 shadow-[0_24px_80px_rgba(0,0,0,0.55)] sm:px-10">
      {/* Subtle radial glow behind badge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,rgba(248,212,154,0.08),transparent_65%)]"
      />

      {/* Lanyard strap + clasp assembly */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="flex h-28 w-10 items-center justify-center overflow-hidden border-x border-white/10 bg-gradient-to-b from-[#272632] via-[#21202a] to-[#1b1a23] shadow-inner">
          <span className="-rotate-90 whitespace-nowrap font-mono text-[8px] font-medium uppercase tracking-[0.22em] text-[#f8d49a]/70">
            {profile.lanyardTag}
          </span>
        </div>

        {/* Metallic gold clasp */}
        <div className="relative z-20 -mt-0.5 flex h-7 w-12 items-center justify-center rounded-md border border-[#f0d8a8]/45 bg-gradient-to-b from-[#e1c68c] via-[#be9d5e] to-[#8a6d36] shadow-[0_6px_14px_rgba(0,0,0,0.5)]">
          <div className="h-1 w-6 rounded-full bg-[#4e3b1a]/45" />
        </div>

        {/* Gold ring + dark slot clip */}
        <div className="relative z-20 -mt-1.5 h-5 w-4 rounded-full border-[2.5px] border-[#d8b97a] shadow-sm" />
        <div className="relative z-10 -mt-2 flex h-4 w-14 items-center justify-center rounded-t-md border border-white/15 bg-[#121218] shadow-md">
          <div className="h-1 w-6 rounded-full bg-white/15" />
        </div>
      </div>

      {/* Portrait ID badge */}
      <div className="group relative z-10 -mt-0.5 w-[240px] aspect-[4/4.75] overflow-hidden rounded-2xl border border-white/15 bg-[#0f172a] shadow-[0_24px_55px_rgba(0,0,0,0.68)] transition-transform duration-500 ease-out hover:-translate-y-0.5 hover:rotate-[0.75deg] motion-reduce:transition-none motion-reduce:hover:transform-none sm:w-[268px]">
        <img
          src={profile.photo}
          alt={profile.name}
          loading="eager"
          className="h-full w-full object-cover object-top"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-white/[0.07] via-transparent to-black/25 ring-1 ring-inset ring-white/10"
        />
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-5.5rem)] items-center py-12 sm:py-16 lg:py-20"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Intro & CTAs */}
          <div className="lg:col-span-6 xl:col-span-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#d88278]/30 bg-[#a65555]/15 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#d9a49c]">
              <span>{profile.eyebrow}</span>
            </p>

            <h1 className="mt-6 tracking-tight">
              <span className="block text-4xl font-extrabold leading-[1.08] text-[#f5f5f8] sm:text-5xl lg:text-[3.75rem]">
                {profile.greetingPrefix}{" "}
                <span className="text-[#f8d49a]">{profile.greetingName}</span>
              </span>
              <span className="mt-2.5 block text-2xl font-bold leading-snug text-[#dedde9] sm:text-3xl lg:text-[2.15rem]">
                {profile.role}
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-[#a8a7b5] sm:text-[17px]">
              {profile.summary}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button href="#projects" size="md">
                <NodesIcon />
                <span>{profile.primaryCtaLabel}</span>
              </Button>
              <Button href="#contact" variant="secondary" size="md">
                <MailIcon />
                <span>{profile.secondaryCtaLabel}</span>
              </Button>
            </div>

            {profile.socialLinks.length > 0 && (
              <div className="mt-8">
                <SocialLinks links={profile.socialLinks} />
              </div>
            )}
          </div>

          {/* Right column: Hanging ID Badge with i1.png */}
          <div className="lg:col-span-6 xl:col-span-6">
            <HangingIdCard />
          </div>
        </div>
      </Container>
    </section>
  );
}
