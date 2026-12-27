import { useEffect, useState } from "react";
import { heroStills, media } from "@/lib/site";

const HOLD_MS = 6000;

export function HeroStills() {
  const [index, setIndex] = useState(0);
  const [moving, setMoving] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;
    const id = window.setInterval(() => {
      setMoving(true);
      setIndex((current) => (current + 1) % heroStills.length);
    }, HOLD_MS);
    return () => window.clearInterval(id);
  }, []);

  const previous = (index + heroStills.length - 1) % heroStills.length;

  return (
    <div className="stage-stills">
      {heroStills.map((still, i) => {
        const on = i === index;
        const under = moving && i === previous;
        const srcSet = "small" in still ? `${media(still.small)} 1280w, ${media(still.src)} ${still.width}w` : undefined;
        return (
          <img
            key={still.src}
            className={on ? "stage-still is-on" : under ? "stage-still is-under" : "stage-still"}
            src={media(still.src)}
            srcSet={srcSet}
            sizes="100vw"
            width={still.width}
            height={still.height}
            alt={i === 0 ? still.alt : ""}
            fetchPriority={i === 0 ? "high" : "low"}
            loading="eager"
            decoding="async"
            aria-hidden={i === 0 ? undefined : true}
          />
        );
      })}
    </div>
  );
}
