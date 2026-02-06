import { useTheme } from "../hooks/useTheme";
import { cn } from "../utils/cn";

/**
 * Cinematic Theme Toggle Switch
 * Transitions between Sun (Day) and Moon (Night) with Peranakan-inspired geometry
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className={cn(
        "relative w-14 h-7 rounded-full transition-all duration-500 ease-codex-smooth border border-codex-ash/50 overflow-hidden group",
        theme === "dark" ? "bg-codex-slate" : "bg-codex-gold/10",
        className
      )}
      aria-label="Toggle theme"
    >
      {/* Background Glow */}
      <div className={cn(
        "absolute inset-0 transition-opacity duration-500",
        theme === "dark" ? "opacity-0" : "opacity-100 bg-gradient-to-r from-codex-gold/20 to-transparent"
      )} />

      {/* Switch Knob */}
      <div
        className={cn(
          "absolute top-1 left-1 w-5 h-5 rounded-full transition-all duration-500 ease-codex-elastic flex items-center justify-center z-10",
          theme === "dark" 
            ? "translate-x-7 bg-codex-gold shadow-[0_0_10px_rgba(201,169,98,0.5)]" 
            : "translate-x-0 bg-codex-cream shadow-[0_0_10px_rgba(248,245,237,0.5)]"
        )}
      >
        {/* Icon Container */}
        <div className="relative w-3.5 h-3.5">
          {/* Moon Icon */}
          <svg
            className={cn(
              "absolute inset-0 transition-all duration-500",
              theme === "dark" ? "scale-100 opacity-100 rotate-0" : "scale-0 opacity-0 -rotate-90"
            )}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>

          {/* Sun Icon */}
          <svg
            className={cn(
              "absolute inset-0 transition-all duration-500 text-codex-gold",
              theme === "dark" ? "scale-0 opacity-0 rotate-90" : "scale-100 opacity-100 rotate-0"
            )}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="5" />
            <line x1="12" y1="1" x2="12" y2="3" />
            <line x1="12" y1="21" x2="12" y2="23" />
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
            <line x1="1" y1="12" x2="3" y2="12" />
            <line x1="21" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
          </svg>
        </div>
      </div>

      {/* Ambient Textures */}
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />
    </button>
  );
}
