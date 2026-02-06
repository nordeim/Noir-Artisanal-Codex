import { useState, useEffect } from "react";
import { cn } from "../utils/cn";
import { ThemeToggle } from "./ThemeToggle";

/**
 * NUIT ÉTERNELLE Navigation
 * Featuring scroll spy, glass morphism, and cinematic transitions
 */
export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Simple Scroll Spy
      const sections = ["hero", "courses", "mentors", "testimonials", "newsletter"];
      const current = sections.find(section => {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { id: "courses", label: "Codex" },
    { id: "mentors", label: "Masters" },
    { id: "testimonials", label: "Voices" },
    { id: "newsletter", label: "Begin" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-[80] transition-all duration-500 py-6 px-6",
        isScrolled ? "bg-codex-void/80 backdrop-blur-md py-4 border-b border-codex-ash/50" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <a 
          href="#hero" 
          className="font-bodoni text-2xl font-bold text-codex-cream group flex items-center transition-colors duration-500"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          L'Artisan
          <span className="w-1.5 h-1.5 bg-codex-gold rounded-full ml-1 animate-pulse-gold" />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={cn(
                "font-instrument text-[11px] font-bold uppercase tracking-[0.25em] transition-all duration-500 relative py-2",
                activeSection === link.id ? "text-codex-gold" : "text-codex-silver hover:text-codex-cream"
              )}
            >
              {link.label}
              <span className={cn(
                "absolute bottom-0 left-0 h-[1px] bg-codex-gold transition-all duration-500",
                activeSection === link.id ? "w-full" : "w-0"
              )} />
            </a>
          ))}
          
          <div className="h-4 w-px bg-codex-ash/50 mx-2" />
          
          <ThemeToggle />

          <a
            href="#newsletter"
            className="bg-codex-gold text-codex-void font-bold text-[10px] uppercase tracking-widest px-6 py-2.5 rounded-full hover:bg-codex-gold-light transition-all shadow-[0_0_15px_rgba(201,169,98,0.2)] hover:shadow-[0_0_20px_rgba(201,169,98,0.4)]"
          >
            Begin Journey
          </a>
        </nav>

        {/* Mobile Toggle Group */}
        <div className="flex items-center space-x-4 md:hidden">
          <ThemeToggle />
          <button 
            className="text-codex-cream transition-colors duration-500"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} 
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={cn(
        "fixed inset-0 bg-codex-void/98 z-[90] flex flex-col items-center justify-center space-y-8 transition-all duration-500 md:hidden",
        isMobileMenuOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
      )}>
        {navLinks.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            onClick={() => setIsMobileMenuOpen(false)}
            className="font-bodoni text-3xl text-codex-cream hover:text-codex-gold transition-colors duration-500"
          >
            {link.label}
          </a>
        ))}
        <button 
          className="absolute top-8 right-8 text-codex-cream transition-colors duration-500"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </header>
  );
}
