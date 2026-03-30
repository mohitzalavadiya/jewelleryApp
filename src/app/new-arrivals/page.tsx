'use client';

import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ProductCard } from '@/components/product/ProductCard';
import { products } from '@/data/products';
import { motion } from 'framer-motion';

export default function NewArrivalsPage() {
  const newArrivals = products.filter(p => p.isNewArrival);

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <div className="pt-48 pb-20 bg-beige/10">
        <div className="container-custom">
          <span className="text-gold font-bold uppercase tracking-[0.4em] mb-4 block text-xs">The Latest Trends</span>
          <h1 className="text-5xl lg:text-7xl font-serif tracking-tight text-brand-dark uppercase">
            New <span className="italic font-light lowercase text-gold">Arrivals</span>
          </h1>
          <div className="mt-8 h-px w-32 bg-gold/30" />
        </div>
      </div>

      <section className="py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            {newArrivals.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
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
