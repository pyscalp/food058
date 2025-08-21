import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

/**
 * @typedef {'primary' | 'secondary' | 'outline'} ButtonVariant
 */

/**
 * @typedef {Object} ButtonProps
 * @property {string} children - The content of the button.
 * @property {ButtonVariant} [variant='primary'] - The visual style of the button.
 * @property {string} [to] - The path to navigate to if it's a link button.
 * @property {string} [className] - Additional CSS classes.
 * @property {Function} [onClick] - Click handler for the button.
 * @property {boolean} [disabled=false] - Whether the button is disabled.
 * @property {'submit' | 'button' | 'reset'} [type='button'] - The type of the button.
 */

/**
 * Reusable Button component with variants and optional Link functionality.
 * @param {ButtonProps} props
 */
function Button({ children, variant = 'primary', to, className = '', onClick, disabled = false, type = 'button' }) {
  const baseClasses = 'px-6 py-3 rounded-lg font-semibold transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2';

  const variantClasses = {
    primary: 'bg-primary text-white hover:bg-yellow-600 focus:ring-primary',
    secondary: 'bg-secondary text-white hover:bg-green-700 focus:ring-secondary',
    outline: 'bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary',
  };

  const disabledClasses = disabled ? 'opacity-50 cursor-not-allowed' : '';

  const Component = to ? Link : motion.button;
  const commonProps = {
    className: `${baseClasses} ${variantClasses[variant]} ${disabledClasses} ${className}`,
    onClick: onClick,
    disabled: disabled,
    whileHover: disabled ? {} : { scale: 1.05 },
    whileTap: disabled ? {} : { scale: 0.95 },
  };

  if (to) {
    return (
      <Component to={to} {...commonProps}>
        {children}
      </Component>
    );
  }

  return (
    <Component type={type} {...commonProps}>
      {children}
    </Component>
  );
}

export default Button;