import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { useHeritageParticles } from "../hooks/useHeritageParticles";
import { cn } from "../utils/cn";

/**
 * NUIT ÉTERNELLE Hero Section
 * Cinematic reveal with Bodoni Moda typography and ambient particles
 */
export function HeroSection() {
  const { ref, isVisible } = useScrollAnimation({
    threshold: 0.1,
    triggerOnce: true,
  });

  const { canvasRef } = useHeritageParticles({ count: 30 });

  return (
    <section
      ref={ref}
      id="hero"
      className={cn(
        "relative min-h-screen flex items-center justify-center pt-32 pb-24 px-6 overflow-hidden",
        "transition-opacity duration-1000 ease-in-out",
        isVisible ? "opacity-100" : "opacity-0"
      )}
    >
      {/* Heritage Particles Background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none z-0 opacity-40"
      />

      {/* Volumetric Light Rays (CSS Gradient) */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-20 bg-[radial-gradient(circle_at_50%_30%,rgba(201,169,98,0.15),transparent_70%)]" />

      {/* Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Hero Title - Bodoni Moda */}
        <h1
          className={cn(
            "hero-title text-5xl md:text-7xl lg:text-9xl mb-6 text-codex-cream transition-all duration-500",
            "dark:text-shadow-gold text-shadow-none",
            "transition-all duration-1000 delay-200 ease-out",
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          )}
          data-text="L'Artisan"
        >
          L'Artisan
        </h1>

        {/* Subtitle - Bodoni Moda */}
        <h2
          className={cn(
            "font-bodoni text-2xl md:text-3xl lg:text-4xl mb-8 text-codex-silver transition-colors duration-500",
            "transition-all duration-1000 delay-400 ease-out",
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          )}
        >
          The Eternal Night of Craft
        </h2>

        {/* Body Copy - Instrument Sans */}
        <p
          className={cn(
            "font-instrument text-lg md:text-xl text-codex-mist max-w-2xl mx-auto mb-12 leading-relaxed transition-colors duration-500",
            "transition-all duration-1000 delay-600 ease-out",
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          )}
        >
          Where centuries of Peranakan baking wisdom meet the digital atelier.
          Transform your kitchen into a sanctuary of artisanal excellence.
        </p>

        {/* CTA Buttons */}
        <div
          className={cn(
            "flex flex-col sm:flex-row justify-center gap-6 mb-16",
            "transition-all duration-1000 delay-800 ease-out",
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          )}
        >
          <a
            href="#courses"
            className="group relative px-10 py-4 bg-codex-gold text-codex-void rounded-full overflow-hidden
              font-instrument font-bold text-lg hover:bg-codex-gold-light transition-all duration-500
              shadow-[0_0_20px_rgba(201,169,98,0.3)] hover:shadow-[0_0_30px_rgba(201,169,98,0.5)]"
          >
            <span className="relative z-10">Explore the Codex</span>
            <span className="absolute inset-0 bg-gradient-to-r from-codex-gold-dark to-codex-gold opacity-0 
              group-hover:opacity-100 transition-opacity duration-500" />
          </a>

          <a
            href="#newsletter"
            className="group relative px-10 py-4 border-2 border-codex-gold text-codex-gold rounded-full overflow-hidden
              font-instrument font-bold text-lg hover:bg-codex-gold/10 transition-all duration-500 shadow-sm"
          >
            <span className="relative z-10">Download Syllabus</span>
            <div className="absolute inset-0 bg-codex-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </a>
        </div>

        {/* Scroll Indicator */}
        <div
          className={cn(
            "flex flex-col items-center transition-all duration-1000 delay-1000 ease-out",
            isVisible ? "opacity-100" : "opacity-0"
          )}
        >
          <div className="w-px h-16 bg-gradient-to-b from-codex-gold/50 to-transparent mb-4 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1/2 bg-codex-gold animate-scroll-pulse" />
          </div>
          <span className="text-codex-mist text-sm uppercase tracking-[0.2em] font-instrument">
            Scroll to Begin
          </span>
        </div>
      </div>
    </section>
  );
}
