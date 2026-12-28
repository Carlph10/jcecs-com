import { useEffect, useState } from "react";

export type ClientQuote = { text: string; by: string };

const whyUsQuotes: ClientQuote[] = [
  {
    text: "JC Enterprises has done a number of projects for us over the last seven years and they have always exceeded our expectations. They're master craftsmen, incredibly responsive and extraordinarily professional. They collaborated with us every step of the way and were remarkable in bringing the vision we had for our home to life. Perhaps best of all we have had very positive experiences with every JC team member who has ever worked on our home (and there have been dozens over the years). They are a first class organization. \"",
    by: "Mark Fanning, Client",
  },
  {
    text: "We want to thank you for resolving the problem with our shower fixture. Gerard did meticulous work in making the needed repair. As always, JC Enterprises has delivered a quality result. Over the nearly 18 years that we have dealt with JC Enterprises, your company has constantly provided the highest quality of workmanship and integrity. We've always known that we could count on you to take care of any problems after the job was done. We really appreciate that. Consequently, we've always felt quite confident in referring you to friends for their remodeling projects. It's a pleasure to work with your entire team.",
    by: "Ronald Kaufman, Client",
  },
  {
    text: "I have enjoyed working with JC Enterprises for almost 10 years now. JC is definitely in our top tier of clients and networking with you is a no brainer. I have given Carl’s name out to clients recently considering a remodel.",
    by: "Paul Valley, Organized Spaces",
  },
];

const HOLD_MS = 8000;

/** One large quote at a time that rotates, and pauses while hovered or focused. */
export function WhyUsQuotes({ quotes = whyUsQuotes }: { quotes?: ClientQuote[] }) {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(motion.matches);
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);

  const paused = hovered || focused;

  useEffect(() => {
    if (reduced || paused) return;
    const id = window.setTimeout(() => {
      setIndex((current) => (current + 1) % quotes.length);
    }, HOLD_MS);
    return () => window.clearTimeout(id);
  }, [index, reduced, paused]);

  const go = (next: number) => setIndex((next + quotes.length) % quotes.length);

  return (
    <section
      className="why-quotes"
      aria-roledescription="carousel"
      aria-label="Client quotes"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
      }}
    >
      <div className="why-quotes-stage" aria-live={paused || reduced ? "polite" : "off"}>
        {quotes.map((quote, i) => {
          const on = i === index;
          return (
            <blockquote
              key={quote.by}
              className={on ? "why-quote is-active" : "why-quote"}
              aria-hidden={!on}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${quotes.length}`}
            >
              <p>{quote.text}</p>
              <footer>{quote.by}</footer>
            </blockquote>
          );
        })}
      </div>
      <div className="why-quotes-controls">
        <button type="button" className="why-quotes-arrow" onClick={() => go(index - 1)} aria-label="Previous quote">
          ‹
        </button>
        <div className="why-quotes-dots">
          {quotes.map((quote, i) => (
            <button
              key={quote.by}
              type="button"
              className={i === index ? "why-quotes-dot is-active" : "why-quotes-dot"}
              aria-label={`Show quote ${i + 1} from ${quote.by}`}
              aria-current={i === index ? "true" : undefined}
              onClick={() => go(i)}
            />
          ))}
        </div>
        <button type="button" className="why-quotes-arrow" onClick={() => go(index + 1)} aria-label="Next quote">
          ›
        </button>
      </div>
    </section>
  );
}
