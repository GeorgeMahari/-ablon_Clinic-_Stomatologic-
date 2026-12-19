import { useMemo, useState } from 'react';
import { Bell, Calendar, LayoutDashboard, Plus, Search, Settings, Users } from 'lucide-react';
import { SERVICES, SITE, TEAM } from '../constants';
import { LogoMark } from './ui/LogoMark';

type Status = 'Confirmat' | 'În așteptare' | 'Anulat';

// DEMO — date fictive pentru prezentare; conectați aici sistemul de programări al clinicii.
const PATIENTS = ['Andreea Vasile', 'Cristian Moldovan', 'Simona Tudor', 'Bogdan Pavel', 'Larisa Neagu', 'Victor Ilie', 'Diana Rusu'];
const STATUSES: Status[] = ['Confirmat', 'În așteptare', 'Confirmat', 'Anulat', 'Confirmat', 'În așteptare', 'Confirmat'];
const APPOINTMENTS = PATIENTS.map((patient, i) => ({
  id: i,
  patient,
  service: SERVICES[i % SERVICES.length].title,
  doctor: TEAM[i % TEAM.length].name,
  when: `${12 + i} ian., ${['09:00', '10:30', '12:00', '14:30', '16:00'][i % 5]}`,
  status: STATUSES[i],
}));

const STATUS_STYLE: Record<Status, string> = {
  Confirmat: 'bg-lime/50 text-ink',
  'În așteptare': 'bg-sky/25 text-deep',
  Anulat: 'bg-rose-100 text-rose-700',
};

const NAV = [
  { Icon: LayoutDashboard, label: 'Dashboard', active: true },
  { Icon: Calendar, label: 'Programări' },
  { Icon: Users, label: 'Pacienți' },
  { Icon: Bell, label: 'Notificări' },
  { Icon: Settings, label: 'Setări' },
];

interface AdminDashboardProps {
  onNewBooking: () => void;
}

export function AdminDashboard({ onNewBooking }: AdminDashboardProps) {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<Status | 'Toate'>('Toate');

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return APPOINTMENTS.filter(
      (a) => (status === 'Toate' || a.status === status) && (!q || [a.patient, a.service, a.doctor].some((f) => f.toLowerCase().includes(q))),
    );
  }, [query, status]);

  const stats = [
    { label: 'Programări luna aceasta', value: '124' },
    { label: 'Pacienți noi', value: '32' },
    { label: 'Anulări', value: '8' },
    { label: 'Grad de ocupare', value: '86%' },
  ];

  return (
    <div className="flex min-h-screen bg-mist">
      <aside className="hidden w-64 shrink-0 flex-col bg-ink text-white md:flex">
        <div className="flex items-center gap-2.5 p-7">
          <LogoMark className="size-7 text-lime" />
          <span className="font-semibold tracking-tight">{SITE.clinicName}</span>
        </div>
        <nav className="space-y-1 px-4" aria-label="Admin">
          {NAV.map(({ Icon, label, active }) => (
            <button
              key={label}
              type="button"
              onClick={active ? () => window.scrollTo({ top: 0, behavior: 'smooth' }) : undefined}
              aria-current={active ? 'page' : undefined}
              aria-disabled={!active || undefined}
              title={active ? undefined : 'Disponibil în versiunea completă'}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left ${
                active ? 'bg-white/10 font-semibold text-white' : 'cursor-not-allowed text-white/45'
              }`}
            >
              <Icon size={19} className={active ? 'text-lime' : ''} />
              {label}
            </button>
          ))}
        </nav>
        <p className="mt-auto border-t border-white/10 p-7 text-xs leading-relaxed text-white/45">Panou demonstrativ, cu date fictive.</p>
      </aside>

      <main className="flex min-w-0 flex-1 flex-col">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/5 bg-white px-6 py-4 lg:px-10">
          <label className="relative block w-full max-w-sm">
            <span className="sr-only">Caută</span>
            <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/40" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Caută pacient, serviciu sau medic"
              className="field py-2.5 pl-11"
            />
          </label>
          <button type="button" onClick={onNewBooking} className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white hover:bg-deep">
            <Plus size={17} />
            Programare nouă
          </button>
        </header>

        <div className="p-6 lg:p-10">
          <h1 className="text-3xl font-light tracking-tight text-ink">Programări</h1>

          <dl className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl bg-white p-6">
                <dt className="text-sm text-ink/55">{s.label}</dt>
                <dd className="mt-2 text-4xl font-light tracking-tight text-ink tabular-nums">{s.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filtrează după status">
            {(['Toate', 'Confirmat', 'În așteptare', 'Anulat'] as const).map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={status === s}
                onClick={() => setStatus(s)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${status === s ? 'bg-ink text-white' : 'bg-white text-ink/70 hover:text-ink'}`}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="mt-4 overflow-x-auto rounded-2xl bg-white">
            <table className="w-full min-w-[44rem] text-left">
              <thead>
                <tr className="border-b border-ink/5 text-sm text-ink/55">
                  <th className="px-6 py-4 font-medium">Pacient</th>
                  <th className="px-6 py-4 font-medium">Serviciu</th>
                  <th className="px-6 py-4 font-medium">Medic</th>
                  <th className="px-6 py-4 font-medium">Dată și oră</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/5">
                {rows.map((a) => (
                  <tr key={a.id} className="hover:bg-mist/50">
                    <td className="px-6 py-4 font-semibold text-ink">{a.patient}</td>
                    <td className="px-6 py-4 text-ink/70">{a.service}</td>
                    <td className="px-6 py-4 text-ink/70">{a.doctor}</td>
                    <td className="px-6 py-4 text-ink/70 tabular-nums">{a.when}</td>
                    <td className="px-6 py-4">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${STATUS_STYLE[a.status]}`}>{a.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {rows.length === 0 && <p className="px-6 py-10 text-center text-ink/55">Nicio programare nu corespunde căutării.</p>}
          </div>
        </div>
      </main>
    </div>
  );
}
