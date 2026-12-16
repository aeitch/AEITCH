import React, { useEffect, useRef } from 'react';

/**
 * Decorative looping hero video. Only the poster loads up front; the video is
 * fetched and played once it is on screen, and never for reduced-motion users.
 */
export const ServiceHeroVideo: React.FC<{ src: string; poster: string; scaleClassName?: string }> = ({
  src,
  poster,
  scaleClassName = 'scale-105',
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [src]);

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      width={800}
      height={800}
      preload="none"
      loop
      muted
      playsInline
      aria-hidden="true"
      className={`w-full h-full object-cover transform ${scaleClassName}`}
    />
  );
};

export default ServiceHeroVideo;
