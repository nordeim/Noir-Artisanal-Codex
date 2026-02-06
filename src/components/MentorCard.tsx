import { cn } from "../utils/cn";
import { ConcentricRings } from "./ConcentricRings";
import { CornerFlourish } from "./CornerFlourish";

export interface Mentor {
  id: number;
  name: string;
  title: string;
  bio: string;
  image: string;
  accolades: string[];
}

interface MentorCardProps {
  mentor: Mentor;
  delay?: number;
  isVisible: boolean;
}

/**
 * NUIT ÉTERNELLE Mentor Card
 * Featuring concentric ring animations and heritage accents
 */
export function MentorCard({ mentor, delay = 0, isVisible }: MentorCardProps) {
  return (
    <article
      className={cn(
        "group relative bg-codex-charcoal rounded-xl overflow-hidden border border-codex-ash glass-shine",
        "transition-all duration-700 ease-codex-smooth",
        "hover:-translate-y-3 hover:shadow-2xl hover:shadow-codex-gold/10",
        "hover:border-codex-gold/30",
        "p-8 pt-12 text-center flex flex-col items-center",
        isVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
      )}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Portrait Container with Rings */}
      <div className="relative w-32 h-32 mb-10">
        <ConcentricRings />
        <div className="absolute inset-0 rounded-full border-2 border-codex-gold/30 overflow-hidden z-10">
          <img
            src={mentor.image}
            alt={mentor.name}
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-codex-smooth group-hover:scale-110"
          />
        </div>
      </div>

      {/* Content */}
      <h3 className="font-bodoni text-2xl font-bold text-codex-cream mb-2 group-hover:text-codex-gold transition-colors duration-300">
        {mentor.name}
      </h3>
      
      <p className="font-instrument text-sm font-bold text-codex-gold tracking-[0.2em] uppercase mb-6">
        {mentor.title}
      </p>
      
      <p className="font-instrument text-codex-mist mb-8 leading-relaxed line-clamp-3">
        {mentor.bio}
      </p>

      {/* Accolades */}
      <div className="flex flex-wrap justify-center gap-3 mt-auto">
        {mentor.accolades.map((accolade, i) => (
          <span 
            key={i}
            className="text-[10px] font-bold text-codex-silver border border-codex-ash/50 px-2 py-1 rounded-sm uppercase tracking-wider"
          >
            ✦ {accolade}
          </span>
        ))}
      </div>

      {/* Decorative Elements */}
      <CornerFlourish position="top-left" size={16} className="opacity-20" />
      <CornerFlourish position="bottom-right" size={16} className="opacity-20" />
    </article>
  );
}
