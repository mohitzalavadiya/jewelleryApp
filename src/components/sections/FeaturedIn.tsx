'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

export function FeaturedIn() {
  return (
    <section className="py-12 bg-white overflow-hidden border-y border-pink/10">
      <div className="container-custom">
        <div className="text-center mb-10">
          <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-gray-400">As Featured In</span>
        </div>
        
        <div className="relative group">
          {/* Gradient Overlays for Fade Effect */}
          <div className="absolute inset-y-0 left-0 w-24 bg-linear-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-24 bg-linear-to-l from-white to-transparent z-10 pointer-events-none" />

          <div className="flex w-full overflow-hidden">
            <motion.div 
              animate={{ x: ["0%", "-100%"] }}
              transition={{ 
                duration: 30, 
                repeat: Infinity, 
                ease: "linear" 
              }}
              className="flex items-center gap-12 whitespace-nowrap py-4"
            >
              {[...Array(4)].map((_, i) => (
                <div key={i} className="relative h-12 lg:h-16 w-[400px] shrink-0">
                  <Image
                    src="/images/logos.png"
                    alt="Media Features"
                    fill
                    className="object-contain opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700 cursor-pointer"
                  />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
