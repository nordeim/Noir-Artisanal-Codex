import { cn } from "../utils/cn";
import { CornerFlourish } from "./CornerFlourish";

interface SectionDividerProps {
  variant?: "gold" | "terracotta" | "turquoise";
  className?: string;
}

/**
 * Diagonal Section Divider
 * 7° angle inspired by Peranakan shophouse roof lines
 */
export function SectionDivider({
  variant = "gold",
  className,
}: SectionDividerProps) {
  const variants = {
    gold: "bg-gradient-to-r from-transparent via-codex-gold to-transparent",
    terracotta: "bg-gradient-to-r from-transparent via-ang-ku-kueh to-transparent",
    turquoise: "bg-gradient-to-r from-transparent via-nyonya-turquoise to-transparent",
  };

  return (
    <div className={cn("w-full py-16 relative overflow-hidden", className)}>
      {/* Diagonal Line at 7° */}
      <div
        className={cn(
          "absolute top-1/2 left-0 w-[150%] h-px transform -translate-y-1/2",
          variants[variant],
          "opacity-30"
        )}
        style={{
          transform: "rotate(-7deg) translateX(-10%) translateY(-50%)",
          transformOrigin: "left center",
        }}
      />

      {/* Decorative Corner Flourishes */}
      <div className="absolute top-1/2 left-1/4 transform -translate-y-1/2 -translate-x-1/2">
        <CornerFlourish size={32} position="center" />
      </div>

      <div className="absolute top-1/2 right-1/4 transform -translate-y-1/2 translate-x-1/2">
        <CornerFlourish size={32} position="center" />
      </div>
    </div>
  );
}
