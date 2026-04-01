import React from 'react';
import { motion } from 'framer-motion';
import { ProductCard } from '@/components/product/ProductCard';
import { products } from '@/data/products';
import Link from 'next/link';
import { Section } from '@/components/layout/Section';

export function Handpicked() {
  const bestsellers = products.filter(p => p.isBestseller).slice(0, 8);

  return (
    <Section title="BEST SELLERS">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 lg:gap-x-8 lg:gap-y-12 mb-16">
        {bestsellers.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05, duration: 0.5 }}
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </div>

      <div className="flex justify-center mt-4">
        <Link 
          href="/collections/best-sellers" 
          className="border border-black text-black px-12 py-4 text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-black hover:text-white transition-all duration-300"
        >
          VIEW ALL
        </Link>
      </div>
    </Section>
  );
}
