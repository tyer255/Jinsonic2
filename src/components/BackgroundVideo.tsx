import { useEffect, useRef, useState } from 'react';

const BG_VIDEO_SRC = '/assets/aistudio/istockphoto-2156462554-640_adpp_is_0cb20805.mp4';

export function BackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isVideoReady, setIsVideoReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      video.pause();
      setIsVideoReady(true);
      return;
    }

    if (video.readyState >= 2) {
      setIsVideoReady(true);
      video.play().catch(() => {
        // Autoplay handled via muted playsInline
      });
    }
  }, []);

  return (
    <div
      aria-hidden="true"
      className="gpu-layer pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#09090b]"
    >
      {/* Hardware-accelerated video layer with no expensive CSS filter passes */}
      <video
        ref={videoRef}
        src={BG_VIDEO_SRC}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        onLoadedData={() => setIsVideoReady(true)}
        onCanPlay={() => setIsVideoReady(true)}
        className={`gpu-layer h-full w-full object-cover object-center transition-opacity duration-700 ease-out will-change-[opacity] ${
          isVideoReady ? 'opacity-[0.38]' : 'opacity-0'
        }`}
      />

      {/* Even ambient dark scrim so the background video flows seamlessly behind every section */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(9, 9, 11, 0.44) 0%, rgba(9, 9, 11, 0.46) 55%, rgba(9, 9, 11, 0.54) 100%)',
        }}
      />
    </div>
  );
}
