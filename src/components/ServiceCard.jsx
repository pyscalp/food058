import React from 'react';
import Card from './Card';
import * as LucideIcons from 'lucide-react';

/**
 * @typedef {Object} ServiceCardProps
 * @property {string} icon - The Lucide icon name (string representation).
 * @property {string} title - The title of the service.
 * @property {string} description - A brief description of the service.
 * @property {string} [price] - Optional price for the service.
 */

/**
 * ServiceCard component to display individual services.
 * @param {ServiceCardProps} props
 */
function ServiceCard({ icon, title, description, price }) {
  const IconComponent = LucideIcons[icon];

  return (
    <Card className="text-center flex flex-col items-center p-6">
      {IconComponent && (
        <div className="bg-primary text-white p-4 rounded-full mb-4">
          <IconComponent size={36} />
        </div>
      )}
      <h3 className="text-xl font-bold text-dark mb-2">{title}</h3>
      <p className="text-gray-600 mb-4 flex-grow">{description}</p>
      {price && (
        <p className="text-2xl font-bold text-secondary mt-auto">{price}</p>
      )}
    </Card>
  );
}

export default ServiceCard;