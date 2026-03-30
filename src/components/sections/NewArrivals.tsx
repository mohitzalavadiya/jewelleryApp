'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { RubansProductCard } from '@/components/product/RubansProductCard';
import { products } from '@/data/products';
import Link from 'next/link';

export function NewArrivals() {
  const newArrivals = products.filter(p => p.isNewArrival).slice(0, 8);

  return (
    <section className="py-12 lg:py-20 bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-2xl lg:text-3xl font-serif text-brand-dark tracking-[0.2em] uppercase">
            New Arrivals
          </h2>
          <div className="mt-4 flex items-center justify-center gap-3">
            <div className="h-px w-8 bg-gray-200" />
            <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />
            <div className="h-px w-8 bg-gray-200" />
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 lg:gap-x-8 lg:gap-y-12 mb-16">
          {newArrivals.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
            >
              <RubansProductCard product={product} />
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center">
          <Link 
            href="/new-arrivals" 
            className="bg-black text-white px-10 py-3.5 text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-gray-800 transition-colors"
          >
            Explore All
          </Link>
        </div>
      </div>
    </section>
  );
}
