"use client";

import { useEffect, useRef } from "react";

export function HeroBanner() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      ref.current?.pause();
    }
  }, []);

  return (
    <div className="relative h-80 overflow-hidden rounded-t-xl bg-muted sm:h-68">
      <video
        ref={ref}
        className="absolute inset-0 h-full w-full object-cover object-center"
        src="/media/video.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
    </div>
  );
}
