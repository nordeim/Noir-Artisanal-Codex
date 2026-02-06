import { useState } from "react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { cn } from "../utils/cn";
import { SectionHeader } from "./SectionHeader";
import { CornerFlourish } from "./CornerFlourish";

/**
 * NUIT ÉTERNELLE Newsletter Section
 * Cinematic call-to-action for the digital baking guide
 */
export function NewsletterSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    // Simulate API call
    setTimeout(() => {
      setStatus("success");
      setEmail("");
    }, 1500);
  };

  return (
    <section
      ref={ref}
      id="newsletter"
      className="relative bg-codex-void py-32 px-6 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto relative z-10">
        <SectionHeader
          title="The Artisan's Codex"
          subtitle="Join our inner circle and receive our complimentary 24-page guide to foundational baking alchemies."
          isVisible={isVisible}
          className="mb-16"
        />

        <div className={cn(
          "bg-codex-slate/50 border border-codex-ash p-8 md:p-12 rounded-2xl relative overflow-hidden transition-all duration-1000 delay-600 glass-shine",
          isVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
        )}>
          {/* Decorative flourishes ... existing ... */}
          <CornerFlourish position="top-left" size={32} className="opacity-10" />
          <CornerFlourish position="bottom-right" size={32} className="opacity-10" />

          {status === "success" ? (
            <div className="text-center py-8 animate-fade-in-up">
              {/* ... existing success state ... */}
              <div className="w-16 h-16 bg-codex-gold/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-codex-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="font-bodoni text-2xl font-bold text-codex-cream mb-4">Auspicious Beginnings</h3>
              <p className="font-instrument text-codex-mist">The Codex has been dispatched to your inbox. Your journey begins tonight.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="relative z-10">
              <div className="flex flex-col md:flex-row gap-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  disabled={status === "loading"}
                  className="flex-grow bg-codex-void border border-codex-ash px-6 py-4 rounded-full font-instrument text-codex-cream placeholder:text-codex-mist focus:outline-none focus:ring-2 focus:ring-codex-gold/50 transition-all shadow-inner"
                />
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="bg-codex-gold text-codex-void font-bold px-10 py-4 rounded-full hover:bg-codex-gold-light transition-all disabled:opacity-50 disabled:cursor-not-allowed group relative overflow-hidden shadow-lg shadow-codex-gold/20"
                >
                  <span className={cn(status === "loading" ? "opacity-0" : "opacity-100")}>Download Guide</span>
                  {status === "loading" && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-6 h-6 border-2 border-codex-void border-t-transparent rounded-full animate-spin" />
                    </div>
                  )}
                </button>
              </div>
              <p className="text-[10px] text-codex-mist/60 mt-6 text-center uppercase tracking-widest">
                By joining, you agree to receive digital dispatches from the Atelier.
              </p>
            </form>
          )}
        </div>
      </div>

      {/* Background illumination */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-codex-gold/5 blur-[120px] pointer-events-none" />
    </section>
  );
}
