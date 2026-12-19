import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { SITE } from '../constants';
import { LogoMark } from './ui/LogoMark';

interface HeaderProps {
  onNavigate: (page: string) => void;
}

export const NAV_ITEMS = [
  { name: 'Despre noi', id: 'about' },
  { name: 'Servicii', id: 'services' },
  { name: 'Rezultate', id: 'results' },
  { name: 'Prețuri', id: 'pricing' },
  { name: 'Echipa', id: 'team' },
  { name: 'Recenzii', id: 'testimonials' },
  { name: 'Blog', id: 'blog' },
];

export function Header({ onNavigate }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  // solid background once the page scrolls past the hero's top edge
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        setSolid(window.scrollY > 40);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Esc closes the mobile menu and returns focus to its button
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    onNavigate(id);
  };

  const dark = solid || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        dark ? 'bg-white/85 shadow-[0_8px_30px_-20px_rgba(18,50,74,0.5)] backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <button
          type="button"
          onClick={() => go('home')}
          className={`flex shrink-0 items-center gap-2.5 transition-colors ${dark ? 'text-ink' : 'text-white'}`}
          aria-label={`${SITE.clinicName} — acasă`}
        >
          <LogoMark className={`size-8 ${dark ? 'text-deep' : 'text-lime'}`} />
          <span className="text-xl font-semibold tracking-tight">{SITE.clinicName}</span>
        </button>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigare principală">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              data-nav={item.id}
              onClick={() => go(item.id)}
              className={`nav-link text-[0.95rem] font-medium transition-colors ${dark ? 'text-ink/70 hover:text-ink' : 'text-white hover:opacity-80 [text-shadow:0_1px_2px_rgba(18,50,74,0.2)]'}`}
            >
              {item.name}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            data-nav-contact
            onClick={() => go('booking')}
            className={`pill-cta hidden !py-1.5 !pl-5 text-[0.95rem] sm:inline-flex ${dark ? '!bg-deep !text-white' : ''}`}
          >
            Contact
            <span className="pill-cta__icon !size-8">
              <ArrowUpRight size={16} strokeWidth={2.25} />
            </span>
          </button>
          <button
            ref={toggle}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Închide meniul' : 'Deschide meniul'}
            className={`grid size-11 place-items-center rounded-full transition-colors lg:hidden ${dark ? 'text-ink hover:bg-mist' : 'text-white hover:bg-white/15'}`}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Navigare mobil"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.16 } }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-ink/5 bg-white/95 px-5 pb-6 pt-2 backdrop-blur-md lg:hidden"
          >
            <ul className="mx-auto max-w-7xl">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => go(item.id)}
                    className="block w-full rounded-xl px-3 py-3.5 text-left text-lg font-medium text-ink hover:bg-mist"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
            <button type="button" onClick={() => go('booking')} className="pill-cta mx-auto mt-4 w-full max-w-7xl justify-between !bg-ink !text-white">
              Programează o consultație
              <span className="pill-cta__icon">
                <ArrowUpRight size={18} strokeWidth={2.25} />
              </span>
            </button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
