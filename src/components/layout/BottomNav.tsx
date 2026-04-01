'use client';

import React from 'react';
import Link from 'next/link';
import { Home, Zap, Star, Menu, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export const BottomNav = () => {
  const { cartCount, setIsCartOpen } = useCart();
  
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 z-50 lg:hidden shadow-[0_-4px_10px_rgba(0,0,0,0.05)] font-poppins">
      <div className="grid grid-cols-5 h-[65px]">
        {/* Home */}
        <Link 
          href="/" 
          className="flex flex-col items-center justify-center gap-1 text-black hover:text-red-600 transition-colors"
        >
          <Home size={20} strokeWidth={1.5} />
          <span className="text-[10px] uppercase font-bold tracking-widest">Home</span>
        </Link>

        {/* What's New */}
        <Link 
          href="/collections/whats-new" 
          className="flex flex-col items-center justify-center gap-1 text-black hover:text-red-600 transition-colors"
        >
          <Zap size={20} strokeWidth={1.5} />
          <span className="text-[10px] uppercase font-bold tracking-widest">New</span>
        </Link>

        {/* Best Sellers */}
        <Link 
          href="/collections/best-seller" 
          className="flex flex-col items-center justify-center gap-1 text-black hover:text-red-600 transition-colors"
        >
          <Star size={20} strokeWidth={1.5} />
          <span className="text-[10px] uppercase font-bold tracking-widest">Best</span>
        </Link>

        {/* Categories (Mobile Menu Trigger/Link) */}
        <Link 
          href="/collections/all" 
          className="flex flex-col items-center justify-center gap-1 text-black hover:text-red-600 transition-colors"
        >
          <Menu size={20} strokeWidth={1.5} />
          <span className="text-[10px] uppercase font-bold tracking-widest">Menu</span>
        </Link>

        {/* Bag */}
        <button 
          onClick={() => setIsCartOpen(true)}
          className="flex flex-col items-center justify-center gap-1 text-black hover:text-red-600 transition-colors relative"
        >
          <ShoppingBag size={20} strokeWidth={1.5} />
          {cartCount > 0 && (
            <span className="absolute top-2 right-4 h-3.5 w-3.5 bg-red-600 text-white text-[9px] flex items-center justify-center rounded-full font-bold">
              {cartCount}
            </span>
          )}
          <span className="text-[10px] uppercase font-bold tracking-widest">Bag</span>
        </button>
      </div>
    </div>
  );
};
