import React from 'react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { NAV_LINKS } from '../utils/constants';
import { X } from 'lucide-react';

/**
 * @typedef {Object} MobileMenuProps
 * @property {boolean} isOpen - Whether the mobile menu is open.
 * @property {Function} onClose - Function to call when the menu should close.
 */

/**
 * MobileMenu component for responsive navigation.
 * @param {MobileMenuProps} props
 */
function MobileMenu({ isOpen, onClose }) {
  const menuVariants = {
    hidden: { x: '100%' },
    visible: { x: '0%', transition: { type: 'spring', stiffness: 100, damping: 20 } },
    exit: { x: '100%', transition: { type: 'spring', stiffness: 100, damping: 20 } },
  };

  if (!isOpen) return null;

  return (
    <motion.div
      className="fixed inset-0 bg-dark bg-opacity-95 z-40 flex flex-col items-center justify-center lg:hidden"
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={menuVariants}
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white hover:text-primary transition-colors duration-300"
        aria-label="Close menu"
      >
        <X size={32} />
      </button>
      <nav className="flex flex-col space-y-6 text-center">
        {NAV_LINKS.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            onClick={onClose}
            className={({ isActive }) =>
              `text-white text-3xl font-bold transition-colors duration-300 ${
                isActive ? 'text-primary' : 'hover:text-primary'
              }`
            }
          >
            {link.name}
          </NavLink>
        ))}
      </nav>
    </motion.div>
  );
}

export default MobileMenu;