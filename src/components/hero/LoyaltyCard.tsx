import { motion } from 'motion/react';
import { SITE } from '../../constants';

/** White statistic card with the cut-out patient stepping out of it. */
export function LoyaltyCard({ className = '' }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <motion.div
        className="loyalty-card float-slow absolute bottom-[22%] left-0 z-10 w-44 rounded-[2rem] bg-white px-6 py-5 text-center shadow-[0_18px_40px_-18px_rgba(30,70,110,0.45)] sm:w-48"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="text-5xl font-light tracking-tight text-deep tabular-nums">{SITE.loyalty.value}</p>
        <p className="mt-1 text-sm leading-snug text-deep/80">{SITE.loyalty.label}</p>
      </motion.div>
      <motion.img
        src="/media/hero/patient.webp"
        width={720}
        height={960}
        alt="Pacientă zâmbitoare"
        decoding="async"
        className="absolute bottom-0 left-[8.75rem] z-20 h-full w-auto max-w-none select-none drop-shadow-[0_20px_30px_rgba(30,70,110,0.25)] sm:left-[9.75rem]"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}
