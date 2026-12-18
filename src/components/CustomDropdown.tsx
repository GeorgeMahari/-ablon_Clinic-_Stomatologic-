import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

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
  displayField?: 'title' | 'name' | 'value'; // câmpul din obiect de afișat
}

export const CustomDropdown: React.FC<CustomDropdownProps> = ({
  label,
  options,
  value,
  onChange,
  placeholder = 'Selectează',
  required = false,
  displayField = 'title',
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const getDisplayValue = (option: Option): string => {
    if (displayField === 'title' && 'title' in option) return option.title || '';
    if (displayField === 'name' && 'name' in option) return option.name || '';
    if (displayField === 'value' && 'value' in option) return option.value || '';
    return String(option[displayField as keyof Option] || '');
  };

  const selectedOption = options.find(opt => 
    getDisplayValue(opt) === value
  );

  return (
    <div className="relative">
      <label className="block text-sm font-bold text-slate-700 uppercase tracking-wider mb-2">
        {label} {required && <span className="text-primary">*</span>}
      </label>
      
      <button
        type="button"
        className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-left flex justify-between items-center"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className={value ? 'text-slate-900' : 'text-slate-500'}>
          {value || placeholder}
        </span>
        <ChevronDown className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} size={20} />
      </button>
      
      {isOpen && (
        <>
          {/* Overlay pentru a închide când dai click afară */}
          <div 
            className="fixed inset-0 z-10" 
            onClick={() => setIsOpen(false)}
          />
          
          <div className="absolute z-20 w-full mt-1 bg-white border border-slate-200 rounded-2xl shadow-lg max-h-60 overflow-y-auto">
            {options.map((option, index) => {
              const displayValue = getDisplayValue(option);
              return (
                <div
                  key={option.id}
                  className={`px-6 py-3 hover:bg-slate-100 cursor-pointer transition-colors
                    ${index === 0 ? 'rounded-t-2xl' : ''} 
                    ${index === options.length - 1 ? 'rounded-b-2xl' : ''}
                    ${value === displayValue ? 'bg-primary/10 text-primary font-medium' : ''}
                  `}
                  onClick={() => {
                    onChange(displayValue);
                    setIsOpen(false);
                  }}
                >
                  {displayValue}
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};