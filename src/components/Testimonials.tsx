import { Fragment } from 'react';
import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../constants';
import { Reveal } from './ui/Reveal';

function Stars({ className = '' }: { className?: string }) {
  return (
    <span className={`flex gap-1 ${className}`} aria-label="5 din 5 stele">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} size={16} className="fill-lime text-lime" />
      ))}
    </span>
  );
}

export function Testimonials() {
  const [first, ...rest] = TESTIMONIALS;
  return (
    <section id="testimonials" className="bg-ink py-24 text-white lg:py-36">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
        <Reveal>
          <figure>
            <Stars />
            <blockquote className="mt-8 text-[clamp(1.75rem,3.2vw,2.75rem)] font-light leading-[1.2] tracking-tight">
              „{first.text}”
            </blockquote>
            <figcaption className="mt-10 flex items-center gap-4">
              <img src={first.avatar} width={240} height={240} alt="" loading="lazy" className="size-14 rounded-full object-cover" />
              <span>
                <span className="block font-semibold">{first.author}</span>
                <span className="block text-sm text-white/60">{first.treatment}</span>
              </span>
            </figcaption>
          </figure>
        </Reveal>

        <div className="flex flex-col gap-6 lg:pt-4">
          {rest.map((t, i) => (
            <Fragment key={t.id}>
              <Reveal delay={0.08 * (i + 1)}>
                <figure className="rounded-[2rem] bg-white/[0.06] p-7">
                  <Stars />
                  <blockquote className="mt-5 text-lg leading-relaxed text-white/85">„{t.text}”</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <img src={t.avatar} width={240} height={240} alt="" loading="lazy" className="size-11 rounded-full object-cover" />
                    <span>
                      <span className="block font-semibold">{t.author}</span>
                      <span className="block text-sm text-white/60">{t.treatment}</span>
                    </span>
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
