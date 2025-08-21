import React from 'react';
import { motion } from 'framer-motion';
import GalleryGrid from '../components/GalleryGrid';

/**
 * Gallery page component.
 */
function Gallery() {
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
        <h1 className="text-4xl font-serif font-bold text-dark mb-4">Galeri Kami</h1>
        <p className="text-lg text-gray-700 max-w-3xl mx-auto">
          Jelajahi keindahan hidangan dan suasana hangat di Jaka Samudra Warung Makan.
        </p>
      </motion.section>

      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants}
      >
        <GalleryGrid />
      </motion.section>
    </div>
  );
}

export default Gallery;