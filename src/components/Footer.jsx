import React from 'react';
import { Link } from 'react-router-dom';
import { NAV_LINKS, SOCIAL_LINKS, BUSINESS_INFO } from '../utils/constants';
import * as LucideIcons from 'lucide-react';

/**
 * Footer component for navigation, social links, and business information.
 */
function Footer() {
  return (
    <footer className="bg-dark text-white py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* About Section */}
        <div>
          <h4 className="text-xl font-bold text-primary mb-4">Jaka Samudra</h4>
          <p className="text-gray-300 text-sm">
            Menyajikan cita rasa otentik masakan rumahan Indonesia dengan resep turun-temurun.
            Kehangatan dan kelezatan di setiap hidangan.
          </p>
        </div>

        {/* Navigation Links */}
        <div>
          <h4 className="text-xl font-bold text-primary mb-4">Navigasi</h4>
          <ul className="space-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.path}
                  className="text-gray-300 hover:text-primary transition-colors duration-300 text-sm"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact & Social */}
        <div>
          <h4 className="text-xl font-bold text-primary mb-4">Kontak Kami</h4>
          <p className="text-gray-300 text-sm mb-2">
            <LucideIcons.MapPin size={16} className="inline-block mr-2" />
            {BUSINESS_INFO.address}
          </p>
          <p className="text-gray-300 text-sm mb-2">
            <LucideIcons.Phone size={16} className="inline-block mr-2" />
            {BUSINESS_INFO.phone}
          </p>
          <p className="text-gray-300 text-sm mb-4">
            <LucideIcons.Mail size={16} className="inline-block mr-2" />
            {BUSINESS_INFO.email}
          </p>

          <div className="flex space-x-4">
            {SOCIAL_LINKS.map((social) => {
              const IconComponent = LucideIcons[social.icon];
              return IconComponent ? (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-primary transition-colors duration-300"
                  aria-label={social.name}
                >
                  <IconComponent size={24} />
                </a>
              ) : null;
            })}
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400 text-xs">
        &copy; {new Date().getFullYear()} Jaka Samudra Warung Makan. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;