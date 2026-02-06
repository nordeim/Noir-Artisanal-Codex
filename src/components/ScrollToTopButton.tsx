import { useState, useEffect } from "react";
import { cn } from "../utils/cn";

/**
 * Scroll to Top Button
 * Auto-hiding floating button with gold pulse
 */
export function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      onClick={scrollToTop}
      className={cn(
        "fixed bottom-8 right-8 w-12 h-12 rounded-full bg-codex-charcoal border border-codex-gold/30 text-codex-gold z-[100] flex items-center justify-center transition-all duration-500 hover:bg-codex-gold hover:text-codex-void group shadow-2xl shadow-codex-gold/20",
        isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
      )}
      aria-label="Scroll to top"
    >
      <svg className="w-5 h-5 group-hover:-translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
      </svg>
      <div className="absolute inset-0 rounded-full border border-codex-gold/30 animate-pulse-glow" />
    </button>
  );
}
