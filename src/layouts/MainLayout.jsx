import { lazy, Suspense, useEffect } from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import InteractiveCursor from "../components/ui/InteractiveCursor";
import ScrollToTop from "../components/ui/ScrollToTop";
import { usePortfolioBootstrap } from "../hooks/usePortfolioData";

const ThreeBackground = lazy(() => import("../components/ThreeBg"));

export default function MainLayout({ children }) {
  const { data } = usePortfolioBootstrap();
  const settings = data?.settings;

  useEffect(() => {
    if (settings?.siteTitle) {
      document.title = settings.siteTitle;
    }
    if (settings?.metaDescription) {
      let metaTag = document.querySelector('meta[name="description"]');
      if (!metaTag) {
        metaTag = document.createElement("meta");
        metaTag.setAttribute("name", "description");
        document.head.appendChild(metaTag);
      }
      metaTag.setAttribute("content", settings.metaDescription);
    }
  }, [settings?.siteTitle, settings?.metaDescription]);

  return (
    <div className="relative isolate flex min-h-screen flex-col text-[#f5f5f8]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#f8d49a] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#17161e]"
      >
        Skip to main content
      </a>

      <Suspense fallback={null}>
        <ThreeBackground />
      </Suspense>

      <Navbar
        profile={data?.profile}
        socialLinks={data?.socialLinks}
        settings={settings}
      />

      <main id="main-content" className="relative z-10 flex-1">
        {children}
      </main>

      <Footer
        profile={data?.profile}
        socialLinks={data?.socialLinks}
        settings={settings}
      />

      <ScrollToTop />
      <InteractiveCursor />
    </div>
  );
}
