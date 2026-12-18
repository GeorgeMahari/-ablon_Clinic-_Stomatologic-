import React from 'react';
import { motion } from 'motion/react';
import { TEAM } from '../constants';
import { Linkedin, Twitter, Mail } from 'lucide-react';

export const Team: React.FC = () => {
  return (
    <section id="team" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-serif font-bold text-slate-900 mb-4">Echipa Noastră</h2>
          <p className="text-lg text-slate-600">
            Medici dedicați, cu experiență vastă în diverse specialități stomatologice.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {TEAM.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center group"
            >
              <div className="relative mb-6 inline-block">
                <div className="w-64 h-64 mx-auto rounded-3xl placeholder-box text-xl shadow-lg group-hover:shadow-2xl transition-all">
                  Poza dentist
                </div>
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                  {[Linkedin, Twitter, Mail].map((Icon, i) => (
                    <div key={i} className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-slate-400 hover:text-primary cursor-pointer transition-colors border border-slate-50">
                      <Icon size={18} />
                    </div>
                  ))}
                </div>
              </div>
              <h3 className="text-2xl font-serif font-bold text-slate-900 mb-1">{member.name}</h3>
              <p className="text-primary font-bold uppercase tracking-wider text-sm mb-4">{member.role}</p>
              <p className="text-slate-600 max-w-xs mx-auto">{member.bio}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
