import { cn } from "../utils/cn";
import { CornerFlourish } from "./CornerFlourish";

interface SectionHeaderProps {
  title: string;
  subtitle: string;
  isVisible: boolean;
  className?: string;
}

/**
 * Reusable Section Header with letterpress effect and decorative flourishes
 */
export function SectionHeader({
  title,
  subtitle,
  isVisible,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("relative text-center", className)}>
      {/* Decorative Top Flourish */}
      <div className="flex justify-center mb-8">
        <div className="relative">
          <CornerFlourish size={40} position="center" />
          <div className="w-12 h-[1px] bg-gradient-to-r from-transparent via-codex-gold to-transparent absolute top-1/2 left-[-60px] transform -translate-y-1/2 opacity-40" />
          <div className="w-12 h-[1px] bg-gradient-to-r from-transparent via-codex-gold to-transparent absolute top-1/2 right-[-60px] transform -translate-y-1/2 opacity-40" />
        </div>
      </div>

      {/* Main Title - Bodoni Moda */}
      <h2
        className={cn(
          "font-bodoni text-4xl md:text-6xl font-bold text-codex-cream mb-6",
          "relative inline-block transition-colors duration-500",
          "transition-all duration-1000 delay-200 ease-out",
          isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        )}
        style={{ letterSpacing: "-0.02em" }}
      >
        {title}
        {/* Letterpress Shadow Effect */}
        <span
          className="absolute inset-0 text-codex-ash opacity-40 select-none pointer-events-none transition-all duration-500"
          style={{
            filter: "blur(1px)",
            transform: "translateY(2px)",
            zIndex: -1,
          }}
          aria-hidden="true"
        >
          {title}
        </span>
      </h2>

      {/* Subtitle - Instrument Sans */}
      <p
        className={cn(
          "font-instrument text-lg md:text-xl text-codex-silver max-w-2xl mx-auto leading-relaxed",
          "transition-all duration-1000 delay-400 ease-out",
          isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        )}
      >
        {subtitle}
      </p>

      {/* Gold Divider Line */}
      <div
        className={cn(
          "w-24 h-px bg-codex-gold mx-auto mt-8 transform transition-all duration-1000 delay-600",
          isVisible ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
        )}
      />
    </div>
  );
}
