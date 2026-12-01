import { useEffect, useState } from "react";
import { cn } from "../../lib/cn";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href="#home"
      aria-label="Scroll back to top"
      className={cn(
        "fixed bottom-4 right-4 z-40 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#1e2633]/90 text-[#f8d49a] shadow-[0_10px_28px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#f8d49a]/50 hover:bg-[#253040] sm:bottom-6 sm:right-6 sm:h-11 sm:w-11",
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      )}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
      >
        <path d="m18 15-6-6-6 6" />
        <path d="M12 9v10" />
      </svg>
    </a>
  );
}
