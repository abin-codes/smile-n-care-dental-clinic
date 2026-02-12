import { motion } from 'motion/react';
import { ArrowRight, Star, Heart, Shield } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HeroSectionProps {
  onBookAppointment: () => void;
  heroImage: string;
}

export function HeroSection({ onBookAppointment, heroImage }: HeroSectionProps) {
  const floatingIcons = [
    { Icon: Heart, color: 'text-red-500', delay: 0, position: { top: '20%', left: '10%' } },
    { Icon: Shield, color: 'text-blue-600', delay: 0.5, position: { top: '60%', left: '15%' } },
    { Icon: Star, color: 'text-yellow-500', delay: 1, position: { top: '30%', right: '12%' } },
    { Icon: Heart, color: 'text-pink-500', delay: 1.5, position: { bottom: '25%', right: '8%' } }
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src={heroImage}
          alt="Smile 'n Care Dental Clinic"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-white/60" />
      </div>

      {/* Floating Decorative Elements */}
      {floatingIcons.map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: [0.4, 0.7, 0.4],
            scale: [1, 1.2, 1],
            y: [-10, 10, -10]
          }}
          transition={{
            duration: 4,
            delay: item.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute hidden lg:block"
          style={item.position}
        >
          <div className="relative">
            <div className="absolute inset-0 bg-white/80 backdrop-blur-md rounded-3xl blur-xl" />
            <div className="relative bg-white/60 backdrop-blur-md p-6 rounded-3xl border border-white/40 shadow-2xl">
              <item.Icon size={40} className={item.color} />
            </div>
          </div>
        </motion.div>
      ))}

      {/* Content */}
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 bg-blue-50 text-primary px-4 py-2 rounded-full border border-blue-100"
            >
              <Star size={16} className="fill-primary" />
              <span className="text-sm font-semibold">Kattappana's Premier Dental Care</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-5xl lg:text-7xl font-bold text-primary leading-tight"
            >
              World-Class Dental Care in{' '}
              <span className="text-accent">Kattappana</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="text-xl lg:text-2xl text-muted-foreground leading-relaxed"
            >
              Comprehensive dental solutions for the whole family with a team of expert specialists.
            </motion.p>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="flex flex-wrap gap-6 py-4"
            >
              {[
                'Multi-Specialty Care',
                'Advanced Technology',
                'Experienced Doctors',
                'Flexible Timings'
              ].map((feature, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-accent rounded-full" />
                  <span className="text-foreground font-medium">{feature}</span>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <button
                onClick={onBookAppointment}
                className="group flex items-center gap-2 bg-accent text-accent-foreground px-8 py-4 rounded-[20px] hover:bg-accent/90 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 font-semibold text-lg"
              >
                Book Your Appointment
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-[20px] border-2 border-primary hover:bg-primary hover:text-white transition-all duration-300 shadow-lg font-semibold text-lg"
              >
                Explore Services
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3 }}
              className="grid grid-cols-3 gap-8 pt-12 max-w-xl"
            >
              {[
                { number: '8+', label: 'Specialist Doctors' },
                { number: '12+', label: 'Treatments' },
                { number: '5000+', label: 'Happy Patients' }
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl lg:text-4xl font-bold text-primary">{stat.number}</div>
                  <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Decorative gradient orbs */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-200 rounded-full blur-3xl opacity-20 -z-10" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-red-200 rounded-full blur-3xl opacity-20 -z-10" />
    </section>
  );
}
