import { cn } from "../utils/cn";
import { FloatingQuoteMark } from "./FloatingQuoteMark";
import { CornerFlourish } from "./CornerFlourish";

export interface Testimonial {
  id: number;
  quote: string;
  author: string;
  location: string;
  image: string;
}

interface TestimonialCardProps {
  testimonial: Testimonial;
  delay?: number;
  isVisible: boolean;
}

/**
 * NUIT ÉTERNELLE Testimonial Card
 * Cinematic social proof with manuscript aesthetics
 */
export function TestimonialCard({ testimonial, delay = 0, isVisible }: TestimonialCardProps) {
  return (
    <article
      className={cn(
        "group relative bg-codex-slate rounded-xl p-10 border border-codex-ash glass-shine",
        "transition-all duration-700 ease-codex-smooth",
        "hover:-translate-y-2 hover:shadow-xl hover:shadow-codex-gold/10",
        "hover:border-codex-gold/30",
        isVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
      )}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <FloatingQuoteMark className="top-6 left-6 opacity-10 group-hover:opacity-30 transition-opacity duration-500" />

      {/* Quote */}
      <blockquote className="relative z-10">
        <p className="font-instrument text-codex-cream italic text-lg leading-relaxed mb-8">
          "{testimonial.quote}"
        </p>

        {/* Author */}
        <footer className="flex items-center">
          <div className="relative w-12 h-12 mr-4">
            <div className="absolute inset-0 rounded-full border border-codex-gold/40 group-hover:scale-110 transition-transform duration-500" />
            <img
              src={testimonial.image}
              alt={testimonial.author}
              className="w-full h-full object-cover rounded-full"
            />
          </div>
          <div>
            <cite className="not-italic font-bold text-codex-cream block">
              {testimonial.author}
            </cite>
            <span className="text-xs text-codex-mist uppercase tracking-widest">
              {testimonial.location}
            </span>
          </div>
        </footer>
      </blockquote>

      <CornerFlourish position="bottom-right" size={20} className="opacity-10" />
    </article>
  );
}
