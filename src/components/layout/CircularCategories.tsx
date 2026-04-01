'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { categories } from '@/data/categories';

export const CircularCategories = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-white py-12 relative group/section">
      <div className="container-custom relative px-4 md:px-0">
        
        {/* Navigation Arrows - Desktop only */}
        <button 
          onClick={scrollLeft}
          className="absolute left-0 top-[40%] -translate-y-1/2 z-10 p-2 bg-white/80 rounded-full shadow-md border border-gray-100 hover:bg-white transition-all hidden md:flex items-center justify-center opacity-0 group-hover/section:opacity-100 translate-x-4 group-hover/section:translate-x-0"
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-5 h-5 text-gray-600" />
        </button>

        <div 
          ref={scrollRef}
          className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-6 md:gap-10 pb-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {categories.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.05,
                ease: [0.22, 1, 0.36, 1] 
              }}
              className="shrink-0 snap-center first:pl-2 last:pr-2 lg:first:pl-0 lg:last:pr-0"
            >
              <Link href={`/collections/${cat.slug}`} className="flex flex-col items-center group w-[120px] md:w-[165px]">
                <div 
                  className="relative h-[110px] w-[110px] md:h-[165px] md:w-[165px] rounded-full overflow-hidden border border-[#E0E0E0] mb-5 transition-all duration-500 group-hover:shadow-lg group-hover:scale-105"
                  style={cat.isTextCircle ? { backgroundColor: cat.bgColor || '#FCEBEB' } : {}}
                >
                  {cat.isTextCircle ? (
                    <div className="flex items-center justify-center h-full w-full px-2 text-center">
                      <span className="text-[12px] md:text-[16px] font-bold tracking-widest text-[#B58A8A] leading-tight select-none">
                        {cat.name}
                      </span>
                    </div>
                  ) : (
                    <div className="relative w-full h-full">
                      <Image
                        src={cat.image}
                        alt={cat.name}
                        fill
                        placeholder="blur"
                        blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII="
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                        sizes="(max-width: 768px) 110px, 165px"
                      />
                    </div>
                  )}
                </div>
                
                <span className="text-[10px] md:text-[13px] font-bold uppercase tracking-[1.5px] text-[#000000] text-center leading-tight">
                  {cat.name}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>

        <button 
          onClick={scrollRight}
          className="absolute right-0 top-[40%] -translate-y-1/2 z-10 p-2 bg-white/80 rounded-full shadow-md border border-gray-100 hover:bg-white transition-all hidden md:flex items-center justify-center opacity-0 group-hover/section:opacity-100 -translate-x-4 group-hover/section:translate-x-0"
          aria-label="Scroll right"
        >
          <ChevronRight className="w-5 h-5 text-gray-600" />
        </button>
      </div>
    </div>
  );
};
