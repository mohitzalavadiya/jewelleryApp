'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

const trendBanners = [
  {
    title: 'Temple Gold',
    label: 'Timeless Trends',
    image: 'https://images.pexels.com/photos/36114639/pexels-photo-36114639.jpeg',
    link: '/category/necklaces'
  },
  {
    title: 'Emerald Luxe',
    label: 'Modern Edit',
    image: 'https://images.pexels.com/photos/5409535/pexels-photo-5409535.jpeg',
    link: '/category/earrings'
  },
  {
    title: 'Classic Bangles',
    label: 'Festive Edit',
    image: 'https://images.pexels.com/photos/6011769/pexels-photo-6011769.jpeg',
    link: '/category/bangles'
  }
];

export function SeasonTrends() {
  return (
    <section className="py-12 lg:py-24 bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-serif text-brand-dark tracking-widest uppercase mb-4">
            Shop By Season Trends
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-8 bg-pink" />
            <div className="w-1.5 h-1.5 rounded-full bg-pink" />
            <div className="h-px w-8 bg-pink" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10">
          {trendBanners.map((trend, index) => (
            <motion.div
              key={trend.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative aspect-3/4 overflow-hidden bg-beige/10"
            >
              <Link href={trend.link}>
                <Image
                  src={trend.image}
                  alt={trend.title}
                  fill
                  className="object-cover transition-transform duration-[1.5s] group-hover:scale-110"
                />
                
                {/* Signature Overlay */}
                <div className="absolute inset-0 flex items-center justify-center p-6">
                  <div className="bg-white/95 backdrop-blur-xs py-10 px-6 w-full max-w-[240px] shadow-premium transform transition-all duration-700 group-hover:scale-105 border border-pink/20">
                    <div className="flex flex-col items-center text-center">
                      <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-pink mb-4">
                        Modern Edit
                      </span>
                      
                      {/* Dot-Line Divider */}
                      <div className="flex items-center w-full gap-2 mb-4">
                        <div className="h-px flex-1 bg-brand-dark/10" />
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-dark/20" />
                        <div className="h-px flex-1 bg-brand-dark/10" />
                      </div>

                      <h3 className="text-2xl font-serif tracking-widest uppercase text-brand-dark mb-6">
                        {trend.title}
                      </h3>

                      <span className="text-[10px] font-bold uppercase tracking-widest border-b border-brand-dark pb-1 group-hover:text-pink group-hover:border-pink transition-colors">
                        Shop Now
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
