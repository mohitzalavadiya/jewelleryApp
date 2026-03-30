'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const budgetTiers = [
  { label: 'Under ₹999', value: '999', color: 'bg-beige/20' },
  { label: 'Under ₹1999', value: '1999', color: 'bg-white' },
  { label: 'Under ₹2999', value: '2999', color: 'bg-beige/20' },
  { label: 'Under ₹4999', value: '4999', color: 'bg-white' }
];

export function ShopByBudget() {
  return (
    <section className="py-12 lg:py-20 bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-serif text-brand-dark tracking-widest uppercase mb-4">
            Shop By Budget
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-8 bg-pink" />
            <div className="w-1.5 h-1.5 rounded-full bg-pink" />
            <div className="h-px w-8 bg-pink" />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-8">
          {budgetTiers.map((tier, index) => (
            <motion.div
              key={tier.value}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link 
                href={`/shop-by-budget/${tier.value}`}
                className="flex flex-col items-center justify-center py-10 px-4 border border-[#fdd6d6] hover:border-pink hover:shadow-premium transition-all duration-500 group bg-white"
              >
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400 mb-2">Under</span>
                <h3 className="text-2xl lg:text-3xl font-bold text-brand-dark flex items-center gap-0.5">
                  <span className="text-lg font-medium opacity-70">₹</span>
                  {tier.value}
                </h3>
                <div className="mt-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <span className="text-[10px] font-bold uppercase tracking-widest border-b border-brand-dark pb-0.5">
                    View All
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
