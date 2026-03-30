'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

const collections = [
  {
    title: 'The Wedding Box',
    subtitle: 'Bridal & Festive',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1200&auto=format&fit=crop',
    href: '/category/necklaces',
    size: 'large'
  },
  {
    title: 'Graceful Earrings',
    subtitle: 'Classic & Modern',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1200&auto=format&fit=crop',
    href: '/category/earrings',
    size: 'small'
  },
  {
    title: 'Office Glam',
    subtitle: 'Subtle & Sophisticated',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1200&auto=format&fit=crop',
    href: '/category/bangles',
    size: 'small'
  }
];

export const CollectionBanners = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {/* Main Collection */}
          <Link href={collections[0].href} className="group relative aspect-video md:aspect-auto md:row-span-2 overflow-hidden bg-beige ring-1 ring-beige">
            <Image
              src={collections[0].image}
              alt={collections[0].title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
            <div className="absolute bottom-10 left-10 text-white">
              <span className="text-xs font-bold uppercase tracking-[0.3em] mb-2 block text-gold">{collections[0].subtitle}</span>
              <h3 className="text-3xl lg:text-5xl font-bold uppercase tracking-widest">{collections[0].title}</h3>
              <div className="mt-6 inline-block border-b-2 border-gold pb-1 text-xs font-bold uppercase tracking-widest group-hover:border-white transition-colors">
                Explore Collection
              </div>
            </div>
          </Link>

          {/* Secondary Collections */}
          {collections.slice(1).map((col) => (
            <Link key={col.title} href={col.href} className="group relative aspect-video overflow-hidden bg-beige ring-1 ring-beige">
              <Image
                src={col.image}
                alt={col.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-6">
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] mb-2 block text-gold">{col.subtitle}</span>
                <h3 className="text-2xl font-bold uppercase tracking-widest">{col.title}</h3>
                <div className="mt-4 opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <span className="text-xs font-bold uppercase tracking-widest border-b border-white pb-1">Shop Now</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
