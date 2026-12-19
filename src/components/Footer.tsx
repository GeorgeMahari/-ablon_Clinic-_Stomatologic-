import { ArrowUp, Facebook, Instagram, Mail, MapPin, Phone, Clock, Youtube } from 'lucide-react';
import { SERVICES, SITE } from '../constants';
import { LogoMark } from './ui/LogoMark';

interface FooterProps {
  onNavigate: (id: string) => void;
  onServiceClick: (id: string) => void;
}

const LINKS: [string, string][] = [
  ['home', 'Acasă'],
  ['about', 'Despre noi'],
  ['services', 'Servicii'],
  ['pricing', 'Prețuri'],
  ['team', 'Echipa'],
  ['blog', 'Blog'],
];

const SOCIALS = [
  { key: 'facebook', label: 'Facebook', Icon: Facebook },
  { key: 'instagram', label: 'Instagram', Icon: Instagram },
  { key: 'youtube', label: 'YouTube', Icon: Youtube },
] as const;

export function Footer({ onNavigate, onServiceClick }: FooterProps) {
  const linkCls = 'text-white/65 transition-colors hover:text-white';
  return (
    <footer className="bg-ink pb-10 pt-20 text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <LogoMark className="size-8 text-lime" />
              <span className="text-xl font-semibold tracking-tight">{SITE.clinicName}</span>
            </div>
            <p className="mt-5 max-w-xs leading-relaxed text-white/65">{SITE.lead}</p>
            <div className="mt-7 flex gap-3">
              {SOCIALS.map(({ key, label, Icon }) => (
                <a
                  key={key}
                  href={SITE.socials[key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-10 place-items-center rounded-full bg-white/[0.07] transition-colors hover:bg-lime hover:text-ink"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Navigare subsol">
            <h2 className="text-sm font-semibold text-white">Navigare</h2>
            <ul className="mt-5 space-y-3">
              {LINKS.map(([id, label]) => (
                <li key={id}>
                  <button type="button" onClick={() => onNavigate(id)} className={linkCls}>
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Servicii">
            <h2 className="text-sm font-semibold text-white">Servicii</h2>
            <ul className="mt-5 space-y-3">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <button type="button" onClick={() => onServiceClick(s.id)} className={`${linkCls} text-left`}>
                    {s.title}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold text-white">Contact</h2>
            <ul className="mt-5 space-y-4 text-white/65">
              <li className="flex gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-lime" />
                {SITE.address}
              </li>
              <li className="flex gap-3">
                <Phone size={18} className="mt-0.5 shrink-0 text-lime" />
                <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="hover:text-white">{SITE.phone}</a>
              </li>
              <li className="flex gap-3">
                <Mail size={18} className="mt-0.5 shrink-0 text-lime" />
                <a href={`mailto:${SITE.email}`} className="hover:text-white">{SITE.email}</a>
              </li>
              <li className="flex gap-3">
                <Clock size={18} className="mt-0.5 shrink-0 text-lime" />
                {SITE.hours}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-8 text-sm text-white/50 md:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE.clinicName}. Toate drepturile rezervate.
          </p>
          <div className="flex items-center gap-6">
            {SITE.legal?.privacy && (
              <a href={SITE.legal.privacy} className="hover:text-white">
                Politica de confidențialitate
              </a>
            )}
            {SITE.legal?.terms && (
              <a href={SITE.legal.terms} className="hover:text-white">
                Termeni și condiții
              </a>
            )}
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Înapoi sus"
              className="grid size-10 place-items-center rounded-full bg-lime text-ink transition-transform hover:-translate-y-0.5"
            >
              <ArrowUp size={18} />
            </button>
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-white/40">Dezvoltator Site Web si automatizari ”Mahari George” 2026</p>
      </div>
    </footer>
  );
}
