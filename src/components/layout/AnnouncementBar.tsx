'use client';

import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const messages = [
  "FREE SHIPPING ON ORDERS ABOVE ₹999",
  "BUY 2 GET 2 FREE ON SELECT EARRINGS",
  "FLAT 15% OFF ON YOUR FIRST ORDER | USE CODE: WELCOME15",
  "EASY 15-DAY RETURNS & EXCHANGES"
];

export const AnnouncementBar = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % messages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-brand-dark text-white py-2 text-[10px] md:text-xs font-bold tracking-[0.2em] relative overflow-hidden">
      <div className="container-custom flex justify-center items-center">
        <button 
          onClick={() => setCurrentIndex((prev) => (prev - 1 + messages.length) % messages.length)}
          className="absolute left-4 p-1 hover:text-gold transition-colors"
        >
          <ChevronLeft size={14} />
        </button>
        
        <div className="text-center animate-in fade-in duration-500 uppercase">
          {messages[currentIndex]}
        </div>

        <button 
          onClick={() => setCurrentIndex((prev) => (prev + 1) % messages.length)}
          className="absolute right-4 p-1 hover:text-gold transition-colors"
        >
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
};
