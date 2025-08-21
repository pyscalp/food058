import React from 'react';
import { motion } from 'framer-motion';
import ContactForm from '../components/ContactForm';
import Card from '../components/Card';
import { BUSINESS_INFO, SOCIAL_LINKS } from '../utils/constants';
import * as LucideIcons from 'lucide-react';

/**
 * Contact page component.
 */
function Contact() {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <motion.section
        className="text-center mb-12"
        initial="hidden"
        animate="visible"
        variants={sectionVariants}
      >
        <h1 className="text-4xl font-serif font-bold text-dark mb-4">Hubungi Kami</h1>
        <p className="text-lg text-gray-700 max-w-3xl mx-auto">
          Kami siap melayani Anda. Jangan ragu untuk menghubungi kami melalui formulir, telepon, atau media sosial.
        </p>
      </motion.section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
        >
          <ContactForm />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
        >
          <Card className="p-8 h-full flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold text-dark mb-6 text-center">Informasi Kontak</h3>
              <div className="space-y-4 text-gray-700">
                <p className="flex items-center text-lg">
                  <LucideIcons.MapPin size={24} className="text-primary mr-3 flex-shrink-0" />
                  <span>{BUSINESS_INFO.address}</span>
                </p>
                <p className="flex items-center text-lg">
                  <LucideIcons.Phone size={24} className="text-primary mr-3 flex-shrink-0" />
                  <span>{BUSINESS_INFO.phone}</span>
                </p>
                <p className="flex items-center text-lg">
                  <LucideIcons.Mail size={24} className="text-primary mr-3 flex-shrink-0" />
                  <span>{BUSINESS_INFO.email}</span>
                </p>
                <div className="pt-4">
                  <h4 className="text-xl font-bold text-dark mb-2">Jam Buka:</h4>
                  <ul className="list-disc list-inside space-y-1">
                    {BUSINESS_INFO.hours.map((hour, index) => (
                      <li key={index} className="text-gray-700">{hour}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <div className="mt-8 text-center">
              <h4 className="text-xl font-bold text-dark mb-4">Ikuti Kami:</h4>
              <div className="flex justify-center space-x-6">
                {SOCIAL_LINKS.map((social) => {
                  const IconComponent = LucideIcons[social.icon];
                  return IconComponent ? (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-dark hover:text-primary transition-colors duration-300"
                      aria-label={`Link to our ${social.name}`}
                    >
                      <IconComponent size={32} />
                    </a>
                  ) : null;
                })}
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      <motion.section
        className="mb-12"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        <h2 className="text-3xl font-bold text-primary mb-6 text-center">Lokasi Kami</h2>
        <Card className="p-0 overflow-hidden">
          {/* Placeholder for Google Map or static image */}
          <div className="w-full h-80 bg-gray-200 flex items-center justify-center text-gray-500 text-center">
            <p>Peta Lokasi Akan Ditampilkan Di Sini</p>
            {/* Example of embedding a static map image or iframe (if allowed by Vercel/Netlify CSP) */}
            {/* <img src="https://maps.googleapis.com/maps/api/staticmap?center=-6.200000,106.816666&zoom=14&size=600x300&markers=color:red%7C-6.200000,106.816666&key=YOUR_GOOGLE_MAPS_API_KEY" alt="Our Location on Map" className="w-full h-full object-cover" /> */}
            {/* <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.386047535496!2d106.8206873147693!3d-6.21287999549306!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e9b2f2f2f1%3A0x123456789abcdef0!2sJaka%20Samudra%20Warung%20Makan!5e0!3m2!1sen!2sid!4v1678901234567!5m2!1sen!2sid"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Our Location"
            ></iframe> */}
          </div>
        </Card>
      </motion.section>
    </div>
  );
}

export default Contact;