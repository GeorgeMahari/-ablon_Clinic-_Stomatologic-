import { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  title: string;
  lead?: ReactNode;
  tone?: 'light' | 'dark';
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({ title, lead, tone = 'dark', align = 'left', className = '' }: SectionHeadingProps) {
  const center = align === 'center';
  return (
    <Reveal className={`${center ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      <h2 className={`section-title ${tone === 'light' ? 'text-white' : 'text-ink'}`}>{title}</h2>
      {lead && (
        <p className={`mt-5 text-lg leading-relaxed ${center ? 'mx-auto' : ''} max-w-2xl ${tone === 'light' ? 'text-[var(--text-soft)]' : 'text-ink/65'}`}>
          {lead}
        </p>
      )}
    </Reveal>
  );
}
