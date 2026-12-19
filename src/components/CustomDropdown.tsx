import { KeyboardEvent, useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

interface Option {
  id: string | number;
  title?: string;
  name?: string;
  value?: string;
}

interface CustomDropdownProps {
  label: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  invalid?: boolean;
  displayField?: 'title' | 'name' | 'value';
}

/** Select-only combobox (WAI-ARIA APG pattern): arrows, Home/End, Enter/Space, Escape, Tab. */
export function CustomDropdown({
  label,
  options,
  value,
  onChange,
  placeholder = 'Selectează',
  required = false,
  invalid = false,
  displayField = 'title',
}: CustomDropdownProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  const text = (o: Option) => String(o[displayField] ?? '');
  const selectedIndex = options.findIndex((o) => text(o) === value);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open]);

  useEffect(() => {
    if (open) document.getElementById(`${id}-opt-${active}`)?.scrollIntoView({ block: 'nearest' });
  }, [open, active, id]);

  const openAt = (i: number) => {
    setActive(Math.max(0, Math.min(options.length - 1, i)));
    setOpen(true);
  };
  const choose = (i: number) => {
    onChange(text(options[i]));
    setOpen(false);
    trigger.current?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = options.length - 1;
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
        e.preventDefault();
        openAt(e.key === 'ArrowUp' ? (selectedIndex < 0 ? last : selectedIndex) : Math.max(selectedIndex, 0));
      }
      return;
    }
    switch (e.key) {
      case 'ArrowDown': e.preventDefault(); setActive((a) => Math.min(last, a + 1)); break;
      case 'ArrowUp': e.preventDefault(); setActive((a) => Math.max(0, a - 1)); break;
      case 'Home': e.preventDefault(); setActive(0); break;
      case 'End': e.preventDefault(); setActive(last); break;
      case 'Enter':
      case ' ': e.preventDefault(); choose(active); break;
      case 'Escape': e.preventDefault(); setOpen(false); break;
      case 'Tab': setOpen(false); break;
    }
  };

  return (
    <div ref={root} className="relative">
      <span id={`${id}-label`} className="field-label">
        {label} {required && <span className="text-deep" aria-hidden="true">*</span>}
      </span>
      <button
        ref={trigger}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-labelledby={`${id}-label ${id}-value`}
        aria-activedescendant={open ? `${id}-opt-${active}` : undefined}
        aria-required={required}
        aria-invalid={invalid || undefined}
        onClick={() => (open ? setOpen(false) : openAt(Math.max(selectedIndex, 0)))}
        onKeyDown={onKeyDown}
        className={`field flex items-center justify-between text-left ${invalid ? 'field--invalid' : ''}`}
      >
        <span id={`${id}-value`} className={value ? 'text-ink' : 'text-ink/45'}>
          {value || placeholder}
        </span>
        <ChevronDown size={20} className={`shrink-0 text-ink/50 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <ul
          id={`${id}-list`}
          role="listbox"
          aria-labelledby={`${id}-label`}
          className="absolute z-30 mt-2 max-h-64 w-full overflow-y-auto rounded-2xl bg-white p-1.5 shadow-[0_24px_48px_-20px_rgba(18,50,74,0.35)] ring-1 ring-ink/10"
        >
          {options.map((o, i) => {
            const selected = i === selectedIndex;
            return (
              <li
                key={o.id}
                id={`${id}-opt-${i}`}
                role="option"
                aria-selected={selected}
                onPointerDown={(e) => e.preventDefault()}
                onPointerEnter={() => setActive(i)}
                onClick={() => choose(i)}
                className={`flex cursor-pointer items-center justify-between rounded-xl px-4 py-2.5 ${
                  i === active ? 'bg-mist' : ''
                } ${selected ? 'font-semibold text-deep' : 'text-ink'}`}
              >
                {text(o)}
                {selected && <Check size={16} />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
