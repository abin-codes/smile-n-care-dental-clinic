import { motion } from 'motion/react';
import { Facebook, Instagram, MessageCircle, MapPin, Clock, Phone, Mail, Heart } from 'lucide-react';
import logoImg from "../../assets/logo.png";

export function Footer() {
  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'Doctors', href: '#doctors' },
    { label: 'About Us', href: '#about' },
    { label: 'Contact', href: '#contact' }
  ];

  const services = [
    'Dental Implants',
    'Teeth Whitening',
    'Orthodontics',
    'Root Canal',
    'Dental Cleaning',
    'Oral Surgery'
  ];

  const socialLinks = [
    {
      icon: Facebook,
      href: 'https://facebook.com',
      color: 'hover:bg-blue-600',
      label: 'Facebook'
    },
    {
      icon: Instagram,
      href: 'https://instagram.com',
      color: 'hover:bg-pink-600',
      label: 'Instagram'
    },
    {
      icon: MessageCircle,
      href: 'https://wa.me/919876543210',
      color: 'hover:bg-green-600',
      label: 'WhatsApp'
    }
  ];

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gradient-to-br from-primary to-blue-900 text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1 - About */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <img src={logoImg} alt="Cap&Crown" className="h-16 w-auto mb-4" />
            <p className="text-blue-100 leading-relaxed mb-6">
              Your trusted partner for comprehensive dental care in Kattappana. Expert specialists, modern technology, and compassionate service.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className={`bg-white/10 backdrop-blur-sm p-3 rounded-xl ${social.color} transition-all duration-300 group`}
                  aria-label={social.label}
                >
                  <social.icon size={20} className="group-hover:scale-110 transition-transform" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Column 2 - Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="text-xl font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-blue-100 hover:text-white hover:translate-x-1 transition-all duration-200 inline-flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 3 - Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-xl font-bold mb-6">Our Services</h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <button
                    onClick={() => handleNavClick('#services')}
                    className="text-blue-100 hover:text-white hover:translate-x-1 transition-all duration-200 inline-flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 4 - Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="text-xl font-bold mb-6">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={20} className="text-accent flex-shrink-0 mt-1" />
                <p className="text-blue-100">
                  Near 2nd Floor Aryas Hotel, Kattappana, <br />
                  Idukki-685508, Kerala
                </p>
              </div>
              
              <div className="flex items-start gap-3">
                <Clock size={20} className="text-accent flex-shrink-0 mt-1" />
                <div className="text-blue-100">
                  <p>Mon-Sat: 9am – 6pm</p>
                  <p>Sun: 9am – 5:30pm</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Phone size={20} className="text-accent flex-shrink-0" />
                <a href="tel:+919961781299" className="text-blue-100 hover:text-white transition-colors">
                  +91 99617 81299
                </a>
              </div>
              
              <div className="flex items-center gap-3">
                <Mail size={20} className="text-accent flex-shrink-0" />
                <a href="mailto:info@capandcrown.com" className="text-blue-100 hover:text-white transition-colors">
                  info@capandcrown.com
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-blue-100 text-sm text-center md:text-left">
  © {new Date().getFullYear()} Cap&Crown. All rights reserved.
</p>
            
            <div className="flex items-center gap-2 text-blue-100 text-sm">
  <span>Designed by</span>
  <a 
    href="https://wa.me/918921427289?text=Hi%2C%20I%20saw%20your%20Smile%20'n%20Care%20website%20and%20I'm%20interested%20in%20web%20design" 
    target="_blank" 
    rel="noopener noreferrer"
    className="font-semibold text-accent hover:text-white transition-colors flex items-center gap-1"
  >
    Abin
    {/*Optional: Add a small icon if you like */}
    {/* <ExternalLink size={12} /> */}
  </a>
</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
