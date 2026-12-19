import { Fragment } from 'react';
import { TEAM } from '../constants';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

export function Team() {
  return (
    <section id="team" className="bg-mist py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          title="Medicii care îți vor avea grijă de zâmbet"
          lead="O echipă mică, în care fiecare medic lucrează în specialitatea lui și discută cazurile complexe împreună."
        />
        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:mt-16 sm:gap-x-8 sm:gap-y-14 lg:grid-cols-3">
          {TEAM.map((m, i) => (
            <Fragment key={m.id}>
              <li>
                <Reveal delay={(i % 3) * 0.06}>
                  <div className="group">
                    <div className="overflow-hidden rounded-[1.25rem] bg-white sm:rounded-[2rem]">
                      <img
                        src={m.image}
                        width={800}
                        height={1001}
                        alt={`Portret ${m.name}`}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="mt-4 flex flex-col items-start gap-2 sm:mt-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                      <h3 className="text-base font-medium tracking-tight text-ink sm:text-xl">{m.name}</h3>
                      <span className="shrink-0 rounded-full bg-white px-3 py-1 text-xs font-medium text-deep sm:text-sm">{m.role}</span>
                    </div>
                    <p className="mt-2 hidden max-w-sm leading-relaxed text-ink/65 sm:block">{m.bio}</p>
                  </div>
                </Reveal>
              </li>
            </Fragment>
          ))}
        </ul>
      </div>
    </section>
  );
}
