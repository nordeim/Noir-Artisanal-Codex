import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { cn } from "../utils/cn";
import { CourseCard, type Course } from "./CourseCard";
import { SectionHeader } from "./SectionHeader";
import { SectionDivider } from "./SectionDivider";

/**
 * NUIT ÉTERNELLE Courses Section
 * Showcase of artisan masterclasses with cinematic reveals
 */
export function CoursesSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  const courses: Course[] = [
    {
      id: 1,
      title: "Artisan Sourdough Mastery",
      description: "Master the ancient art of natural fermentation. From starter creation to perfect crust development.",
      image: "https://images.unsplash.com/photo-1540324155974-7523202daa3f?w=800&q=80",
      badge: "FOUNDATION",
      duration: "8 Weeks",
      level: "Intermediate",
    },
    {
      id: 2,
      title: "Viennoiserie Excellence",
      description: "Craft perfect croissants, pain au chocolat, and brioche with professional techniques.",
      image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&q=80",
      badge: "ADVANCED",
      duration: "6 Weeks",
      level: "Professional",
    },
    {
      id: 3,
      title: "Peranakan Heritage Baking",
      description: "Explore Singapore's culinary legacy through kueh lapis, onde-onde, and ang ku kueh.",
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&q=80",
      badge: "EXCLUSIVE",
      duration: "4 Weeks",
      level: "All Levels",
    },
  ];

  return (
    <section
      ref={ref}
      id="courses"
      className="relative bg-codex-void py-24 px-6 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <SectionHeader
          title="The Artisan's Codex"
          subtitle="A curated lineage of masterclasses forged in centuries of heritage and alchemical precision."
          isVisible={isVisible}
          className="mb-24"
        />

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {courses.map((course, index) => (
            <CourseCard
              key={course.id}
              course={course}
              delay={index * 200}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>

      {/* Section Divider */}
      <SectionDivider className="mt-24" variant="gold" />
    </section>
  );
}
