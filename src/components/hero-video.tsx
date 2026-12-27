import { useEffect, useRef, useState } from "react";
import { heroPhoto, media } from "@/lib/site";

export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [hidden, setHidden] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) {
      setHidden(true);
      return;
    }
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    let cancelled = false;
    const stop = () => {
      if (!cancelled) setHidden(true);
    };
    const show = () => {
      if (!cancelled) setPlaying(true);
    };
    if (video.error) {
      stop();
      return;
    }
    // Autoplay can fire `playing` before hydration attaches onPlaying.
    // Reveal here if a frame is already moving, and catch the event after.
    if (!video.paused || (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && video.currentTime > 0)) {
      show();
    }
    video.addEventListener("playing", show);
    video.addEventListener("error", stop);
    const started = video.play();
    if (started) {
      started.then(show).catch((err: unknown) => {
        if (cancelled) return;
        const name = err instanceof DOMException ? err.name : "";
        if (name === "AbortError") return;
        setHidden(true);
      });
    }
    return () => {
      cancelled = true;
      video.removeEventListener("playing", show);
      video.removeEventListener("error", stop);
    };
  }, []);

  if (hidden) return null;

  return (
    <video
      ref={ref}
      className={playing ? "stage-video is-playing" : "stage-video"}
      aria-hidden="true"
      muted
      loop
      playsInline
      autoPlay
      preload="auto"
      poster={media(heroPhoto)}
      onPlaying={() => setPlaying(true)}
    >
      <source src="/videos/jcecs-hero-clips.webm" type="video/webm" />
      <source src="/videos/jcecs-hero-clips.mp4" type="video/mp4" />
    </video>
  );
}
