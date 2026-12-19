import { useRef } from 'react';
import { motion } from 'motion/react';
import { HeroCopy } from './hero/HeroCopy';
import { HeroScene } from './hero/HeroScene';
import { LoyaltyCard } from './hero/LoyaltyCard';
import { usePointerParallax } from '../hooks/usePointerParallax';

interface HeroProps {
  onCtaClick: () => void;
  onServicesClick: () => void;
}

export function Hero({ onCtaClick, onServicesClick }: HeroProps) {
  const sceneBox = useRef<HTMLDivElement>(null);
  usePointerParallax(sceneBox, 10);

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-hero lg:h-[clamp(760px,100svh,960px)]"
    >
      {/* quiet light from the top left, behind the copy only */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_8%_0%,rgba(255,255,255,0.22),transparent_70%)]" />

      <div className="mx-auto max-w-7xl px-5 pt-32 sm:px-8 lg:h-full lg:pt-[clamp(7.5rem,15vh,10rem)]">
        <HeroCopy onCtaClick={onCtaClick} onServicesClick={onServicesClick} />
      </div>

      {/* scene: absolutely placed on desktop, in flow (cropped to the tooth) on small screens */}
      <motion.div
        ref={sceneBox}
        className="relative mt-10 h-[min(112vw,560px)] lg:absolute lg:inset-0 lg:mt-0 lg:h-auto"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      >
        <HeroScene className="bottom-0 left-[50%] h-full lg:left-[80%] lg:h-[84%] xl:left-[72%] xl:h-[90%]" />
      </motion.div>

      <div className="relative mx-auto -mt-40 h-72 max-w-7xl px-5 sm:px-8 lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0 lg:h-[34%]">
        <LoyaltyCard className="h-full w-[24rem] max-w-full" />
      </div>
    </section>
  );
}
