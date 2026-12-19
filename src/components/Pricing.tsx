import { Fragment } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { PRICING } from '../constants';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

interface PricingProps {
  onBook: () => void;
}

export function Pricing({ onBook }: PricingProps) {
  return (
    <section id="pricing" className="bg-hero py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          tone="light"
          title="Prețuri clare, fără surprize"
          lead="Primești planul de tratament și costul total în scris, înainte să începem."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PRICING.map((p, i) => (
            <Fragment key={p.id}>
              <Reveal delay={i * 0.05} className="h-full">
                <div
                  className={`flex h-full flex-col rounded-[2rem] p-7 ${
                    p.featured ? 'bg-ink text-white shadow-[0_30px_60px_-30px_rgba(18,50,74,0.7)]' : 'bg-white text-ink'
                  }`}
                >
                  <div className="lg:min-h-[4.5rem]">
                    <h3 className="text-lg font-medium leading-snug">{p.title}</h3>
                    <p className={`mt-1 text-sm ${p.featured ? 'text-white/65' : 'text-ink/55'}`}>{p.description}</p>
                  </div>
                  <p className="mt-7 flex items-baseline gap-2">
                    <span className={`text-[2.6rem] font-light leading-none tracking-tight tabular-nums ${p.featured ? 'text-lime' : 'text-deep'}`}>{p.price}</span>
                    {p.unit && <span className={p.featured ? 'text-white/65' : 'text-ink/55'}>{p.unit}</span>}
                  </p>
                  <ul className="mt-7 flex-1 space-y-3 text-[0.95rem]">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <Check size={18} className={`mt-0.5 shrink-0 ${p.featured ? 'text-lime' : 'text-deep'}`} />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={onBook}
                    className={`mt-8 inline-flex items-center justify-between rounded-full py-2 pl-5 pr-2 font-semibold transition-colors ${
                      p.featured ? 'bg-lime text-ink hover:bg-white' : 'bg-mist text-ink hover:bg-sky-2/40'
                    }`}
                  >
                    Programează
                    <span className={`grid size-9 place-items-center rounded-full ${p.featured ? 'bg-ink text-lime' : 'bg-white text-deep'}`}>
                      <ArrowUpRight size={16} strokeWidth={2.25} />
                    </span>
                  </button>
                </div>
              </Reveal>
            </Fragment>
          ))}
        </div>
        <p className="mt-8 text-sm text-[var(--text-soft)]">Prețurile sunt orientative. Costul final se stabilește după consultație.</p>
      </div>
    </section>
  );
}
