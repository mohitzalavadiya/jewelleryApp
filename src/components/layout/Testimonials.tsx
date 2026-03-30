'use client';

import React from 'react';
import { Star, Quote } from 'lucide-react';
import { Section } from '@/components/layout/Section';

const testimonials = [
  {
    name: 'Ananya Sharma',
    text: "The quality of the Kundan set I bought is unbelievable. It looks exactly like real gold! I've received so many compliments.",
    rating: 5,
    city: 'Mumbai'
  },
  {
    name: 'Priya Patel',
    text: "Ordered earrings for a wedding, and they arrived so quickly. The packaging was beautiful and the jewellery, even more so.",
    rating: 5,
    city: 'Ahmedabad'
  },
  {
    name: 'Sneha Rao',
    text: "Orvexa has become my go-to for all my jewellery needs. Their collection is modern yet rooted in tradition.",
    rating: 5,
    city: 'Bangalore'
  }
];

export const Testimonials = () => {
  return (
    <Section title="What Our Customers Say" subtitle="Testimonials" className="bg-beige/30">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((item, index) => (
          <div key={index} className="bg-white p-8 rounded-sm shadow-sm hover:shadow-md transition-shadow">
            <Quote className="text-gold mb-6" size={32} />
            <div className="flex mb-4">
              {[...Array(item.rating)].map((_, i) => (
                <Star key={i} size={16} className="fill-gold text-gold" />
              ))}
            </div>
            <p className="text-gray-600 mb-6 italic leading-relaxed">"{item.text}"</p>
            <div>
              <p className="font-bold text-brand-dark uppercase tracking-wider">{item.name}</p>
              <p className="text-xs text-gold uppercase tracking-widest">{item.city}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};
