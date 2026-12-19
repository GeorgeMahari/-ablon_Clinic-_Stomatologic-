import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, Check, Phone, Plus } from 'lucide-react';
import { SERVICES, SITE } from '../constants';
import { Service } from '../types';

interface ServiceDetailTemplateProps {
  service: Service;
  onBack: () => void;
  onBook: () => void;
  onSelect: (id: string) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function ServiceDetailTemplate({ service, onBack, onBook, onSelect }: ServiceDetailTemplateProps) {
  const others = SERVICES.filter((s) => s.id !== service.id);

  return (
    <article className="bg-white">
      <header className="bg-hero pb-40 pt-32 lg:pb-56 lg:pt-40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <button type="button" onClick={onBack} className="link-soft inline-flex items-center gap-2">
            <ArrowLeft size={18} />
            Înapoi la servicii
          </button>
          <motion.h1
            key={service.id}
            className="hero-title mt-8 text-white"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            {service.title}
          </motion.h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--text-soft)]">{service.description}</p>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-16 px-5 pb-24 sm:px-8 lg:grid-cols-[1fr_22rem]">
        <div>
          <img
            key={service.image}
            src={service.image}
            width={1152}
            height={864}
            alt=""
            decoding="async"
            className="-mt-28 aspect-[16/10] w-full rounded-[2.5rem] object-cover shadow-[0_30px_60px_-30px_rgba(18,50,74,0.45)] lg:-mt-40"
          />

          <h2 className="mt-16 text-3xl font-light tracking-tight text-ink">Despre acest tratament</h2>
          <p className="mt-5 max-w-[68ch] text-lg leading-relaxed text-ink/70">{service.longDescription ?? service.description}</p>

          {service.benefits && (
            <ul className="mt-12 grid gap-4 sm:grid-cols-2">
              {service.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 rounded-2xl bg-mist px-5 py-4 text-ink">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-deep text-white">
                    <Check size={14} strokeWidth={3} />
                  </span>
                  <span className="font-medium">{b}</span>
                </li>
              ))}
            </ul>
          )}

          {service.faqs && (
            <section className="mt-16">
              <h2 className="text-3xl font-light tracking-tight text-ink">Întrebări frecvente</h2>
              <div className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
                {service.faqs.map((faq) => (
                  <details key={faq.question} className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium text-ink">
                      {faq.question}
                      <Plus size={20} className="shrink-0 text-deep transition-transform duration-300 group-open:rotate-45" />
                    </summary>
                    <p className="max-w-[68ch] pb-6 leading-relaxed text-ink/70">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="lg:sticky lg:top-28 lg:-mt-40 lg:self-start">
          <div className="rounded-[2rem] bg-ink p-8 text-white">
            <p className="text-2xl font-light leading-snug tracking-tight">Programează o consultație și află ce ți se potrivește.</p>
            <button type="button" onClick={onBook} className="pill-cta mt-8 w-full justify-between">
              Programează-te
              <span className="pill-cta__icon">
                <ArrowUpRight size={18} strokeWidth={2.25} />
              </span>
            </button>
            <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="mt-6 flex items-center gap-3 text-white/80 hover:text-white">
              <Phone size={18} />
              {SITE.phone}
            </a>
          </div>

          <nav className="mt-8" aria-label="Alte servicii">
            <h2 className="text-sm font-semibold text-ink/55">Alte servicii</h2>
            <ul className="mt-3">
              {others.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    data-other-service
                    onClick={() => onSelect(s.id)}
                    className="flex w-full items-center justify-between border-b border-ink/10 py-3 text-left text-ink transition-colors hover:text-deep"
                  >
                    {s.title}
                    <ArrowUpRight size={16} />
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>
    </article>
  );
}
