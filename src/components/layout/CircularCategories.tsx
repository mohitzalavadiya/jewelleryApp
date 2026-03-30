'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

const circularCats = [
  { name: 'Western', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=400&auto=format&fit=crop', href: '/category/earrings' },
  { name: 'Ethnic', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=400&auto=format&fit=crop', href: '/category/necklaces' },
  { name: 'Bestsellers', image: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=400&auto=format&fit=crop', href: '/category/all' },
  { name: 'New In', image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=400&auto=format&fit=crop', href: '/category/rings' },
  { name: 'Gifting', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=400&auto=format&fit=crop', href: '/contact' },
];

export const CircularCategories = () => {
  return (
    <div className="bg-white py-12 border-b border-beige">
      <div className="container-custom">
        <div className="flex justify-between items-center overflow-x-auto no-scrollbar space-x-8 md:space-x-12 px-4">
          {circularCats.map((cat, index) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1] 
              }}
              className="flex flex-col items-center space-y-4 min-w-[100px] group"
            >
              <Link href={cat.href} className="flex flex-col items-center">
                <motion.div 
                  whileHover={{ y: -8, scale: 1.05 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="h-24 w-24 md:h-32 md:w-32 rounded-full overflow-hidden border border-beige p-2 group-hover:border-gold transition-colors duration-500 shadow-premium relative bg-white"
                >
                  <div className="relative w-full h-full rounded-full overflow-hidden">
                    <Image
                      src={cat.image}
                      alt={cat.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-black/5 group-hover:opacity-0 transition-opacity duration-500" />
                  </div>
                </motion.div>
                <div className="mt-4 text-center">
                  <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.3em] text-brand-dark group-hover:text-gold transition-colors duration-300">
                    {cat.name}
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
