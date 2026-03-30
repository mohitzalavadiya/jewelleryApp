'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ProductCard } from '@/components/product/ProductCard';
import { products } from '@/data/products';
import Link from 'next/link';

export function EmeraldsFocus() {
  const emeralds = products.filter(p => p.collection === 'Emeralds').slice(0, 4);

  return (
    <section className="py-16 bg-brand-dark text-white overflow-hidden">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-4 space-y-8">
            <div className="space-y-4">
              <span className="text-gold font-bold uppercase tracking-[0.4em] text-xs">Collections In Focus</span>
              <h2 className="text-5xl lg:text-7xl font-serif tracking-tight leading-none">
                The <br />
                <span className="italic font-light text-gold">Emerald</span> <br />
                Edit
              </h2>
            </div>
            <p className="text-gray-400 text-lg font-light leading-relaxed">
              Deep, mysterious, and eternally elegant. Discover our curated selection of high-grade emerald jewellery set in classic gold and modern silhouettes.
            </p>
            <Link 
              href="/collection/emeralds"
              className="inline-block px-10 py-4 border border-gold/50 text-gold hover:bg-gold hover:text-brand-dark font-bold uppercase tracking-[0.2em] text-xs transition-all duration-300"
            >
              View Full Collection
            </Link>
          </div>

          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {emeralds.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  className="bg-white/5 p-4 rounded-sm"
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
