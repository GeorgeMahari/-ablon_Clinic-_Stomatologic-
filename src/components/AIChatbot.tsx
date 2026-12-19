import { FormEvent, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp, MessageCircle, X } from 'lucide-react';
import { PRICING, SERVICES, SITE } from '../constants';
import { LogoMark } from './ui/LogoMark';

type Msg = { from: 'bot' | 'me'; text: string };

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

/**
 * Rule-based assistant: it answers only from the clinic's own data (constants.ts),
 * so it never invents prices or promises. Swap `reply` for a real API if the clinic has one.
 */
function reply(question: string): string {
  const q = norm(question);
  const price = PRICING.find((p) => q.includes(p.id) || q.includes(norm(p.title).split(' ')[0]));
  if (/(pret|cost|cat costa|tarif)/.test(q)) {
    if (price) return `${price.title}: ${price.price}${price.unit ? ' ' + price.unit : ''}. Costul final îl primești în scris după consultație.`;
    return `Găsești prețurile orientative în secțiunea Prețuri. De exemplu: ${PRICING.slice(0, 2).map((p) => `${p.title.toLowerCase()} ${p.price}`).join(', ')}.`;
  }
  if (/(program|ora|deschis|orar)/.test(q)) return `Programul nostru: ${SITE.hours}.`;
  if (/(adresa|unde|locatie|parcare)/.test(q)) return `Ne găsești la ${SITE.address}.`;
  if (/(telefon|suna|numar|contact|email)/.test(q)) return `Ne poți suna la ${SITE.phone} sau scrie la ${SITE.email}.`;
  const service = SERVICES.find((s) => q.includes(norm(s.title).slice(0, 6)));
  if (service) return `${service.title}: ${service.description} Dacă vrei, completează formularul de programare și te sunăm noi.`;
  if (/(programa|consultatie|rezerv)/.test(q)) return 'Completează formularul de programare de mai jos și te sunăm în aceeași zi lucrătoare pentru confirmare.';
  return `Nu am un răspuns sigur la asta. Un coleg te poate ajuta la ${SITE.phone} sau prin formularul de programare.`;
}

const SUGGESTIONS = ['Cât costă un implant?', 'Care e programul?', 'Unde vă aflați?'];

export function AIChatbot() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [typing, setTyping] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: 'bot', text: `Bună! Sunt asistentul virtual ${SITE.clinicName}. Te pot ajuta cu prețuri, program și programări.` },
  ]);
  const list = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: 'smooth' });
  }, [msgs, typing]);
  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  const ask = (q: string) => {
    const question = q.trim();
    if (!question || typing) return;
    setMsgs((m) => [...m, { from: 'me', text: question }]);
    setText('');
    setTyping(true);
    window.setTimeout(() => {
      setMsgs((m) => [...m, { from: 'bot', text: reply(question) }]);
      setTyping(false);
    }, 650);
  };
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    ask(text);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end sm:bottom-8 sm:right-8">
      <AnimatePresence>
        {open && (
          <motion.div
            data-chat
            role="dialog"
            aria-label="Asistent virtual"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
            className="mb-4 flex h-[min(32rem,calc(100svh-8rem))] w-[min(23rem,calc(100vw-2.5rem))] origin-bottom-right flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-[0_40px_80px_-30px_rgba(18,50,74,0.5)] ring-1 ring-ink/5"
          >
            <div className="flex items-center justify-between bg-ink px-5 py-4 text-white">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-white/10">
                  <LogoMark className="size-5 text-lime" />
                </span>
                <div>
                  <p className="font-semibold leading-tight">Asistent virtual</p>
                  <p className="text-xs text-white/60">Răspunde din informațiile clinicii</p>
                </div>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Închide asistentul" className="grid size-9 place-items-center rounded-full hover:bg-white/10">
                <X size={18} />
              </button>
            </div>

            <div ref={list} className="flex-1 space-y-3 overflow-y-auto bg-mist/60 p-5" aria-live="polite">
              {msgs.map((m, i) => (
                <p
                  key={i}
                  data-msg
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-[0.95rem] leading-relaxed ${
                    m.from === 'me' ? 'ml-auto rounded-br-md bg-deep text-white' : 'rounded-bl-md bg-white text-ink'
                  }`}
                >
                  {m.text}
                </p>
              ))}
              {typing && (
                <p className="flex w-16 justify-center gap-1 rounded-2xl rounded-bl-md bg-white px-4 py-4" aria-label="Asistentul scrie">
                  {[0, 1, 2].map((d) => (
                    <span key={d} className="size-1.5 animate-bounce rounded-full bg-ink/40" style={{ animationDelay: `${d * 120}ms` }} />
                  ))}
                </p>
              )}
              {msgs.length === 1 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {SUGGESTIONS.map((s) => (
                    <button key={s} type="button" onClick={() => ask(s)} className="rounded-full bg-white px-3.5 py-2 text-sm font-medium text-deep ring-1 ring-deep/20 hover:bg-lime hover:text-ink hover:ring-transparent">
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-ink/5 bg-white p-3">
              <input
                ref={input}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Scrie o întrebare…"
                aria-label="Mesaj"
                className="min-w-0 flex-1 rounded-full bg-mist px-4 py-3 text-[0.95rem] text-ink placeholder:text-ink/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-deep/30"
              />
              <button type="submit" aria-label="Trimite" disabled={!text.trim() || typing} className="grid size-11 shrink-0 place-items-center rounded-full bg-lime text-ink transition-opacity disabled:opacity-40">
                <ArrowUp size={18} strokeWidth={2.4} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        data-chat-toggle
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? 'Închide asistentul' : 'Deschide asistentul virtual'}
        className="grid size-14 place-items-center rounded-full bg-ink text-white shadow-[0_18px_40px_-14px_rgba(18,50,74,0.6)] transition-transform duration-200 hover:-translate-y-0.5 active:scale-95"
      >
        {open ? <X size={24} /> : <MessageCircle size={24} />}
      </button>
    </div>
  );
}
