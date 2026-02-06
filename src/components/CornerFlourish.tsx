import { cn } from "../utils/cn";

interface CornerFlourishProps {
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right" | "center";
  size?: number;
  color?: string;
  className?: string;
}

/**
 * Peranakan-Inspired Corner Flourish
 * SVG decorative element inspired by Nyonya beadwork and Peranakan tile geometry
 */
export function CornerFlourish({
  position = "top-left",
  size = 24,
  color = "var(--color-codex-gold)",
  className,
}: CornerFlourishProps) {
  const positions = {
    "top-left": { top: "-4px", left: "-4px", transform: "rotate(7deg)" },
    "top-right": { top: "-4px", right: "-4px", transform: "rotate(-7deg)" },
    "bottom-left": { bottom: "-4px", left: "-4px", transform: "rotate(-7deg)" },
    "bottom-right": { bottom: "-4px", right: "-4px", transform: "rotate(7deg)" },
    center: { top: "50%", left: "50%", transform: "translate(-50%, -50%)" },
  };

  return (
    <div
      className={cn("absolute pointer-events-none z-20", className)}
      style={positions[position]}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer Geometric Pattern */}
        <path
          d="M20 50 Q35 30 50 20 T80 50 Q65 70 50 80 T20 50 Z"
          stroke={color}
          strokeWidth="2"
          fill="none"
          opacity="0.6"
        />
        {/* Inner Concentric Circles */}
        <circle
          cx="50"
          cy="50"
          r="8"
          stroke={color}
          strokeWidth="1.5"
          fill="none"
          opacity="0.4"
        />
        <circle cx="50" cy="50" r="4" fill={color} opacity="0.3" />
        {/* Decorative Dots */}
        <circle cx="30" cy="30" r="2" fill={color} opacity="0.5" />
        <circle cx="70" cy="30" r="2" fill={color} opacity="0.5" />
        <circle cx="30" cy="70" r="2" fill={color} opacity="0.5" />
        <circle cx="70" cy="70" r="2" fill={color} opacity="0.5" />
      </svg>
    </div>
  );
}
