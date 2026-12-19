import { Fragment } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { SITE } from '../../constants';

const EASE = [0.22, 1, 0.36, 1] as const;

/** Splits `text` and wraps every phrase from `highlight` in a full-white span. */
function Highlighted({ text, highlight }: { text: string; highlight: string[] }) {
  if (!highlight.length) return <>{text}</>;
  const re = new RegExp(`(${highlight.map((h) => h.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g');
  return (
    <>
      {text.split(re).map((part, i) =>
        highlight.includes(part) ? (
          <span key={i} className="text-white">{part}</span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

function Avatars() {
  return (
    <span className="float-slower inline-flex items-center align-middle" aria-label={`${SITE.patientsCount} pacienți mulțumiți`}>
      {['/media/hero/avatar-1.webp', '/media/hero/avatar-2.webp'].map((src, i) => (
        <img
          key={src}
          src={src}
          width={160}
          height={160}
          alt=""
          className={`size-11 rounded-full object-cover ring-[3px] ring-sky-2 lg:size-14 ${i ? '-ml-3' : ''}`}
        />
      ))}
      <span className="-ml-3 grid size-11 place-items-center rounded-full bg-white text-sm font-semibold text-deep ring-[3px] ring-sky-2 lg:size-14 lg:text-base">
        {SITE.patientsCount}
      </span>
    </span>
  );
}

interface HeroCopyProps {
  onCtaClick: () => void;
  onServicesClick: () => void;
}

export function HeroCopy({ onCtaClick, onServicesClick }: HeroCopyProps) {
  const lines = SITE.headline;
  return (
    <div className="relative z-10 max-w-[40rem]">
      <h1 className="hero-title text-white">
        {lines.map((line, i) => (
          <span key={i} className="block overflow-hidden pb-[0.08em]">
            <motion.span
              className="inline-block"
              initial={{ y: '105%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: 0.15 + i * 0.09, ease: EASE }}
            >
              {line}
            </motion.span>
            {i === lines.length - 1 && (
              <motion.span
                className="ml-4 inline-block align-middle lg:ml-6"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.7, ease: EASE }}
              >
                <Avatars />
              </motion.span>
            )}
          </span>
        ))}
      </h1>

      <motion.p
        className="mt-6 max-w-[30rem] text-base leading-relaxed text-[var(--text-soft)] lg:mt-8 lg:text-lg"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.55, ease: EASE }}
      >
        <Highlighted text={SITE.lead} highlight={SITE.highlight} />
      </motion.p>

      <motion.div
        className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.68, ease: EASE }}
      >
        <button type="button" onClick={onCtaClick} className="pill-cta">
          Programează consultația
          <span className="pill-cta__icon">
            <ArrowUpRight size={18} strokeWidth={2.25} />
          </span>
        </button>
        <button type="button" onClick={onServicesClick} className="link-soft">
          Vezi serviciile
        </button>
      </motion.div>
    </div>
  );
}
