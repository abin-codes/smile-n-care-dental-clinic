import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import {
  Sparkles,
  Scissors,
  FileHeart,
  Stethoscope,
  Droplets,
  Crown,
  Scan,
  AlignJustify,
  Smile,
  Drill,
  Baby,
  Syringe
} from 'lucide-react';

const services = [
  {
    icon: Crown,
    title: 'Dentures & Bridges',
    description: 'Custom-fitted dentures and bridges to restore your perfect smile.',
    color: 'from-blue-500 to-blue-600'
  },
  {
    icon: Scissors,
    title: 'Extractions',
    description: 'Safe and painless tooth extraction procedures with care.',
    color: 'from-red-500 to-red-600'
  },
  {
    icon: FileHeart,
    title: 'Fillings & Sealants',
    description: 'Protect and restore teeth with quality fillings and sealants.',
    color: 'from-green-500 to-green-600'
  },
  {
    icon: Stethoscope,
    title: 'Root Canals',
    description: 'Advanced endodontic treatment to save infected teeth.',
    color: 'from-purple-500 to-purple-600'
  },
  {
    icon: Droplets,
    title: 'Teeth Cleaning',
    description: 'Professional cleaning for healthier gums and brighter teeth.',
    color: 'from-cyan-500 to-cyan-600'
  },
  {
    icon: Crown,
    title: 'Veneers & Crowns',
    description: 'Cosmetic enhancements for a stunning, natural-looking smile.',
    color: 'from-yellow-500 to-yellow-600'
  },
  {
    icon: Scan,
    title: 'X-ray',
    description: 'State-of-the-art digital imaging for accurate diagnosis.',
    color: 'from-indigo-500 to-indigo-600'
  },
  {
    icon: AlignJustify,
    title: 'Orthodontic Treatments',
    description: 'Braces and aligners to straighten teeth and correct bite issues.',
    color: 'from-pink-500 to-pink-600'
  },
  {
    icon: Sparkles,
    title: 'Teeth Whitening',
    description: 'Professional whitening for a brighter, more confident smile.',
    color: 'from-orange-500 to-orange-600'
  },
  {
    icon: Drill,
    title: 'Dental Implants',
    description: 'Permanent tooth replacement solutions that look and feel natural.',
    color: 'from-teal-500 to-teal-600'
  },
  {
    icon: Baby,
    title: 'Paediatrics',
    description: 'Gentle and caring dental treatment for children of all ages.',
    color: 'from-rose-500 to-rose-600'
  },
  {
    icon: Syringe,
    title: 'Oral Surgery',
    description: 'Expert surgical procedures for complex dental conditions.',
    color: 'from-violet-500 to-violet-600'
  }
];

export function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="services" className="py-24 bg-secondary" ref={ref}>
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ delay: 0.2 }}
            className="inline-block mb-4"
          >
            <span className="bg-blue-100 text-primary px-4 py-2 rounded-full text-sm font-semibold">
              Our Services
            </span>
          </motion.div>

          <h2 className="text-4xl lg:text-5xl font-bold text-primary mb-4">
            Our Specialized Treatments
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive dental care services provided by our team of expert specialists
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="group"
            >
              <div className="bg-white rounded-[20px] p-6 h-full shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer border border-gray-100">
                {/* Icon with gradient background */}
                <div className="mb-4">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon size={28} className="text-white" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>

                {/* Hover indicator */}
                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-sm font-semibold text-primary">
                    Learn more →
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 1.2 }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground mb-4">
            Not sure which treatment you need?
          </p>
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-primary text-primary-foreground px-8 py-3 rounded-[20px] hover:bg-primary/90 transition-all duration-300 shadow-lg hover:shadow-xl font-semibold"
          >
            Get a Free Consultation
          </button>
        </motion.div>
      </div>
    </section>
  );
}
