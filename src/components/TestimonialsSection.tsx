import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { cn } from "../utils/cn";
import { TestimonialCard, type Testimonial } from "./TestimonialCard";
import { SectionHeader } from "./SectionHeader";
import { SectionDivider } from "./SectionDivider";

/**
 * NUIT ÉTERNELLE Testimonials Section
 * Community voices sharing their journey of artisanal transformation
 */
export function TestimonialsSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  const testimonials: Testimonial[] = [
    {
      id: 1,
      quote: "L'Artisan transformed my home kitchen into a professional bakery. The sourdough course alone was worth every penny.",
      author: "Sarah Lim",
      location: "Singapore",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
    },
    {
      id: 2,
      quote: "The attention to detail in the Viennoiserie course is unparalleled. My croissants now rival those from Parisian patisseries.",
      author: "Michael Tan",
      location: "Kuala Lumpur",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
    },
    {
      id: 3,
      quote: "Learning Peranakan heritage baking from Master Wei was a profound cultural experience. These recipes are treasures.",
      author: "Aisha Rahman",
      location: "Penang",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
    },
  ];

  return (
    <section
      ref={ref}
      id="testimonials"
      className="relative bg-codex-charcoal py-24 px-6 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title="Voices from the Atelier"
          subtitle="Discover how our students are redefining their relationship with bread and heritage."
          isVisible={isVisible}
          className="mb-24"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
              delay={index * 200}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>

      <SectionDivider className="mt-24" variant="turquoise" />
    </section>
  );
}
