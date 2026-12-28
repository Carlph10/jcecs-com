import { useEffect, useRef } from "react";

/**
 * Background photo layer that drifts as the section scrolls through the viewport.
 * Stays still when the visitor prefers reduced motion.
 */
export function ParallaxPhoto({ src }: { src: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = ref.current;
    const section = layer?.parentElement;
    if (!layer || !section) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      if (reduce.matches) {
        layer.style.transform = "";
        return;
      }
      const rect = section.getBoundingClientRect();
      const viewport = window.innerHeight || 1;
      // -1 when the section is just below the viewport, 1 when it has just scrolled past.
      const progress = (viewport / 2 - (rect.top + rect.height / 2)) / (viewport / 2 + rect.height / 2);
      const clamped = Math.max(-1, Math.min(1, progress));
      const travel = Math.max(0, (layer.offsetHeight - rect.height) / 2);
      layer.style.transform = `translate3d(0, ${(-clamped * travel).toFixed(1)}px, 0)`;
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduce.addEventListener("change", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduce.removeEventListener("change", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="band-parallax"
      style={{ backgroundImage: `url("${src}")` }}
      aria-hidden="true"
    />
  );
}
