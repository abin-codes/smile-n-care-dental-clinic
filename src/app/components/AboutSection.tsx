import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Award, Users, Heart, Sparkles } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import AboutImg from "../../assets/aboutpic.jpg";

const features = [
  {
    icon: Award,
    title: 'Expert Specialists',
    description: '8+ MDS qualified dentists covering all specialties',
    color: 'from-blue-500 to-blue-600'
  },
  {
    icon: Users,
    title: 'Family Care',
    description: 'Comprehensive dental solutions for all ages',
    color: 'from-green-500 to-green-600'
  },
  {
    icon: Heart,
    title: 'Compassionate Service',
    description: 'Patient comfort and care is our top priority',
    color: 'from-red-500 to-red-600'
  },
  {
    icon: Sparkles,
    title: 'Modern Technology',
    description: 'State-of-the-art equipment and techniques',
    color: 'from-purple-500 to-purple-600'
  }
];

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden" ref={ref}>
      {/* Decorative background elements */}
      <div className="absolute top-1/4 right-0 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-30 -z-10" />
      <div className="absolute bottom-1/4 left-0 w-72 h-72 bg-red-100 rounded-full blur-3xl opacity-30 -z-10" />

      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-[20px] overflow-hidden shadow-2xl">
              <ImageWithFallback
                src={AboutImg}
                className="w-full aspect-[4/3] object-cover"
              />
              
              {/* Floating stats card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ delay: 0.4 }}
                className="absolute bottom-6 right-6 bg-white rounded-2xl p-6 shadow-2xl border border-gray-100"
              >
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary mb-1">5000+</div>
                  <div className="text-sm text-muted-foreground">Happy Patients</div>
                </div>
              </motion.div>
            </div>

            {/* Decorative element */}
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-accent rounded-full opacity-20 -z-10" />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary rounded-full opacity-20 -z-10" />
          </motion.div>

          {/* Right side - Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ delay: 0.3 }}
                className="inline-block mb-4"
              >
                <span className="bg-blue-50 text-primary px-4 py-2 rounded-full text-sm font-semibold">
                  About Us
                </span>
              </motion.div>

              <h2 className="text-4xl lg:text-5xl font-bold text-primary mb-6">
                Kattappana's Most Trusted Multispeciality Dental Clinic
              </h2>
              
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Welcome to <span className="font-semibold text-primary">Smile 'n Care</span>, where world-class dental care meets compassionate service. Located in the heart of Kattappana, we are proud to be the region's premier multispeciality dental clinic.
                </p>
                <p>
                  Our team of 8+ highly qualified specialists, each with MDS degrees in their respective fields, brings together expertise across all areas of dentistry. From routine check-ups to complex surgical procedures, we provide comprehensive dental solutions under one roof.
                </p>
                <p>
                  We believe in combining advanced technology with a gentle touch, ensuring every patient receives personalized care in a comfortable, modern environment.
                </p>
              </div>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-4 pt-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="bg-secondary rounded-2xl p-5 hover:shadow-lg transition-shadow"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-3`}>
                    <feature.icon size={24} className="text-white" />
                  </div>
                  <h3 className="font-bold text-foreground mb-1">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.8 }}
              className="pt-4"
            >
              <button
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-primary text-primary-foreground px-8 py-4 rounded-[20px] hover:bg-primary/90 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 font-semibold"
              >
                Schedule Your Visit
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
