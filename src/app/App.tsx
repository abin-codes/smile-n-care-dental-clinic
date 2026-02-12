import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Phone } from 'lucide-react';
import { LoadingScreen } from './components/LoadingScreen';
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
  
  // NEW STATE: Tracks if we are near the bottom
  const [isNearFooter, setIsNearFooter] = useState(false);

  // Optimized URL
  const heroImageUrl = 'https://images.unsplash.com/photo-1762625570087-6d98fca29531?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZW50YWwlMjBjbGluaWMlMjBpbnRlcmlvciUyMG1vZGVybnxlbnwxfHx8fDE3NzA2NTc4ODV8MA&ixlib=rb-4.1.0&q=80&w=1200';

  const handleImageLoad = () => {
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
      // 1. Logic to show/hide button based on Hero section
      const heroSection = document.querySelector('#home');
      if (heroSection) {
        const heroBottom = heroSection.getBoundingClientRect().bottom;
        setShowMobileButton(heroBottom < 0);
      }

      // 2. NEW LOGIC: Check distance to bottom of page
      // If we are within 150px of the bottom, move the button up
      const distanceToBottom = document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
      setIsNearFooter(distanceToBottom < 100); 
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

      {isLoading && (
        <img 
            src={heroImageUrl}
            onLoad={handleImageLoad}
            onError={handleImageLoad} 
            style={{ width: 0, height: 0, opacity: 0, position: 'absolute' }}
            fetchPriority="high"
        />
      )}

      <div className="min-h-screen relative">
        <Header onBookAppointment={scrollToAppointment} />
        
        <main>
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
              // ANIMATE: If near footer, move up -80px. If not, stay at 0 (bottom).
              animate={{ 
                y: isNearFooter ? -80 : 0, 
                opacity: 1 
              }}
              exit={{ y: 100, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="fixed bottom-0 left-0 right-0 z-50 lg:hidden pointer-events-none" // pointer-events-none allows clicking through the empty space
            >
              {/* Added pointer-events-auto to the button container so it is clickable */}
              <div className="bg-gradient-to-t from-black/20 to-transparent p-4 pb-6 pointer-events-auto">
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