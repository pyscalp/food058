import React from 'react';
import Card from './Card';
import { Star } from 'lucide-react';

/**
 * @typedef {Object} TestimonialCardProps
 * @property {string} quote - The testimonial quote.
 * @property {string} author - The name of the person giving the testimonial.
 * @property {number} rating - The rating (1-5 stars).
 */

/**
 * TestimonialCard component to display customer testimonials.
 * @param {TestimonialCardProps} props
 */
function TestimonialCard({ quote, author, rating }) {
  const stars = Array.from({ length: 5 }, (_, i) => (
    <Star
      key={i}
      size={20}
      className={i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}
    />
  ));

  return (
    <Card className="flex flex-col items-center text-center p-6">
      <div className="flex mb-3">{stars}</div>
      <p className="text-gray-700 italic mb-4 flex-grow">"{quote}"</p>
      <p className="font-semibold text-dark">- {author}</p>
    </Card>
  );
}

export default TestimonialCard;