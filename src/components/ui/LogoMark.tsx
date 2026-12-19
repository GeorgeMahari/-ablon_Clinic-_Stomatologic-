interface LogoMarkProps {
  className?: string;
}

/** Outline molar mark used next to the clinic name. */
export function LogoMark({ className = '' }: LogoMarkProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M10.2 4.5c-3.6 0-6.2 2.9-6.2 6.9 0 2.6.9 4.6 1.8 6.6.8 1.8 1.2 3.6 1.5 5.6.4 2.7 1.1 4.9 2.9 4.9 2.1 0 2.4-2.9 3-5.6.4-1.9 1.3-3 2.8-3s2.4 1.1 2.8 3c.6 2.7.9 5.6 3 5.6 1.8 0 2.5-2.2 2.9-4.9.3-2 .7-3.8 1.5-5.6.9-2 1.8-4 1.8-6.6 0-4-2.6-6.9-6.2-6.9-2.3 0-3.6 1.2-5.8 1.2s-3.5-1.2-5.8-1.2Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
