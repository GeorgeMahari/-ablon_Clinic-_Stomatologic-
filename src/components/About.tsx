import { Fragment } from 'react';
import { ABOUT } from '../constants';
import { Reveal } from './ui/Reveal';

export function About() {
  return (
    <section id="about" className="bg-white py-24 lg:py-36">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <div>
          <Reveal>
            <h2 className="section-title text-ink">{ABOUT.title}</h2>
          </Reveal>
          {ABOUT.text.map((p, i) => (
            <Fragment key={i}>
              <Reveal delay={0.08 * (i + 1)}>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/65">{p}</p>
              </Reveal>
            </Fragment>
          ))}
          <Reveal delay={0.25}>
            <dl className="mt-12 flex flex-wrap gap-x-12 gap-y-6 border-t border-ink/10 pt-8">
              {ABOUT.facts.map((f) => (
                <div key={f.label}>
                  <dt className="sr-only">{f.label}</dt>
                  <dd className="text-4xl font-light tracking-tight text-deep tabular-nums">{f.value}</dd>
                  <dd className="mt-1 text-sm text-ink/60">{f.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="relative">
          <img
            src={ABOUT.image}
            width={1344}
            height={756}
            alt="Cabinet de tratament luminos, cu fotoliu stomatologic alb"
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full rounded-[2.5rem] object-cover"
          />
          <div className="absolute -bottom-6 -left-4 hidden rounded-full bg-lime px-6 py-3 text-sm font-semibold text-ink shadow-[0_14px_30px_-14px_rgba(18,50,74,0.45)] sm:block">
            Sterilizare și protocoale certificate
          </div>
        </Reveal>
      </div>
    </section>
  );
}
