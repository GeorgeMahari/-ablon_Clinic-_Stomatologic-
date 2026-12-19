import { useState } from 'react';

interface BeforeAfterProps {
  before: string;
  after: string;
  alt: string;
}

/**
 * Comparison slider: a native range input (keyboard and screen-reader friendly)
 * drives a clip-path on the "after" image. No pointer math, no re-layout.
 */
export function BeforeAfter({ before, after, alt }: BeforeAfterProps) {
  const [pos, setPos] = useState(50);
  const [missing, setMissing] = useState(false);
  if (missing) {
    // template state until the clinic adds its own case photos
    return (
      <div className="grid aspect-[4/3] place-items-center rounded-[2rem] bg-mist p-8 text-center text-sm text-ink/55">
        Adăugați fotografiile cazului în public/media/results
      </div>
    );
  }
  return (
    <div data-compare className="compare group relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-mist" style={{ ['--pos' as string]: `${pos}%` }}>
      <img src={before} width={1000} height={750} alt={`${alt} — înainte`} loading="lazy" decoding="async" onError={() => setMissing(true)} className="absolute inset-0 h-full w-full object-cover" />
      <img
        src={after}
        width={1000}
        height={750}
        alt={`${alt} — după`}
        loading="lazy"
        decoding="async"
        onError={() => setMissing(true)}
        className="absolute inset-0 h-full w-full object-cover [clip-path:inset(0_0_0_var(--pos))]"
      />
      <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-white/85 px-3 py-1 text-xs font-semibold text-ink backdrop-blur">Înainte</span>
      <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-lime px-3 py-1 text-xs font-semibold text-ink">După</span>
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-[var(--pos)] w-0.5 -translate-x-1/2 bg-white/90">
        <span className="absolute left-1/2 top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-deep shadow-lg">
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
