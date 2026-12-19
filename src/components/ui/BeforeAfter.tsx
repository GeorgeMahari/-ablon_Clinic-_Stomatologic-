import { useState } from 'react';
import { LogoMark } from './LogoMark';

interface BeforeAfterProps {
  /** Image paths. Leave empty and a designed placeholder is shown in its place. */
  before?: string;
  after?: string;
  alt: string;
}

function Placeholder({ side }: { side: 'before' | 'after' }) {
  const after = side === 'after';
  return (
    <div
      data-placeholder
      className={`absolute inset-0 ${
        after
          ? 'bg-[radial-gradient(70%_60%_at_70%_40%,color-mix(in_srgb,var(--color-lime)_35%,transparent),transparent_70%),linear-gradient(160deg,#ffffff,var(--color-mist))]'
          : 'bg-[linear-gradient(160deg,var(--color-mist),color-mix(in_srgb,var(--color-sky)_35%,var(--color-mist)))]'
      }`}
    >
      <div className={`absolute top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-3 whitespace-nowrap text-center ${after ? 'left-3/4' : 'left-1/4'}`}>
        <LogoMark className={`size-12 sm:size-14 ${after ? 'text-deep/45' : 'text-ink/20'}`} />
        <span className={`text-xs font-medium sm:text-sm ${after ? 'text-deep/70' : 'text-ink/45'}`}>
          {after ? 'Fotografie după' : 'Fotografie înainte'}
        </span>
      </div>
    </div>
  );
}

/**
 * Comparison slider: a native range input (keyboard and screen-reader friendly)
 * drives a clip-path on the "after" layer. No pointer math, no re-layout.
 */
export function BeforeAfter({ before, after, alt }: BeforeAfterProps) {
  const [pos, setPos] = useState(50);
  const [failed, setFailed] = useState({ before: false, after: false });
  const showBefore = !!before && !failed.before;
  const showAfter = !!after && !failed.after;

  return (
    <div data-compare className="compare group relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-mist" style={{ ['--pos' as string]: `${pos}%` }}>
      {showBefore ? (
        <img
          src={before}
          width={1000}
          height={750}
          alt={`${alt}, înainte`}
          loading="lazy"
          decoding="async"
          onError={() => setFailed((f) => ({ ...f, before: true }))}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <Placeholder side="before" />
      )}

      <div className="absolute inset-0 [clip-path:inset(0_0_0_var(--pos))]">
        {showAfter ? (
          <img
            src={after}
            width={1000}
            height={750}
            alt={`${alt}, după`}
            loading="lazy"
            decoding="async"
            onError={() => setFailed((f) => ({ ...f, after: true }))}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <Placeholder side="after" />
        )}
      </div>

      <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-white/85 px-3 py-1 text-xs font-semibold text-ink backdrop-blur">Înainte</span>
      <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-lime px-3 py-1 text-xs font-semibold text-ink">După</span>
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-[var(--pos)] w-0.5 -translate-x-1/2 bg-white/90">
        <span className="absolute left-1/2 top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-deep shadow-lg transition-transform duration-200 group-active:scale-95">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m9 7-5 5 5 5M15 7l5 5-5 5" />
          </svg>
        </span>
      </span>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`Compară înainte și după: ${alt}`}
        className="compare__range absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
