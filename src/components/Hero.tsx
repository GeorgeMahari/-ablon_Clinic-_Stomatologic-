import React from 'react';
import { motion } from 'motion/react';
import { Calendar, ArrowRight, Phone } from 'lucide-react';

interface HeroProps {
  onCtaClick: () => void;
  onServicesClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onCtaClick, onServicesClick }) => {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-150 h-150 bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-100 h-100 bg-primary/10 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-bold mb-6">
              <span className="mr-2">✨</span>
              Schiță Stomatologie Web
            </div>
            <h1 className="text-5xl lg:text-7xl font-serif font-bold text-slate-900 leading-tight mb-6">
              Titlu principal clinică
            </h1>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-xl">
              Descriere scurtă clinică - un text convingător care explică viziunea și calitatea serviciilor oferite pacienților noștri.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={onCtaClick}
                className="inline-flex items-center justify-center px-8 py-4 bg-primary text-white rounded-full font-bold text-lg hover:bg-primary-dark transition-all shadow-xl shadow-primary/25 group"
              >
                <Calendar className="mr-2" size={20} />
                Programează consultație
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </button>
              <button
                onClick={onServicesClick}
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-full font-bold text-lg hover:bg-slate-50 transition-all">
                Vezi serviciile noastre
              </button>
            </div>
            
            <div className="mt-12 flex items-center space-x-8">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[8px] text-slate-400">
                    Poza
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <p className="font-bold text-slate-900">500+ Pacienți mulțumiți</p>
                <p className="text-slate-500">Recenzii de 5 stele</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-16 lg:mt-0 relative"
          >
            <div className="aspect-4/3 rounded-3xl placeholder-box text-2xl shadow-2xl">
              Imagine clinică
            </div>
            
            {/* Floating Info Card */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-2xl border border-slate-100 max-w-60">
              <div className="flex items-center mb-3">
                <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mr-3">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Urgențe</p>
                  <p className="font-bold text-slate-900">Telefon clinică</p>
                </div>
              </div>
              <p className="text-sm text-slate-600">Suntem aici pentru tine 24/7 în caz de urgențe stomatologice.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
