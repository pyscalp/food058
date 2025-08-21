import React from 'react';
import { motion } from 'framer-motion';

/**
 * @typedef {Object} CardProps
 * @property {string} [className] - Additional CSS classes for the card.
 * @property {React.ReactNode} children - The content to be rendered inside the card.
 */

/**
 * Reusable Card component for displaying content blocks.
 * @param {CardProps} props
 */
function Card({ children, className = '' }) {
  return (
    <motion.div
      className={`bg-white rounded-lg shadow-md p-6 ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.div>
  );
}

export default Card;