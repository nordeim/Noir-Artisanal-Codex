import { useEffect, useRef, useState } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  hue: number;
}

interface HeritageParticlesOptions {
  count?: number;
  cursorInfluence?: boolean;
}

/**
 * Heritage Flour Particles Hook
 * Physics-based simulation where particles behave like sifted flour
 */
export function useHeritageParticles({
  count = 25,
  cursorInfluence = true,
}: HeritageParticlesOptions = {}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationRef = useRef<number>(0);
  const [isReducedMotion] = useState(
    typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    if (isReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Initialize particles
    const getThemeColor = () => {
      const styles = getComputedStyle(document.documentElement);
      const gold = styles.getPropertyValue("--color-codex-gold").trim() || "#C9A962";
      return gold;
    };

    particlesRef.current = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: 1 + Math.random() * 2,
      speedX: (Math.random() - 0.5) * 0.5,
      speedY: (Math.random() - 0.5) * 0.5,
      opacity: 0.1 + Math.random() * 0.2,
      hue: 45, // Will be updated by fillStyle if using hsl
    }));

    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    if (cursorInfluence) {
      window.addEventListener("mousemove", handleMouseMove);
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const particleColor = getThemeColor();

      particlesRef.current.forEach((particle) => {
        // ... repulsion ...
        if (cursorInfluence) {
          const dx = particle.x - mouseX;
          const dy = particle.y - mouseY;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 150) {
            const angle = Math.atan2(dy, dx);
            const force = (150 - distance) * 0.01;
            particle.speedX += Math.cos(angle) * force;
            particle.speedY += Math.sin(angle) * force;
          }
        }

        // Apply friction
        particle.speedX *= 0.95;
        particle.speedY *= 0.95;

        // Subtle ambient drift
        particle.speedX += (Math.random() - 0.5) * 0.05;
        particle.speedY += (Math.random() - 0.5) * 0.05;

        // Update position
        particle.x += particle.speedX;
        particle.y += particle.speedY;

        // Boundary constraints
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;

        // Draw particle
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = particleColor;
        ctx.globalAlpha = particle.opacity;
        ctx.fill();
        ctx.globalAlpha = 1.0;
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationRef.current);
    };
  }, [count, cursorInfluence, isReducedMotion]);

  return { canvasRef, isReducedMotion };
}
