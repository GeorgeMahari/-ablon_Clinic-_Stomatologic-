import React from 'react';
import { MotionConfig } from 'motion/react';
import { ArrowLeft, Settings } from 'lucide-react';
import { About } from './components/About';
import { Results } from './components/Results';
import { Pricing } from './components/Pricing';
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
      <MotionConfig reducedMotion="user">
        <AdminDashboard onNewBooking={handleBookClick} />
        <button
          type="button"
          onClick={() => setCurrentView('home')}
          className="fixed bottom-8 left-8 z-50 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-semibold text-white shadow-2xl transition-colors hover:bg-deep"
        >
          <ArrowLeft size={18} />
          Înapoi la Site
        </button>
      </MotionConfig>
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
            <About />
            <Services onServiceClick={handleServiceClick} />
            <Results />
            <Pricing onBook={handleBookClick} />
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
              onSelect={handleServiceClick}
            />
          )
        )}
      </main>

      <Footer onNavigate={handleNavigate} onServiceClick={handleServiceClick} />
      <AIChatbot />

      {/* Admin Access Button (Hidden/Small for Demo) */}
      <button
        type="button"
        onClick={() => setCurrentView('admin')}
        className="fixed bottom-8 left-8 z-40 grid size-10 place-items-center rounded-full bg-white/70 text-ink/50 opacity-40 shadow-md backdrop-blur transition-opacity hover:opacity-100 focus-visible:opacity-100"
        title="Admin Dashboard"
        aria-label="Admin Dashboard (demo)"
      >
        <Settings size={18} />
      </button>
    </div>
    </MotionConfig>
  );
}
