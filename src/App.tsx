import { Navigation } from "./components/Navigation";
import { HeroSection } from "./components/HeroSection";
import { CoursesSection } from "./components/CoursesSection";
import { MentorsSection } from "./components/MentorsSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { NewsletterSection } from "./components/NewsletterSection";
import { Footer } from "./components/Footer";
import { ScrollToTopButton } from "./components/ScrollToTopButton";
import { GrainOverlay } from "./components/GrainOverlay";

/**
 * NUIT ÉTERNELLE — Complete Application Assembly
 * An artisan baking experience forged in digital excellence.
 */
function App() {
  return (
    <div className="min-h-screen bg-codex-void selection:bg-codex-gold selection:text-codex-void overflow-x-hidden">
      <GrainOverlay />
      <Navigation />
      
      <main>
        <HeroSection />
        <CoursesSection />
        <MentorsSection />
        <TestimonialsSection />
        <NewsletterSection />
      </main>

      <Footer />
      <ScrollToTopButton />
    </div>
  );
}

export default App;