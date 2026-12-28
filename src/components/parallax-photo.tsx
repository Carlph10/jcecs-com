/**
 * Background photo layer for the homepage process band.
 * The wrapper is clipped with clip-path, and the image inside is position: fixed, so the photo
 * stays locked to the viewport while the section scrolls over it (works on iOS Safari too).
 * With prefers-reduced-motion, the photo scrolls normally with the section.
 */
export function ParallaxPhoto({ src }: { src: string }) {
  return (
    <div className="band-parallax" aria-hidden="true">
      <div className="band-parallax-image" style={{ backgroundImage: `url("${src}")` }} />
    </div>
  );
}
