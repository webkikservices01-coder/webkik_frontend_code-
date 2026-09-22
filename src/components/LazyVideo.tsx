import { useEffect, useRef } from "react";

type Props = { src: string; className?: string };

/**
 * Muted looping video that only downloads and plays while it is on screen.
 * (Plain <video autoplay src=...> starts downloading and decoding every clip on page load, even
 * ones far below the fold, which froze the Projects page.)
 */
export default function LazyVideo({ src, className }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!video.getAttribute("src")) video.setAttribute("src", src);
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: "100px" }
    );
    io.observe(video);
    return () => io.disconnect();
  }, [src]);

  return <video ref={ref} loop muted playsInline preload="none" className={className} />;
}
