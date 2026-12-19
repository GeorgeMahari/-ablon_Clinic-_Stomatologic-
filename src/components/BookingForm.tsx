import { FormEvent, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { SERVICES, SITE, TEAM } from '../constants';
import { CustomDropdown } from './CustomDropdown';
import { Reveal } from './ui/Reveal';

const EMPTY = { name: '', phone: '', email: '', service: '', doctor: '', message: '' };

export function BookingForm() {
  const [form, setForm] = useState(EMPTY);
  const [tried, setTried] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const set = (k: keyof typeof EMPTY) => (v: string) => setForm((f) => ({ ...f, [k]: v }));
  const missing = !form.service || !form.doctor;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (missing) return;
    // DEMO — conectați aici trimiterea reală (email, CRM sau API-ul clinicii).
    setSentTo(form.name.split(' ')[0] || form.name);
    setForm(EMPTY);
    setTried(false);
  };

  const contacts = [
    { Icon: Phone, label: 'Telefon', value: SITE.phone, href: `tel:${SITE.phone.replace(/\s/g, '')}` },
    { Icon: Mail, label: 'Email', value: SITE.email, href: `mailto:${SITE.email}` },
    { Icon: MapPin, label: 'Adresă', value: SITE.address },
    { Icon: Clock, label: 'Program', value: SITE.hours },
  ];

  return (
    <section id="booking" className="bg-mist py-24 lg:py-36">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <Reveal>
          <h2 className="section-title text-ink">Programează o consultație</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ink/65">
            Lasă-ne datele tale și te sunăm în aceeași zi lucrătoare ca să stabilim ora potrivită.
          </p>
          <dl className="mt-12 space-y-6">
            {contacts.map(({ Icon, label, value, href }) => (
              <div key={label} className="flex items-start gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-deep">
                  <Icon size={19} />
                </span>
                <div>
                  <dt className="text-sm text-ink/55">{label}</dt>
                  <dd className="mt-0.5 text-lg font-medium text-ink">
                    {href ? <a href={href} className="hover:text-deep">{value}</a> : value}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="rounded-[2.5rem] bg-white p-7 shadow-[0_40px_80px_-50px_rgba(18,50,74,0.45)] sm:p-10">
            <AnimatePresence>
              {sentTo && (
                <motion.div
                  role="status"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mb-8 flex items-start gap-3 rounded-2xl bg-lime/40 p-5 text-ink"
                >
                  <CheckCircle2 className="mt-0.5 shrink-0 text-deep" size={22} />
                  <p>
                    <strong className="font-semibold">Mulțumim, {sentTo}!</strong> Am primit cererea ta și te contactăm curând pentru confirmare.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} noValidate={false} className="grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="field-label">Nume complet</span>
                  <input className="field" type="text" required autoComplete="name" placeholder="Nume Prenume" value={form.name} onChange={(e) => set('name')(e.target.value)} />
                </label>
                <label className="block">
                  <span className="field-label">Telefon</span>
                  <input className="field" type="tel" required autoComplete="tel" placeholder="07xx xxx xxx" value={form.phone} onChange={(e) => set('phone')(e.target.value)} />
                </label>
              </div>
              <label className="block">
                <span className="field-label">Email</span>
                <input className="field" type="email" required autoComplete="email" placeholder="email@exemplu.ro" value={form.email} onChange={(e) => set('email')(e.target.value)} />
              </label>

              <div className="grid gap-5 sm:grid-cols-2">
                <CustomDropdown label="Serviciu" options={SERVICES} value={form.service} onChange={set('service')} placeholder="Selectează serviciul" required invalid={tried && !form.service} displayField="title" />
                <CustomDropdown label="Medic" options={TEAM} value={form.doctor} onChange={set('doctor')} placeholder="Selectează medicul" required invalid={tried && !form.doctor} displayField="name" />
              </div>
              {tried && missing && (
                <p role="alert" className="-mt-2 text-sm font-medium text-rose-700">
                  Selectează serviciul și medicul.
                </p>
              )}

              <label className="block">
                <span className="field-label">
                  Mesaj <span className="font-normal text-ink/45">(opțional)</span>
                </span>
                <textarea className="field resize-none" rows={4} placeholder="Cum te putem ajuta?" value={form.message} onChange={(e) => set('message')(e.target.value)} />
              </label>

              <button type="submit" className="pill-cta mt-2 justify-between bg-ink text-white sm:justify-self-start">
                Trimite cererea
                <span className="pill-cta__icon">
                  <ArrowUpRight size={18} strokeWidth={2.25} />
                </span>
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
