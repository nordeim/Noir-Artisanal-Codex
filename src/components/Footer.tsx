import { CornerFlourish } from "./CornerFlourish";

/**
 * NUIT ÉTERNELLE Footer
 * Heritage-inspired layout with cultural flourishes
 */
export function Footer() {
  const currentYear = new Date().getFullYear();

  const sections = [
    {
      title: "Codex",
      links: ["Sourdough Mastery", "Viennoiserie", "Heritage Baking", "Private Atelier"],
    },
    {
      title: "Masters",
      links: ["Chef Élodie", "Master Wei", "Chef Sofia", "Heritage Guild"],
    },
    {
      title: "Atelier",
      links: ["Our Story", "The Philosophy", "Locations", "Contact"],
    },
    {
      title: "Connect",
      links: ["Instagram", "YouTube", "Manuscript", "Journal"],
    },
  ];

  return (
    <footer className="bg-codex-charcoal pt-24 pb-12 px-6 border-t border-codex-ash relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-20">
          {sections.map((section) => (
            <div key={section.title}>
              <h4 className="font-bodoni text-lg font-bold text-codex-cream mb-6 flex items-center">
                {section.title}
                <div className="w-4 h-px bg-codex-gold/40 ml-3" />
              </h4>
              <ul className="space-y-4">
                {section.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="font-instrument text-sm text-codex-mist hover:text-codex-gold transition-all duration-300">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-codex-ash/30 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center">
            <h2 className="font-bodoni text-xl font-bold text-codex-cream mr-4">L'Artisan</h2>
            <span className="text-xs text-codex-mist uppercase tracking-widest">Digital Atelier Singapore</span>
          </div>
          
          <p className="font-instrument text-[10px] text-codex-mist/60 uppercase tracking-widest">
            © {currentYear} L'Artisan Baking Atelier. Crafted with ◆ in Singapore.
          </p>

          <div className="flex space-x-6">
            {["Privacy", "Terms", "Cookies"].map((legal) => (
              <a key={legal} href="#" className="text-[10px] text-codex-mist uppercase tracking-widest hover:text-codex-gold transition-colors">
                {legal}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Decorative flourishes */}
      <CornerFlourish position="top-left" size={60} className="opacity-5" />
      <CornerFlourish position="bottom-right" size={60} className="opacity-5" />
      
      {/* Background illumination */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[300px] bg-codex-gold/[0.02] blur-[100px] pointer-events-none" />
    </footer>
  );
}
