'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { categories } from '@/data/categories';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export default function CollectionsPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <div className="pt-24 pb-16 px-4 md:px-8 max-w-[1400px] mx-auto">
        <header className="text-center mb-16">
          <h1 className="text-[24px] md:text-[32px] font-bold tracking-[0.3em] uppercase text-black font-sans">
            ORVEXA COLLECTIONS
          </h1>
          <div className="mt-4 h-[2px] w-20 bg-black mx-auto" />
        </header>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-x-8 gap-y-16">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
            >
              <Link href={`/collections/${cat.slug}`} className="flex flex-col items-center group">
                <div className="relative h-[165px] w-[165px] rounded-full overflow-hidden border border-[#E0E0E0] mb-6 transition-all duration-500 group-hover:shadow-2xl group-hover:scale-105">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    sizes="165px"
                  />
                </div>
                <span className="text-[13px] font-bold uppercase tracking-[0.2em] text-black text-center group-hover:text-red-700 transition-colors">
                  {cat.name}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      <Footer />
    </main>
  );
}
