import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { Calendar, Phone, User, Stethoscope, MessageCircle, CheckCircle } from 'lucide-react';

const services = [
  'Dentures & Bridges',
  'Extractions',
  'Fillings & Sealants',
  'Root Canals',
  'Teeth Cleaning',
  'Veneers & Crowns',
  'X-ray',
  'Orthodontic Treatments',
  'Teeth Whitening',
  'Dental Implants',
  'Paediatrics',
  'Oral Surgery'
];

export function AppointmentSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // 1. Validation: Ensure phone is exactly 10 digits before proceeding
    if (formData.phone.length !== 10) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }

    // 2. Format the WhatsApp message
    // This creates the text block that will appear in the user's WhatsApp
    const message = `Hello! I would like to book an appointment at Smile 'n Care.

📋 *Appointment Request*
👤 *Name:* ${formData.name}
📞 *Phone:* ${formData.phone}
🦷 *Service:* ${formData.service}
📅 *Preferred Date:* ${formData.date}

Please confirm if this slot is available.`;

    // 3. WhatsApp number setup
    // Remove spaces/dashes from the number for the URL to work correctly
    const phoneNumber = '919645571234'; // Added '91' for India country code, replace if different
    
    // 4. Create the link and open it
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;

    // Special validation for Phone Number
    if (name === 'phone') {
      // Allow only numbers (RegEx to replace non-digits with empty string)
      const numericValue = value.replace(/\D/g, '');
      
      // Limit to 10 digits
      if (numericValue.length <= 10) {
        setFormData({ ...formData, [name]: numericValue });
      }
    } else {
      // Normal handling for other inputs
      setFormData({ ...formData, [name]: value });
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden" ref={ref}>
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-red-50 -z-10" />
      
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200 rounded-full blur-3xl opacity-20 -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-200 rounded-full blur-3xl opacity-20 -z-10" />

      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ delay: 0.2 }}
                className="inline-block mb-4"
              >
                <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">
                  Book Now
                </span>
              </motion.div>

              <h2 className="text-4xl lg:text-5xl font-bold text-primary mb-6">
                Book Your Visit
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Take the first step towards a healthier, brighter smile. Schedule your appointment today!
              </p>
            </div>

            {/* Features */}
            <div className="space-y-4">
              {[
                { icon: CheckCircle, text: 'Quick and Easy Booking' },
                { icon: Calendar, text: 'Flexible Appointment Times' },
                { icon: MessageCircle, text: 'Instant WhatsApp Confirmation' },
                { icon: Phone, text: 'Direct Communication with Our Team' }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div className="bg-primary text-white p-3 rounded-xl">
                    <feature.icon size={24} />
                  </div>
                  <span className="text-lg font-medium text-foreground">{feature.text}</span>
                </motion.div>
              ))}
            </div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.8 }}
              className="bg-white rounded-[20px] p-6 shadow-lg border border-gray-100"
            >
              <h3 className="font-bold text-lg mb-4 text-primary">Visit Us</h3>
              <div className="space-y-3 text-muted-foreground">
                <p className="flex items-start gap-2">
                  <span className="text-accent mt-1">📍</span>
                  <span>Erattayar Road, Kattappana, Idukki-685508, Kerala</span>
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-accent">⏰</span>
                  <span>Mon-Sat: 9am – 6pm | Sun: 9am – 5:30pm</span>
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right side - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-white rounded-[20px] p-8 lg:p-10 shadow-2xl border border-gray-100">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Input */}
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-foreground mb-2">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className="w-full pl-12 pr-4 py-3 bg-input-background border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {/* Phone Input */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-foreground mb-2">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="10-digit mobile number"
                      maxLength={10}
                      pattern="[0-9]{10}"
                      title="Please enter exactly 10 digits"
                      className="w-full pl-12 pr-4 py-3 bg-input-background border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {/* Service Select */}
                <div>
                  <label htmlFor="service" className="block text-sm font-semibold text-foreground mb-2">
                    Select Service *
                  </label>
                  <div className="relative">
                    <Stethoscope size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground z-10" />
                    <select
                      id="service"
                      name="service"
                      required
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full pl-12 pr-4 py-3 bg-input-background border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all appearance-none cursor-pointer"
                    >
                      <option value="">Choose a service</option>
                      {services.map((service, index) => (
                        <option key={index} value={service}>{service}</option>
                      ))}
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                      <svg width="12" height="8" viewBox="0 0 12 8" fill="none" className="text-muted-foreground">
                        <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Date Input */}
                <div>
                  <label htmlFor="date" className="block text-sm font-semibold text-foreground mb-2">
                    Preferred Date *
                  </label>
                  <div className="relative">
                    <Calendar size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input
                      type="date"
                      id="date"
                      name="date"
                      required
                      value={formData.date}
                      onChange={handleChange}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full pl-12 pr-4 py-3 bg-input-background border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-[20px] transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 font-semibold text-lg flex items-center justify-center gap-3 group"
                >
                  <MessageCircle size={24} className="group-hover:rotate-12 transition-transform" />
                  Book via WhatsApp
                </button>

                <p className="text-sm text-center text-muted-foreground">
                  By booking, you'll be redirected to WhatsApp to confirm your appointment
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}