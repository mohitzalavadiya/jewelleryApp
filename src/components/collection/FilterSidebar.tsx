'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FilterSidebarProps {
  categories: string[];
  selectedCategory: string;
  onCategorySelect: (category: string) => void;
  priceRange: [number, number];
  onPriceChange: (min: number, max: number) => void;
}

export const FilterSidebar = ({ 
  categories, 
  selectedCategory, 
  onCategorySelect, 
  priceRange, 
  onPriceChange 
}: FilterSidebarProps) => {
  const [isCategoryOpen, setIsCategoryOpen] = useState(true);
  const [isPriceOpen, setIsPriceOpen] = useState(true);

  return (
    <aside className="w-full lg:w-64 shrink-0 font-sans border-r border-gray-100 pr-8">
      {/* Category Filter */}
      <div className="mb-8">
        <button 
          onClick={() => setIsCategoryOpen(!isCategoryOpen)}
          className="flex items-center justify-between w-full py-2 group"
        >
          <span className="text-[13px] font-bold uppercase tracking-[0.2em] text-black group-hover:text-red-700 transition-colors">
            Categories
          </span>
          {isCategoryOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        
        {isCategoryOpen && (
          <div className="mt-4 space-y-3">
            <button
              onClick={() => onCategorySelect('all')}
              className={`block text-[12px] uppercase tracking-widest text-left w-full transition-colors ${selectedCategory === 'all' ? 'text-red-700 font-bold' : 'text-gray-500 hover:text-black'}`}
            >
              All Collections
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => onCategorySelect(cat)}
                className={`block text-[12px] uppercase tracking-widest text-left w-full transition-colors ${selectedCategory === cat ? 'text-red-700 font-bold' : 'text-gray-500 hover:text-black'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Price Filter */}
      <div className="mb-8">
        <button 
          onClick={() => setIsPriceOpen(!isPriceOpen)}
          className="flex items-center justify-between w-full py-2 group"
        >
          <span className="text-[13px] font-bold uppercase tracking-[0.2em] text-black group-hover:text-red-700 transition-colors">
            Price Range
          </span>
          {isPriceOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>

        {isPriceOpen && (
          <div className="mt-6 space-y-4 px-1">
            <div className="flex gap-4 items-center">
              <div className="flex-1">
                <label className="text-[10px] uppercase tracking-widest text-gray-400 block mb-1">Min (₹)</label>
                <input 
                  type="number" 
                  value={priceRange[0]}
                  onChange={(e) => onPriceChange(Number(e.target.value), priceRange[1])}
                  className="w-full border border-gray-200 p-2 text-[12px] focus:border-black outline-none transition-colors"
                />
              </div>
              <div className="flex-1">
                <label className="text-[10px] uppercase tracking-widest text-gray-400 block mb-1">Max (₹)</label>
                <input 
                  type="number" 
                  value={priceRange[1]}
                  onChange={(e) => onPriceChange(priceRange[0], Number(e.target.value))}
                  className="w-full border border-gray-200 p-2 text-[12px] focus:border-black outline-none transition-colors"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Quick Links / Collections Block */}
      <div className="mt-12 pt-8 border-t border-gray-100">
        <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-black mb-4">Trending Now</h4>
        <div className="space-y-2">
          {['Wedding Luxe', 'Indo-Western', 'Daily Wear'].map(tag => (
            <span key={tag} className="block text-[11px] text-gray-400 uppercase tracking-widest hover:text-black cursor-pointer transition-colors">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </aside>
  );
};
