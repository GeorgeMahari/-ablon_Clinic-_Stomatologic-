import { useEffect, useRef, useState } from 'react';
import { useInView } from '../../hooks/useInView';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const MEDIA = '/media/hero';
// Intrinsic size of poster and video (keeps the box stable while media loads).
const W = 1472;
const H = 768;

interface HeroSceneProps {
  className?: string;
}

/**
 * The looping tooth scene. The poster is always rendered underneath, so the layout
 * never shifts and a failed or blocked video simply leaves the still image.
 * The video only plays while the hero is on screen and never with reduced motion.
 */
export function HeroScene({ className = '' }: HeroSceneProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const inView = useInView(wrap, { rootMargin: '0px 0px -10% 0px' });
  const reduced = useReducedMotion();
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (inView) v.play().catch(() => setPlaying(false));
    else v.pause();
  }, [inView, reduced]);

  return (
    <div ref={wrap} className={`hero-scene ${className}`} aria-hidden="true">
      <img
        data-hero-poster
        src={`${MEDIA}/poster.webp`}
        width={W}
        height={H}
        alt=""
        decoding="async"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {!reduced && (
        <video
          ref={video}
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700"
          style={{ opacity: playing ? 1 : 0 }}
          width={W}
          height={H}
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
          disablePictureInPicture
          onPlaying={() => setPlaying(true)}
          onError={() => setPlaying(false)}
        >
          <source src={`${MEDIA}/scene.webm`} type="video/webm" media="(min-width: 1024px)" />
          <source src={`${MEDIA}/scene.mp4`} type="video/mp4" media="(min-width: 1024px)" />
          <source src={`${MEDIA}/scene-720.webm`} type="video/webm" />
          <source src={`${MEDIA}/scene-720.mp4`} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
