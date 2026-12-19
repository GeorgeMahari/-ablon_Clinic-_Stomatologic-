import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../constants';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

interface ServicesProps {
  onServiceClick: (id: string) => void;
}

export function Services({ onServiceClick }: ServicesProps) {
  return (
    <section id="services" className="bg-mist py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            title="Tratamente complete, sub același acoperiș"
            lead="De la prevenție la reabilitări complexe, fiecare tratament pornește de la un diagnostic digital și un plan explicat pe înțeles."
          />
        </div>

        <ul className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <li key={s.id} className={i % 3 === 1 ? 'lg:translate-y-16' : ''}>
              <Reveal delay={(i % 3) * 0.06}>
                <button type="button" onClick={() => onServiceClick(s.id)} className="service-item group block w-full text-left">
                  <span className="block overflow-hidden rounded-[2rem]">
                    <img
                      src={s.image}
                      width={1152}
                      height={864}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                  </span>
                  <span className="mt-6 flex items-start justify-between gap-4">
                    <span>
                      <span className="block text-2xl font-medium tracking-tight text-ink">{s.title}</span>
                      <span className="mt-2 block max-w-sm leading-relaxed text-ink/65">{s.description}</span>
                    </span>
                    <span className="mt-1 grid size-11 shrink-0 place-items-center rounded-full bg-white text-deep transition-colors duration-200 group-hover:bg-lime group-hover:text-ink">
                      <ArrowUpRight size={18} strokeWidth={2.25} />
                    </span>
                  </span>
                  <span className="sr-only">Vezi detalii despre {s.title}</span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
