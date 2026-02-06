import { cn } from "../utils/cn";

/**
 * Concentric Rings Component
 * Animated SVG rings for mentor portraits and other highlights
 */
export function ConcentricRings({ className }: { className?: string }) {
  return (
    <div className={cn("absolute inset-0 flex items-center justify-center pointer-events-none", className)}>
      {/* Ring 1 - Inner */}
      <div 
        className="absolute w-full h-full rounded-full border border-codex-gold/20
          group-hover:border-codex-gold/60 transition-all duration-700
          animate-pulse-ring-1"
      />
      
      {/* Ring 2 - Middle */}
      <div 
        className="absolute w-[120%] h-[120%] rounded-full border border-codex-gold/15
          group-hover:border-codex-gold/50 transition-all duration-700 delay-100
          animate-pulse-ring-2"
      />
      
      {/* Ring 3 - Outer */}
      <div 
        className="absolute w-[140%] h-[140%] rounded-full border border-codex-gold/10
          group-hover:border-codex-gold/40 transition-all duration-700 delay-200
          animate-pulse-ring-3"
      />
    </div>
  );
}
