import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Award, GraduationCap } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const doctors = [
  {
    name: 'Dr. Anjana S',
    degree: 'MDS',
    specialty: 'Prosthodontist & Implantologist',
    image: 'https://images.unsplash.com/photo-1565090567208-c8038cfcf6cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBkZW50aXN0JTIwcHJvZmVzc2lvbmFsJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzcwNjI4Mzc5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    color: 'from-blue-500 to-blue-600'
  },
  {
    name: 'Dr. Paul Stephen',
    degree: 'MDS',
    specialty: 'Oral & Maxillofacial Surgeon',
    image: 'https://images.unsplash.com/photo-1612636320854-776180f479d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxlJTIwZG9jdG9yJTIwcHJvZmVzc2lvbmFsJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzcwNjU3MjY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    color: 'from-purple-500 to-purple-600'
  },
  {
    name: 'Dr. Mohammed Shahil Sadiq',
    degree: 'MDS',
    specialty: 'Orthodontist',
    image: 'https://images.unsplash.com/photo-1659353887804-fc7f9313021a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYWxlJTIwZG9jdG9yJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc3MDU2MDAxMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    color: 'from-green-500 to-green-600'
  },
  {
    name: 'Dr. Vineesh K',
    degree: 'MDS',
    specialty: 'Endodontist',
    image: 'https://images.unsplash.com/photo-1758205308181-d52b41e00cef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMG1hbGUlMjBkZW50aXN0JTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc3MDY2Mzg5OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    color: 'from-red-500 to-red-600'
  },
  {
    name: 'Dr. Abhilash Sukumaran',
    degree: 'MDS',
    specialty: 'Pediatric Dentist',
    image: 'https://images.unsplash.com/photo-1612636320854-776180f479d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxlJTIwZG9jdG9yJTIwcHJvZmVzc2lvbmFsJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzcwNjU3MjY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    color: 'from-orange-500 to-orange-600'
  },
  {
    name: 'Dr. Sarath C',
    degree: 'MDS',
    specialty: 'Periodontist',
    image: 'https://images.unsplash.com/photo-1659353887804-fc7f9313021a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYWxlJTIwZG9jdG9yJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc3MDU2MDAxMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    color: 'from-teal-500 to-teal-600'
  },
  {
    name: 'Dr. Arun Ramachandran',
    degree: 'MDS',
    specialty: 'Implantologist',
    image: 'https://images.unsplash.com/photo-1758205308181-d52b41e00cef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMG1hbGUlMjBkZW50aXN0JTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc3MDY2Mzg5OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    color: 'from-pink-500 to-pink-600'
  },
  {
    name: 'Dr. Ashok Raj V.S',
    degree: 'BDS',
    specialty: 'Dental Surgeon',
    image: 'https://images.unsplash.com/photo-1612636320854-776180f479d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxlJTIwZG9jdG9yJTIwcHJvZmVzc2lvbmFsJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzcwNjU3MjY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    color: 'from-indigo-500 to-indigo-600'
  }
];

export function DoctorsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="doctors" className="py-24 bg-white" ref={ref}>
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
            <span className="bg-red-50 text-accent px-4 py-2 rounded-full text-sm font-semibold">
              Our Experts
            </span>
          </motion.div>

          <h2 className="text-4xl lg:text-5xl font-bold text-primary mb-4">
            Our Doctors Panel
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Highly qualified and experienced specialists dedicated to your dental health
          </p>
        </motion.div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {doctors.map((doctor, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.9 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group"
            >
              <div className="bg-white rounded-[20px] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
                {/* Image Container */}
                <div className="relative overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                  <div className="aspect-[3/4] relative">
                    <ImageWithFallback
                      src={doctor.image}
                      alt={doctor.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  {/* Degree badge */}
                  <div className={`absolute top-4 right-4 bg-gradient-to-r ${doctor.color} text-white px-3 py-1 rounded-full flex items-center gap-1 shadow-lg`}>
                    <GraduationCap size={14} />
                    <span className="text-xs font-bold">{doctor.degree}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                    {doctor.name}
                  </h3>
                  <div className="flex items-center gap-2 text-muted-foreground mb-3">
                    <Award size={16} className="text-accent flex-shrink-0" />
                    <span className="text-sm">{doctor.specialty}</span>
                  </div>

                  {/* Action button */}
                  <button
                    onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className="w-full mt-3 bg-secondary text-primary px-4 py-2 rounded-xl hover:bg-primary hover:text-white transition-all duration-300 text-sm font-semibold group-hover:shadow-lg"
                  >
                    Book Consultation
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-16 bg-gradient-to-r from-blue-50 to-red-50 rounded-[20px] p-8"
        >
          <h3 className="text-2xl font-bold text-primary mb-3">
            Need Help Choosing the Right Specialist?
          </h3>
          <p className="text-muted-foreground mb-6">
            Our team will guide you to the right doctor based on your needs
          </p>
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-accent text-accent-foreground px-8 py-3 rounded-[20px] hover:bg-accent/90 transition-all duration-300 shadow-lg hover:shadow-xl font-semibold"
          >
            Get Expert Advice
          </button>
        </motion.div>
      </div>
    </section>
  );
}
