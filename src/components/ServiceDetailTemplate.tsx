import React from 'react';
import { SITE } from '../constants';
import { motion } from 'motion/react';
import { Service } from '../types';
import { CheckCircle2, HelpCircle, ArrowLeft, Calendar } from 'lucide-react';

interface ServiceDetailTemplateProps {
  service: Service;
  onBack: () => void;
  onBook: () => void;
}

export const ServiceDetailTemplate: React.FC<ServiceDetailTemplateProps> = ({ service, onBack, onBook }) => {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={onBack}
          className="inline-flex items-center text-slate-500 hover:text-primary font-bold mb-8 transition-colors"
        >
          <ArrowLeft size={20} className="mr-2" />
          Înapoi la servicii
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h1 className="text-5xl font-serif font-bold text-slate-900 mb-8">{service.title}</h1>
              <div className="aspect-video rounded-4xl placeholder-box text-2xl mb-12 shadow-xl">
                Imagine serviciu
              </div>

              <div className="prose prose-lg max-w-none text-slate-600 mb-16">
                <h2 className="text-3xl font-serif font-bold text-slate-900 mb-6">Despre acest tratament</h2>
                <p className="mb-6 leading-relaxed">
                  {service.longDescription || 'Descriere lungă placeholder - aici va fi explicată procedura în detaliu, tehnologia folosită și beneficiile pentru pacient.'}
                </p>
                <p className="leading-relaxed">
                  Fiecare pacient este unic, de aceea abordarea noastră este personalizată pentru a asigura cele mai bune rezultate pe termen lung.
                </p>
              </div>

              {service.benefits && (
                <div className="mb-16">
                  <h2 className="text-3xl font-serif font-bold text-slate-900 mb-8">Beneficii Principale</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {service.benefits.map((benefit, i) => (
                      <div key={i} className="flex items-start p-6 bg-slate-50 rounded-2xl border border-slate-100">
                        <CheckCircle2 className="text-emerald-500 mr-4 shrink-0" size={24} />
                        <span className="font-bold text-slate-800">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {service.faqs && (
                <div>
                  <h2 className="text-3xl font-serif font-bold text-slate-900 mb-8">Întrebări Frecvente</h2>
                  <div className="space-y-4">
                    {service.faqs.map((faq, i) => (
                      <details key={i} className="group bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
                        <summary className="flex items-center justify-between p-6 cursor-pointer list-none font-bold text-slate-900">
                          <div className="flex items-center">
                            <HelpCircle className="text-primary mr-3" size={20} />
                            {faq.question}
                          </div>
                          <span className="transition-transform group-open:rotate-180">▼</span>
                        </summary>
                        <div className="px-6 pb-6 text-slate-600 leading-relaxed">
                          {faq.answer}
                        </div>
                      </details>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-32">
              <div className="bg-slate-900 text-white p-10 rounded-4xl shadow-2xl">
                <h3 className="text-2xl font-serif font-bold mb-6">Ești gata pentru o schimbare?</h3>
                <p className="text-slate-400 mb-8">
                  Programează o consultație astăzi și fă primul pas către zâmbetul pe care îl meriți.
                </p>
                <button 
                  onClick={onBook}
                  className="w-full bg-primary text-white py-5 rounded-2xl font-bold text-lg hover:bg-primary-dark transition-all flex items-center justify-center shadow-xl shadow-primary/20"
                >
                  <Calendar className="mr-2" size={20} />
                  Programează-te
                </button>
                <div className="mt-8 pt-8 border-t border-white/10 flex items-center">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mr-4">
                    📞
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Sună-ne</p>
                    <p className="font-bold">{SITE.phone}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-8 bg-white border border-slate-100 rounded-4xl shadow-sm">
                <h4 className="font-bold text-slate-900 mb-4">Alte Servicii</h4>
                <ul className="space-y-3">
                  {['Implantologie', 'Ortodonție', 'Estetică Dentară'].map((s) => (
                    <li key={s}>
                      <a href="#" className="text-slate-600 hover:text-primary transition-colors flex items-center">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>
                        {s}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
