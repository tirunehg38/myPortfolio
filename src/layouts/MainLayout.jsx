import { lazy, Suspense } from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import ScrollToTop from "../components/ui/ScrollToTop";

const ThreeBackground = lazy(() => import("../components/ThreeBg"));

export default function MainLayout({ children }) {
  return (
    <div className="relative flex min-h-screen flex-col text-[#f5f5f8]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#f8d49a] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#17161e]"
      >
        Skip to main content
      </a>

      <Suspense fallback={null}>
        <ThreeBackground />
      </Suspense>

      <Navbar />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <Footer />

      <ScrollToTop />
    </div>
  );
}
