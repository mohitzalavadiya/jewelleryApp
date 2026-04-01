'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ProductCard } from '@/components/product/ProductCard';
import { products } from '@/data/products';
import { FilterSidebar } from '@/components/collection/FilterSidebar';
import { motion } from 'framer-motion';
import { ChevronDown, SlidersHorizontal } from 'lucide-react';
import { categories } from '@/data/categories';

export default function CollectionPage() {
  const params = useParams();
  const slug = params.slug as string;
  
  // State for Filters & Sort
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);
  const [sortBy, setSortBy] = useState('Featured');
  
  // Dynamic Name & Banner Lookup
  const categoryData = categories.find(c => c.slug === slug);
  const name = categoryData ? categoryData.name : slug.replace(/-/g, ' ').toUpperCase();

  const banners: Record<string, string> = {
    'necklaces-and-pendants': '/assets/images/banners/necklaces.png',
    'earrings': '/assets/images/banners/earrings.png',
    'wristwear': '/assets/images/banners/wristwear.png',
    'mangalsutra': '/assets/images/banners/mangalsutra.png',
    'best-seller': '/images/banners/hero_1.png',
    'whats-new': '/images/banners/hero_2.png',
    'trending-1': '/assets/images/banners/trend_1.png',
    'trending-2': '/assets/images/banners/trend_2.png',
    'trending-3': '/assets/images/banners/trend_3.png',
    'trending-4': '/assets/images/banners/trend_4.png',
    'trending-5': '/assets/images/banners/trend_5.png',
    'trending-6': '/assets/images/banners/trend_6.png',
  };

  const bannerImg = banners[slug] || '/images/banners/hero_3.png'; // Clean fallback image

  // 1. Initial Collection Filter (by slug/main category)
  let filteredProducts = products.filter(p => {
    if (slug === 'all') return true;
    if (slug === 'new-arrivals' || slug === 'whats-new') return p.isNewArrival;
    if (slug === 'best-seller') return p.isBestseller;
    
    const cleanSlug = slug.toLowerCase().replace(/-/g, ' ');
    const keywords = slug.toLowerCase().split('-');
    
    // Explicit Collection Matching (Voguish, Trending, etc.)
    if (p.collection?.toLowerCase() === cleanSlug) return true;
    if (slug.startsWith('trending-')) {
        const trendingLabel = slug.replace('-', ' ').toLowerCase(); // trending 1
        if (p.collection?.toLowerCase() === trendingLabel) return true;
    }

    // Keyword Search (Broad Matching for SEO links like 'gold-necklace')
    const combinedData = `${p.name} ${p.category} ${p.collection || ''}`.toLowerCase();
    const matchesAllKeywords = keywords.every(kw => combinedData.includes(kw));
    if (matchesAllKeywords) return true;

    // Direct Category Matching (Fallback)
    const catLower = p.category.toLowerCase();
    if (catLower.includes(cleanSlug)) return true;
    
    // Special Mappings
    if (slug === 'necklaces' && catLower.includes('necklace')) return true;
    if (slug === 'necklaces-and-pendants' && (catLower.includes('necklace') || catLower.includes('pendant'))) return true;

    return false;
  });

  // 2. Sidebar Category Filter
  if (selectedCategory !== 'all') {
    filteredProducts = filteredProducts.filter(p => p.category === selectedCategory);
  }

  // 3. Price Filter
  filteredProducts = filteredProducts.filter(p => 
    p.price >= priceRange[0] && p.price <= priceRange[1]
  );

  // 4. Sorting
  if (sortBy === 'Price: Low-High') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'Price: High-Low') {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  const allAvailableCategories = Array.from(new Set(products.map(p => p.category)));

  return (
    <main className="min-h-screen bg-white font-poppins">
      <Navbar />

      {/* Collection Header (Rubans Style) */}
      <div className="pt-[104px] lg:pt-[130px] bg-white w-full">
        {/* Banner Image - Full Width, No Rounded Corners */}
        {bannerImg && (
          <div className="w-full">
            <div className="relative w-full h-[180px] sm:h-[250px] md:h-[350px] lg:h-[450px]">
              <Image 
                 src={bannerImg}
                 alt={name}
                 fill
                 priority
                 className="object-cover object-center"
              />
            </div>
          </div>
        )}

        {/* Text Section Below Image */}
        <div className="py-10 md:py-16 px-4 text-center max-w-4xl mx-auto flex flex-col items-center justify-center">
           <h1 className="text-[28px] md:text-[34px] lg:text-[42px] font-semibold text-[#111111] mb-5 tracking-wide font-sans uppercase">
             {name}
           </h1>
           
           <p className="text-[14px] md:text-[15px] sm:text-[16px] text-[#444444] leading-[1.6] max-w-[800px] font-light">
             Experience the timeless elegance of the Orvexa {name} collection. Discover beautifully crafted pieces designed to honor tradition while adding a touch of sophisticated, modern charm to your everyday style.
           </p>
        </div>
      </div>

      {/* Collection Stats Bar */}
      <div className="border-y border-gray-100 py-3 mt-6 bg-white sticky top-[64px] lg:top-[80px] z-20">
        <div className="container-custom px-4 flex items-center justify-between">
           <button className="flex items-center space-x-2 text-[11px] font-bold uppercase tracking-widest text-black hover:text-gray-600 transition-colors">
              <SlidersHorizontal size={14} />
              <span>FILTER</span>
           </button>

           <div className="text-[11px] font-bold uppercase tracking-widest text-gray-400 hidden md:block">
              {filteredProducts.length} PRODUCTS
           </div>
           
           <div className="relative group">
              <div className="flex items-center space-x-2 text-[11px] font-bold uppercase tracking-widest text-black cursor-pointer">
                  <span>SORT BY: {sortBy}</span>
                  <ChevronDown size={12} />
              </div>
              {/* Simple Sort Dropdown */}
              <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-gray-100 shadow-xl z-30 hidden group-hover:block transition-all">
                {['Featured', 'Price: Low-High', 'Price: High-Low'].map(option => (
                  <button
                    key={option}
                    onClick={() => setSortBy(option)}
                    className="block w-full text-left px-4 py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-gray-50 text-gray-600 hover:text-black border-b border-gray-50 last:border-0"
                  >
                    {option}
                  </button>
                ))}
              </div>
           </div>
        </div>
      </div>

      <div className="container-custom px-4 lg:px-10 py-12">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Filters Sidebar (Desktop Only) */}
          <div className="hidden lg:block shrink-0">
             <FilterSidebar 
                categories={allAvailableCategories}
                selectedCategory={selectedCategory}
                onCategorySelect={setSelectedCategory}
                priceRange={priceRange}
                onPriceChange={(min, max) => setPriceRange([min, max])}
             />
          </div>

          {/* Products Grid */}
          <div className="flex-1">
             <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-10 lg:gap-x-6 lg:gap-y-12">
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((product, idx) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <ProductCard product={product} />
                    </motion.div>
                  ))
                ) : (
                  <div className="col-span-full py-20 text-center">
                    <p className="text-[12px] font-bold text-gray-400 uppercase tracking-widest">No products found for this filter.</p>
                  </div>
                )}
             </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
