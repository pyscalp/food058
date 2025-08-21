import React from 'react';
import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import ServiceCard from '../components/ServiceCard';
import TestimonialCard from '../components/TestimonialCard';
import Button from '../components/Button';
import { Utensils, ChefHat, Package } from 'lucide-react'; // Valid icons

/**
 * Home page component.
 */
function Home() {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <div>
      <Hero />

      {/* Services Preview Section */}
      <section className="container mx-auto px-4 py-16">
        <motion.div
          className="text-center mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
        >
          <h2 className="text-3xl font-serif font-bold text-dark mb-4">Layanan Unggulan Kami</h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Kami hadir untuk memenuhi kebutuhan kuliner Anda dengan beragam pilihan hidangan dan layanan.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <motion.div variants={itemVariants}>
            <ServiceCard
              icon="Utensils"
              title="Santap di Tempat"
              description="Nikmati suasana nyaman dan hangat warung kami dengan hidangan segar langsung dari dapur."
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <ServiceCard
              icon="ChefHat"
              title="Katering Acara"
              description="Sajikan hidangan otentik kami untuk acara spesial Anda, dari pesta keluarga hingga pertemuan kantor."
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <ServiceCard
              icon="Package"
              title="Pesan Antar"
              description="Cita rasa Jaka Samudra kini bisa dinikmati di rumah Anda. Pesan dan kami akan mengantarkannya."
            />
          </motion.div>
        </div>
        <motion.div
          className="text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={itemVariants}
        >
          <Button to="/services" variant="outline">
            Lihat Semua Layanan
          </Button>
        </motion.div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-accent py-16">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={sectionVariants}
          >
            <h2 className="text-3xl font-serif font-bold text-dark mb-4">Apa Kata Pelanggan Kami?</h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Kepuasan Anda adalah prioritas kami. Dengarkan pengalaman mereka yang telah menikmati hidangan Jaka Samudra.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div variants={itemVariants}>
              <TestimonialCard
                quote="Masakan di Jaka Samudra benar-benar otentik dan lezat! Rasanya seperti masakan ibu di rumah. Sangat direkomendasikan!"
                author="Bapak Agung"
                rating={5}
              />
            </motion.div>
            <motion.div variants={itemVariants}>
              <TestimonialCard
                quote="Tempatnya nyaman, pelayanannya ramah, dan makanannya juara! Ayam Bakar Madunya bikin nagih. Pasti balik lagi!"
                author="Ibu Rina"
                rating={5}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="bg-primary text-white py-16 text-center">
        <motion.div
          className="container mx-auto px-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
        >
          <h2 className="text-3xl font-serif font-bold mb-4">Siap Menikmati Kelezatan?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Kunjungi kami hari ini atau pesan hidangan favorit Anda. Pengalaman kuliner tak terlupakan menanti!
          </p>
          <Button to="/contact" variant="secondary" className="text-lg px-8 py-4">
            Pesan Sekarang
          </Button>
        </motion.div>
      </section>
    </div>
  );
}

export default Home;