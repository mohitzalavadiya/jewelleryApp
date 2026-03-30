'use client';

import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ProductCard } from '@/components/product/ProductCard';
import { products } from '@/data/products';
import { motion } from 'framer-motion';
import { use } from 'react';

export default function ShopByBudgetPage({ params }: { params: Promise<{ tier: string }> }) {
  const resolvedParams = use(params);
  const maxPrice = parseInt(resolvedParams.tier);
  const filteredProducts = products.filter(p => p.price <= maxPrice);

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <div className="pt-48 pb-20 bg-beige/10">
        <div className="container-custom">
          <span className="text-gold font-bold uppercase tracking-[0.4em] mb-4 block text-xs">Exquisite Value</span>
          <h1 className="text-5xl lg:text-7xl font-serif tracking-tight text-brand-dark uppercase">
            Curated <span className="italic font-light text-gold capitalize font-serif">Under ₹{resolvedParams.tier}</span>
          </h1>
          <div className="mt-8 h-px w-32 bg-gold/30" />
        </div>
      </div>

      <section className="py-20">
        <div className="container-custom">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
              {filteredProducts.map((product, index) => (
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
          ) : (
            <div className="text-center py-40">
              <h2 className="text-2xl font-serif text-gray-400">No products found in this price range.</h2>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
