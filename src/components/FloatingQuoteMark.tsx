import { cn } from "../utils/cn";

/**
 * Floating Quote Mark Component
 * Decorative SVG quote mark with manuscript aesthetics
 */
export function FloatingQuoteMark({ className }: { className?: string }) {
  return (
    <div className={cn("absolute pointer-events-none transform rotate-[-15deg] animate-float", className)}>
      <svg 
        width="48" 
        height="48" 
        viewBox="0 0 100 100" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <path 
          d="M30 40 Q20 20 40 10 Q60 20 50 40 Q60 50 40 60 Q20 50 30 40 Z" 
          fill="url(#goldGradient)"
          opacity="0.6"
        />
        <path 
          d="M70 40 Q60 20 80 10 Q100 20 90 40 Q100 50 80 60 Q60 50 70 40 Z" 
          fill="url(#goldGradient)"
          opacity="0.6"
        />
        <defs>
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--color-codex-gold)" stopOpacity="0.8" />
            <stop offset="100%" stopColor="var(--color-codex-gold-light)" stopOpacity="0.4" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
