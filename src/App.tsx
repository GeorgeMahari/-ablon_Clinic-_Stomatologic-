import React from 'react';
import { MotionConfig } from 'motion/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Team } from './components/Team';
import { Testimonials } from './components/Testimonials';
import { Blog } from './components/Blog';
import { BookingForm } from './components/BookingForm';
import { Footer } from './components/Footer';
import { ServiceDetailTemplate } from './components/ServiceDetailTemplate';
import { AIChatbot } from './components/AIChatbot';
import { AdminDashboard } from './components/AdminDashboard';
import { SERVICES } from './constants';
import { Service } from './types';

export default function App() {
  const [currentView, setCurrentView] = React.useState<'home' | 'service-detail' | 'admin'>('home');
  const [selectedService, setSelectedService] = React.useState<Service | null>(null);

  const handleNavigate = (page: string) => {
    if (page === 'admin') {
      setCurrentView('admin');
      return;
    }
    
    setCurrentView('home');
    

    setTimeout(() => {
      const element = document.getElementById(page);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 100);
  };

  const handleServiceClick = (id: string) => {
    const service = SERVICES.find(s => s.id === id);
    if (service) {
      setSelectedService(service);
      setCurrentView('service-detail');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBookClick = () => {
    setCurrentView('home');
    setTimeout(() => {
      const element = document.getElementById('booking');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  if (currentView === 'admin') {
    return (
      <>
        <AdminDashboard />
        <button 
          onClick={() => setCurrentView('home')}
          className="fixed bottom-8 left-8 bg-slate-900 text-white px-6 py-3 rounded-xl font-bold shadow-2xl z-50 hover:bg-slate-800 transition-all"
        >
          ← Înapoi la Site
        </button>
      </>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen flex flex-col">
      <Header onNavigate={handleNavigate} />
      
      <main className="grow">
        {currentView === 'home' ? (
          <>
            <Hero onCtaClick={handleBookClick} onServicesClick={() => handleNavigate('services')} />
            <Services onServiceClick={handleServiceClick} />
            <Team />
            <Testimonials />
            <Blog />
            <BookingForm />
          </>
        ) : (
          selectedService && (
            <ServiceDetailTemplate 
              service={selectedService} 
              onBack={() => handleNavigate('services')}
              onBook={handleBookClick}
            />
          )
        )}
      </main>

      <Footer />
      <AIChatbot />

      {/* Admin Access Button (Hidden/Small for Demo) */}
      <button 
        onClick={() => setCurrentView('admin')}
        className="fixed bottom-8 left-8 w-10 h-10 bg-slate-200 text-slate-400 rounded-full flex items-center justify-center hover:bg-slate-300 hover:text-slate-600 transition-all z-40 opacity-20 hover:opacity-100"
        title="Admin Dashboard"
      >
        ⚙️
      </button>
    </div>
    </MotionConfig>
  );
}
