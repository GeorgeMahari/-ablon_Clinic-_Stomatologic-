import React from 'react';
import { motion } from 'motion/react';
import { Send, Phone, Mail, MapPin } from 'lucide-react';
import { SERVICES, TEAM } from '../constants';
import { CustomDropdown } from './CustomDropdown';

export const BookingForm: React.FC = () => {
  const [formData, setFormData] = React.useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    doctor: '',
    message: '',
  });

  const [error, setError] = React.useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.service || !formData.doctor) {
      setError('Selectează serviciul și medicul.');
      return;
    }
    setError('');
    alert('Programare trimisă cu succes! (Placeholder)');
    console.log(formData);
  };

  return (
    <section id="booking" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[40px] shadow-2xl overflow-hidden border border-slate-100">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            
            {/* Contact Info */}
            <div className="bg-primary p-12 lg:p-20 text-white flex flex-col justify-between">
              <div>
                <h2 className="text-4xl font-serif font-bold mb-8">
                  Programează-te Online
                </h2>

                <p className="text-accent/80 text-lg mb-12 leading-relaxed">
                  Completează formularul și te vom contacta în cel mai scurt timp pentru a confirma programarea ta.
                </p>

                <div className="space-y-8">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mr-6">
                      <Phone size={24} />
                    </div>
                    <div>
                      <p className="text-sm font-bold uppercase tracking-widest opacity-60 mb-1">
                        Telefon
                      </p>
                      <p className="text-xl font-bold">Telefon clinică</p>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mr-6">
                      <Mail size={24} />
                    </div>
                    <div>
                      <p className="text-sm font-bold uppercase tracking-widest opacity-60 mb-1">
                        Email
                      </p>
                      <p className="text-xl font-bold">Email clinică</p>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mr-6">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <p className="text-sm font-bold uppercase tracking-widest opacity-60 mb-1">
                        Adresă
                      </p>
                      <p className="text-xl font-bold">Adresă clinică</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-16 pt-12 border-t border-white/10">
                <p className="text-sm opacity-60 font-bold uppercase tracking-widest mb-4">
                  Program Clinică
                </p>
                <p className="text-lg font-bold">Program clinică</p>
              </div>
            </div>

            {/* Form */}
            <div className="p-12 lg:p-20">
              <form onSubmit={handleSubmit} className="space-y-6">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Nume Complet
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Nume Prenume"
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Telefon
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="07xx xxx xxx"
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="email@exemplu.com"
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                  />
                </div>

                {/* Custom Dropdowns */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <CustomDropdown
                    label="Serviciu"
                    options={SERVICES}
                    value={formData.service}
                    onChange={(value) =>
                      setFormData({ ...formData, service: value })
                    }
                    placeholder="Selectează serviciu"
                    required
                    displayField="title"
                  />

                  <CustomDropdown
                    label="Medic"
                    options={TEAM}
                    value={formData.doctor}
                    onChange={(value) =>
                      setFormData({ ...formData, doctor: value })
                    }
                    placeholder="Selectează medic"
                    required
                    displayField="name"
                  />
                </div>
                {error && (!formData.service || !formData.doctor) && (
                  <p role="alert" className="-mt-2 text-sm font-medium text-rose-600">
                    {error}
                  </p>
                )}

                <div>
                  <label className="block text-sm font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Mesaj (Opțional)
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Cum te putem ajuta?"
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-slate-900 text-white py-5 rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all flex items-center justify-center shadow-xl"
                >
                  <Send className="mr-2" size={20} />
                  Trimite programarea
                </button>

              </form>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};