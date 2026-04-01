'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Search, Menu, X, Heart, Zap, User } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { cn } from '@/utils/cn';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'What\'s New', href: '/collections/whats-new' },
  { name: 'Best Sellers', href: '/collections/best-seller' },
  { name: 'Earrings', href: '/collections/earrings' },
  { name: 'Necklaces', href: '/collections/necklaces' },
  { name: 'Collections', href: '/collections' },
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
    <>
      {/* Top Banner (Announcement Bar) */}
      <div className="bg-red text-white text-[10px] md:text-[11px] font-bold tracking-[0.2em] uppercase py-2 text-center w-full z-50 relative animate-pulse-slow">
        Buy 2 Get 2 Free - Use Code: B2G2
      </div>

      <nav
        className={cn(
          'sticky left-0 right-0 z-40 transition-all duration-300 w-full bg-white border-b border-gray-100 top-0',
          isScrolled ? 'shadow-md bg-white/95 backdrop-blur-sm' : 'shadow-sm'
        )}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Row 1: Logo & Icons */}
          <div className="flex items-center justify-between h-16 lg:h-16">
            {/* Left: Hamburger (Visible on all screens for mega-menu) */}
            <div className="flex-1 flex items-center justify-start">
              <button
                className="p-2 text-black hover:text-red transition-all"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Menu"
              >
                {isOpen ? <X size={26} strokeWidth={1.5} /> : <Menu size={26} strokeWidth={1.5} />}
              </button>
            </div>

            {/* Center: Logo */}
            <div className="flex-1 flex justify-center items-center">
              <Link href="/" className="flex flex-col items-center">
                <span className="font-serif italic text-3xl md:text-4xl font-light tracking-widest text-black hover:opacity-80 transition-opacity">
                  Orvexa
                </span>
              </Link>
            </div>

            {/* Right: Icons */}
            <div className="flex-1 flex items-center justify-end space-x-2 sm:space-x-4">
              <Link href="/pages/rewards" className="p-1 pb-1 text-black hover:text-red transition-colors relative" title="Rewards">
                <Zap size={22} strokeWidth={1.5} className="text-amber-500" fill="currentColor" />
              </Link>
              <button className="p-1 text-black hover:text-red transition-colors" title="Search">
                <Search size={22} strokeWidth={1.5} />
              </button>
              <Link href="/account" className="hidden md:block p-1 text-black hover:text-red transition-colors" title="Account">
                <User size={22} strokeWidth={1.5} />
              </Link>
              <Link href="/pages/wishlist" className="p-1 text-black hover:text-red transition-colors relative" title="Wishlist">
                <Heart size={22} strokeWidth={1.5} />
                <span className="absolute top-1 right-1 h-2 w-2 bg-red rounded-full ring-2 ring-white"></span>
              </Link>
              <button 
                onClick={() => setIsCartOpen(true)}
                className="p-1 text-black hover:text-red transition-colors relative"
                title="Cart"
              >
                <ShoppingBag size={22} strokeWidth={1.5} />
                <AnimatePresence>
                  {cartCount > 0 && (
                    <motion.span 
                      key={cartCount}
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.5, opacity: 0 }}
                      className="absolute -top-1 -right-1 h-4 w-4 bg-red text-white text-[9px] font-bold flex items-center justify-center rounded-full"
                    >
                      {cartCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>

          {/* Row 2: Category Links (Desktop Only) */}
          <div className="hidden lg:flex items-center justify-center h-10 border-t border-gray-50">
            <div className="flex items-center gap-8 xl:gap-12">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-[11px] font-semibold uppercase tracking-widest text-black hover:text-red transition-all relative group py-2"
                >
                  {link.name}
                  <span className="absolute bottom-1 left-0 w-0 h-0.5 bg-red transition-all duration-300 group-hover:w-full"></span>
                </Link>
              ))}
          </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <div
          className={cn(
            'fixed inset-0 top-[96px] bg-white z-30 lg:hidden transform transition-transform duration-300 ease-in-out border-t border-gray-100 overflow-y-auto pb-32',
            isOpen ? 'translate-x-0' : '-translate-x-full'
          )}
        >
          <div className="flex flex-col h-full pt-4 px-6 gap-6">
            {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-[13px] font-medium uppercase tracking-widest text-black border-b border-gray-100 pb-4"
                  onClick={() => setIsOpen(false)}
                >
                {link.name}
              </Link>
            ))}
            <div className="mt-8 space-y-4">
              <Link href="/account" className="flex items-center gap-3 text-[13px] font-medium uppercase text-black" onClick={() => setIsOpen(false)}>
                <User size={18} /> My Account
              </Link>
              <Link href="/pages/rewards" className="flex items-center gap-3 text-[13px] font-medium uppercase text-black" onClick={() => setIsOpen(false)}>
                <Zap size={18} /> Rewards
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};
