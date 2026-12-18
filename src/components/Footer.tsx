import React from 'react';
import { Facebook, Instagram, Youtube, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="flex items-center mb-6">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl mr-2">
                L
              </div>
              <span className="text-xl font-serif font-bold tracking-tight">Logo Clinică</span>
            </div>
            <p className="text-slate-400 leading-relaxed mb-8">
              Descriere scurtă clinică - viziunea noastră despre sănătatea orală și angajamentul față de pacienți.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Instagram, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Link-uri Rapide</h4>
            <ul className="space-y-4 text-slate-400">
              {['Acasă', 'Despre noi', 'Servicii', 'Echipa', 'Blog'].map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-white transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Servicii</h4>
            <ul className="space-y-4 text-slate-400">
              {['Implantologie', 'Ortodonție', 'Estetică Dentară', 'Chirurgie Orală', 'Pedodonție'].map((service) => (
                <li key={service}>
                  <a href="#" className="hover:text-white transition-colors">{service}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Contact</h4>
            <ul className="space-y-4 text-slate-400">
              <li className="flex items-start">
                <span className="font-bold text-white mr-2">A:</span> Adresă clinică
              </li>
              <li className="flex items-start">
                <span className="font-bold text-white mr-2">T:</span> Telefon clinică
              </li>
              <li className="flex items-start">
                <span className="font-bold text-white mr-2">E:</span> Email clinică
              </li>
              <li className="flex items-start">
                <span className="font-bold text-white mr-2">P:</span> Program clinică
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>© 2026 Schiță Stomatologie Web. Toate drepturile rezervate.</p>
          <div className="mt-4 md:mt-0 flex items-center space-x-6">
            <a href="#" className="hover:text-white transition-colors">Politica de Confidențialitate</a>
            <a href="#" className="hover:text-white transition-colors">Termeni și Condiții</a>
            <button 
              onClick={scrollToTop}
              className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center shadow-lg hover:bg-primary-dark transition-all"
            >
              <ArrowUp size={20} />
            </button>
          </div>
        </div>
        
        <div className="mt-8 text-center text-xs text-slate-600">
          Dezvoltator Site Web si automatizari ”Mahari George” 2026
        </div>
      </div>
    </footer>
  );
};
