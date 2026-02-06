import { cn } from "../utils/cn";
import { CornerFlourish } from "./CornerFlourish";

export interface Course {
  id: number;
  title: string;
  description: string;
  image: string;
  badge: "FOUNDATION" | "ADVANCED" | "EXCLUSIVE" | "MASTER";
  duration: string;
  level: string;
}

interface CourseCardProps {
  course: Course;
  delay?: number;
  isVisible: boolean;
}

/**
 * NUIT ÉTERNELLE Course Card
 * Enhanced with Peranakan corner flourishes and cinematic hover effects
 */
export function CourseCard({ course, delay = 0, isVisible }: CourseCardProps) {
  const badgeColors = {
    FOUNDATION: "text-codex-gold border-codex-gold/30 bg-codex-gold/5",
    ADVANCED: "text-nyonya-turquoise border-nyonya-turquoise/30 bg-nyonya-turquoise/5",
    EXCLUSIVE: "text-ang-ku-kueh border-ang-ku-kueh/30 bg-ang-ku-kueh/5",
    MASTER: "text-kueh-lapis border-kueh-lapis/30 bg-kueh-lapis/5",
  };

  return (
    <article
      className={cn(
        "group relative bg-codex-slate rounded-xl overflow-hidden border border-codex-ash glass-shine",
        "transition-all duration-700 ease-codex-smooth",
        "hover:-translate-y-3 hover:scale-[1.02] hover:shadow-2xl hover:shadow-codex-gold/10",
        "hover:border-codex-gold/30",
        "cursor-pointer",
        isVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
      )}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Background Image with Gradient Overlay */}
      <div className="relative h-64 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-1000 ease-codex-smooth"
          style={{ backgroundImage: `url(${course.image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-codex-slate via-codex-slate/40 to-transparent" />
        
        {/* Badge */}
        <div className="absolute top-4 left-4 z-20">
          <span className={cn(
            "px-3 py-1 text-[10px] font-bold tracking-[0.2em] border rounded-full backdrop-blur-sm uppercase",
            badgeColors[course.badge]
          )}>
            {course.badge}
          </span>
        </div>

        {/* Corner Flourishes */}
        <CornerFlourish position="top-right" size={32} className="opacity-0 group-hover:opacity-60 transition-opacity duration-500" />
      </div>

      {/* Card Content */}
      <div className="relative p-8 pt-2">
        <h3 className="font-bodoni text-2xl font-bold text-codex-cream mb-4 group-hover:text-codex-gold transition-colors duration-300">
          {course.title}
        </h3>
        
        <p className="font-instrument text-codex-mist mb-8 line-clamp-2 leading-relaxed">
          {course.description}
        </p>

        {/* Metadata */}
        <div className="flex items-center justify-between pt-6 border-t border-codex-ash/50">
          <div className="flex items-center text-sm text-codex-silver">
            <span className="text-codex-gold mr-2">✦</span>
            <span>{course.duration}</span>
          </div>
          <div className="flex items-center text-sm text-codex-silver">
            <span className="text-codex-gold mr-2">✦</span>
            <span>{course.level}</span>
          </div>
        </div>

        {/* Explore Link */}
        <div className="mt-8 flex items-center text-codex-gold font-bold text-sm tracking-widest uppercase group-hover:translate-x-2 transition-transform duration-300">
          Explore Codex
          <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </div>

      {/* Decorative Corner flourishes for the bottom */}
      <CornerFlourish position="bottom-left" size={24} className="opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
    </article>
  );
}
