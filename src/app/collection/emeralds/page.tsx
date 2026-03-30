'use client';

import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ProductCard } from '@/components/product/ProductCard';
import { products } from '@/data/products';
import { motion } from 'framer-motion';

export default function EmeraldsPage() {
  const emeralds = products.filter(p => p.collection === 'Emeralds');

  return (
    <main className="min-h-screen bg-brand-dark text-white">
      <Navbar />
      
      <div className="pt-48 pb-24 border-b border-white/10">
        <div className="container-custom text-center">
          <span className="text-gold font-bold uppercase tracking-[0.4em] mb-6 block text-xs">In Focus</span>
          <h1 className="text-6xl lg:text-8xl font-serif tracking-tighter uppercase">
            The <span className="italic font-light text-gold">Emerald</span> Edit
          </h1>
          <p className="mt-8 text-gray-400 max-w-2xl mx-auto font-light text-lg">
            Rare, vibrant, and timeless. Discover a collection that celebrates the majestic beauty of the finest emeralds.
          </p>
        </div>
      </div>

      <section className="py-24">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {emeralds.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 p-6 rounded-sm border border-white/5 hover:border-gold/30 transition-colors"
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
