import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { cn } from "../utils/cn";
import { MentorCard, type Mentor } from "./MentorCard";
import { SectionHeader } from "./SectionHeader";
import { SectionDivider } from "./SectionDivider";

/**
 * NUIT ÉTERNELLE Mentors Section
 * Introduction to the master artisans guiding the curriculum
 */
export function MentorsSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  const mentors: Mentor[] = [
    {
      id: 1,
      name: "Chef Élodie Laurent",
      title: "Master Artisan & Founder",
      bio: "Trained at Le Cordon Bleu Paris with 15 years of experience crafting artisanal breads using ancient fermentation techniques.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face",
      accolades: ["James Beard Award", "World's 50 Best Bakeries"],
    },
    {
      id: 2,
      name: "Master Wei Chen",
      title: "Peranakan Heritage Specialist",
      bio: "Preserving Singapore's culinary legacy through traditional kueh techniques passed down through four generations of bakers.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
      accolades: ["Singapore Heritage Award", "Master of Nyonya Cuisine"],
    },
    {
      id: 3,
      name: "Pastry Chef Sofia Rossi",
      title: "Viennoiserie Virtuoso",
      bio: "Former head pastry chef at Michelin-starred establishments, specializing in laminated doughs and precision baking techniques.",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face",
      accolades: ["World Pastry Cup Finalist", "European Artisan Award"],
    },
  ];

  return (
    <section
      ref={ref}
      id="mentors"
      className="relative bg-codex-void py-24 px-6 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title="The Masters"
          subtitle="Guided by world-class artisans who have dedicated their lives to the preservation of baking as a high art form."
          isVisible={isVisible}
          className="mb-24"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {mentors.map((mentor, index) => (
            <MentorCard
              key={mentor.id}
              mentor={mentor}
              delay={index * 200}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>

      <SectionDivider className="mt-24" variant="terracotta" />
    </section>
  );
}
