'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { policies } from '@/data/policies';
import { motion } from 'framer-motion';

export default function PolicyPage() {
  const params = useParams();
  const slug = params.slug as string;
  
  const policy = policies.find(p => p.slug === slug);

  if (!policy) {
    return (
      <main className="min-h-screen bg-white font-poppins">
        <Navbar />
        <div className="container-custom py-40 text-center">
          <h1 className="text-2xl font-bold uppercase tracking-widest">Page Not Found</h1>
          <p className="mt-4 text-gray-500 uppercase text-xs tracking-widest">The policy page you are looking for does not exist.</p>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white font-poppins">
      <Navbar />

      <div className="pt-[140px] pb-24">
        <div className="container-custom px-4 lg:px-10 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-3xl md:text-5xl font-light text-center mb-16 tracking-widest uppercase font-serif">
              {policy.title}
            </h1>

            <div className="space-y-8">
              {policy.content.map((paragraph, index) => (
                <p 
                  key={index} 
                  className="text-gray-600 leading-relaxed text-sm md:text-base font-light tracking-wide"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {slug === 'track-order' && (
              <div className="mt-12 p-8 border border-gray-100 bg-gray-50 text-center">
                <div className="max-w-md mx-auto space-y-6">
                  <input 
                    type="text" 
                    placeholder="ENTER ORDER NUMBER" 
                    className="w-full bg-white border border-gray-200 px-4 py-3 text-xs font-bold tracking-widest focus:outline-none focus:border-black transition-colors"
                  />
                  <input 
                    type="email" 
                    placeholder="ENTER EMAIL ADDRESS" 
                    className="w-full bg-white border border-gray-200 px-4 py-3 text-xs font-bold tracking-widest focus:outline-none focus:border-black transition-colors"
                  />
                  <button className="w-full bg-black text-white py-4 text-xs font-bold tracking-[0.2em] uppercase hover:bg-gray-800 transition-colors">
                    Track Order
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
