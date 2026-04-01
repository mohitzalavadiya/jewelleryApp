'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

const heroSlides = [
  // {
  //   image: "/images/banners/rubans_raw_1.jpg",
  //   // title: "THE ORVEXA SALE",
  //   // subtitle: "UP TO 50% OFF | FESTIVAL SPECIAL",
  //   link: "/collections/sale"
  // },
  {
    image: "/images/banners/rubans_raw_2.jpg",
    // title: "KUNDAN ROYALTY",
    // subtitle: "TIMELESS HERITAGE PIECES",
    link: "/collections/new-arrivals"
  },
  {
    image: "/images/banners/rubans_raw_3.jpg",
    // title: "DIAMOND LUXE",
    // subtitle: "BRILLIANCE IN EVERY DETAIL",
    link: "/collections/bridal"
  },
  {
    image: "/images/banners/rubans_raw_4.jpg",
    // title: "HERITAGE GOLD",
    // subtitle: "PURE CRAFTSMANSHIP",
    link: "/collections/everyday"
  },
  {
    image: "/images/banners/rubans_raw_5.jpg",
    // title: "THE VOGUISH EDIT",
    // subtitle: "MODERN CLASSICS",
    link: "/collections/statement"
  }
];

export const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000); // Rubans typically uses a fast 5s slider
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-[620px] md:h-[760px] overflow-hidden bg-brand-light font-serif">
      <AnimatePresence mode="sync">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 cursor-pointer"
        >
          <Link href={heroSlides[currentSlide].link} className="relative block w-full h-full">
            {/* Base Image from Rubans.in */}
            <Image
              src={heroSlides[currentSlide].image}
              alt="Orvexa Collection Banner"
              fill
              priority
              className="object-cover"
              style={{ objectPosition: '50% 20%' }}
            />
            
            {/* Orvexa Rebranding Overlay */}
            {/* <div className="absolute inset-0 bg-black/5 flex flex-col items-center justify-center text-center p-6 bg-gradient-to-t from-black/5 via-transparent to-transparent">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="max-w-3xl"
              >
                <span className="text-sm md:text-base tracking-[0.3em] text-white/90 uppercase mb-4 block drop-shadow-md">
                  ORVEXA JEWELLERY
                </span>
                <h1 className="text-4xl md:text-7xl text-white mb-6 tracking-wider font-light drop-shadow-lg">
                  {heroSlides[currentSlide].title}
                </h1>
                <p className="text-lg md:text-2xl text-white/90 mb-10 tracking-[0.1em] font-light drop-shadow-md italic">
                  {heroSlides[currentSlide].subtitle}
                </p>
                <div className="inline-block px-10 py-3 border border-white text-white hover:bg-white hover:text-black transition-colors duration-300 tracking-widest text-sm uppercase font-light">
                  Shop Now
                </div>
              </motion.div>
            </div> */}
          </Link>
        </motion.div>
      </AnimatePresence>
      
      {/* Slide Indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex space-x-4">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-px transition-all duration-700 ${index === currentSlide ? 'w-10 bg-white' : 'w-4 bg-white/40 hover:bg-white/60'}`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};
