import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';

/**
 * Hero component for the main landing section.
 */
function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <section className="relative h-screen flex items-center justify-center text-center bg-hero-gradient text-white overflow-hidden">
      {/* Background overlay for better text readability */}
      <div className="absolute inset-0 bg-dark opacity-30"></div>

      <motion.div
        className="relative z-10 max-w-4xl mx-auto px-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold mb-4 leading-tight"
          variants={itemVariants}
        >
          <span className="block">Sajian Lezat,</span>
          <span className="block">Tradisi Terjaga.</span>
        </motion.h1>
        <motion.p
          className="text-lg sm:text-xl lg:text-2xl mb-8 max-w-2xl mx-auto"
          variants={itemVariants}
        >
          Nikmati cita rasa otentik masakan rumahan Indonesia. Dari resep turun-temurun hingga hidangan modern, kami menyajikan kehangatan dan kelezatan di setiap suapan.
        </motion.p>
        <motion.div variants={itemVariants}>
          <Button to="/services" variant="primary" className="text-lg px-8 py-4">
            Lihat Menu Kami
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Hero;