/**
 * Grain Overlay Component
 * Organic noise texture for atmospheric depth
 */
export function GrainOverlay() {
  return (
    <div 
      className="fixed inset-0 pointer-events-none z-[200] opacity-[0.04] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat mix-blend-overlay"
      aria-hidden="true"
    />
  );
}
