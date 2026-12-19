import { Fragment } from 'react';
import { BLOG_POSTS } from '../constants';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

export function Blog() {
  const [lead, ...rest] = BLOG_POSTS;
  return (
    <section id="blog" className="bg-white py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading title="Sfaturi de la medicii noștri" lead="Răspunsuri scurte și sincere la întrebările pe care ni le pun cel mai des pacienții." />

        <div className="mt-16 grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <Reveal>
            <article>
              <img src={lead.image} width={1200} height={750} alt="" loading="lazy" decoding="async" className="aspect-[16/10] w-full rounded-[2rem] object-cover" />
              <p className="mt-6 text-sm text-ink/55">
                <span className="font-semibold text-deep">{lead.category}</span> · <time>{lead.date}</time>
              </p>
              <h3 className="mt-3 text-3xl font-light leading-tight tracking-tight text-ink">{lead.title}</h3>
              <p className="mt-3 max-w-xl text-lg leading-relaxed text-ink/65">{lead.excerpt}</p>
            </article>
          </Reveal>

          <ul className="flex flex-col divide-y divide-ink/10">
            {rest.map((post, i) => (
              <Fragment key={post.id}>
                <li className="py-6 first:pt-0">
                  <Reveal delay={0.06 * (i + 1)}>
                    <article className="grid grid-cols-[8.5rem_1fr] items-center gap-5 sm:grid-cols-[11rem_1fr]">
                      <img src={post.image} width={1200} height={750} alt="" loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-2xl object-cover" />
                      <div>
                        <p className="text-sm text-ink/55">
                          <span className="font-semibold text-deep">{post.category}</span> · <time>{post.date}</time>
                        </p>
                        <h3 className="mt-2 text-lg font-medium leading-snug tracking-tight text-ink">{post.title}</h3>
                      </div>
                    </article>
                  </Reveal>
                </li>
              </Fragment>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
