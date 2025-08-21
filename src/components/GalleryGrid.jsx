import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GALLERY_IMAGES } from '../utils/constants';
import { X } from 'lucide-react';

/**
 * @typedef {Object} GalleryGridProps
 * @property {number} [limit] - Optional limit to the number of images displayed.
 */

/**
 * GalleryGrid component to display a responsive grid of images with lazy loading and lightbox.
 * @param {GalleryGridProps} props
 */
function GalleryGrid({ limit }) {
  const imagesToDisplay = limit ? GALLERY_IMAGES.slice(0, limit) : GALLERY_IMAGES;
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  /**
   * Opens the lightbox with the selected image.
   * @param {import('../utils/constants').GalleryImage} image - The image object to display in the lightbox.
   */
  const openLightbox = (image) => {
    setSelectedImage(image);
    setLightboxOpen(true);
    if (typeof window !== 'undefined') {
      document.body.style.overflow = 'hidden'; // Prevent scrolling
    }
  };

  /**
   * Closes the lightbox.
   */
  const closeLightbox = () => {
    setLightboxOpen(false);
    setSelectedImage(null);
    if (typeof window !== 'undefined') {
      document.body.style.overflow = ''; // Restore scrolling
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {imagesToDisplay.map((image, index) => (
          <motion.div
            key={index}
            className="relative overflow-hidden rounded-lg shadow-md cursor-pointer group"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            onClick={() => openLightbox(image)}
          >
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-dark bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <p className="text-white text-lg font-semibold text-center px-4">{image.alt}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {lightboxOpen && selectedImage && (
        <motion.div
          className="fixed inset-0 bg-dark bg-opacity-80 flex items-center justify-center z-50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeLightbox}
        >
          <motion.div
            className="relative bg-white rounded-lg p-4 max-w-3xl max-h-[90vh] overflow-auto"
            initial={{ scale: 0.8, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.8, y: 50 }}
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
          >
            <button
              onClick={closeLightbox}
              className="absolute top-2 right-2 text-dark hover:text-primary transition-colors duration-300"
              aria-label="Close lightbox"
            >
              <X size={32} />
            </button>
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="max-w-full h-auto rounded-md"
            />
            <p className="text-dark text-center mt-4 text-lg font-semibold">{selectedImage.alt}</p>
            <p className="text-gray-600 text-center text-sm">Kategori: {selectedImage.category}</p>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

export default GalleryGrid;