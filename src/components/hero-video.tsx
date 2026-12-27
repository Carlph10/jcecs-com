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
    const stop = () => setHidden(true);
    video.addEventListener("error", stop);
    const started = video.play();
    if (started) started.catch(stop);
    return () => video.removeEventListener("error", stop);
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
