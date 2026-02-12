import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Phone } from 'lucide-react';
import { LoadingScreen } from './components/LoadingScreen'; // Make sure this path is correct!
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { DoctorsSection } from './components/DoctorsSection';
import { AppointmentSection } from './components/AppointmentSection';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [showMobileButton, setShowMobileButton] = useState(false);

  // Optimized URL
  const heroImageUrl = 'https://images.unsplash.com/photo-1762625570087-6d98fca29531?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZW50YWwlMjBjbGluaWMlMjBpbnRlcmlvciUyMG1vZGVybnxlbnwxfHx8fDE3NzA2NTc4ODV8MA&ixlib=rb-4.1.0&q=80&w=1200';

  // This fires immediately when the hidden image is done downloading
  const handleImageLoad = () => {
    // Add a tiny 500ms buffer just so the animation isn't TOO fast
    setTimeout(() => {
        setIsLoading(false);
    }, 500); 
  };

  const scrollToAppointment = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const heroSection = document.querySelector('#home');
      if (heroSection) {
        const heroBottom = heroSection.getBoundingClientRect().bottom;
        setShowMobileButton(heroBottom < 0);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
           <LoadingScreen /> 
        )}
      </AnimatePresence>

      {/* --- THE SPEED TRIGGER --- */}
      {/* This image downloads in the background. When it's done, it kills the loading screen. */}
      {isLoading && (
        <img 
            src={heroImageUrl}
            onLoad={handleImageLoad}
            onError={handleImageLoad} // Fail-safe: if image breaks, still open the site
            style={{ width: 0, height: 0, opacity: 0, position: 'absolute' }}
            fetchPriority="high"
        />
      )}

      {/* The Main Site - Always rendered in the background */}
      <div className="min-h-screen">
        <Header onBookAppointment={scrollToAppointment} />
        
        <main>
          {/* We use the same URL, so it pulls from cache instantly */}
          <HeroSection 
            onBookAppointment={scrollToAppointment}
            heroImage={heroImageUrl}
          />
          <AboutSection />
          <ServicesSection />
          <DoctorsSection />
          <AppointmentSection />
        </main>

        <Footer />
        <ScrollToTop />

        <AnimatePresence>
          {showMobileButton && (
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="fixed bottom-0 left-0 right-0 z-50 lg:hidden"
            >
              <div className="bg-gradient-to-t from-black/20 to-transparent p-4 pb-6">
                <button
                  onClick={scrollToAppointment}
                  className="w-full bg-accent text-accent-foreground px-6 py-4 rounded-[20px] hover:bg-accent/90 transition-all duration-300 shadow-2xl font-semibold text-lg flex items-center justify-center gap-3 group"
                >
                  <Phone size={24} className="group-hover:rotate-12 transition-transform" />
                  Book Appointment
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}