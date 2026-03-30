'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';

const heroSlides = [
  {
    image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=2000&auto=format&fit=crop",
    title: "Elegant Jewellery",
    subtitle: "for",
    highlight: "Every Occasion",
    description: "Discover our curated selection of hand-crafted imitation jewellery that blends traditional artistry with modern elegance."
  },
  {
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=2000&auto=format&fit=crop",
    title: "Timeless Craft",
    subtitle: "meets",
    highlight: "Modern Design",
    description: "Exquisite pieces designed to make your special moments even more memorable with a touch of gold and grace."
  },
  {
    image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=2000&auto=format&fit=crop",
    title: "Stunning Details",
    subtitle: "in",
    highlight: "Every Piece",
    description: "Where every gemstone tells a story and every curve reflects our dedication to the art of fine jewellery making."
  }
];

export const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center">
      <AnimatePresence mode="wait">
        <motion.div 
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 z-0"
        >
          <motion.div
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 6, ease: "linear" }}
            className="relative h-full w-full"
          >
            <Image
              src={heroSlides[currentSlide].image}
              alt="Elegant Jewellery Hero"
              fill
              priority
              className="object-cover object-center"
            />
          </motion.div>
          {/* Enhanced Overlays for Readability */}
          <div className="absolute inset-0 bg-linear-to-b from-black/50 via-black/20 to-black/30 lg:from-black/40 lg:via-transparent lg:to-black/20" />
        </motion.div>
      </AnimatePresence>

      <div className="container-custom relative z-10 pt-20">
        <div className="max-w-2xl text-white">
          <motion.div
            key={`sub-${currentSlide}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block text-gold font-bold uppercase tracking-[0.4em] mb-4 text-xs sm:text-sm">
              Premium Collection 2026
            </span>
          </motion.div>
          
          <motion.h1 
            key={`title-${currentSlide}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl lg:text-8xl font-serif tracking-tight leading-[1.1] mb-10"
          >
            {heroSlides[currentSlide].title} <br />
            <span className="italic font-light lowercase">{heroSlides[currentSlide].subtitle}</span> <span className="text-gold">{heroSlides[currentSlide].highlight}</span>
          </motion.h1>
          
          <motion.p 
            key={`desc-${currentSlide}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-lg md:text-xl text-gray-200 mb-12 max-w-xl font-light tracking-wide leading-relaxed"
          >
            {heroSlides[currentSlide].description}
          </motion.p>
          
          <motion.div 
            key={`btns-${currentSlide}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4"
          >
            <Link href="/category/all">
              <Button size="lg" className="px-10 rounded-none tracking-widest uppercase text-xs font-bold">Shop Now</Button>
            </Link>
            <Link href="/about">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-brand-dark px-10 rounded-none tracking-widest uppercase text-xs font-bold">
                Our Story
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
      
      {/* Slide Indicators */}
      <div className="absolute bottom-10 right-10 z-20 flex space-x-3">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-1.5 transition-all duration-500 rounded-full ${index === currentSlide ? 'w-12 bg-gold' : 'w-4 bg-white/30'}`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden lg:block"
      >
        <div className="w-px h-16 bg-white/40" />
      </motion.div>
    </section>
  );
};
