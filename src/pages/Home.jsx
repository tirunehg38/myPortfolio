import { usePortfolioBootstrap } from "../hooks/usePortfolioData";
import Hero from "../sections/Hero";
import Skills from "../sections/Skills";
import Projects from "../sections/Projects";
import Journey from "../sections/Journey";
import Resume from "../sections/Resume";
import Contact from "../sections/Contact";

export default function Home() {
  const { data, isLoading, isError, refetch } = usePortfolioBootstrap();

  const visibility = data?.settings?.sectionVisibility || {
    hero: true,
    skills: true,
    projects: true,
    journey: true,
    resume: true,
    contact: true,
  };

  const sectionMeta = data?.settings?.sectionMeta || {};

  return (
    <>
      {visibility.hero !== false && (
        <Hero
          profile={data?.profile}
          socialLinks={data?.socialLinks}
          isLoading={isLoading}
        />
      )}

      {visibility.skills !== false && (
        <Skills
          skills={data?.skills || []}
          sectionMeta={sectionMeta.skills}
          isLoading={isLoading}
          isError={isError}
          onRetry={refetch}
        />
      )}

      {visibility.projects !== false && (
        <Projects
          projects={data?.projects || []}
          sectionMeta={sectionMeta.projects}
          isLoading={isLoading}
          isError={isError}
          onRetry={refetch}
        />
      )}

      {visibility.journey !== false && (
        <Journey
          milestones={data?.journey || []}
          sectionMeta={sectionMeta.journey}
          isLoading={isLoading}
          isError={isError}
          onRetry={refetch}
        />
      )}

      {visibility.resume !== false && (
        <Resume
          profile={data?.profile}
          sectionMeta={sectionMeta.resume}
          isLoading={isLoading}
          isError={isError}
          onRetry={refetch}
        />
      )}

      {visibility.contact !== false && (
        <Contact sectionMeta={sectionMeta.contact} />
      )}
    </>
  );
}
