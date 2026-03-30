'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Search, Menu, X, Heart } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { cn } from '@/utils/cn';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Earrings', href: '/category/earrings' },
  { name: 'Necklaces', href: '/category/necklaces' },
  { name: 'Bangles', href: '/category/bangles' },
  { name: 'Rings', href: '/category/rings' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { cartCount, setIsCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed left-0 right-0 z-50 transition-all duration-700 w-full px-4',
        isScrolled ? 'top-4' : 'top-10'
      )}
    >
      <div className={cn(
        "container-custom transition-all duration-700 mx-auto transform-gpu",
        isScrolled 
          ? "bg-white/80 backdrop-blur-xl shadow-luxury py-4 px-10 rounded-full border border-white/20" 
          : "bg-transparent py-6 px-4"
      )}>
        <div className="flex items-center justify-between">
          {/* Mobile Menu Button */}
          <button
            className={cn(
              "lg:hidden p-2 transition-colors duration-500",
              isScrolled ? "text-brand-dark" : "text-white"
            )}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <Link href="/" className="flex flex-col items-center group/logo mx-12">
            <span className={cn(
              "font-serif tracking-[0.3em] transition-all duration-700 group-hover/logo:tracking-[0.5em]",
              isScrolled ? "text-xl text-brand-dark" : "text-3xl text-white"
            )}>
              ORVEXA
            </span>
            <span className="text-[8px] tracking-[0.8em] text-gold uppercase mt-1">Jewellery</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-10">
            {navLinks.slice(1, 5).map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "text-[11px] font-bold uppercase tracking-[0.25em] transition-all duration-500 relative group/link",
                  isScrolled ? "text-brand-dark hover:text-gold" : "text-white hover:text-gold"
                )}
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold transition-all duration-300 group-hover/link:w-full" />
              </Link>
            ))}
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            <button className={cn(
              "p-2 transition-all duration-500 hover:scale-110",
              isScrolled ? "text-brand-dark hover:text-gold" : "text-white hover:text-gold"
            )}>
              <Search size={20} />
            </button>
            <Link href="/wishlist" className={cn(
              "hidden sm:block p-2 transition-all duration-500 hover:scale-110",
              isScrolled ? "text-brand-dark hover:text-gold" : "text-white hover:text-gold"
            )}>
              <motion.div whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
                <Heart size={20} />
              </motion.div>
            </Link>
            <button 
              onClick={() => setIsCartOpen(true)}
              className={cn(
                "p-2 transition-all duration-500 hover:scale-110 relative",
                isScrolled ? "text-brand-dark hover:text-gold" : "text-white hover:text-gold"
              )}
            >
              <ShoppingBag size={20} />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span 
                    key={cartCount}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    className="absolute top-0 right-0 h-4 w-4 bg-gold text-white text-[10px] flex items-center justify-center rounded-full shadow-sm"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          'fixed inset-0 bg-white z-40 lg:hidden transform transition-transform duration-300 ease-in-out',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex flex-col h-full pt-20 px-6">
          <button
            className="absolute top-5 right-5 p-2 text-brand-dark"
            onClick={() => setIsOpen(false)}
          >
            <X size={24} />
          </button>
          
          <div className="flex flex-col space-y-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-lg font-medium uppercase tracking-widest text-brand-dark border-b border-beige pb-2"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>
          
          <div className="mt-auto mb-10 text-center">
            <p className="text-sm text-gray-500 mb-4 tracking-widest uppercase">Visit Us</p>
            <p className="text-brand-dark">Premium Jewellery for the Modern Woman</p>
          </div>
        </div>
      </div>
    </nav>
  );
};
