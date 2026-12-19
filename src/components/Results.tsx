import { Fragment } from 'react';
import { RESULTS } from '../constants';
import { BeforeAfter } from './ui/BeforeAfter';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

export function Results() {
  return (
    <section id="results" className="bg-white py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          title="Rezultate pe care le vezi din prima zi"
          lead="Trage de cursor ca să compari zâmbetul înainte și după tratament."
        />
        <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {RESULTS.map((r, i) => (
            <Fragment key={r.id}>
              <Reveal delay={i * 0.06}>
                <figure>
                  <BeforeAfter before={r.before} after={r.after} alt={r.title} />
                  <figcaption className="mt-5 flex items-baseline justify-between gap-4">
                    <span className="text-xl font-medium tracking-tight text-ink">{r.title}</span>
                    <span className="text-sm text-ink/55">{r.note}</span>
                  </figcaption>
                </figure>
              </Reveal>
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
