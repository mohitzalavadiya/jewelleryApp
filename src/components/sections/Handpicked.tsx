'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

const collectionBanners = [
  {
    title: 'Grand Kundan',
    subtitle: 'High-Impact Brilliance',
    image: 'https://images.unsplash.com/photo-1628169123019-338b251a37c0?q=80&w=2400&auto=format&fit=crop',
    link: '/collection/diamonds',
    size: 'large'
  },
  {
    title: 'Ornate Rings',
    subtitle: 'Intricate Detail',
    image: 'https://images.pexels.com/photos/15460658/pexels-photo-15460658.jpeg',
    link: '/collection/rings',
    size: 'large'
  }
];

export function Handpicked() {
  return (
    <section className="py-12 lg:py-24 bg-beige/5">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-serif text-brand-dark tracking-widest uppercase mb-4">
            Handpicked For You
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-8 bg-pink" />
            <div className="w-1.5 h-1.5 rounded-full bg-pink" />
            <div className="h-px w-8 bg-pink" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {collectionBanners.map((banner, index) => (
            <motion.div
              key={banner.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative aspect-video overflow-hidden bg-white shadow-premium"
            >
              <Link href={banner.link}>
                <Image
                  src={banner.image}
                  alt={banner.title}
                  fill
                  className="object-cover transition-transform duration-[2s] group-hover:scale-105"
                />
                
                {/* Signature Overlay */}
                <div className="absolute inset-0 flex items-center justify-center p-6 md:p-12">
                  <div className="bg-white/90 backdrop-blur-md p-8 md:p-12 w-full max-w-[320px] shadow-2xl transform transition-all duration-700 group-hover:scale-105 border border-pink/10">
                    <div className="flex flex-col items-center text-center">
                      <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.4em] text-pink mb-4">
                        {banner.subtitle}
                      </span>
                      
                      {/* Dot-Line Divider */}
                      <div className="flex items-center w-full gap-2 mb-6">
                        <div className="h-px flex-1 bg-brand-dark/10" />
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-dark/20" />
                        <div className="h-px flex-1 bg-brand-dark/10" />
                      </div>

                      <h3 className="text-2xl md:text-3xl font-serif tracking-widest uppercase text-brand-dark mb-8">
                        {banner.title}
                      </h3>

                      <span className="text-[10px] font-bold uppercase tracking-widest border border-brand-dark/20 px-6 py-2.5 group-hover:bg-brand-dark group-hover:text-white transition-all duration-500">
                        Explore Collection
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
