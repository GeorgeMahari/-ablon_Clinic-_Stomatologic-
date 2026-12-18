import React from 'react';
import { motion } from 'motion/react';
import { SERVICES } from '../constants';
import { ArrowRight } from 'lucide-react';

interface ServicesProps {
  onServiceClick: (id: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onServiceClick }) => {
  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-serif font-bold text-slate-900 mb-4">Serviciile Noastre</h2>
          <p className="text-lg text-slate-600">
            Oferim o gamă completă de tratamente stomatologice moderne, adaptate nevoilor fiecărui pacient.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-slate-100 group"
            >
              <div className="w-16 h-16 rounded-2xl placeholder-box mb-6 group-hover:bg-primary/5 group-hover:border-primary/20 transition-colors">
                Icon
              </div>
              <div className="aspect-video rounded-xl placeholder-box mb-6 text-sm">
                Imagine serviciu
              </div>
              <h3 className="text-2xl font-serif font-bold text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-600 mb-6 line-clamp-2">{service.description}</p>
              <button
                onClick={() => onServiceClick(service.id)}
                className="inline-flex items-center text-primary font-bold hover:text-primary-dark transition-colors"
              >
                Vezi detalii
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
